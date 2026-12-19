import * as THREE from 'three';

/**
 * Builds a curved boat hull using cross-section lofting (sharp bow -> flared midship -> transom stern).
 */
function buildHullGeometry(length, beam, depth) {
  const halfL = length * 0.5;
  const halfB = beam * 0.5;

  // 5 cross-sections from stern (-halfL) to bow (+halfL)
  const sections = [
    { z: -halfL, pts: [[-halfB * 0.72, depth * 0.85], [-halfB * 0.55, 0.05], [0, 0], [halfB * 0.55, 0.05], [halfB * 0.72, depth * 0.85]] },
    { z: -halfL * 0.4, pts: [[-halfB * 0.96, depth * 0.88], [-halfB * 0.72, 0.08], [0, -0.1], [halfB * 0.72, 0.08], [halfB * 0.96, depth * 0.88]] },
    { z: 0, pts: [[-halfB, depth * 0.92], [-halfB * 0.75, 0.05], [0, -0.15], [halfB * 0.75, 0.05], [halfB, depth * 0.92]] },
    { z: halfL * 0.55, pts: [[-halfB * 0.68, depth * 0.98], [-halfB * 0.42, 0.12], [0, -0.05], [halfB * 0.42, 0.12], [halfB * 0.68, depth * 0.98]] },
    { z: halfL, pts: [[-0.04, depth * 1.15], [-0.02, 0.35], [0, 0.15], [0.02, 0.35], [0.04, depth * 1.15]] },
  ];

  const rows = sections.length;
  const cols = 5;
  const pos = [];
  const idx = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      pos.push(sections[r].pts[c][0], sections[r].pts[c][1], sections[r].z);
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const d = (r + 1) * cols + c;
      const e = d + 1;
      idx.push(a, d, b, b, d, e);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function createSailboat(hullColor = 0xf4f6f8, stripeColor = 0x1e60b8) {
  const boat = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: hullColor, roughness: 0.25, metalness: 0.15, side: THREE.DoubleSide });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0xc29b68, roughness: 0.85 }); // Teak deck
  const cabinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const sailMat = new THREE.MeshStandardMaterial({ color: 0xfbfaf6, roughness: 0.65, side: THREE.DoubleSide });
  const mastMat = new THREE.MeshStandardMaterial({ color: 0xd0d6df, roughness: 0.3, metalness: 0.8 });

  const hull = new THREE.Mesh(buildHullGeometry(11.5, 3.4, 1.35), hullMat);
  hull.castShadow = true;
  boat.add(hull);

  // Teak deck & coachroof cabin
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 8.8), deckMat);
  deck.position.set(0, 1.15, -0.4);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.55, 3.6), cabinMat);
  cabin.position.set(0, 1.45, 0.4);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.15, 7.6), new THREE.MeshStandardMaterial({ color: stripeColor }));
  stripe.position.set(0, 0.85, -0.5);
  boat.add(deck, cabin, stripe);

  // Aluminum Mast, Boom, Mainsail & Jib
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 11.5, 8), mastMat);
  mast.position.set(0, 6.8, 0.6);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.6, 6), mastMat);
  boom.rotation.x = Math.PI / 2;
  boom.position.set(0, 2.4, -1.7);
  boat.add(mast, boom);

  // Triangular Mainsail & Jib
  const mainShape = new THREE.Shape();
  mainShape.moveTo(0, 0);
  mainShape.lineTo(4.4, 0);
  mainShape.lineTo(0, 9.6);
  mainShape.closePath();
  const mainGeo = new THREE.ShapeGeometry(mainShape);
  mainGeo.rotateY(Math.PI / 2);
  const mainSail = new THREE.Mesh(mainGeo, sailMat);
  mainSail.position.set(0.05, 2.45, 0.55);
  mainSail.rotation.y = 0.08;
  mainSail.castShadow = true;

  const jibShape = new THREE.Shape();
  jibShape.moveTo(0, 0);
  jibShape.lineTo(3.4, 0);
  jibShape.lineTo(0, 8.2);
  jibShape.closePath();
  const jibGeo = new THREE.ShapeGeometry(jibShape);
  jibGeo.rotateY(-Math.PI / 2);
  const jib = new THREE.Mesh(jibGeo, sailMat);
  jib.position.set(-0.05, 2.2, 0.8);
  jib.rotation.y = -0.1;

  boat.add(mainSail, jib);
  return boat;
}

function createFishingTrawler() {
  const ship = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x1a3a5c, roughness: 0.6, side: THREE.DoubleSide });
  const redKeelMat = new THREE.MeshStandardMaterial({ color: 0xa62626, roughness: 0.65 });
  const cabinMat = new THREE.MeshStandardMaterial({ color: 0xf4f5f7, roughness: 0.45 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x162838, roughness: 0.15, metalness: 0.8 });

  const hull = new THREE.Mesh(buildHullGeometry(18, 5.4, 2.4), hullMat);
  hull.castShadow = true;
  const keel = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.8, 15), redKeelMat);
  keel.position.y = 0.3;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.2, 14.5), new THREE.MeshStandardMaterial({ color: 0x5c6670 }));
  deck.position.y = 2.1;

  // Bridge / Wheelhouse
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.2, 4.4), cabinMat);
  bridge.position.set(0, 3.8, 1.8);
  bridge.castShadow = true;
  const windows = new THREE.Mesh(new THREE.BoxGeometry(3.9, 1.0, 4.5), glassMat);
  windows.position.set(0, 4.5, 1.8);
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 2.4, 10), redKeelMat);
  funnel.position.set(0, 5.8, 0.6);

  // Stern A-Frame Gantry
  const gantry = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 6, 10, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8b95a1 }));
  gantry.position.set(0, 2.2, -6.2);

  ship.add(hull, keel, deck, bridge, windows, funnel, gantry);
  return ship;
}

function createCruiseShip(nightEmissives) {
  const ship = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 0.32 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x102845, roughness: 0.4, side: THREE.DoubleSide });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x1f364d,
    emissive: 0xffd27d,
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.75,
  });
  nightEmissives.push(glassMat);

  // 135m Cruise Ship Hull
  const hull = new THREE.Mesh(buildHullGeometry(135, 21, 9.5), navyMat);
  hull.castShadow = true;
  ship.add(hull);

  // 6 Stepped Superstructure Decks with Illuminated Cabin Windows
  for (let d = 0; d < 6; d++) {
    const len = 104 - d * 11;
    const w = 18.5 - d * 1.1;
    const y = 10.6 + d * 2.8;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 2.6, len), whiteMat);
    deck.position.set(0, y, -3 - d * 1.8);
    deck.castShadow = true;
    const winBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 1.1, len - 4), glassMat);
    winBand.position.copy(deck.position);
    ship.add(deck, winBand);
  }

  // Panoramic Bridge Wing
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(25, 2.4, 7), whiteMat);
  bridge.position.set(0, 21.5, 36);
  ship.add(bridge);

  // Top Deck Funnel & Pool
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.8, 9, 12), new THREE.MeshStandardMaterial({ color: 0xd62839, roughness: 0.4 }));
  funnel.position.set(0, 29, -20);
  const pool = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 14), new THREE.MeshStandardMaterial({ color: 0x00c8ff, emissive: 0x0088cc, emissiveIntensity: 0.4 }));
  pool.position.set(0, 26.2, 4);
  ship.add(funnel, pool);

  // Orange Lifeboats along sides
  const lifeboatMat = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.45 });
  for (let i = -3; i <= 3; i++) {
    for (const sx of [-9.8, 9.8]) {
      const lb = new THREE.Mesh(new THREE.CapsuleGeometry(0.9, 3.4, 4, 8), lifeboatMat);
      lb.rotation.x = Math.PI / 2;
      lb.position.set(sx, 11.2, i * 11 - 4);
      ship.add(lb);
    }
  }

  return ship;
}

/**
 * Populates A Coruña's harbor (Dársena de La Marina & Muelle de Trasatlánticos)
 * with realistic sailboats, Galician fishing trawlers, and a moored cruise ship.
 */
export function createHarborFleet(scene) {
  const group = new THREE.Group();
  const nightEmissives = [];
  const vessels = [];

  // 1. Iconic Cruise Ship moored at Muelle de Trasatlánticos (-85, 445)
  const cruise = createCruiseShip(nightEmissives);
  cruise.position.set(-85, -0.35, 445);
  cruise.rotation.y = 1.25;
  cruise.userData = { moored: true, baseY: -0.35, phase: 0 };
  group.add(cruise);
  vessels.push(cruise);

  // 2. Moored Sailboats in Dársena de La Marina (-235.. -130, 185..245)
  const sailColors = [0xf4f6f8, 0xe8edf2, 0x1e3c64, 0xf2e9dc];
  for (let i = 0; i < 8; i++) {
    const sb = createSailboat(sailColors[i % sailColors.length], i % 2 === 0 ? 0x1e60b8 : 0xc82333);
    const mx = -230 + i * 15;
    const mz = 195 + (i % 2) * 26;
    sb.position.set(mx, -0.25, mz);
    sb.rotation.y = 0.35;
    sb.userData = { moored: true, baseY: -0.25, phase: i * 0.7 };
    group.add(sb);
    vessels.push(sb);
  }

  // 3. Sailing Yachts cruising the Bay of A Coruña
  for (let i = 0; i < 6; i++) {
    const sb = createSailboat(0xf8f9fa, 0x0088cc);
    const a = (i / 6) * Math.PI * 2;
    sb.userData = {
      moored: false,
      cx: 180 + Math.cos(a) * 180,
      cz: 490 + Math.sin(a) * 150,
      radius: 55 + (i % 3) * 35,
      speed: 0.08 + (i % 3) * 0.03,
      phase: i * 1.1,
    };
    group.add(sb);
    vessels.push(sb);
  }

  // 4. Galician Fishing Trawlers near San Diego / Muelle Pesquero
  for (let i = 0; i < 4; i++) {
    const tr = createFishingTrawler();
    tr.userData = {
      moored: false,
      cx: 80 + i * 85,
      cz: 650 + (i % 2) * 70,
      radius: 45 + i * 15,
      speed: 0.06,
      phase: i * 1.5,
    };
    group.add(tr);
    vessels.push(tr);
  }

  scene.add(group);

  function update(elapsed) {
    for (const v of vessels) {
      const d = v.userData;
      if (d.moored) {
        v.position.y = d.baseY + Math.sin(elapsed * 1.2 + d.phase) * 0.1;
        v.rotation.z = Math.sin(elapsed * 0.9 + d.phase) * 0.025;
        v.rotation.x = Math.cos(elapsed * 0.7 + d.phase) * 0.012;
      } else {
        const t = elapsed * d.speed + d.phase;
        const bx = d.cx + Math.cos(t) * d.radius;
        const bz = d.cz + Math.sin(t) * d.radius;
        v.position.set(bx, -0.25 + Math.sin(elapsed * 1.5 + d.phase) * 0.14, bz);
        v.rotation.y = -t;
        v.rotation.z = Math.sin(elapsed * 1.1 + d.phase) * 0.04;
      }
    }
  }

  return { group, nightEmissives, update };
}
