import * as THREE from 'three';

// Everything here is built out of hundreds of little boxes and lathes, each with an ink hull of its own:
// one draw call apiece, and again in the shadow pass. Whatever never moves is welded together, one mesh
// per material, so a building costs a few dozen calls instead of a thousand.

// A layer no camera looks at (the shadow pass follows the camera's layers too).
const HIDDEN = 31;
const plainCompile = THREE.Material.prototype.onBeforeCompile;
const plainBeforeRender = THREE.Object3D.prototype.onBeforeRender;

function eligible(o) {
  if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.noBake) return false;
  const m = o.material;
  if (!m || Array.isArray(m) || m.transparent) return false;
  if (!m.isMeshStandardMaterial && !m.isMeshBasicMaterial) return false;
  // A patched shader may lean on the mesh's own space; only the ones that say they do not are taken.
  if (m.onBeforeCompile !== plainCompile && !m.userData.bakeOk) return false;
  if (o.onBeforeRender !== plainBeforeRender || o.customDepthMaterial || o.morphTargetInfluences) return false;
  const g = o.geometry;
  const a = g.attributes;
  if (!a.position || !a.normal || a.position.isInterleavedBufferAttribute) return false;
  for (const k in a) if (k !== 'position' && k !== 'normal' && k !== 'uv' && k !== 'color') return false;
  if (m.vertexColors && (!a.color || a.color.itemSize !== 3)) return false;
  if (g.drawRange.start !== 0 || g.drawRange.count !== Infinity) return false;
  return true;
}

// The meshes under `root` that can be welded. Subtrees marked `userData.live` (they swing, turn or
// wave) are left alone and handed back in `live`; hidden ones are not touched either.
function collect(root, live) {
  const out = [];
  const walk = (o) => {
    for (const c of o.children) {
      if (c.userData.baked || !c.visible) continue;
      if (c.userData.live) {
        live.push(c);
        continue;
      }
      if (eligible(c)) out.push(c);
      walk(c);
    }
  };
  walk(root);
  return out;
}

const m4 = new THREE.Matrix4();
const n3 = new THREE.Matrix3();
const v = new THREE.Vector3();

function weld(list, inv) {
  let nv = 0;
  let ni = 0;
  let uv = false;
  for (const o of list) {
    const g = o.geometry;
    nv += g.attributes.position.count;
    ni += g.index ? g.index.count : g.attributes.position.count;
    if (g.attributes.uv) uv = true;
  }
  const P = new Float32Array(nv * 3);
  const N = new Float32Array(nv * 3);
  const U = uv ? new Float32Array(nv * 2) : null;
  // Painted foliage carries its shading in vertex colours.
  const C = list[0].material.vertexColors ? new Float32Array(nv * 3) : null;
  const I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let vo = 0;
  let io = 0;
  for (const o of list) {
    const g = o.geometry;
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    const tex = g.attributes.uv;
    if (C) C.set(g.attributes.color.array.subarray(0, pos.count * 3), vo * 3);
    m4.multiplyMatrices(inv, o.matrixWorld);
    n3.getNormalMatrix(m4);
    // A mirrored part would come out inside out: turn its triangles round.
    const flip = m4.determinant() < 0;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m4);
      P[(vo + i) * 3] = v.x;
      P[(vo + i) * 3 + 1] = v.y;
      P[(vo + i) * 3 + 2] = v.z;
      v.fromBufferAttribute(nor, i).applyMatrix3(n3).normalize();
      N[(vo + i) * 3] = v.x;
      N[(vo + i) * 3 + 1] = v.y;
      N[(vo + i) * 3 + 2] = v.z;
      if (U && tex) {
        U[(vo + i) * 2] = tex.getX(i);
        U[(vo + i) * 2 + 1] = tex.getY(i);
      }
    }
    const idx = g.index;
    const n = idx ? idx.count : pos.count;
    for (let i = 0; i + 2 < n; i += 3) {
      const a = idx ? idx.getX(i) : i;
      const b = idx ? idx.getX(i + 1) : i + 1;
      const c = idx ? idx.getX(i + 2) : i + 2;
      I[io++] = vo + a;
      I[io++] = vo + (flip ? c : b);
      I[io++] = vo + (flip ? b : c);
    }
    vo += pos.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  if (U) geo.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  if (C) geo.setAttribute('color', new THREE.BufferAttribute(C, 3));
  geo.setIndex(new THREE.BufferAttribute(io === ni ? I : I.subarray(0, io), 1));
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  return geo;
}

// One welded mesh per material (and per way of taking part in shadows), in the space of `root`.
function weldAll(root, src) {
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups = new Map();
  for (const o of src) {
    const key = `${o.material.uuid}|${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}|${o.renderOrder}|${o.userData.isOutline ? 1 : 0}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(o);
  }
  const out = [];
  for (const list of groups.values()) {
    const first = list[0];
    const m = new THREE.Mesh(weld(list, inv), first.material);
    m.castShadow = first.castShadow;
    m.receiveShadow = first.receiveShadow;
    m.renderOrder = first.renderOrder;
    m.userData.baked = true;
    m.userData.noOutline = true;
    if (first.userData.isOutline) m.userData.isOutline = true;
    out.push(m);
  }
  return out;
}

// Welds a model for good: the parts are thrown away. `userData.live` subtrees are welded on their own,
// each in its own space, so they can go on moving as a whole.
export function bakeInPlace(root) {
  root.updateWorldMatrix(true, true);
  const live = [];
  const src = collect(root, live);
  if (src.length > 1) {
    const welded = weldAll(root, src);
    // Children come after their parents in the list: back to front, a part is gone before its parent is asked.
    for (let i = src.length - 1; i >= 0; i--) {
      const o = src[i];
      if (o.children.length === 0) o.parent.remove(o);
      else o.layers.set(HIDDEN);
    }
    for (const m of welded) root.add(m);
  }
  for (const l of live) bakeInPlace(l);
  return root;
}

// Welds meshes that stand apart in the scene (rocks, the cores of the bushes) into `holder`, which must
// already be where it belongs. The originals are taken out of the scene.
export function weldInto(holder, meshes) {
  holder.updateWorldMatrix(true, false);
  const src = [];
  for (const o of meshes) {
    o.updateWorldMatrix(true, false);
    if (eligible(o) && o.children.length === 0) src.push(o);
  }
  for (const m of weldAll(holder, src)) holder.add(m);
  for (const o of src) o.parent?.remove(o);
  return holder;
}

// Welds a building that the construction show still has to take apart and put together piece by piece:
// `set(true)` shows the welded copy, `set(false)` the real parts.
export function bakeSwitchable(root) {
  root.updateWorldMatrix(true, true);
  const live = [];
  const src = collect(root, live);
  const holder = new THREE.Group();
  holder.userData.baked = true;
  for (const m of weldAll(root, src)) holder.add(m);
  root.add(holder);
  const taken = new Set(src);
  // Parts that are welded through and through leave the scene altogether while the copy stands in;
  // the rest (something in them moves, or could not be welded) stay, with their welded meshes unseen.
  const whole = (o) => {
    if (o.userData.live || o.userData.baked || !o.visible) return false;
    if (o.isMesh ? !taken.has(o) : o.type !== 'Group' && o.type !== 'Object3D') return false;
    return o.children.every(whole);
  };
  const out = root.children.filter((c) => c !== holder && whole(c));
  const outSet = new Set(out);
  const rest = src.filter((o) => {
    let p = o;
    while (p.parent !== root) p = p.parent;
    return !outSet.has(p);
  });
  let on = false;
  const set = (want) => {
    if (want === on) return;
    on = want;
    holder.visible = on;
    for (const o of rest) o.layers.set(on ? HIDDEN : 0);
    for (const o of out) {
      if (on) root.remove(o);
      else root.add(o);
    }
  };
  set(true);
  // What moves is welded too, each piece in its own space.
  for (const l of live) bakeInPlace(l);
  return { set, holder };
}

// A copy of a welded model that shares its geometry: what `userData` points at inside the model
// (a swinging part, a seat offset) is carried over to the copy's own parts.
export function instance(tpl) {
  const g = new THREE.Group();
  g.position.copy(tpl.position);
  g.quaternion.copy(tpl.quaternion);
  g.scale.copy(tpl.scale);
  const map = new Map();
  for (const c of tpl.children) {
    const k = c.clone(true);
    map.set(c, k);
    g.add(k);
  }
  for (const key in tpl.userData) {
    const val = tpl.userData[key];
    g.userData[key] = val?.isObject3D ? map.get(val) : val?.clone ? val.clone() : val;
  }
  return g;
}
