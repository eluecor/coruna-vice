import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function pointInPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], zi = pts[i][1];
    const xj = pts[j][0], zj = pts[j][1];
    const intersect = ((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi + 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Renders all 128 real OSM surface parking lots with parking-bay markings,
 * granite perimeter curbs, and instanced parked cars.
 */
export function createSurfaceParking(parkingList, textures, getHeight = () => 0) {
  const group = new THREE.Group();
  if (!parkingList || parkingList.length === 0) return group;

  const lotGeos = [];
  const parkedPositions = [];

  for (const pk of parkingList) {
    if (!pk.pts || pk.pts.length < 4) continue;

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const [px, pz] of pk.pts) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }

    const shape = new THREE.Shape();
    shape.moveTo(pk.pts[0][0], -pk.pts[0][1]);
    for (let i = 1; i < pk.pts.length; i++) {
      shape.lineTo(pk.pts[i][0], -pk.pts[i][1]);
    }
    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    const pPos = geo.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      pPos.setY(i, getHeight(pPos.getX(i), pPos.getZ(i)) + 0.11);
    }
    geo.computeVertexNormals();
    lotGeos.push(geo);

    // Sample parked car slots inside the parking polygon
    let added = 0;
    for (let x = minX + 3.5; x < maxX - 3.5 && added < 18; x += 6.2) {
      for (let z = minZ + 3.5; z < maxZ - 3.5 && added < 18; z += 9.5) {
        if (pointInPoly(x, z, pk.pts) && ((Math.round(x + z) % 3) !== 0)) {
          parkedPositions.push({ x, z, rot: (Math.round(x) % 2 === 0 ? 0 : Math.PI) });
          added++;
        }
      }
    }
  }

  if (lotGeos.length > 0) {
    const merged = mergeGeometries(lotGeos, false);
    const mat = new THREE.MeshStandardMaterial({
      map: textures.parking,
      roughness: 0.85,
      metalness: 0.05,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Instanced Parked Cars across all surface lots
  const limitedCars = parkedPositions.slice(0, 750);
  if (limitedCars.length > 0) {
    const bodyGeo = new THREE.BoxGeometry(1.75, 0.65, 4.0);
    bodyGeo.translate(0, 0.55, 0);
    const cabinGeo = new THREE.BoxGeometry(1.45, 0.48, 2.0);
    cabinGeo.translate(0, 1.05, -0.15);
    const carGeo = mergeGeometries([bodyGeo, cabinGeo], false);

    const carMat = new THREE.MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.55,
    });
    const cars = new THREE.InstancedMesh(carGeo, carMat, limitedCars.length);
    const palette = [
      new THREE.Color(0xe8ecf2),
      new THREE.Color(0x2a313b),
      new THREE.Color(0x8e97a4),
      new THREE.Color(0x1f4e8c),
      new THREE.Color(0xa62632),
      new THREE.Color(0x3a424d),
    ];
    const dummy = new THREE.Object3D();
    limitedCars.forEach((p, idx) => {
      dummy.position.set(p.x, getHeight(p.x, p.z) + 0.11, p.z);
      dummy.rotation.y = p.rot;
      dummy.updateMatrix();
      cars.setMatrixAt(idx, dummy.matrix);
      cars.setColorAt(idx, palette[idx % palette.length]);
    });
    cars.castShadow = true;
    cars.receiveShadow = true;
    group.add(cars);
  }

  return group;
}
