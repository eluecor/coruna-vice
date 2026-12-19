import * as THREE from 'three';

/**
 * Builds the A Coruña Phase 1 landmass, beaches (Riazor & Orzán),
 * harbor piers, parks, and granite plazas from real OSM geometry.
 */
export function createTerrain(cityData, textures, getHeight = () => 0) {
  const group = new THREE.Group();

  // 1. Rasterize a fast 2D land mask from all urban features (roads, buildings, parks)
  // Bounding box in meters (Phase 1 + 2 + 3): x in [-3900, 1200], z in [-2200, 2900]
  const minX = -3900, maxX = 1200;
  const minZ = -2200, maxZ = 2900;
  const cols = 300;
  const rows = 300;
  const cellW = (maxX - minX) / cols;
  const cellH = (maxZ - minZ) / rows;
  const landGrid = new Float32Array(cols * rows);

  const markPoint = (x, z, radiusCells = 2, val = 1.0) => {
    const cx = Math.floor((x - minX) / cellW);
    const cz = Math.floor((z - minZ) / cellH);
    for (let dz = -radiusCells; dz <= radiusCells; dz++) {
      for (let dx = -radiusCells; dx <= radiusCells; dx++) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx >= 0 && nx < cols && nz >= 0 && nz < rows) {
          const d = Math.hypot(dx, dz);
          if (d <= radiusCells) {
            const idx = nz * cols + nx;
            if (val > landGrid[idx]) landGrid[idx] = val;
          }
        }
      }
    }
  };

  for (const r of cityData.roads) {
    for (let i = 0; i < r.pts.length; i++) {
      markPoint(r.pts[i][0], r.pts[i][1], 2, 1.0);
      if (i > 0) {
        const mx = (r.pts[i][0] + r.pts[i - 1][0]) * 0.5;
        const mz = (r.pts[i][1] + r.pts[i - 1][1]) * 0.5;
        markPoint(mx, mz, 2, 1.0);
      }
    }
  }

  for (const b of cityData.buildings) {
    for (const p of b.pts) {
      markPoint(p[0], p[1], 2, 1.0);
    }
  }

  for (const pk of cityData.parks) {
    for (const p of pk.pts) {
      markPoint(p[0], p[1], 2, 1.0);
    }
  }

  // Also mark beaches in the landGrid so you can walk/drive on beaches
  // (piers are NOT expanded into landGrid so the inner harbor basin remains open water!)
  for (const beach of cityData.beaches) {
    for (const p of beach.pts) markPoint(p[0], p[1], 2, 1.0);
  }

  // Sculpt the real Torre de Hércules / Punta Herminia headland (preserving the Playa de As Lapas cove!)
  for (let pz = -1820; pz <= -1220; pz += 24) {
    for (let px = -1170; px <= -380; px += 24) {
      // 1) Main Monte Alto -> Campos de la Torre -> Aquarium neck
      const inNeck = (px >= -1140 && px <= -410 && pz >= -1400 && pz <= -1220);
      // 2) Torre de Hércules rocky headland
      const tdx = (px + 860) / 145;
      const tdz = (pz + 1680) / 135;
      const inTorre = tdx * tdx + tdz * tdz <= 1.0;
      // 3) Punta Herminia eastern ridge (connects Torre headland back to Campos / Menhires!)
      const hdx = (px + 610) / 210;
      const hdz = (pz + 1600) / 135;
      const inPuntaHerminia = hdx * hdx + hdz * hdz <= 1.0;
      // 4) Carve out Playa de As Lapas cove so water & golden sand curve back into the bay!
      const adx = (px + 860) / 95;
      const adz = (pz + 1480) / 95;
      const inAsLapasCove = adx * adx + adz * adz <= 1.0;
      if ((inNeck || inTorre || inPuntaHerminia) && !inAsLapasCove) {
        markPoint(px, pz, 2, 1.0);
      }
    }
  }

  // Smooth the grid slightly for natural coastline edges
  const smoothed = new Float32Array(cols * rows);
  for (let z = 0; z < rows; z++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0;
      let count = 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, nz = z + dz;
          if (nx >= 0 && nx < cols && nz >= 0 && nz < rows) {
            sum += landGrid[nz * cols + nx];
            count++;
          }
        }
      }
      smoothed[z * cols + x] = sum / count;
    }
  }

  // Create terrain mesh over the bounding box
  const width = maxX - minX;
  const depth = maxZ - minZ;
  const geo = new THREE.PlaneGeometry(width, depth, cols - 1, rows - 1);
  geo.rotateX(-Math.PI / 2);
  geo.translate((minX + maxX) * 0.5, 0, (minZ + maxZ) * 0.5);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);
    const gx = Math.min(cols - 1, Math.max(0, Math.round((vx - minX) / cellW)));
    const gz = Math.min(rows - 1, Math.max(0, Math.round((vz - minZ) / cellH)));
    const mask = smoothed[gz * cols + gx];

    // Carve out Playa de As Lapas cove right below Torre de Hércules so the beach meets the Atlantic
    const lapasDx = (vx + 860) / 98;
    const lapasDz = (vz + 1480) / 98;
    const inAsLapasWater = lapasDx * lapasDx + lapasDz * lapasDz <= 1.0;
    // Excavate inner harbor water basin to -5.5m ONLY where there are no roads/buildings (mask < 0.78)
    const inOpenDarsena = vx >= -265 && vx <= 480 && vz >= 180 && vz <= 540 && mask < 0.78;
    let y;
    if (inOpenDarsena || inAsLapasWater) {
      y = -5.5;
    } else if (mask >= 0.45) {
      y = getHeight(vx, vz);
    } else {
      y = -5.5 + mask * 5.0;
    }
    pos.setY(i, y);
  }
  geo.computeVertexNormals();

  const landMat = new THREE.MeshStandardMaterial({
    map: textures.granite,
    color: 0x9b9890,
    roughness: 0.9,
    metalness: 0.05,
  });
  const landMesh = new THREE.Mesh(geo, landMat);
  landMesh.receiveShadow = true;
  group.add(landMesh);

  // 2. Golden Sand Beaches (Riazor, Orzán, Matadero, As Lapas, San Amaro, Adormideras)
  const sandMat = new THREE.MeshStandardMaterial({
    map: textures.sand,
    color: 0xffffff,
    roughness: 0.94,
    metalness: 0.0,
  });

  for (const beach of cityData.beaches) {
    if (beach.pts.length < 3) continue;
    const shape = new THREE.Shape();
    shape.moveTo(beach.pts[0][0], -beach.pts[0][1]);
    for (let i = 1; i < beach.pts.length; i++) {
      shape.lineTo(beach.pts[i][0], -beach.pts[i][1]);
    }
    const bGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.95, bevelEnabled: false });
    bGeo.rotateX(-Math.PI / 2);
    const bPos = bGeo.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const bx = bPos.getX(i), bz = bPos.getZ(i);
      bPos.setY(i, bPos.getY(i) + Math.min(0.65, getHeight(bx, bz) * 0.45));
    }
    bGeo.computeVertexNormals();
    const bMesh = new THREE.Mesh(bGeo, sandMat);
    bMesh.position.y = -0.30;
    bMesh.receiveShadow = true;
    group.add(bMesh);
  }

  // 2b. Paseo Marítimo Seawall, White Stone Balustrade, Coraza del Orzán & Beach Accesses
  const seawallMat = new THREE.MeshStandardMaterial({
    map: textures.sidewalk,
    color: 0xc8c2b6,
    roughness: 0.82,
  });
  const balustradeMat = new THREE.MeshStandardMaterial({
    color: 0xe9e6de,
    roughness: 0.72,
  });
  const woodBoardwalkMat = new THREE.MeshStandardMaterial({
    color: 0x8b6848,
    roughness: 0.88,
  });

  // Curved Paseo Marítimo promenade seawall & balustrade along Riazor + Orzán + Matadero
  // Aligned directly to the seaward shoulder of the OSM Paseo Marítimo roadway
  const paseoCurvePts = [
    [-1720, 22], [-1610, 82], [-1535, 146], [-1318, 276], [-1202, 268], // Riazor
    [-985, 180],                                                          // Coraza del Orzán
    [-782, 56], [-680, -90], [-625, -265], [-614, -466],                  // Orzán -> Matadero
  ];
  for (let i = 0; i < paseoCurvePts.length - 1; i++) {
    const [x1, z1] = paseoCurvePts[i];
    const [x2, z2] = paseoCurvePts[i + 1];
    const len = Math.hypot(x2 - x1, z2 - z1);
    const angle = -Math.atan2(z2 - z1, x2 - x1);
    const mx = (x1 + x2) * 0.5;
    const mz = (z1 + z2) * 0.5;

    const y1 = getHeight(x1, z1);
    const y2 = getHeight(x2, z2);
    const my = (y1 + y2) * 0.5;
    const pitch = Math.atan2(y2 - y1, len);

    // Granite seawall retaining wall
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len + 1, 1.8, 3.2), seawallMat);
    wall.position.set(mx, my - 0.1, mz);
    wall.rotation.order = 'YXZ';
    wall.rotation.y = angle;
    wall.rotation.z = pitch;
    wall.receiveShadow = true;
    group.add(wall);

    // Iconic white stone balustrade along the beach edge
    const rail = new THREE.Mesh(new THREE.BoxGeometry(len + 0.5, 0.85, 0.42), balustradeMat);
    rail.position.set(mx, my + 1.15, mz);
    rail.rotation.order = 'YXZ';
    rail.rotation.y = angle;
    rail.rotation.z = pitch;
    rail.castShadow = true;
    group.add(rail);
  }

  // Beach Access Stairways, Ramps & Wooden Boardwalks (Llegadas a las playas)
  // Placed right on the promenade-to-sand transition
  const beachAccesses = [
    { x: -1535, z: 146, rot: 0.55 },   // Riazor Oeste (Esclavas)
    { x: -1318, z: 276, rot: -0.05 },  // Riazor Centro
    { x: -1140, z: 240, rot: -0.35 },  // Riazor Este
    { x: -840, z: 95, rot: -0.62 },    // Orzán Oeste
    { x: -725, z: -20, rot: -0.85 },   // Orzán Centro
    { x: -620, z: -455, rot: -1.25 },  // Matadero
    { x: -825, z: -1420, rot: 0.35 },  // As Lapas
    { x: -55, z: -1210, rot: -0.25 },  // San Amaro
    { x: 165, z: -1435, rot: 0.4 },    // Adormideras
  ];

  for (const acc of beachAccesses) {
    const accGroup = new THREE.Group();
    accGroup.position.set(acc.x, getHeight(acc.x, acc.z), acc.z);
    accGroup.rotation.y = acc.rot;

    // 4 Stepped granite stairs descending from promenade to sand
    for (let s = 0; s < 4; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(9, 0.35, 2.0), seawallMat);
      step.position.set(0, 0.65 - s * 0.2, -s * 1.8);
      step.receiveShadow = true;
      accGroup.add(step);
    }

    // Wooden beach access boardwalk extending onto the sand
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.14, 18), woodBoardwalkMat);
    board.position.set(0, 0.35, -14);
    board.receiveShadow = true;
    accGroup.add(board);

    // Lifeguard / beach hut
    const hut = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.5, 2.8), balustradeMat);
    hut.position.set(4.5, 1.25, -5);
    hut.castShadow = true;
    accGroup.add(hut);

    group.add(accGroup);
  }

  // 3. Harbor Piers & Breakwaters (Dársena de La Marina, Muelle de Trasatlánticos)
  // Built from -5.5m seabed up to +2.8m quay deck with crisp vertical quay walls (cantiles)
  const pierMat = new THREE.MeshStandardMaterial({
    map: textures.sidewalk,
    color: 0x8b8f96,
    roughness: 0.82,
    metalness: 0.08,
  });
  const quayWallMat = new THREE.MeshStandardMaterial({
    color: 0x4c5158, // Darker wet concrete/granite vertical quay wall
    roughness: 0.72,
    metalness: 0.12,
  });
  const copingMat = new THREE.MeshStandardMaterial({
    color: 0xc8c3b8, // Crisp granite coping cap along quay edge
    roughness: 0.75,
  });

  for (const pier of cityData.piers) {
    if (pier.pts.length < 2) continue;
    const isClosed =
      pier.pts.length >= 4 &&
      Math.hypot(pier.pts[0][0] - pier.pts[pier.pts.length - 1][0], pier.pts[0][1] - pier.pts[pier.pts.length - 1][1]) < 4;

    if (isClosed) {
      const shape = new THREE.Shape();
      shape.moveTo(pier.pts[0][0], -pier.pts[0][1]);
      for (let i = 1; i < pier.pts.length; i++) {
        shape.lineTo(pier.pts[i][0], -pier.pts[i][1]);
      }
      // Deep vertical quay wall (-5.5m to +2.6m)
      const pGeo = new THREE.ExtrudeGeometry(shape, { depth: 8.1, bevelEnabled: false });
      pGeo.rotateX(-Math.PI / 2);
      const pMesh = new THREE.Mesh(pGeo, [pierMat, quayWallMat]);
      pMesh.position.y = -5.5;
      pMesh.receiveShadow = true;
      pMesh.castShadow = true;
      group.add(pMesh);

      // Granite coping cap rim around quay perimeter (cantil visible)
      for (let i = 0; i < pier.pts.length - 1; i++) {
        const [x1, z1] = pier.pts[i];
        const [x2, z2] = pier.pts[i + 1];
        const len = Math.hypot(x2 - x1, z2 - z1);
        if (len < 1.0) continue;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.35, 0.9), copingMat);
        cap.position.set((x1 + x2) * 0.5, 2.75, (z1 + z2) * 0.5);
        cap.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
        group.add(cap);
      }
    } else {
      // Calculate total polyline length & extent: ONLY the massive Dique de Abrigo breakwater gets heavy concrete walls!
      let totalPierLen = 0;
      let maxPierX = -Infinity;
      for (let i = 0; i < pier.pts.length - 1; i++) {
        totalPierLen += Math.hypot(pier.pts[i + 1][0] - pier.pts[i][0], pier.pts[i + 1][1] - pier.pts[i][1]);
        maxPierX = Math.max(maxPierX, pier.pts[i][0], pier.pts[i + 1][0]);
      }
      const isHeavyBreakwater = totalPierLen > 220 && maxPierX > 850;

      if (!isHeavyBreakwater) {
        const fingerMat = new THREE.MeshStandardMaterial({ color: 0xb99d79, roughness: 0.78 }); // Warm timber/composite deck
        const walkwayMat = new THREE.MeshStandardMaterial({ color: 0xd0d4da, roughness: 0.68 }); // Light aluminum/timber spine
        const pileMat = new THREE.MeshStandardMaterial({ color: 0x5c6670, roughness: 0.45, metalness: 0.7 });
        for (let i = 0; i < pier.pts.length - 1; i++) {
          const [x1, z1] = pier.pts[i];
          const [x2, z2] = pier.pts[i + 1];
          const len = Math.hypot(x2 - x1, z2 - z1);
          if (len < 0.5) continue;
          const ang = -Math.atan2(z2 - z1, x2 - x1);
          const isMainWalk = len >= 22;
          const deckW = isMainWalk ? 2.1 : 1.15;
          const deck = new THREE.Mesh(
            new THREE.BoxGeometry(len, isMainWalk ? 0.36 : 0.28, deckW),
            isMainWalk ? walkwayMat : fingerMat
          );
          deck.position.set((x1 + x2) * 0.5, 0.22, (z1 + z2) * 0.5);
          deck.rotation.y = ang;
          deck.receiveShadow = true;
          group.add(deck);
          // Slender galvanized steel guide piling at tip (and midpoint on longer walkways)
          const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 7.2, 6), pileMat);
          pile.position.set(x2, -2.0, z2);
          group.add(pile);
          if (isMainWalk && i % 2 === 0) {
            const mp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 7.2, 6), pileMat);
            mp.position.set((x1 + x2) * 0.5, -2.0, (z1 + z2) * 0.5);
            group.add(mp);
          }
        }
      } else {
        for (let i = 0; i < pier.pts.length - 1; i++) {
          const [x1, z1] = pier.pts[i];
          const [x2, z2] = pier.pts[i + 1];
          const len = Math.hypot(x2 - x1, z2 - z1);
          if (len < 0.5) continue;
          const pGeo = new THREE.BoxGeometry(len, 8.1, 7.5);
          const pMesh = new THREE.Mesh(pGeo, quayWallMat);
          pMesh.position.set((x1 + x2) * 0.5, -1.45, (z1 + z2) * 0.5);
          pMesh.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
          pMesh.receiveShadow = true;
          pMesh.castShadow = true;
          group.add(pMesh);

          const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.35, 7.9), copingMat);
          cap.position.set((x1 + x2) * 0.5, 2.72, (z1 + z2) * 0.5);
          cap.rotation.y = pMesh.rotation.y;
          group.add(cap);
        }
      }
    }
  }

  // 4. Parks, Gardens & Plazas (Jardines de Méndez Núñez, San Carlos, María Pita, Pontevedra)
  const grassMat = new THREE.MeshStandardMaterial({
    map: textures.grass,
    color: 0xffffff,
    roughness: 0.94,
  });
  const plazaMat = new THREE.MeshStandardMaterial({
    map: textures.granite,
    color: 0xd0ccc4,
    roughness: 0.8,
  });
  const hedgeMat = new THREE.MeshStandardMaterial({
    color: 0x264f27,
    roughness: 0.9,
  });

  for (const pk of cityData.parks) {
    if (pk.pts.length < 4) continue;
    const shape = new THREE.Shape();
    shape.moveTo(pk.pts[0][0], -pk.pts[0][1]);
    for (let i = 1; i < pk.pts.length; i++) {
      shape.lineTo(pk.pts[i][0], -pk.pts[i][1]);
    }
    const isPlaza = pk.kind === 'square' || (pk.name && pk.name.toLowerCase().includes('praza'));
    const pkGeo = new THREE.ShapeGeometry(shape);
    pkGeo.rotateX(-Math.PI / 2);
    const pkPos = pkGeo.attributes.position;
    for (let i = 0; i < pkPos.count; i++) {
      pkPos.setY(i, getHeight(pkPos.getX(i), pkPos.getZ(i)) + 0.08);
    }
    pkGeo.computeVertexNormals();
    const pkMesh = new THREE.Mesh(pkGeo, isPlaza ? plazaMat : grassMat);
    pkMesh.receiveShadow = true;
    group.add(pkMesh);

    // Add low boxwood hedge border around garden lawns
    if (!isPlaza && pk.pts.length <= 24) {
      for (let i = 0; i < pk.pts.length - 1; i++) {
        const [x1, z1] = pk.pts[i];
        const [x2, z2] = pk.pts[i + 1];
        const len = Math.hypot(x2 - x1, z2 - z1);
        if (len < 6 || len > 140) continue;
        const hy = (getHeight(x1, z1) + getHeight(x2, z2)) * 0.5;
        const hedge = new THREE.Mesh(new THREE.BoxGeometry(len, 0.55, 0.65), hedgeMat);
        hedge.position.set((x1 + x2) * 0.5, hy + 0.3, (z1 + z2) * 0.5);
        hedge.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
        hedge.castShadow = true;
        group.add(hedge);
      }
    }
  }

  // Ornamental Park Fountains & Albero Walkways (Méndez Núñez, Azcárraga, San Carlos)
  const fountainWaterMat = new THREE.MeshStandardMaterial({
    color: 0x2a8fb8,
    roughness: 0.08,
    metalness: 0.65,
  });
  const fountainStoneMat = new THREE.MeshStandardMaterial({
    map: textures.sidewalk,
    color: 0xd4cfc5,
    roughness: 0.78,
  });
  for (const [fx, fz, rad] of [
    [-535, 405, 8.5],  // Jardines de Méndez Núñez fountain/pond
    [225, 35, 5.2],    // Plaza de Azcárraga fountain
    [415, 75, 4.8],    // Jardín de San Carlos centerpiece
  ]) {
    const fy = getHeight(fx, fz);
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad + 0.6, 0.75, 20), fountainStoneMat);
    basin.position.set(fx, fy + 0.4, fz);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(rad - 0.5, rad - 0.5, 0.8, 20), fountainWaterMat);
    water.position.set(fx, fy + 0.42, fz);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.9, 2.4, 10), fountainStoneMat);
    spire.position.set(fx, fy + 1.4, fz);
    group.add(basin, water, spire);
  }

  function isLand(x, z) {
    const gx = Math.round((x - minX) / cellW);
    const gz = Math.round((z - minZ) / cellH);
    if (gx < 0 || gx >= cols || gz < 0 || gz >= rows) return false;
    return smoothed[gz * cols + gx] >= 0.58;
  }

  return { group, isLand };
}
