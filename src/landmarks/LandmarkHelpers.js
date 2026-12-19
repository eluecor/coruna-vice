import * as THREE from 'three';

/**
 * Extrudes a solid stone wall with true semicircular arch cutouts (soportales / arcades),
 * plus carved pier plinth bases, impost capitals, arch rings, and keystones (claves).
 */
export function createArchedWall(width, height, depth, numArches, archWidth, archSpringY, mat, trimMat = null) {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  const hw = width * 0.5;
  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, height);
  shape.lineTo(-hw, height);
  shape.closePath();

  const span = width / numArches;
  const r = Math.min(archWidth * 0.5, span * 0.44);

  for (let i = 0; i < numArches; i++) {
    const cx = -hw + (i + 0.5) * span;
    const hole = new THREE.Path();
    hole.moveTo(cx - r, 0);
    hole.lineTo(cx - r, archSpringY);
    hole.absarc(cx, archSpringY, r, Math.PI, 0, true);
    hole.lineTo(cx + r, 0);
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.04,
    bevelThickness: 0.04,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.translate(0, 0, -depth * 0.5);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Architectural trim: pier plinth bases, impost capitals, archivolts & keystones
  const tMat = trimMat || mat;
  const pierW = Math.max(0.38, span - r * 2);
  for (let i = 0; i <= numArches; i++) {
    const px = -hw + i * span;
    // Plinth base
    const base = new THREE.Mesh(new THREE.BoxGeometry(pierW + 0.24, 0.55, depth + 0.28), tMat);
    base.position.set(px, 0.275, 0);
    // Impost capital at arch springline
    const cap = new THREE.Mesh(new THREE.BoxGeometry(pierW + 0.26, 0.28, depth + 0.30), tMat);
    cap.position.set(px, archSpringY, 0);
    group.add(base, cap);
  }

  for (let i = 0; i < numArches; i++) {
    const cx = -hw + (i + 0.5) * span;
    // Moulded archivolt ring around arch cutout
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.08, 0.11, 6, 16, Math.PI), tMat);
    ring.position.set(cx, archSpringY, depth * 0.5 + 0.02);
    // Keystone (clave) at crown of each arch
    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.52, depth + 0.22), tMat);
    keystone.position.set(cx, archSpringY + r + 0.08, 0.06);
    group.add(ring, keystone);
  }

  return group;
}

/**
 * Creates a ribbed gallonaded dome with moulded base ring, radial ribs, and finial spire.
 */
export function createRibbedDome(radius, heightScale, numRibs, domeMat, ribMat, finialMat) {
  const g = new THREE.Group();

  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.02, radius * 0.06, 8, 24), ribMat);
  ring.rotation.x = Math.PI / 2;
  g.add(ring);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    domeMat
  );
  dome.scale.set(1, heightScale, 1);
  dome.castShadow = true;
  g.add(dome);

  // Radial raised ribs
  const ribGeo = new THREE.TorusGeometry(radius * 1.01, radius * 0.025, 6, 16, Math.PI / 2);
  for (let i = 0; i < numRibs; i++) {
    const a = (i / numRibs) * Math.PI * 2;
    const rib = new THREE.Mesh(ribGeo, ribMat);
    rib.scale.set(1, heightScale, 1);
    rib.rotation.y = a;
    g.add(rib);
  }

  // Upper lantern drum + spire
  const topY = radius * heightScale;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.22, radius * 0.26, radius * 0.35, 10), ribMat);
  drum.position.y = topY + radius * 0.1;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.25, radius * 0.45, 10), domeMat);
  cap.position.y = topY + radius * 0.48;
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, radius * 0.65, 8), finialMat);
  spire.position.y = topY + radius * 0.92;
  g.add(drum, cap, spire);

  return g;
}

/**
 * Creates a stone balustrade with top rail, bottom plinth, and evenly spaced balusters.
 */
export function createBalustrade(length, height, mat, spacing = 1.1) {
  const g = new THREE.Group();
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(length, height * 0.18, 0.36), mat);
  bottom.position.y = height * 0.09;
  const top = new THREE.Mesh(new THREE.BoxGeometry(length, height * 0.16, 0.42), mat);
  top.position.y = height * 0.92;
  g.add(bottom, top);

  const count = Math.max(2, Math.floor(length / spacing));
  const balGeo = new THREE.CylinderGeometry(0.08, 0.11, height * 0.68, 6);
  for (let i = 0; i <= count; i++) {
    const x = -length * 0.5 + (i / count) * length;
    const bal = new THREE.Mesh(balGeo, mat);
    bal.position.set(x, height * 0.5, 0);
    g.add(bal);
  }
  return g;
}

/**
 * Creates a sloped mansard roof shell using ExtrudeGeometry trapezoid profile.
 */
export function createMansardRoof(width, depth, height, inset, mat) {
  const hw = width * 0.5;
  const hd = depth * 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-hd, 0);
  shape.lineTo(hd, 0);
  shape.lineTo(hd - inset, height);
  shape.lineTo(-hd + inset, height);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
  geo.rotateY(Math.PI / 2);
  geo.translate(-hw, 0, 0);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
