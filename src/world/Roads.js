import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const ROAD_WIDTHS = {
  primary: 13.5,
  secondary: 10.5,
  tertiary: 8.5,
  residential: 7.0,
  living_street: 6.0,
  unclassified: 6.5,
  pedestrian: 6.5,
  service: 4.5,
  footway: 3.5,
};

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
 * Builds a continuous 3D ribbon geometry along a polyline of [x, z] points,
 * sampling getHeight at both left and right edges so roads and sidewalks
 * drape smoothly over hills and curves with zero gaps or steps.
 */
function buildRibbonGeometry(rawPts, halfWidth, yOffset, getHeight) {
  if (rawPts.length < 2) return null;

  // Subdivide segments > 14m so long roads hug convex DEM terrain crests smoothly
  const pts = [rawPts[0]];
  for (let i = 1; i < rawPts.length; i++) {
    const [x1, z1] = rawPts[i - 1];
    const [x2, z2] = rawPts[i];
    const dist = Math.hypot(x2 - x1, z2 - z1);
    if (dist > 14) {
      const steps = Math.ceil(dist / 14);
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        pts.push([x1 + (x2 - x1) * t, z1 + (z2 - z1) * t]);
      }
    }
    pts.push([x2, z2]);
  }

  const n = pts.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  let accLen = 0;
  for (let i = 0; i < n; i++) {
    const [x, z] = pts[i];
    if (i > 0) {
      accLen += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
    }

    // Smooth tangent at vertex i
    let tx = 0, tz = 0;
    if (i > 0) {
      const dx = x - pts[i - 1][0];
      const dz = z - pts[i - 1][1];
      const l = Math.hypot(dx, dz) || 1;
      tx += dx / l;
      tz += dz / l;
    }
    if (i < n - 1) {
      const dx = pts[i + 1][0] - x;
      const dz = pts[i + 1][1] - z;
      const l = Math.hypot(dx, dz) || 1;
      tx += dx / l;
      tz += dz / l;
    }
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;

    const nx = -tz;
    const nz = tx;

    const lx = x - nx * halfWidth;
    const lz = z - nz * halfWidth;
    const rx = x + nx * halfWidth;
    const rz = z + nz * halfWidth;

    const ly = getHeight(lx, lz) + yOffset;
    const ry = getHeight(rx, rz) + yOffset;

    positions.push(lx, ly, lz, rx, ry, rz);
    uvs.push(0, accLen * 0.15, 1, accLen * 0.15);

    if (i < n - 1) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo.toNonIndexed();
}

/**
 * Builds seamless asphalt roads with continuous sloped ribbons, granite paver sidewalks,
 * edge lines, crosswalks, curved lampposts, benches, multi-frond Canary Island palms,
 * and dense organic multi-cluster park trees.
 */
export function createRoads(cityData, textures, getHeight = () => 0) {
  const group = new THREE.Group();

  const asphaltGeos = [];
  const sidewalkGeos = [];
  const pedestrianGeos = [];
  const stripeGeos = [];
  const lampPositions = [];
  const palmPositions = [];
  const benchPositions = [];
  const trafficSegments = [];
  const medianGeos = [];

  for (const road of cityData.roads) {
    if (!road.pts || road.pts.length < 2) continue;
    const w = ROAD_WIDTHS[road.type] || 6.5;
    const isPed = road.type === 'pedestrian' || road.type === 'footway' || road.type === 'living_street';
    const isMajor = road.type === 'primary' || road.type === 'secondary';
    const hasSidewalk = isMajor || road.type === 'tertiary' || road.type === 'residential';
    const rName = (road.name || '').toLowerCase();
    const isPaseo = rName.includes('paseo marítimo');
    const isCantones = rName.includes('cantón') || rName.includes('mariña') || rName.includes('marina') || rName.includes('linares') || rName.includes('méndez');

    // Continuous sloped ribbon for road & sidewalk (no protruding discs or steps!)
    if (isPed) {
      const pGeo = buildRibbonGeometry(road.pts, w * 0.5, 0.12, getHeight);
      if (pGeo) pedestrianGeos.push(pGeo);
    } else {
      const aGeo = buildRibbonGeometry(road.pts, w * 0.5, 0.14, getHeight);
      if (aGeo) asphaltGeos.push(aGeo);

      if (hasSidewalk) {
        const swHalf = (isMajor ? w + 4.4 : w + 3.2) * 0.5;
        const swGeo = buildRibbonGeometry(road.pts, swHalf, 0.08, getHeight);
        if (swGeo) sidewalkGeos.push(swGeo);
      }
    }

    for (let i = 0; i < road.pts.length - 1; i++) {
      const [x1, z1] = road.pts[i];
      const [x2, z2] = road.pts[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.6) continue;

      const y1 = getHeight(x1, z1);
      const y2 = getHeight(x2, z2);
      const my = (y1 + y2) * 0.5;
      const pitch = Math.atan2(y2 - y1, len);
      const len3d = Math.hypot(len, y2 - y1);

      const angle = -Math.atan2(dz, dx);
      const mx = (x1 + x2) * 0.5;
      const mz = (z1 + z2) * 0.5;
      const ux = dx / len;
      const uz = dz / len;
      const nx = -uz;
      const nz = ux;

      // Road markings & crosswalks on major avenues
      if (isMajor && len > 10) {
        if (len > 45 && trafficSegments.length < 180) {
          trafficSegments.push({ x1, y1, z1, x2, y2, z2, len, angle, pitch, nx, nz, w });
        }
        // Central median strip on wide primary boulevards
        if (road.type === 'primary' && len > 40) {
          const med = new THREE.BoxGeometry(len3d - 16, 0.18, 1.1);
          med.rotateZ(pitch);
          med.rotateY(angle);
          med.translate(mx, my + 0.18, mz);
          medianGeos.push(med);
        }
        // Center dashed lines sampled directly from getHeight(sx, sz) so they never sink into sloped asphalt
        const dashCount = Math.max(1, Math.floor(len / 8));
        for (let d = 0; d < dashCount; d++) {
          const t = (d + 0.5) / dashCount;
          const sx = x1 + dx * t;
          const sz = z1 + dz * t;
          const sy = getHeight(sx, sz) + 0.21;
          const dash = new THREE.BoxGeometry(3.2, 0.025, 0.22);
          dash.rotateZ(pitch);
          dash.rotateY(angle);
          dash.translate(sx, sy, sz);
          stripeGeos.push(dash);
        }

        // Terrain-conforming white edge lines (subdivided every ~12m to hug slopes & ridges!)
        const edgeSegs = Math.max(1, Math.ceil(len / 12));
        for (const side of [-1, 1]) {
          for (let e = 0; e < edgeSegs; e++) {
            const ta = e / edgeSegs;
            const tb = (e + 1) / edgeSegs;
            const ex1 = x1 + dx * ta + nx * side * (w * 0.44);
            const ez1 = z1 + dz * ta + nz * side * (w * 0.44);
            const ex2 = x1 + dx * tb + nx * side * (w * 0.44);
            const ez2 = z1 + dz * tb + nz * side * (w * 0.44);
            const ey1 = getHeight(ex1, ez1) + 0.20;
            const ey2 = getHeight(ex2, ez2) + 0.20;
            const sLen = Math.hypot(ex2 - ex1, ez2 - ez1);
            const sLen3d = Math.hypot(sLen, ey2 - ey1);
            const sPitch = Math.atan2(ey2 - ey1, sLen);
            const edge = new THREE.BoxGeometry(sLen3d, 0.025, 0.18);
            edge.rotateZ(sPitch);
            edge.rotateY(angle);
            edge.translate((ex1 + ex2) * 0.5, (ey1 + ey2) * 0.5, (ez1 + ez2) * 0.5);
            stripeGeos.push(edge);
          }
        }

        // Crisp 8-bar crosswalks near segment ends sampled individually from getHeight()
        if (len > 24 && i % 2 === 0) {
          const cx = x1 + ux * 4.5;
          const cz = z1 + uz * 4.5;
          const stripes = Math.floor((w - 1.2) / 1.15);
          for (let s = -stripes / 2; s <= stripes / 2; s++) {
            const bx = cx + nx * (s * 1.12);
            const bz = cz + nz * (s * 1.12);
            const by = getHeight(bx, bz) + 0.21;
            const cwBar = new THREE.BoxGeometry(2.8, 0.025, 0.48);
            cwBar.rotateZ(pitch);
            cwBar.rotateY(angle);
            cwBar.translate(bx, by, bz);
            stripeGeos.push(cwBar);
          }
        }
      }

      // Streetlamps, Palms & Benches
      if ((isPaseo || (isMajor && i % 2 === 0)) && len > 16) {
        lampPositions.push({
          x: mx + nx * (w * 0.58),
          z: mz + nz * (w * 0.58),
          isRed: Boolean(isPaseo),
        });
        if (isCantones && palmPositions.length < 160) {
          palmPositions.push({ x: mx - nx * (w * 0.65), z: mz - nz * (w * 0.65) });
        }
        if (benchPositions.length < 220 && i % 3 === 0) {
          benchPositions.push({ x: mx + nx * (w * 0.62), z: mz + nz * (w * 0.62), angle });
        }
      }
    }
  }

  // Explicit iconic Canary Island Palms along Jardines de Méndez Núñez & Cantones
  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    palmPositions.push({
      x: -565 + t * 230,
      z: 420 - t * 185,
    });
  }

  if (sidewalkGeos.length > 0) {
    const merged = mergeGeometries(sidewalkGeos, false);
    const mat = new THREE.MeshStandardMaterial({
      map: textures.sidewalk,
      color: 0xd0cbc2,
      roughness: 0.82,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  if (medianGeos.length > 0) {
    const merged = mergeGeometries(medianGeos, false);
    const mat = new THREE.MeshStandardMaterial({
      map: textures.grass,
      color: 0xc2d4b8,
      roughness: 0.88,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Iconic A Coruña Roundabout Islands (Pontevedra, Ourense, Cuatro Caminos, Casa del Mar)
  const rCurbMat = new THREE.MeshStandardMaterial({ map: textures.sidewalk, color: 0xcbc6bc, roughness: 0.78 });
  const rGrassMat = new THREE.MeshStandardMaterial({ map: textures.grass, color: 0xffffff, roughness: 0.9 });
  for (const [rx, rz, rad] of [
    [-705, 365, 11],   // Plaza de Pontevedra
    [-435, 625, 10],   // Plaza de Ourense
    [-510, 1785, 13],  // Cuatro Caminos
    [-195, 1380, 11],  // Casa del Mar / Primo de Rivera
  ]) {
    const ry = getHeight(rx, rz);
    const rCurb = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad + 0.4, 0.35, 24), rCurbMat);
    rCurb.position.set(rx, ry + 0.18, rz);
    const rLawn = new THREE.Mesh(new THREE.CylinderGeometry(rad - 0.8, rad - 0.8, 0.4, 24), rGrassMat);
    rLawn.position.set(rx, ry + 0.2, rz);
    group.add(rCurb, rLawn);
  }

  if (asphaltGeos.length > 0) {
    const merged = mergeGeometries(asphaltGeos, false);
    const mat = new THREE.MeshStandardMaterial({
      map: textures.asphalt,
      color: 0x2c3038,
      roughness: 0.88,
      metalness: 0.06,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  if (pedestrianGeos.length > 0) {
    const merged = mergeGeometries(pedestrianGeos, false);
    const mat = new THREE.MeshStandardMaterial({
      map: textures.sidewalk,
      color: 0xc4bfb5,
      roughness: 0.8,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  if (stripeGeos.length > 0) {
    const merged = mergeGeometries(stripeGeos, false);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xf2efe6,
      roughness: 0.65,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const mesh = new THREE.Mesh(merged, mat);
    group.add(mesh);
  }

  // Instanced Streetlamps (including curved-arm red Paseo Marítimo lampposts)
  const limitedLamps = lampPositions.slice(0, 480);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff0c8,
    emissive: 0xffb84d,
    emissiveIntensity: 0.2,
    roughness: 0.3,
  });

  if (limitedLamps.length > 0) {
    const poleGeo = new THREE.CylinderGeometry(0.10, 0.16, 6.2, 6);
    poleGeo.translate(0, 3.1, 0);
    const armGeo = new THREE.BoxGeometry(1.1, 0.1, 0.1);
    armGeo.translate(0.5, 6.1, 0);
    const fullPoleGeo = mergeGeometries([poleGeo, armGeo], false);

    const bulbGeo = new THREE.SphereGeometry(0.32, 8, 8);
    bulbGeo.translate(1.0, 6.0, 0);

    const redPoleMat = new THREE.MeshStandardMaterial({ color: 0xb8222a, roughness: 0.38, metalness: 0.55 });
    const darkPoleMat = new THREE.MeshStandardMaterial({ color: 0x262b34, roughness: 0.48, metalness: 0.6 });

    const redLamps = limitedLamps.filter((l) => l.isRed);
    const darkLamps = limitedLamps.filter((l) => !l.isRed);

    const addInstancedLamps = (list, mat) => {
      if (list.length === 0) return;
      const poles = new THREE.InstancedMesh(fullPoleGeo, mat, list.length);
      const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, list.length);
      const dummy = new THREE.Object3D();
      list.forEach((l, idx) => {
        dummy.position.set(l.x, getHeight(l.x, l.z), l.z);
        dummy.rotation.y = (idx % 4) * 1.57;
        dummy.updateMatrix();
        poles.setMatrixAt(idx, dummy.matrix);
        bulbs.setMatrixAt(idx, dummy.matrix);
      });
      poles.castShadow = true;
      group.add(poles, bulbs);
    };

    addInstancedLamps(redLamps, redPoleMat);
    addInstancedLamps(darkLamps, darkPoleMat);
  }

  // Instanced Wooden/Iron Street Benches
  if (benchPositions.length > 0) {
    const seatGeo = new THREE.BoxGeometry(1.8, 0.12, 0.55);
    seatGeo.translate(0, 0.48, 0);
    const backGeo = new THREE.BoxGeometry(1.8, 0.45, 0.1);
    backGeo.translate(0, 0.72, -0.22);
    const benchGeo = mergeGeometries([seatGeo, backGeo], false);
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x6b4428, roughness: 0.85 });
    const benches = new THREE.InstancedMesh(benchGeo, benchMat, benchPositions.length);
    const dummy = new THREE.Object3D();
    benchPositions.forEach((b, idx) => {
      dummy.position.set(b.x, getHeight(b.x, b.z) + 0.08, b.z);
      dummy.rotation.y = b.angle;
      dummy.updateMatrix();
      benches.setMatrixAt(idx, dummy.matrix);
    });
    group.add(benches);
  }

  // Multi-Frond Canary Island Palms
  if (palmPositions.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 8.2, 7);
    trunkGeo.translate(0, 4.1, 0);

    const fronds = [];
    for (let f = 0; f < 7; f++) {
      const a = (f / 7) * Math.PI * 2;
      const frond = new THREE.ConeGeometry(0.75, 3.8, 4);
      frond.scale(1, 1, 0.28);
      frond.rotateX(Math.PI / 2.6);
      frond.translate(0, 8.3, 1.8);
      frond.rotateY(a);
      fronds.push(frond);
    }
    const crownGeo = mergeGeometries(fronds, false);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6d523d, roughness: 0.92 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2c6e31, roughness: 0.82 });

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, palmPositions.length);
    const crowns = new THREE.InstancedMesh(crownGeo, leafMat, palmPositions.length);
    const dummy = new THREE.Object3D();
    palmPositions.forEach((p, idx) => {
      dummy.position.set(p.x, getHeight(p.x, p.z), p.z);
      dummy.rotation.y = idx * 0.7;
      dummy.scale.setScalar(0.85 + (idx % 4) * 0.12);
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);
      crowns.setMatrixAt(idx, dummy.matrix);
    });
    trunks.castShadow = true;
    crowns.castShadow = true;
    group.add(trunks, crowns);
  }

  // Dense Organic Multi-Cluster Park Trees sampled inside all park polygons
  const treePositions = [];
  for (const pk of cityData.parks) {
    if (!pk.pts || pk.pts.length < 4) continue;
    const isPlaza = pk.kind === 'square' || (pk.name && pk.name.toLowerCase().includes('praza'));
    if (isPlaza) continue;

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const [px, pz] of pk.pts) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }

    const step = 18;
    let addedForPark = 0;
    for (let x = minX + 6; x < maxX - 6 && addedForPark < 24; x += step) {
      for (let z = minZ + 6; z < maxZ - 6 && addedForPark < 24; z += step) {
        if (pointInPoly(x, z, pk.pts)) {
          treePositions.push({ x, z });
          addedForPark++;
        }
      }
    }
    if (addedForPark === 0) {
      const cx = pk.pts.reduce((s, p) => s + p[0], 0) / pk.pts.length;
      const cz = pk.pts.reduce((s, p) => s + p[1], 0) / pk.pts.length;
      treePositions.push({ x: cx, z: cz });
    }
  }

  const limitedTrees = treePositions.slice(0, 1200);
  if (limitedTrees.length > 0) {
    const tTrunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 3.6, 6);
    tTrunkGeo.translate(0, 1.8, 0);

    // Multi-cluster organic canopy
    const c1 = new THREE.IcosahedronGeometry(2.2, 1);
    c1.translate(0, 4.8, 0);
    const c2 = new THREE.IcosahedronGeometry(1.7, 1);
    c2.translate(1.2, 4.2, 0.7);
    const c3 = new THREE.IcosahedronGeometry(1.6, 1);
    c3.translate(-1.1, 4.3, -0.6);
    const c4 = new THREE.IcosahedronGeometry(1.5, 1);
    c4.translate(0.3, 5.6, -0.5);
    const tCrownGeo = mergeGeometries([c1, c2, c3, c4], false);

    const tTrunkMat = new THREE.MeshStandardMaterial({ color: 0x59402e, roughness: 0.92 });
    const tLeafMat = new THREE.MeshStandardMaterial({ color: 0x326b35, roughness: 0.86 });

    const trunks = new THREE.InstancedMesh(tTrunkGeo, tTrunkMat, limitedTrees.length);
    const crowns = new THREE.InstancedMesh(tCrownGeo, tLeafMat, limitedTrees.length);
    const dummy = new THREE.Object3D();
    limitedTrees.forEach((p, idx) => {
      dummy.position.set(p.x, getHeight(p.x, p.z), p.z);
      dummy.rotation.y = idx * 1.1;
      dummy.scale.setScalar(0.8 + (idx % 5) * 0.14);
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);
      crowns.setMatrixAt(idx, dummy.matrix);
    });
    trunks.castShadow = true;
    crowns.castShadow = true;
    group.add(trunks, crowns);
  }

  return { group, bulbMat, trafficSegments };
}
