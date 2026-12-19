import * as THREE from 'three';
import { createArchedWall, createRibbedDome, createBalustrade, createMansardRoof } from './LandmarkHelpers.js';

export const LANDMARK_LOCATIONS = {
  'maria-pita': { label: 'Plaza de María Pita', x: 0, z: 22, yaw: 0 },
  'puerta-real': { label: 'Puerta Real', x: 11.7, z: 108, yaw: 0 },
  'la-marina': { label: 'Galerías de La Marina', x: -135, z: 122, yaw: -0.15 },
  'autoridad-portuaria': { label: 'Autoridad Portuaria', x: -215, z: 198, yaw: -0.68 },
  'teatro-rosalia': { label: 'Teatro Rosalía de Castro', x: -214, z: 112, yaw: 0.0 },
  'teatro-colon': { label: 'Teatro Colón', x: -308, z: 262, yaw: -0.65 },
  'casa-paredes': { label: 'Casa Paredes (Cantones)', x: -336, z: 185, yaw: 0.1 },
  'palexco': { label: 'PALEXCO (Muelle)', x: -192, z: 335, yaw: 1.3 },
  'cantones-village': { label: 'Centro de Ocio (Cantones Village)', x: -348, z: 252, yaw: 0 },
  'club-nautico': { label: 'Real Club Náutico', x: -75, z: 302, yaw: 0.9 },
  'control-maritimo': { label: 'Torre de Control Marítimo', x: 705, z: 365, yaw: -0.9 },
  'correos': { label: 'Edificio de Correos (Marina)', x: -270, z: 228, yaw: -0.78 },
  'subdelegacion': { label: 'Subdelegación del Gobierno', x: -372, z: 185, yaw: -0.1 },
  'cuartel-atocha': { label: 'Cuartel de Atocha (Militar)', x: 215, z: -220, yaw: 0 },
  'maestranza': { label: 'Edificio de La Maestranza', x: 469, z: -18, yaw: 0 },
  'museo-militar': { label: 'Museo Histórico Militar', x: 464, z: 232, yaw: 0 },
  'hospital-militar': { label: 'Hospital Militar (Abente y Lago)', x: 513, z: 274, yaw: 0 },
  'hotel-finisterre': { label: 'Hotel Finisterre & La Solana', x: 350, z: 345, yaw: 0.6 },
  'san-anton': { label: 'Castillo de San Antón', x: 502, z: 545, yaw: -1.5 },
  'obelisco': { label: 'Obelisco & Cantones', x: -420, z: 275, yaw: 0.4 },
  'riazor-playa': { label: 'Playa de Riazor & Paseo', x: -1310, z: 165, yaw: 0.1 },
  'orzan-coraza': { label: 'Playa del Orzán & Coraza', x: -910, z: -15, yaw: -0.4 },
  'matadero-playa': { label: 'Playa del Matadero', x: -640, z: -470, yaw: -0.8 },
  'as-lapas': { label: 'Playa de As Lapas', x: -835, z: -1395, yaw: 0.2 },
  'estadio-riazor': { label: 'Estadio de Riazor', x: -1585, z: 330, yaw: 1.57 },
  'domus': { label: 'Domus (Casa del Hombre)', x: -856, z: -670, yaw: 0.0 },
  'millennium': { label: 'Obelisco Millennium', x: -1855, z: 15, yaw: 1.2 },
  'torre-hercules': { label: 'Torre de Hércules', x: -859, z: -1590, yaw: 0 },
  'campos-torre': { label: 'Campos de la Torre & Golf', x: -510, z: -1265, yaw: 0.2 },
  'prision-provincial': { label: 'Antigua Prisión Provincial', x: -662, z: -1210, yaw: 0 },
  'punta-herminia': { label: 'Punta Herminia (Caracola)', x: -420, z: -1565, yaw: 0.8 },
  'calasanz': { label: 'Colegio Calasanz (Escolapios)', x: -2473, z: 985, yaw: 0 },
  'santa-maria-mar': { label: 'Colegio Santa María del Mar', x: 186, z: 2745, yaw: 0 },
  'aquarium': { label: 'Aquarium Finisterrae', x: -1065, z: -1385, yaw: 0.65 },
  'monte-alto': { label: 'Monte Alto', x: -320, z: -850, yaw: 0.2 },
  'san-amaro': { label: 'Adormideras & San Amaro', x: 85, z: -1240, yaw: -0.4 },
  'san-pedro': { label: 'Monte de San Pedro', x: -3020, z: -615, yaw: 0.7 },
  'los-rosales': { label: 'Los Rosales', x: -2520, z: -340, yaw: 0.3 },
  'santa-margarita': { label: 'Casa de las Ciencias (Sta. Margarita)', x: -1353, z: 1140, yaw: 0 },
  'plaza-lugo': { label: 'Mercado de Plaza de Lugo', x: -864, z: 575, yaw: 0 },
  'cuatro-caminos': { label: 'Cuatro Caminos / El Corte Inglés', x: -535, z: 1740, yaw: 0.2 },
  'cc-rosales': { label: 'C.C. Los Rosales', x: -2443, z: -225, yaw: 0 },
  'san-cristobal': { label: 'Estación de San Cristóbal', x: -1126, z: 1890, yaw: 0 },
  'santa-maria': { label: 'Colegiata de Santa María', x: 255, z: 25, yaw: -1.1 },
  'santiago': { label: 'Iglesia de Santiago', x: 148, z: 155, yaw: -1.2 },
  'san-jorge': { label: 'Iglesia de San Jorge', x: -58, z: -78, yaw: -1.26 },
  'san-agustin': { label: 'Mercado de San Agustín', x: -167, z: -92, yaw: 0 },
  'santo-domingo': { label: 'Convento de Santo Domingo', x: 407, z: 116, yaw: 0 },
  'san-carlos': { label: 'Jardín de San Carlos', x: 396, z: 256, yaw: 0 },
  'azcarraga': { label: 'Plaza de Azcárraga', x: 205, z: 35, yaw: -1.5 },
};

/**
 * Builds high-fidelity 3D architectural recreations of A Coruña's iconic landmarks.
 */
export function createLandmarks(textures, getHeight = () => 0) {
  const group = new THREE.Group();
  const nightEmissives = [];

  const graniteMat = new THREE.MeshStandardMaterial({
    map: textures.granite,
    color: 0xd0c8ba,
    roughness: 0.78,
  });
  const romanGraniteMat = new THREE.MeshStandardMaterial({
    map: textures.romanGranite,
    color: 0xc9bca6,
    roughness: 0.84,
  });
  const darkSlateMat = new THREE.MeshStandardMaterial({
    map: textures.domusSlate,
    color: 0x2a2f38,
    roughness: 0.58,
    metalness: 0.22,
  });
  const tileRoofMat = new THREE.MeshStandardMaterial({ color: 0x9b4b36, roughness: 0.85 });
  const copperDomeMat = new THREE.MeshStandardMaterial({
    color: 0x4b7768,
    roughness: 0.4,
    metalness: 0.48,
  });
  const mariaPitaDomeMat = new THREE.MeshStandardMaterial({
    color: 0x6e322e, // Characteristic reddish/garnet metallic zinc-ceramic domes
    roughness: 0.35,
    metalness: 0.55,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x89c4e1,
    roughness: 0.12,
    metalness: 0.88,
  });
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0x3b423c,
    roughness: 0.42,
    metalness: 0.78,
  });

  // 1. PALACIO MUNICIPAL & PLAZA DE MARÍA PITA (0, -72) — High-Fidelity Replica
  {
    const palacio = new THREE.Group();
    palacio.position.set(0, getHeight(0, -72), -72);

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.88 });
    const whiteStoneMat = new THREE.MeshStandardMaterial({ color: 0xf2eee6, roughness: 0.58 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.42, metalness: 0.8 });
    const palaceGraniteMat = new THREE.MeshStandardMaterial({
      map: textures.romanGranite,
      color: 0xe6e0d4, // Bright warm Galician granite ashlar
      roughness: 0.72,
    });
    const palaceGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1a2d40,
      emissive: 0xffcf82,
      emissiveIntensity: 0.14,
      roughness: 0.14,
      metalness: 0.65,
    });
    nightEmissives.push(palaceGlassMat);

    // Main recessed wing body
    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(64, 13.0, 20.4), palaceGraniteMat);
    upperBody.position.set(0, 11.7, -0.8);
    upperBody.castShadow = true;
    upperBody.receiveShadow = true;
    palacio.add(upperBody);

    // 5-Part Facade Hierarchy: Projecting Central Avant-Corps & 2 Corner Pavilions
    const centerPav = new THREE.Mesh(new THREE.BoxGeometry(16.6, 13.2, 1.8), palaceGraniteMat);
    centerPav.position.set(0, 11.8, 9.8);
    centerPav.castShadow = true;
    palacio.add(centerPav);
    for (const sx of [-26.5, 26.5]) {
      const sidePav = new THREE.Mesh(new THREE.BoxGeometry(11.0, 13.1, 1.4), palaceGraniteMat);
      sidePav.position.set(sx, 11.75, 9.6);
      sidePav.castShadow = true;
      palacio.add(sidePav);
    }

    // Authentic granite-paved interior gallery corridor behind the 15 arches (no black flat silhouette!)
    const arcadeFloor = new THREE.Mesh(new THREE.BoxGeometry(63.4, 0.28, 6.2), palaceGraniteMat);
    arcadeFloor.position.set(0, 0.14, 6.8);
    arcadeFloor.receiveShadow = true;
    palacio.add(arcadeFloor);

    const arcadeBackMat = new THREE.MeshStandardMaterial({
      map: textures.romanGranite,
      color: 0xbcb5a8, // Softly shaded interior granite wall
      roughness: 0.8,
    });
    const arcadeBack = new THREE.Mesh(new THREE.BoxGeometry(62.4, 5.2, 13.5), arcadeBackMat);
    arcadeBack.position.set(0, 2.6, -1.6);
    palacio.add(arcadeBack);

    // Tall recessed wooden portal doors / lobby bays + warm hanging lanterns inside every arch
    const doorWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.72 });
    const porticoLampMat = new THREE.MeshStandardMaterial({
      color: 0xfff0c8,
      emissive: 0xffc66d,
      emissiveIntensity: 1.15,
    });
    nightEmissives.push(porticoLampMat);

    for (let i = 0; i < 15; i++) {
      const ax = -32 + (i + 0.5) * (64 / 15);
      const isMainDoor = i >= 6 && i <= 8;
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(isMainDoor ? 2.4 : 1.75, isMainDoor ? 3.5 : 2.9, 0.28),
        isMainDoor ? doorWoodMat : palaceGlassMat
      );
      door.position.set(ax, isMainDoor ? 1.9 : 1.65, 5.25);
      palacio.add(door);

      // Hanging brass-and-glass lantern inside alternating bays
      if (i % 2 === 0 || isMainDoor) {
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.65, 6), ironMat);
        cord.position.set(ax, 4.55, 7.6);
        const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), porticoLampMat);
        globe.position.set(ax, 4.18, 7.6);
        palacio.add(cord, globe);
      }
    }

    // Central entrance granite steps spanning the 3 middle arches
    for (let s = 0; s < 2; s++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(13.2 + s * 0.8, 0.16, 1.0 + s * 0.55), whiteStoneMat);
      st.position.set(0, 0.22 - s * 0.12, 10.2 + s * 0.35);
      palacio.add(st);
    }

    // TRUE extruded 15 semicircular granite arches (soportales) with bases, capitals, archivolts & keystones
    const archedFront = createArchedWall(64, 5.5, 1.8, 15, 2.8, 3.0, palaceGraniteMat, whiteStoneMat);
    archedFront.position.set(0, 0, 9.2);
    palacio.add(archedFront);

    // Moulded horizontal stringcourse cornices
    for (const [cy, d] of [[5.55, 22.8], [10.2, 22.4], [14.7, 22.2], [18.3, 23.0]]) {
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(65.0, 0.45, d), whiteStoneMat);
      cornice.position.set(0, cy, -0.4);
      palacio.add(cornice);
    }

    // Paired engaged granite columns on central avant-corps
    for (const cx of [-7.4, -2.6, 2.6, 7.4]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 12.6, 12), whiteStoneMat);
      col.position.set(cx, 11.8, 10.75);
      col.castShadow = true;
      palacio.add(col);
    }

    // Framed windows with dark reflective glass, white cross-mullions, wrought-iron balconies & pediments
    for (let floor = 0; floor < 2; floor++) {
      const wy = 7.9 + floor * 4.4;
      for (let i = -7; i <= 7; i++) {
        const wx = i * 4.0;
        const isCenter = Math.abs(wx) <= 8.5;
        const isSidePav = Math.abs(wx) >= 21.5;
        const fz = isCenter ? 10.72 : isSidePav ? 10.32 : 9.48;

        const surround = new THREE.Mesh(new THREE.BoxGeometry(1.95, 2.9, 0.25), whiteStoneMat);
        surround.position.set(wx, wy, fz);
        const glass = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.35, 0.30), palaceGlassMat);
        glass.position.set(wx, wy, fz + 0.02);
        // Crisp white window mullions (cross)
        const mV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.35, 0.34), whiteStoneMat);
        mV.position.set(wx, wy, fz + 0.03);
        const mH = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 0.34), whiteStoneMat);
        mH.position.set(wx, wy + 0.35, fz + 0.03);
        palacio.add(surround, glass, mV, mH);

        // Wrought-iron balcony railing on lower piano nobile
        if (floor === 0) {
          const bRail = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.65, 0.45), ironMat);
          bRail.position.set(wx, wy - 1.05, fz + 0.25);
          palacio.add(bRail);
          // Triangular/curved pediment cap on piano nobile windows
          const ped = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.26, 0.48), whiteStoneMat);
          ped.position.set(wx, wy + 1.55, fz + 0.08);
          palacio.add(ped);
        }
      }
    }

    // Central balcony with real stone balustrade
    const balcony = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.45, 2.6), palaceGraniteMat);
    balcony.position.set(0, 5.7, 11.4);
    const balRail = createBalustrade(16.4, 1.05, whiteStoneMat, 1.1);
    balRail.position.set(0, 5.9, 12.5);
    palacio.add(balcony, balRail);

    // Roofline stone balustrade & 4 white provincial statues
    const roofBalL = createBalustrade(20, 1.05, whiteStoneMat, 1.15);
    roofBalL.position.set(-16, 18.5, 9.9);
    const roofBalR = createBalustrade(20, 1.05, whiteStoneMat, 1.15);
    roofBalR.position.set(16, 18.5, 9.9);
    palacio.add(roofBalL, roofBalR);
    for (const sx of [-16, -8.5, 8.5, 16]) {
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.65, 0.95), whiteStoneMat);
      ped.position.set(sx, 18.8, 10.1);
      const stat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 2.4, 10), whiteStoneMat);
      stat.position.set(sx, 20.3, 10.1);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 8, 8), whiteStoneMat);
      head.position.set(sx, 21.7, 10.1);
      palacio.add(ped, stat, head);
    }

    // Sloped slate mansard roof with dormer windows (buhardillas)
    const mansard = createMansardRoof(64.2, 20.5, 3.2, 2.4, darkSlateMat);
    mansard.position.set(0, 18.3, -0.5);
    palacio.add(mansard);
    for (const dx of [-20, -16, -12, 12, 16, 20]) {
      const dormer = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 1.6), whiteStoneMat);
      dormer.position.set(dx, 19.8, 8.6);
      const dWin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 1.68), palaceGlassMat);
      dWin.position.set(dx, 19.75, 8.62);
      const dCap = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.8, 4), darkSlateMat);
      dCap.rotation.y = Math.PI / 4;
      dCap.position.set(dx, 21.0, 8.6);
      palacio.add(dormer, dWin, dCap);
    }

    // Elaborate Central Clock Tower + Columns + Triangular Pediment + Ribbed Dome
    const tower = new THREE.Mesh(new THREE.BoxGeometry(12.6, 10.8, 12.2), palaceGraniteMat);
    tower.position.set(0, 23.4, 2.2);
    tower.castShadow = true;
    const tCornice = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.6, 13.4), whiteStoneMat);
    tCornice.position.set(0, 28.8, 2.2);
    palacio.add(tower, tCornice);

    // Paired corner columns on clock tower
    for (const cx of [-5.8, -3.8, 3.8, 5.8]) {
      const tCol = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 9.6, 10), whiteStoneMat);
      tCol.position.set(cx, 23.6, 8.45);
      palacio.add(tCol);
    }

    // Triangular pediment & municipal coat of arms below clock
    const crest = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.35, 12), goldMat);
    crest.rotation.x = Math.PI / 2;
    crest.position.set(0, 20.8, 8.45);
    const towerPed = new THREE.Mesh(new THREE.ConeGeometry(6.8, 2.4, 3), whiteStoneMat);
    towerPed.rotation.y = Math.PI / 6;
    towerPed.scale.set(1.25, 1, 0.28);
    towerPed.position.set(0, 29.8, 7.6);
    palacio.add(crest, towerPed);

    // Real Roman-numeral clock dial with gold bezel
    const clockMat = new THREE.MeshStandardMaterial({
      map: textures.clockDial,
      emissiveMap: textures.clockDial,
      emissive: 0xffe4aa,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    nightEmissives.push(clockMat);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), clockMat);
    clock.position.set(0, 24.8, 8.38);
    const clockBezel = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.16, 10, 24), goldMat);
    clockBezel.position.set(0, 24.8, 8.38);
    palacio.add(clock, clockBezel);

    const centralDome = createRibbedDome(5.5, 1.48, 12, mariaPitaDomeMat, goldMat, goldMat);
    centralDome.position.set(0, 29.1, 2.2);
    palacio.add(centralDome);

    // Two detailed side dome drums (with arched windows & oculi) + Ribbed Domes
    for (const sx of [-26.5, 26.5]) {
      const sideBase = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.3, 5.2, 16), palaceGraniteMat);
      sideBase.position.set(sx, 21.1, 4.0);
      const sCornice = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 0.5, 16), whiteStoneMat);
      sCornice.position.set(sx, 23.7, 4.0);
      for (let w = 0; w < 8; w++) {
        const a = (w / 8) * Math.PI * 2;
        const dw = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.0, 0.35), palaceGlassMat);
        dw.position.set(sx + Math.sin(a) * 4.1, 21.5, 4.0 + Math.cos(a) * 4.1);
        dw.rotation.y = a;
        palacio.add(dw);
      }
      const sideDome = createRibbedDome(3.85, 1.38, 10, mariaPitaDomeMat, goldMat, goldMat);
      sideDome.position.set(sx, 23.95, 4.0);
      palacio.add(sideBase, sCornice, sideDome);
    }

    group.add(palacio);

    // =========================================================================
    // ESTATUA DE MARÍA PITA (0, 0) — Sculpted Bronze Monument & Moulded Pedestal
    // =========================================================================
    const monument = new THREE.Group();
    monument.position.set(0, getHeight(0, 0), 0);

    // 3-Stepped Octagonal Granite Plinth
    for (let st = 0; st < 3; st++) {
      const r = 5.2 - st * 0.6;
      const step = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.15, 0.42, 8), palaceGraniteMat);
      step.position.y = 0.21 + st * 0.42;
      step.receiveShadow = true;
      monument.add(step);
    }

    // Moulded Central Dado + Base/Cornice Ledges + Bronze Plaque
    const dadoBase = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.45, 3.7), whiteStoneMat);
    dadoBase.position.y = 1.48;
    const dado = new THREE.Mesh(new THREE.BoxGeometry(3.1, 4.2, 3.1), palaceGraniteMat);
    dado.position.y = 3.8;
    dado.castShadow = true;
    const dadoCap = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.45, 3.8), whiteStoneMat);
    dadoCap.position.y = 6.1;
    monument.add(dadoBase, dado, dadoCap);

    // Front Bronze Plaque ("MARÍA PITA · 1589")
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 0.95),
      new THREE.MeshStandardMaterial({ map: textures.plaqueMariaPita, roughness: 0.42, metalness: 0.65 })
    );
    plaque.position.set(0, 3.85, 1.58);
    monument.add(plaque);

    // Bronze Relief Panels on other 3 sides
    for (const [rx, rz, rot] of [[0, -1.58, Math.PI], [1.58, 0, Math.PI / 2], [-1.58, 0, -Math.PI / 2]]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.08), bronzeMat);
      panel.position.set(rx, 3.85, rz);
      panel.rotation.y = rot;
      monument.add(panel);
    }

    // Sculpted Bronze Figure of María Pita (dynamic heroic pose)
    const figure = new THREE.Group();
    figure.position.y = 6.32;

    // Flowing Renaissance Pleated Skirt (LatheGeometry bell curve)
    const skirtProfile = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.88, 0.04),
      new THREE.Vector2(0.76, 0.48),
      new THREE.Vector2(0.58, 1.05),
      new THREE.Vector2(0.42, 1.55),
      new THREE.Vector2(0.32, 1.85),
    ];
    const skirt = new THREE.Mesh(new THREE.LatheGeometry(skirtProfile, 18), bronzeMat);
    skirt.scale.set(1.08, 1, 0.92);
    figure.add(skirt);

    // Billowing Cape draped backward from shoulders
    const capeShape = new THREE.Shape();
    capeShape.moveTo(-0.42, 2.45);
    capeShape.lineTo(0.42, 2.45);
    capeShape.lineTo(0.95, 0.45);
    capeShape.quadraticCurveTo(0, 0.15, -0.85, 0.55);
    capeShape.closePath();
    const capeGeo = new THREE.ExtrudeGeometry(capeShape, { depth: 0.1, bevelEnabled: false });
    capeGeo.rotateX(0.32);
    const cape = new THREE.Mesh(capeGeo, bronzeMat);
    cape.position.set(0, 0.15, -0.22);
    figure.add(cape);

    // Sculpted Bodice, Shoulders & Head with Tied Hair Bun
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.85, 14), bronzeMat);
    torso.scale.set(1.15, 1, 0.72);
    torso.position.set(0, 2.22, 0.05);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.2, 10), bronzeMat);
    neck.position.set(0, 2.72, 0.08);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), bronzeMat);
    head.scale.set(0.9, 1.12, 0.96);
    head.position.set(0, 2.98, 0.10);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), bronzeMat);
    bun.position.set(0, 3.04, -0.14);
    figure.add(torso, neck, head, bun);

    // Right Arm Raised High Holding Bronze Spear + Waving Banner
    const rArm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 1.15, 10), bronzeMat);
    rArm.position.set(0.46, 2.88, 0.18);
    rArm.rotation.z = -0.45;
    rArm.rotation.x = -0.25;
    const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.048, 5.2, 8), bronzeMat);
    spear.position.set(0.76, 2.95, 0.30);
    spear.rotation.z = -0.14;
    const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.45, 6), bronzeMat);
    spearTip.position.set(1.12, 5.55, 0.30);
    spearTip.rotation.z = -0.14;
    const bannerShape = new THREE.Shape();
    bannerShape.moveTo(0, 0);
    bannerShape.quadraticCurveTo(0.45, 0.25, 0.95, 0.05);
    bannerShape.lineTo(0.85, -0.55);
    bannerShape.quadraticCurveTo(0.35, -0.35, 0, -0.6);
    bannerShape.closePath();
    const banner = new THREE.Mesh(new THREE.ShapeGeometry(bannerShape), bronzeMat);
    banner.position.set(1.02, 4.95, 0.30);
    banner.rotation.y = 0.25;
    figure.add(rArm, spear, spearTip, banner);

    // Left Arm Extended Outward in Heroic Gesture
    const lArm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.105, 0.95, 10), bronzeMat);
    lArm.position.set(-0.56, 2.38, 0.22);
    lArm.rotation.z = 1.05;
    lArm.rotation.x = -0.3;
    figure.add(lArm);

    // Fallen English Soldier Figure at her feet
    const soldierBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.95, 6, 10), bronzeMat);
    soldierBody.rotation.z = Math.PI / 2;
    soldierBody.rotation.y = 0.35;
    soldierBody.position.set(-0.55, 0.24, 0.65);
    const soldierHelm = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), bronzeMat);
    soldierHelm.position.set(-1.12, 0.3, 0.85);
    figure.add(soldierBody, soldierHelm);

    monument.add(figure);
    monument.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    group.add(monument);

    // Plaza de María Pita Café Terraces, Parasols, Classic Cast-Iron Lamps & Bollards
    const mpY = getHeight(0, 0);
    const parasolMat = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.75 });
    const tableMat = new THREE.MeshStandardMaterial({ color: 0x3b2d23, roughness: 0.8 });
    const lampGlowMat = new THREE.MeshStandardMaterial({ color: 0xfff3d1, emissive: 0xffc864, emissiveIntensity: 0.7 });
    nightEmissives.push(lampGlowMat);

    for (const sideX of [-42, 42]) {
      for (let pz = -42; pz <= 48; pz += 15) {
        const para = new THREE.Mesh(new THREE.ConeGeometry(2.3, 1.1, 8), parasolMat);
        para.position.set(sideX, mpY + 2.75, pz);
        para.castShadow = true;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.7, 6), ironMat);
        pole.position.set(sideX, mpY + 1.35, pz);
        const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.08, 10), tableMat);
        tbl.position.set(sideX, mpY + 0.78, pz);
        group.add(para, pole, tbl);
      }
    }

    // Classic Twin-Globe Plaza Streetlamps
    for (const [lx, lz] of [[-28, -42], [28, -42], [-28, 0], [28, 0], [-28, 42], [28, 42]]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 4.8, 8), ironMat);
      post.position.set(lx, mpY + 2.4, lz);
      const g1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), lampGlowMat);
      g1.position.set(lx - 0.45, mpY + 5.0, lz);
      const g2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), lampGlowMat);
      g2.position.set(lx + 0.45, mpY + 5.0, lz);
      group.add(post, g1, g2);
    }
  }

  // 2. FRENTE DE LA MARINA (Exact OSM Waterfront), PLAZA DE MARÍA PITA ARCADED PERIMETER & PUERTA REAL
  {
    const whiteTrimMat = new THREE.MeshStandardMaterial({ color: 0xf6f7f2, roughness: 0.48 });
    const innerSoportalMat = new THREE.MeshStandardMaterial({
      map: textures.romanGranite,
      color: 0xb6afa2,
      roughness: 0.82,
    });
    const shopGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1e3040,
      emissive: 0xffcf82,
      emissiveIntensity: 0.42,
      roughness: 0.16,
      metalness: 0.55,
    });
    nightEmissives.push(shopGlassMat);
    const galleryTints = [0xffffff, 0xf5f6f1, 0xedf2f6, 0xf8f3ea, 0xeaeef3];
    const galleryMats = galleryTints.map((c) => {
      const m = new THREE.MeshStandardMaterial({
        map: textures.marina.map,
        emissiveMap: textures.marina.emissiveMap,
        roughnessMap: textures.marina.roughnessMap,
        bumpMap: textures.marina.bumpMap,
        bumpScale: 0.25,
        color: c,
        emissive: 0xffd28a,
        emissiveIntensity: 0.22,
        roughness: 0.22,
        metalness: 0.42,
      });
      nightEmissives.push(m);
      return m;
    });

    // Helper: adds true 3D projecting white-timber A Coruña Galerías frame along a facade at local Z
    const add3DGalleryFacade = (target, width, baseY, floors, floorH, faceZ, signZ) => {
      const totalH = floors * floorH;
      const bays = Math.max(3, Math.round(width / 2.6));
      const bayW = width / bays;
      const projZ = faceZ + signZ * 0.42;

      // Vertical white timber pilasters framing every bay
      for (let i = 0; i <= bays; i++) {
        const px = -width * 0.5 + i * bayW;
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.18, totalH, 0.34), whiteTrimMat);
        pil.position.set(px, baseY + totalH * 0.5, projZ);
        target.add(pil);
      }
      // Horizontal floor cornices + lower white wooden wainscot rail (antepecho)
      for (let f = 0; f <= floors; f++) {
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.24, 0.58), whiteTrimMat);
        cornice.position.set(0, baseY + f * floorH, faceZ + signZ * 0.38);
        target.add(cornice);
        if (f < floors) {
          const spandrel = new THREE.Mesh(new THREE.BoxGeometry(width, 0.68, 0.30), whiteTrimMat);
          spandrel.position.set(0, baseY + f * floorH + 0.38, faceZ + signZ * 0.35);
          target.add(spandrel);
          const transom = new THREE.Mesh(new THREE.BoxGeometry(width, 0.09, 0.24), whiteTrimMat);
          transom.position.set(0, baseY + f * floorH + floorH * 0.72, faceZ + signZ * 0.40);
          target.add(transom);
        }
      }
    };

    // Helper: creates an individual Galician arcaded gallery building seated solidly on terrain
    const buildArcadedGalleryBlock = ({
      cx, cz, width, depth, yaw = 0, floors = 4, matIdx = 0,
      arcadeFront = true, arcadeBack = false,
      galleryFront = true, galleryBack = false,
      numArches = 3, roofH = 2.4,
    }) => {
      const g = new THREE.Group();
      const baseY = getHeight(cx, cz);
      g.position.set(cx, baseY, cz);
      g.rotation.y = yaw;

      const groundH = 4.8;
      const floorH = 3.1;
      const galH = floors * floorH;
      const gMat = galleryMats[matIdx % galleryMats.length];

      // Underground foundation skirt (prevents air gaps on sloped streets)
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(width - 0.1, 3.0, depth - 0.1), graniteMat);
      skirt.position.set(0, -1.5, 0);
      g.add(skirt);

      // Recessed ground-floor core & lit shopfront windows inside the soportal
      const innerDepth = depth - (arcadeFront ? 3.2 : 0) - (arcadeBack ? 3.2 : 0);
      const innerShiftZ = ((arcadeBack ? 3.2 : 0) - (arcadeFront ? 3.2 : 0)) * 0.5;
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(width - 0.12, groundH, Math.max(4, innerDepth)), innerSoportalMat);
      backWall.position.set(0, groundH * 0.5, innerShiftZ);
      g.add(backWall);

      const archSpan = (width - 0.1) / numArches;
      if (arcadeFront) {
        for (let a = 0; a < numArches; a++) {
          const ax = -(width - 0.1) * 0.5 + (a + 0.5) * archSpan;
          const shopWin = new THREE.Mesh(new THREE.BoxGeometry(archSpan * 0.62, 2.85, 0.24), shopGlassMat);
          shopWin.position.set(ax, 1.65, innerShiftZ + Math.max(4, innerDepth) * 0.5 + 0.08);
          g.add(shopWin);
        }
        const archF = createArchedWall(width - 0.08, groundH, 0.9, numArches, archSpan * 0.72, 2.55, graniteMat, whiteTrimMat);
        archF.position.set(0, 0, depth * 0.5 - 0.45);
        g.add(archF);
      }
      if (arcadeBack) {
        for (let a = 0; a < numArches; a++) {
          const ax = -(width - 0.1) * 0.5 + (a + 0.5) * archSpan;
          const shopWin = new THREE.Mesh(new THREE.BoxGeometry(archSpan * 0.62, 2.85, 0.24), shopGlassMat);
          shopWin.position.set(ax, 1.65, innerShiftZ - Math.max(4, innerDepth) * 0.5 - 0.08);
          g.add(shopWin);
        }
        const archB = createArchedWall(width - 0.08, groundH, 0.9, numArches, archSpan * 0.72, 2.55, graniteMat, whiteTrimMat);
        archB.rotation.y = Math.PI;
        archB.position.set(0, 0, -depth * 0.5 + 0.45);
        g.add(archB);
      }

      // Upper gallery body
      const bodyMat = (galleryFront || galleryBack) ? gMat : graniteMat;
      const upper = new THREE.Mesh(new THREE.BoxGeometry(width - 0.18, galH, depth), bodyMat);
      upper.position.set(0, groundH + galH * 0.5, 0);
      upper.castShadow = true;
      upper.receiveShadow = true;
      g.add(upper);

      // 3D projecting Galerías timber frames on active facades
      if (galleryFront) add3DGalleryFacade(g, width - 0.18, groundH, floors, floorH, depth * 0.5, 1);
      if (galleryBack) add3DGalleryFacade(g, width - 0.18, groundH, floors, floorH, -depth * 0.5, -1);

      // Sloped dark slate Galician mansard roof + dormers + chimney
      const mansard = createMansardRoof(width - 0.12, depth - 0.2, roofH, 1.6, darkSlateMat);
      mansard.position.set(0, groundH + galH, 0);
      g.add(mansard);

      const dormerXs = width > 13 ? [-width * 0.25, width * 0.25] : [0];
      for (const dx of dormerXs) {
        if (galleryFront) {
          const dF = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.35, 1.4), whiteTrimMat);
          dF.position.set(dx, groundH + galH + 0.95, depth * 0.5 - 0.7);
          g.add(dF);
        }
        if (galleryBack) {
          const dB = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.35, 1.4), whiteTrimMat);
          dB.position.set(dx, groundH + galH + 0.95, -depth * 0.5 + 0.7);
          g.add(dB);
        }
      }
      const chim = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.5, 0.95), graniteMat);
      chim.position.set(width * 0.28, groundH + galH + roofH + 0.5, 0);
      g.add(chim);

      return g;
    };

    // Helper: fills a straight waterfront or plaza line with individual contiguous gallery buildings
    const buildGalleryRow = (x1, z1, x2, z2, count, depth, opts = {}) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const totalLen = Math.hypot(dx, dz);
      const yaw = -Math.atan2(dz, dx);
      const stepW = totalLen / count;
      // Offset center behind the front line along local -Z (inward from front face)
      const nx = -dz / totalLen;
      const nz = dx / totalLen;
      const frontSign = opts.frontSign ?? 1; // +1 faces +Z outward (south)
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const fx = x1 + dx * t;
        const fz = z1 + dz * t;
        const cx = fx - nx * (depth * 0.5) * frontSign;
        const cz = fz - nz * (depth * 0.5) * frontSign;
        const floors = (opts.baseFloors ?? 4) + (i % 3 === 0 ? 1 : 0);
        const numArches = Math.max(2, Math.round(stepW / 4.2));
        group.add(buildArcadedGalleryBlock({
          cx, cz, width: stepW, depth, yaw, floors,
          matIdx: (i + (opts.seed ?? 0)) % galleryMats.length,
          numArches,
          arcadeFront: opts.arcadeFront ?? true,
          arcadeBack: opts.arcadeBack ?? false,
          galleryFront: opts.galleryFront ?? true,
          galleryBack: opts.galleryBack ?? false,
        }));
      }
    };

    // 2A. REAL FRENTE DE LA MARINA — Main Strip (OSM south facade: (-188, 80) -> (-99, 64) -> (-63, 67))
    buildGalleryRow(-188, 80, -99, 64, 9, 24, { baseFloors: 4, seed: 0, arcadeFront: true, galleryFront: true });
    buildGalleryRow(-99, 64, -63, 67, 3, 24, { baseFloors: 4, seed: 2, arcadeFront: true, galleryFront: true });

    // 2B. REAL FRENTE DE LA MARINA — West Dársena Curve (west of Teatro Rosalía, beside Casa Paredes)
    buildGalleryRow(-322, 134, -246, 95, 6, 17, { baseFloors: 4, seed: 1, arcadeFront: true, galleryFront: true });

    // 2C. PLAZA DE MARÍA PITA — Arcaded West, East & South Perimeters
    // West Perimeter (faces East +X toward Plaza de María Pita)
    buildGalleryRow(-52.5, -50, -52.5, 24, 6, 15, {
      baseFloors: 3, seed: 1, frontSign: -1, arcadeFront: false, arcadeBack: true, galleryFront: false, galleryBack: true,
    });
    // East Perimeter (faces West -X toward Plaza de María Pita)
    buildGalleryRow(52.5, -44, 52.5, 44, 7, 15, {
      baseFloors: 3, seed: 3, frontSign: 1, arcadeFront: true, arcadeBack: false, galleryFront: true, galleryBack: false,
    });
    // South Perimeter West of Puerta Real (dual-fronted: Plaza de María Pita N + La Marina/Dársena S)
    buildGalleryRow(-63, 67, 0, 74, 5, 23, {
      baseFloors: 4, seed: 4, arcadeFront: true, arcadeBack: true, galleryFront: true, galleryBack: true,
    });
    // South Perimeter East of Puerta Real: Casa Rey (x: 23.4..38.1, z: 53..78) & Corner (x: 38..67, z: 44..66)
    group.add(buildArcadedGalleryBlock({
      cx: 30.8, cz: 65.5, width: 14.8, depth: 24, yaw: -0.09, floors: 4, matIdx: 2,
      numArches: 3, arcadeFront: true, arcadeBack: true, galleryFront: true, galleryBack: true,
    }));
    group.add(buildArcadedGalleryBlock({
      cx: 52.5, cz: 55.5, width: 25.0, depth: 19, yaw: -0.09, floors: 4, matIdx: 0,
      numArches: 5, arcadeFront: true, arcadeBack: true, galleryFront: true, galleryBack: true,
    }));

    // 2D. EDIFICIO & ARCO DE PUERTA REAL (x: 0.0..23.4, z: 52..76) — Monumental Durchgang / Passage Arch
    {
      const pr = new THREE.Group();
      const prX = 11.7, prZ = 63.5;
      pr.position.set(prX, getHeight(prX, prZ), prZ);
      pr.rotation.y = -0.10;

      const prW = 23.6;
      const prD = 23.0;
      const archBaseH = 9.2; // Ground + mezzanine arch height
      const prArchW = 8.4;
      const prArchSpring = 3.2;

      // Underground piers flanking the clear passage
      for (const sx of [-7.8, 7.8]) {
        const subPier = new THREE.Mesh(new THREE.BoxGeometry(7.6, 3.0, prD), graniteMat);
        subPier.position.set(sx, -1.5, 0);
        pr.add(subPier);
      }

      // Monumental pierced vaulted tunnel extruded all the way through prD (North Plaza <-> South La Marina)
      const tunnelShape = new THREE.Shape();
      tunnelShape.moveTo(-prW * 0.5, 0);
      tunnelShape.lineTo(prW * 0.5, 0);
      tunnelShape.lineTo(prW * 0.5, archBaseH);
      tunnelShape.lineTo(-prW * 0.5, archBaseH);
      tunnelShape.closePath();

      // Main central vehicular/pedestrian archway of Puerta Real
      const mainHole = new THREE.Path();
      const mr = prArchW * 0.5;
      mainHole.moveTo(-mr, 0);
      mainHole.lineTo(-mr, prArchSpring);
      mainHole.absarc(0, prArchSpring, mr, Math.PI, 0, true);
      mainHole.lineTo(mr, 0);
      mainHole.closePath();
      tunnelShape.holes.push(mainHole);

      // Flanking smaller pedestrian soportal arches
      for (const sx of [-8.0, 8.0]) {
        const sideHole = new THREE.Path();
        const sr = 1.65;
        sideHole.moveTo(sx - sr, 0);
        sideHole.lineTo(sx - sr, 2.7);
        sideHole.absarc(sx, 2.7, sr, Math.PI, 0, true);
        sideHole.lineTo(sx + sr, 0);
        sideHole.closePath();
        tunnelShape.holes.push(sideHole);
      }

      const tunnelGeo = new THREE.ExtrudeGeometry(tunnelShape, {
        depth: prD,
        bevelEnabled: false,
        curveSegments: 24,
      });
      tunnelGeo.translate(0, 0, -prD * 0.5);
      const tunnelMesh = new THREE.Mesh(tunnelGeo, graniteMat);
      tunnelMesh.castShadow = true;
      tunnelMesh.receiveShadow = true;
      pr.add(tunnelMesh);

      // Carved white stone archivolts, keystones & flanking pilasters on BOTH faces (South La Marina & North Plaza)
      for (const sz of [-1, 1]) {
        const fz = sz * (prD * 0.5 + 0.14);
        const mainRing = new THREE.Mesh(new THREE.TorusGeometry(mr + 0.18, 0.28, 8, 24, Math.PI), whiteTrimMat);
        mainRing.position.set(0, prArchSpring, fz);
        const mainKey = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.35, 0.65), whiteTrimMat);
        mainKey.position.set(0, prArchSpring + mr + 0.15, fz);
        pr.add(mainRing, mainKey);

        for (const px of [-5.2, 5.2, -11.2, 11.2]) {
          const pil = new THREE.Mesh(new THREE.BoxGeometry(1.05, archBaseH, 0.55), whiteTrimMat);
          pil.position.set(px, archBaseH * 0.5, fz);
          pr.add(pil);
        }
        // Horizontal stone entablature cornice above the arch
        const entab = new THREE.Mesh(new THREE.BoxGeometry(prW + 0.6, 0.72, 0.85), whiteTrimMat);
        entab.position.set(0, archBaseH, fz);
        pr.add(entab);
      }

      // Subtle warm glowing lantern under the central vault ceiling
      const vaultLampMat = new THREE.MeshStandardMaterial({ color: 0xfff3d1, emissive: 0xffc864, emissiveIntensity: 0.9 });
      nightEmissives.push(vaultLampMat);
      for (const lz of [-6, 0, 6]) {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), vaultLampMat);
        lamp.position.set(0, prArchSpring + mr - 0.55, lz);
        pr.add(lamp);
      }

      // Upper 4 floors of iconic double-sided Galerías bridging over Puerta Real
      const upperFloors = 4;
      const uH = upperFloors * 3.1;
      const upperBody = new THREE.Mesh(new THREE.BoxGeometry(prW, uH, prD), galleryMats[0]);
      upperBody.position.set(0, archBaseH + uH * 0.5, 0);
      upperBody.castShadow = true;
      upperBody.receiveShadow = true;
      pr.add(upperBody);

      add3DGalleryFacade(pr, prW, archBaseH, upperFloors, 3.1, prD * 0.5, 1);
      add3DGalleryFacade(pr, prW, archBaseH, upperFloors, 3.1, -prD * 0.5, -1);

      // Sloped dark slate mansard roof + central classical pediment above Puerta Real
      const prRoof = createMansardRoof(prW + 0.2, prD - 0.2, 3.0, 1.8, darkSlateMat);
      prRoof.position.set(0, archBaseH + uH, 0);
      pr.add(prRoof);

      for (const sz of [-1, 1]) {
        const ped = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.5, 0.9), whiteTrimMat);
        ped.position.set(0, archBaseH + uH + 1.0, sz * (prD * 0.5 - 0.4));
        pr.add(ped);
      }

      group.add(pr);
    }
  }

  // 2b. CASA PAREDES (-336.2, 140.5) — Exact OSM Orientation (+0.537 rad) Baroque/Neoclassical Granite Palace
  {
    const cp = new THREE.Group();
    cp.position.set(-336.2, getHeight(-336.2, 140.5), 140.5);
    cp.rotation.y = 0.537; // Exact OSM right-handed rotX (+30.8°)

    const cpTrimMat = new THREE.MeshStandardMaterial({ color: 0xf2eee6, roughness: 0.56 });
    const cpIronMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.42, metalness: 0.82 });
    const cpWinMat = new THREE.MeshStandardMaterial({
      color: 0x1c3044,
      emissive: 0xffcf7d,
      emissiveIntensity: 0.28,
      roughness: 0.15,
      metalness: 0.62,
    });
    nightEmissives.push(cpWinMat);

    // Foundation skirt for sloping ground
    const cpSkirt = new THREE.Mesh(new THREE.BoxGeometry(24.2, 3.0, 15.2), romanGraniteMat);
    cpSkirt.position.set(0, -1.5, 0);
    cp.add(cpSkirt);

    // Ground floor TRUE extruded 5-arch granite soportal with lit interior & carved trim
    const cpBackMat = new THREE.MeshStandardMaterial({ map: textures.romanGranite, color: 0xbcb5a8, roughness: 0.82 });
    const cpBack = new THREE.Mesh(new THREE.BoxGeometry(24, 5.0, 12.2), cpBackMat);
    cpBack.position.set(0, 2.5, -0.8);
    const cpArches = createArchedWall(24.6, 5.2, 1.15, 5, 3.1, 2.85, romanGraniteMat, cpTrimMat);
    cpArches.position.set(0, 0, 6.85);
    cp.add(cpBack, cpArches);
    for (let i = 0; i < 5; i++) {
      const ax = -12.3 + (i + 0.5) * (24.6 / 5);
      const portal = new THREE.Mesh(
        new THREE.BoxGeometry(2.15, 3.15, 0.25),
        new THREE.MeshStandardMaterial({ color: i === 2 ? 0x3b2a1e : 0x1e3040, emissive: 0xffcf82, emissiveIntensity: i === 2 ? 0.15 : 0.42 })
      );
      portal.position.set(ax, 1.65, 5.38);
      cp.add(portal);
    }

    // 3 Upper floors of Galician granite ashlar with horizontal cornices & corner quoins
    const upper = new THREE.Mesh(new THREE.BoxGeometry(24.5, 10.6, 15.0), romanGraniteMat);
    upper.position.set(0, 10.5, 0);
    upper.castShadow = true;
    upper.receiveShadow = true;
    cp.add(upper);

    for (const fy of [5.25, 8.7, 12.15, 15.75]) {
      const belt = new THREE.Mesh(new THREE.BoxGeometry(25.1, 0.34, 15.55), cpTrimMat);
      belt.position.set(0, fy, 0);
      cp.add(belt);
    }
    for (const cx of [-12.15, 12.15]) {
      for (const cz of [-7.35, 7.35]) {
        const quoin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 10.6, 0.65), cpTrimMat);
        quoin.position.set(cx, 10.5, cz);
        cp.add(quoin);
      }
    }

    // Tall French windows with white stone surrounds & wrought-iron balconies (front & rear)
    for (let f = 0; f < 3; f++) {
      const wy = 7.0 + f * 3.4;
      for (let i = -2; i <= 2; i++) {
        const wx = i * 4.5;
        const surround = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.65, 0.25), cpTrimMat);
        surround.position.set(wx, wy, 7.52);
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.25, 0.32), cpWinMat);
        win.position.set(wx, wy, 7.56);
        const balcSlab = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 0.95), cpTrimMat);
        balcSlab.position.set(wx, wy - 1.15, 7.88);
        const balcRail = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.08, 0.08), cpIronMat);
        balcRail.position.set(wx, wy - 0.38, 8.30);
        const balcFront = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.72, 0.06), cpIronMat);
        balcFront.position.set(wx, wy - 0.76, 8.30);
        cp.add(surround, win, balcSlab, balcRail, balcFront);
      }
    }

    // Balustrade parapet, carved triangular central pediment (ExtrudeGeometry) & terracotta hip roof
    const cpBal = createBalustrade(24.6, 0.9, cpTrimMat, 1.1);
    cpBal.position.set(0, 15.9, 7.35);
    cp.add(cpBal);

    const pedShape = new THREE.Shape();
    pedShape.moveTo(-4.8, 0);
    pedShape.lineTo(4.8, 0);
    pedShape.lineTo(0, 2.5);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.0, bevelEnabled: false });
    pedGeo.translate(0, 0, -0.5);
    const ped = new THREE.Mesh(pedGeo, cpTrimMat);
    ped.position.set(0, 15.9, 7.25);

    const roof = createMansardRoof(24.4, 14.8, 3.2, 2.8, tileRoofMat);
    roof.position.set(0, 15.9, 0);
    const chimL = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 1.0), romanGraniteMat);
    chimL.position.set(-8.5, 19.6, -1.5);
    const chimR = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 1.0), romanGraniteMat);
    chimR.position.set(8.5, 19.6, -1.5);
    cp.add(ped, roof, chimL, chimR);

    group.add(cp);
  }

  // 2d. AUTORIDAD PORTUARIA (-260.4, 158.2) — Monumental Waterfront Stone & Glass Classical Building
  {
    const ap = new THREE.Group();
    ap.position.set(-260.4, getHeight(-260.4, 158.2), 158.2);
    ap.rotation.y = 0.635; // Exact OSM right-handed rotX (+36.4°) facing Dársena waterfront

    const apW = 54;
    const apD = 36;
    const apStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6e1d6, map: textures.romanGranite, roughness: 0.68 });
    const apTrimMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.52 });
    const apGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1a3147,
      emissive: 0xffd28a,
      emissiveIntensity: 0.22,
      roughness: 0.14,
      metalness: 0.72,
    });
    nightEmissives.push(apGlassMat);

    // Foundation skirt
    const apSkirt = new THREE.Mesh(new THREE.BoxGeometry(apW, 3.0, apD), apStoneMat);
    apSkirt.position.set(0, -1.5, 0);
    ap.add(apSkirt);

    // Ground floor monumental arched colonnade on waterfront (+Z) and plaza (-Z)
    const apCore = new THREE.Mesh(new THREE.BoxGeometry(apW - 0.2, 5.4, apD - 4.5), apStoneMat);
    apCore.position.set(0, 2.7, 0);
    ap.add(apCore);
    for (const sz of [-1, 1]) {
      const colWall = createArchedWall(apW, 5.6, 1.1, 9, 3.6, 2.9, apStoneMat, apTrimMat);
      if (sz === -1) colWall.rotation.y = Math.PI;
      colWall.position.set(0, 0, sz * (apD * 0.5 - 0.55));
      ap.add(colWall);
    }

    // Main 3 classical upper floors with projecting corner pavilions
    const apUpper = new THREE.Mesh(new THREE.BoxGeometry(apW, 12.6, apD), apStoneMat);
    apUpper.position.set(0, 5.6 + 6.3, 0);
    apUpper.castShadow = true;
    apUpper.receiveShadow = true;
    ap.add(apUpper);

    for (const sx of [-1, 1]) {
      const pav = new THREE.Mesh(new THREE.BoxGeometry(10.5, 13.4, apD + 1.4), apStoneMat);
      pav.position.set(sx * (apW * 0.5 - 5.25), 5.6 + 6.7, 0);
      pav.castShadow = true;
      ap.add(pav);
    }

    // Rhythmic recessed classical window bays + vertical pilasters + horizontal cornices
    for (const sz of [-1, 1]) {
      const fz = sz * (apD * 0.5 + 0.14);
      for (let f = 0; f < 3; f++) {
        const wy = 7.7 + f * 3.9;
        for (let wx = -22; wx <= 22; wx += 4.4) {
          const isPav = Math.abs(wx) > 16.5;
          const pz = sz * (apD * 0.5 + (isPav ? 0.78 : 0.14));
          const win = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.6, 0.28), apGlassMat);
          win.position.set(wx, wy, pz);
          const sill = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.22, 0.42), apTrimMat);
          sill.position.set(wx, wy - 1.38, pz + sz * 0.08);
          ap.add(win, sill);
        }
      }
      for (let px = -24.2; px <= 24.2; px += 4.4) {
        const isPav = Math.abs(px) > 16.5;
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.62, 12.6, 0.45), apTrimMat);
        pil.position.set(px, 11.9, sz * (apD * 0.5 + (isPav ? 0.85 : 0.22)));
        ap.add(pil);
      }
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(apW + 1.2, 0.65, 1.4), apTrimMat);
      cornice.position.set(0, 18.2, fz);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(apW + 0.8, 0.42, 0.8), apTrimMat);
      belt.position.set(0, 5.6, fz);
      ap.add(cornice, belt);
    }

    // Sloped dark slate mansard roof + central clock pavilion & ribbed cupola
    const apRoof = createMansardRoof(apW + 0.4, apD + 0.4, 3.6, 2.8, darkSlateMat);
    apRoof.position.set(0, 18.2, 0);
    const clkBase = new THREE.Mesh(new THREE.BoxGeometry(10.5, 4.4, 8.5), apStoneMat);
    clkBase.position.set(0, 22.8, apD * 0.5 - 5.5);
    const clkDome = createRibbedDome(3.8, 0.9, 8, copperDomeMat, apTrimMat, apTrimMat);
    clkDome.position.set(0, 25.0, apD * 0.5 - 5.5);
    const dial = new THREE.Mesh(
      new THREE.CircleGeometry(1.45, 24),
      new THREE.MeshStandardMaterial({ map: textures.clockDial, roughness: 0.4, emissive: 0xffe4a0, emissiveIntensity: 0.2 })
    );
    dial.position.set(0, 22.8, apD * 0.5 - 1.2);
    ap.add(apRoof, clkBase, clkDome, dial);

    group.add(ap);
  }

  // 2e. TEATRO ROSALÍA DE CASTRO (-213.9, 63.6) — 19th-Century Neoclassical Theater
  {
    const tr = new THREE.Group();
    tr.position.set(-213.9, getHeight(-213.9, 63.6), 63.6);
    tr.rotation.y = 0.278; // Matches OSM 74.1° long axis

    const trW = 32;
    const trD = 44;
    const trCreamMat = new THREE.MeshStandardMaterial({ color: 0xeae1cf, map: textures.romanGranite, roughness: 0.7 });
    const trTrimMat = new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: 0.52 });
    const trGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1e3346,
      emissive: 0xffd28a,
      emissiveIntensity: 0.35,
      roughness: 0.16,
      metalness: 0.6,
    });
    nightEmissives.push(trGlassMat);

    // Foundation skirt
    const trSkirt = new THREE.Mesh(new THREE.BoxGeometry(trW, 3.0, trD), trCreamMat);
    trSkirt.position.set(0, -1.5, 0);
    tr.add(trSkirt);

    // Main auditorium volume
    const hall = new THREE.Mesh(new THREE.BoxGeometry(trW, 15.6, trD), trCreamMat);
    hall.position.set(0, 7.8, 0);
    hall.castShadow = true;
    hall.receiveShadow = true;
    tr.add(hall);

    // Tall rear fly-tower (caja escénica) rising above the auditorium roof
    const flyTower = new THREE.Mesh(new THREE.BoxGeometry(trW - 6, 8.5, 16), trCreamMat);
    flyTower.position.set(0, 15.6 + 4.25, -10.5);
    flyTower.castShadow = true;
    const flyRoof = createMansardRoof(trW - 5.4, 16.6, 2.6, 2.2, tileRoofMat);
    flyRoof.position.set(0, 24.1, -10.5);
    tr.add(flyTower, flyRoof);

    // Main pitched terracotta roof
    const trRoof = createMansardRoof(trW + 0.4, trD + 0.4, 3.2, 3.0, tileRoofMat);
    trRoof.position.set(0, 15.6, 0);
    tr.add(trRoof);

    // Neoclassical main facade (+Z) facing Rúa Rego de Auga / La Marina
    const foyerArches = createArchedWall(trW, 5.2, 1.0, 5, 3.6, 2.7, trCreamMat, trTrimMat);
    foyerArches.position.set(0, 0, trD * 0.5 + 0.25);
    tr.add(foyerArches);

    // Giant neoclassical pilasters & tall arched upper foyer windows
    for (let px = -14; px <= 14; px += 5.6) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 10.2, 12), trTrimMat);
      col.position.set(px, 10.3, trD * 0.5 + 0.65);
      tr.add(col);
    }
    for (let i = -2; i <= 2; i++) {
      const wx = i * 5.6;
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.1, 4.4, 0.35), trGlassMat);
      win.position.set(wx, 10.4, trD * 0.5 + 0.12);
      const archCap = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.18, 6, 14, Math.PI), trTrimMat);
      archCap.position.set(wx, 12.6, trD * 0.5 + 0.22);
      tr.add(win, archCap);
    }

    // Classical entablature & triangular pediment on facade
    const entab = new THREE.Mesh(new THREE.BoxGeometry(trW + 1.2, 0.85, 1.8), trTrimMat);
    entab.position.set(0, 15.6, trD * 0.5 + 0.45);
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-11.5, 0);
    pedShape.lineTo(11.5, 0);
    pedShape.lineTo(0, 3.8);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.4, bevelEnabled: false });
    pedGeo.translate(0, 0, -0.7);
    const ped = new THREE.Mesh(pedGeo, trTrimMat);
    ped.position.set(0, 16.0, trD * 0.5 + 0.45);
    tr.add(entab, ped);

    group.add(tr);
  }

  // 2f. TEATRO COLÓN (-356.5, 224.4) — Monumental 1948 Rationalist-Classical Waterfront Theater (Pazo Provincial block)
  {
    const tc = new THREE.Group();
    tc.position.set(-356.5, getHeight(-356.5, 224.4), 224.4);
    tc.rotation.y = 0.640; // Exact OSM right-handed rotX (+36.7°) parallel to Avenida da Mariña / Dársena

    const tcW = 52;
    const tcD = 42;
    const tcStoneMat = new THREE.MeshStandardMaterial({ color: 0xe9e4da, map: textures.romanGranite, roughness: 0.62 });
    const tcTrimMat = new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.48 });
    const tcBronzeMat = new THREE.MeshStandardMaterial({ color: 0x2b2622, roughness: 0.42, metalness: 0.7 });
    const tcGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1b2e42,
      emissive: 0xffd182,
      emissiveIntensity: 0.4,
      roughness: 0.14,
      metalness: 0.65,
    });
    nightEmissives.push(tcGlassMat);

    // Foundation skirt
    const tcSkirt = new THREE.Mesh(new THREE.BoxGeometry(tcW, 3.0, tcD), tcStoneMat);
    tcSkirt.position.set(0, -1.5, 0);
    tc.add(tcSkirt);

    // Main grand block
    const tcBody = new THREE.Mesh(new THREE.BoxGeometry(tcW, 17.5, tcD), tcStoneMat);
    tcBody.position.set(0, 8.75, 0);
    tcBody.castShadow = true;
    tcBody.receiveShadow = true;
    tc.add(tcBody);

    // Recessed entrance foyer & monumental double-height rationalist colonnade (+Z facing Dársena)
    const foyerGlass = new THREE.Mesh(new THREE.BoxGeometry(26, 7.6, 0.45), tcGlassMat);
    foyerGlass.position.set(0, 4.0, tcD * 0.5 + 0.08);
    tc.add(foyerGlass);

    for (let cx = -13; cx <= 13; cx += 5.2) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.15, 9.2, 2.2), tcTrimMat);
      pier.position.set(cx, 4.6, tcD * 0.5 + 1.35);
      pier.castShadow = true;
      tc.add(pier);
    }

    // Lit entrance marquee canopy
    const marquee = new THREE.Mesh(new THREE.BoxGeometry(28.5, 0.85, 3.8), tcBronzeMat);
    marquee.position.set(0, 5.2, tcD * 0.5 + 2.2);
    const marqueeTrim = new THREE.Mesh(
      new THREE.BoxGeometry(28.7, 0.28, 3.9),
      new THREE.MeshStandardMaterial({ color: 0xffe8b0, emissive: 0xffc864, emissiveIntensity: 0.75 })
    );
    nightEmissives.push(marqueeTrim.material);
    marqueeTrim.position.set(0, 5.5, tcD * 0.5 + 2.22);
    tc.add(marquee, marqueeTrim);

    // Rhythmic upper classical-rationalist window bays across facade
    for (const sz of [-1, 1]) {
      for (let f = 0; f < 3; f++) {
        const wy = 9.4 + f * 3.2;
        for (let wx = -22; wx <= 22; wx += 4.4) {
          if (sz === 1 && f === 0 && Math.abs(wx) <= 13) continue;
          const win = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.2, 0.3), tcGlassMat);
          win.position.set(wx, wy, sz * (tcD * 0.5 + 0.08));
          tc.add(win);
        }
      }
      const topCornice = new THREE.Mesh(new THREE.BoxGeometry(tcW + 1.4, 0.85, 1.4), tcTrimMat);
      topCornice.position.set(0, 17.5, sz * (tcD * 0.5 + 0.25));
      tc.add(topCornice);
    }

    // Rooftop setback auditorium fly-tower volume
    const tcFly = new THREE.Mesh(new THREE.BoxGeometry(28, 6.2, 22), tcStoneMat);
    tcFly.position.set(0, 17.5 + 3.1, -4);
    tcFly.castShadow = true;
    const tcRoof = createMansardRoof(tcW - 0.6, tcD - 0.6, 2.2, 2.0, darkSlateMat);
    tcRoof.position.set(0, 17.5, 0);
    tc.add(tcFly, tcRoof);

    group.add(tc);
  }

  // 2c. PALEXCO (-254.8, 315.4) — Fixed Orientation (long axis N-S along Muelle de Trasatlánticos) & Cantilevered Glass Sails
  {
    const px = new THREE.Group();
    px.position.set(-254.8, getHeight(-254.8, 315.4), 315.4);
    px.rotation.y = -0.068; // Aligns local +Z (82m) along Muelle de Trasatlánticos

    const pxSteelMat = new THREE.MeshStandardMaterial({ color: 0xd4dae2, roughness: 0.3, metalness: 0.72 });
    const pxDarkMat = new THREE.MeshStandardMaterial({ color: 0x222933, roughness: 0.42, metalness: 0.65 });
    const pxGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1a3852,
      emissive: 0xffd28a,
      emissiveIntensity: 0.25,
      roughness: 0.08,
      metalness: 0.85,
    });
    nightEmissives.push(pxGlassMat);

    // Solid pier skirt
    const pxSkirt = new THREE.Mesh(new THREE.BoxGeometry(36, 4.0, 82), pxDarkMat);
    pxSkirt.position.y = -2.0;
    px.add(pxSkirt);

    // Main convention hall glass curtain-wall core (34m wide x 78m long)
    const hall = new THREE.Mesh(new THREE.BoxGeometry(32, 14.5, 76), pxGlassMat);
    hall.position.y = 7.25;
    hall.castShadow = true;
    hall.receiveShadow = true;
    px.add(hall);

    // White/silver steel structural mullion ribs along the 78m waterfront sides
    for (let z = -36; z <= 36; z += 9) {
      for (const sx of [-1, 1]) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.9, 15.8, 0.7), pxSteelMat);
        rib.position.set(sx * 16.4, 7.9, z);
        px.add(rib);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(40, 0.6, 0.7), pxSteelMat);
      beam.position.set(0, 15.2, z);
      px.add(beam);
    }

    // Sweeping cantilevered curved silver wing roof (iconic PALEXCO silhouette)
    const roofMain = new THREE.Mesh(new THREE.BoxGeometry(42, 1.5, 84), pxSteelMat);
    roofMain.position.set(2.0, 15.6, 0);
    roofMain.rotation.z = -0.06;
    roofMain.castShadow = true;
    const roofUpper = new THREE.Mesh(new THREE.BoxGeometry(26, 3.2, 68), pxDarkMat);
    roofUpper.position.set(-2.0, 16.8, 0);
    px.add(roofMain, roofUpper);

    // Slanted waterfront colonnade struts supporting the cantilevered canopy
    for (let z = -36; z <= 36; z += 12) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 15.2, 8), pxSteelMat);
      col.position.set(20.0, 7.6, z);
      col.rotation.z = 0.08;
      px.add(col);
    }

    group.add(px);
  }

  // 2g. CENTRO DE OCIO LOS CANTONES VILLAGE — Exact OSM Polygon (Ricardo Bofill / Harbor Glass & Steel)
  {
    const cv = new THREE.Group();
    const cvX = -347.9, cvZ = 329.8;
    const baseY = getHeight(cvX, cvZ);
    cv.position.set(cvX, baseY, cvZ);

    // Exact OSM polygon points relative to (cvX, cvZ) in (x, -z) for ExtrudeGeometry rotated onto XZ plane
    const polyPts = [
      [-431.0, 367.9],
      [-310.6, 374.1],
      [-308.6, 344.6],
      [-307.2, 325.1],
      [-304.2, 280.3],
      [-311.6, 276.2],
      [-367.8, 319.4],
      [-395.0, 340.2],
    ];
    const shape = new THREE.Shape();
    polyPts.forEach(([px, pz], idx) => {
      const lx = px - cvX;
      const ly = -(pz - cvZ);
      if (idx === 0) shape.moveTo(lx, ly);
      else shape.lineTo(lx, ly);
    });
    shape.closePath();

    const cvSteelMat = new THREE.MeshStandardMaterial({ color: 0xc8ced6, roughness: 0.32, metalness: 0.68 });
    const cvDarkMat = new THREE.MeshStandardMaterial({ color: 0x2a313b, roughness: 0.45, metalness: 0.55 });
    const cvGlassMat = new THREE.MeshStandardMaterial({
      color: 0x16344d,
      emissive: 0xffd28a,
      emissiveIntensity: 0.32,
      roughness: 0.08,
      metalness: 0.86,
    });
    nightEmissives.push(cvGlassMat);

    // Foundation skirt extruded downward
    const skirtGeo = new THREE.ExtrudeGeometry(shape, { depth: 4.0, bevelEnabled: false });
    skirtGeo.rotateX(-Math.PI / 2);
    skirtGeo.translate(0, -4.0, 0);
    cv.add(new THREE.Mesh(skirtGeo, cvDarkMat));

    // Ground-floor recessed glazed waterfront cafés/arcade
    const gfGeo = new THREE.ExtrudeGeometry(shape, { depth: 4.8, bevelEnabled: false });
    gfGeo.rotateX(-Math.PI / 2);
    const gf = new THREE.Mesh(gfGeo, cvGlassMat);
    gf.castShadow = true;
    gf.receiveShadow = true;
    cv.add(gf);

    // Mid projecting silver-steel horizontal overhang fascia
    const midGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.75, bevelEnabled: true, bevelSize: 1.4, bevelThickness: 0.25, bevelSegments: 1 });
    midGeo.rotateX(-Math.PI / 2);
    midGeo.translate(0, 4.8, 0);
    cv.add(new THREE.Mesh(midGeo, cvSteelMat));

    // Upper glazed contemporary harbor volume
    const upGeo = new THREE.ExtrudeGeometry(shape, { depth: 7.4, bevelEnabled: false });
    upGeo.rotateX(-Math.PI / 2);
    upGeo.translate(0, 5.55, 0);
    const up = new THREE.Mesh(upGeo, cvGlassMat);
    up.castShadow = true;
    up.receiveShadow = true;
    cv.add(up);

    // Crisp overhanging silver-metallic roof slab
    const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: 1.1, bevelEnabled: true, bevelSize: 1.8, bevelThickness: 0.3, bevelSegments: 1 });
    roofGeo.rotateX(-Math.PI / 2);
    roofGeo.translate(0, 12.95, 0);
    const roof = new THREE.Mesh(roofGeo, cvSteelMat);
    roof.castShadow = true;
    cv.add(roof);

    // Vertical structural steel fins tracing the entire real perimeter
    for (let i = 0; i < polyPts.length; i++) {
      const a = polyPts[i];
      const b = polyPts[(i + 1) % polyPts.length];
      const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const steps = Math.max(1, Math.floor(segLen / 10));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const fx = a[0] + (b[0] - a[0]) * t - cvX;
        const fz = a[1] + (b[1] - a[1]) * t - cvZ;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, 13.2, 0.45), cvSteelMat);
        fin.position.set(fx, 6.6, fz);
        cv.add(fin);
      }
    }

    // Rooftop skylight atrium volume
    const skylight = new THREE.Mesh(new THREE.BoxGeometry(36, 3.2, 22), cvGlassMat);
    skylight.position.set(-4, 15.6, 16);
    cv.add(skylight);

    group.add(cv);
  }

  // 3. CASTILLO DE SAN ANTÓN (578.1, 546.3) — Exact OSM Island Fortress & Archaeological Museum
  {
    const castle = new THREE.Group();
    castle.position.set(578.1, 0, 546.3);
    castle.rotation.y = 0.252; // Exact OSM right-handed rotX

    const battMat = new THREE.MeshStandardMaterial({ color: 0x5d574e, roughness: 0.94 });
    const castleTrimMat = new THREE.MeshStandardMaterial({ color: 0xded7c8, roughness: 0.65 });

    // Rocky granite island base descending into harbor floor (-5.5m)
    const island = new THREE.Mesh(new THREE.CylinderGeometry(58, 74, 8.2, 16), battMat);
    island.position.y = -1.6;
    island.receiveShadow = true;
    castle.add(island);

    // Polygonal battered granite fortress curtain walls
    const lowerWall = new THREE.Mesh(new THREE.CylinderGeometry(36, 42, 10.5, 8), romanGraniteMat);
    lowerWall.position.y = 6.2;
    lowerWall.castShadow = true;
    lowerWall.receiveShadow = true;
    const coping = new THREE.Mesh(new THREE.CylinderGeometry(36.8, 36.4, 0.8, 8), castleTrimMat);
    coping.position.y = 11.4;
    const courtyard = new THREE.Mesh(new THREE.CylinderGeometry(32.5, 32.5, 0.4, 8), graniteMat);
    courtyard.position.y = 11.6;
    castle.add(lowerWall, coping, courtyard);

    // 6 Angled Stone Bastions + Iconic Cylindrical Sentry Boxes (Garitas) with pointed caps
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.2;
      const bx = Math.cos(a) * 35;
      const bz = Math.sin(a) * 35;
      const bastion = new THREE.Mesh(new THREE.CylinderGeometry(9.0, 11.6, 11.2, 5), romanGraniteMat);
      bastion.position.set(bx, 6.4, bz);
      bastion.castShadow = true;
      const garita = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.35, 4.4, 10), romanGraniteMat);
      garita.position.set(bx * 1.16, 13.8, bz * 1.16);
      const garitaCap = new THREE.Mesh(new THREE.ConeGeometry(1.65, 2.0, 10), castleTrimMat);
      garitaCap.position.set(bx * 1.16, 17.0, bz * 1.16);
      castle.add(bastion, garita, garitaCap);
    }

    // Seaward curved lower gun battery (batería de mar)
    const battery = new THREE.Mesh(new THREE.CylinderGeometry(20, 22, 6.2, 12, 1, false, 0, Math.PI), romanGraniteMat);
    battery.rotation.y = Math.PI / 2;
    battery.position.set(32, 4.0, 0);
    castle.add(battery);

    // Casa do Gobernador (Museum interior building with pitched terracotta roof & chimneys)
    const govHouse = new THREE.Mesh(new THREE.BoxGeometry(20, 10.5, 15), romanGraniteMat);
    govHouse.position.set(-4, 16.5, 0);
    govHouse.castShadow = true;
    const govRoof = createMansardRoof(20.6, 15.6, 3.6, 2.6, tileRoofMat);
    govRoof.position.set(-4, 21.75, 0);
    const govDoor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.4, 2.8), darkSlateMat);
    govDoor.position.set(6.1, 13.5, 0);
    const govChim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.6, 1.2), romanGraniteMat);
    govChim.position.set(-10, 26.2, 3);
    castle.add(govHouse, govRoof, govDoor, govChim);

    // Stone causeway connecting Castillo island to Paseo do Parrote
    const causeway = new THREE.Mesh(new THREE.BoxGeometry(195, 6.5, 13), graniteMat);
    causeway.position.set(-110, -0.8, -58);
    causeway.rotation.y = -0.52;
    causeway.receiveShadow = true;
    castle.add(causeway);

    group.add(castle);
  }

  // 3b. HOTEL FINISTERRE (254.2, 231.2) — Classic 1940s Beige Regionalist-Rationalist Hotel with Bluish-Slate Pitched Roof
  {
    const hf = new THREE.Group();
    const hfX = 254.2, hfZ = 231.2;
    hf.position.set(hfX, getHeight(hfX, hfZ), hfZ);
    hf.rotation.y = 0.071; // Exact OSM right-handed rotZ (+4.1°)

    const hfW = 16.2;
    const hfD = 48.0;
    const hfBeigeMat = new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.68 });
    const hfTrimMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e7, roughness: 0.55 });
    const hfBlueRoofMat = new THREE.MeshStandardMaterial({ color: 0x2f485e, roughness: 0.52, metalness: 0.25 });
    const hfGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1a3044,
      emissive: 0xffd28a,
      emissiveIntensity: 0.26,
      roughness: 0.14,
      metalness: 0.68,
    });
    nightEmissives.push(hfGlassMat);

    // Foundation skirt
    const hfSkirt = new THREE.Mesh(new THREE.BoxGeometry(hfW + 0.4, 4.0, hfD + 0.4), hfBeigeMat);
    hfSkirt.position.y = -2.0;
    hf.add(hfSkirt);

    // 7-story sober classic beige masonry body
    const hfH = 24.5;
    const hfBody = new THREE.Mesh(new THREE.BoxGeometry(hfW, hfH, hfD), hfBeigeMat);
    hfBody.position.y = hfH * 0.5;
    hfBody.castShadow = true;
    hfBody.receiveShadow = true;
    hf.add(hfBody);

    // Moulded horizontal stone belt courses & top cornice
    for (const fy of [4.2, 24.5]) {
      const belt = new THREE.Mesh(new THREE.BoxGeometry(hfW + 0.9, 0.48, hfD + 0.9), hfTrimMat);
      belt.position.y = fy;
      hf.add(belt);
    }

    // Rhythmic rows of classic rectangular windows & white stone balconies on East & West facades
    for (const sx of [-1, 1]) {
      for (let f = 0; f < 6; f++) {
        const wy = 6.1 + f * 3.1;
        for (let wz = -20; wz <= 20; wz += 4.0) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.95, 1.45), hfGlassMat);
          win.position.set(sx * (hfW * 0.5 + 0.08), wy, wz);
          const sill = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 1.85), hfTrimMat);
          sill.position.set(sx * (hfW * 0.5 + 0.25), wy - 1.04, wz);
          hf.add(win, sill);
        }
      }
      // Subtle lower terrace colonnade base
      const portico = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.2, hfD - 2), hfTrimMat);
      portico.position.set(sx * (hfW * 0.5 + 0.5), 2.1, 0);
      hf.add(portico);
    }

    // Characteristic bluish-slate pitched hip roof + white dormer windows (buhardillas)
    const hfRoof = createMansardRoof(hfW + 0.6, hfD + 0.6, 3.8, 2.8, hfBlueRoofMat);
    hfRoof.position.y = hfH;
    hf.add(hfRoof);
    for (const sx of [-1, 1]) {
      for (let dz = -16; dz <= 16; dz += 8) {
        const dormer = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.6), hfTrimMat);
        dormer.position.set(sx * (hfW * 0.5 - 0.8), hfH + 1.2, dz);
        hf.add(dormer);
      }
    }

    group.add(hf);
  }

  // 3c. COMPLEJO DEPORTIVO DE LA SOLANA (318, 286) — Fixed Orientation Parallel to Paseo do Parrote (-0.56 rad)
  {
    const ls = new THREE.Group();
    const lsX = 318, lsZ = 286;
    ls.position.set(lsX, Math.max(2.0, getHeight(lsX, lsZ)), lsZ);
    ls.rotation.y = -0.56; // Exact right-handed alignment parallel to Paseo do Parrote waterfront

    const deckMat = new THREE.MeshStandardMaterial({ color: 0xddd7cb, roughness: 0.78 });
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x1e8ec4, roughness: 0.08, metalness: 0.35, emissive: 0x0a3852, emissiveIntensity: 0.25 });
    const courtMat = new THREE.MeshStandardMaterial({ color: 0x2c6e49, roughness: 0.88 });
    const lineMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
    const clubMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ed, roughness: 0.55 });
    const fenceMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.6, metalness: 0.5 });

    // Terrace deck supported solidly to seabed (-5.5m)
    const terrace = new THREE.Mesh(new THREE.BoxGeometry(96, 8.2, 54), deckMat);
    terrace.position.y = -4.1;
    terrace.receiveShadow = true;
    ls.add(terrace);

    // Olympic Saltwater Swimming Pool (50m x 21m) + Leisure Pool
    const poolBig = new THREE.Mesh(new THREE.BoxGeometry(42, 0.35, 19), waterMat);
    poolBig.position.set(-22, 0.12, 10);
    const poolEdge = new THREE.Mesh(new THREE.BoxGeometry(44, 0.25, 21), lineMat);
    poolEdge.position.set(-22, 0.02, 10);
    for (let lz = 2; lz <= 18; lz += 3.2) {
      const lane = new THREE.Mesh(new THREE.BoxGeometry(40, 0.06, 0.2), lineMat);
      lane.position.set(-22, 0.32, lz);
      ls.add(lane);
    }
    const poolSmall = new THREE.Mesh(new THREE.BoxGeometry(16, 0.35, 12), waterMat);
    poolSmall.position.set(-34, 0.12, -13);
    ls.add(poolEdge, poolBig, poolSmall);

    // 3 Green Tennis Courts with white markings & nets
    for (let c = 0; c < 3; c++) {
      const cx = 14 + c * 15.5;
      const court = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.18, 25.0), courtMat);
      court.position.set(cx, 0.09, 6);
      const borderF = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.06, 0.2), lineMat);
      borderF.position.set(cx, 0.21, -5.8);
      const borderB = borderF.clone();
      borderB.position.z = 17.8;
      const net = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.95, 0.12), lineMat);
      net.position.set(cx, 0.65, 6);
      ls.add(court, borderF, borderB, net);
    }
    // Perimeter tennis court fence posts
    for (const fz of [-8.5, 20.5]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(48, 0.15, 0.15), fenceMat);
      rail.position.set(29.5, 2.8, fz);
      ls.add(rail);
    }

    // Modern White & Glass La Solana Clubhouse Pavilion with curved veranda, pergola & arched lower boathouse
    const club = new THREE.Mesh(new THREE.BoxGeometry(40, 7.6, 13.5), clubMat);
    club.position.set(-2, 3.8, -18.5);
    club.castShadow = true;
    const clubUpper = new THREE.Mesh(new THREE.BoxGeometry(34, 3.6, 11.5), clubMat);
    clubUpper.position.set(-2, 9.4, -19.2);
    clubUpper.castShadow = true;
    const clubRoof = new THREE.Mesh(new THREE.BoxGeometry(42, 0.55, 16.5), clubMat);
    clubRoof.position.set(-2, 7.65, -17.5);
    const clubGlass = new THREE.Mesh(new THREE.BoxGeometry(35, 4.2, 0.45), glassMat);
    clubGlass.position.set(-2, 3.0, -11.65);
    const clubGlass2 = new THREE.Mesh(new THREE.BoxGeometry(30, 2.5, 0.45), glassMat);
    clubGlass2.position.set(-2, 9.5, -13.35);
    // Poolside wooden sun-deck & parasols
    const sunDeck = new THREE.Mesh(new THREE.BoxGeometry(44, 0.2, 8.5), new THREE.MeshStandardMaterial({ color: 0x9b6e44, roughness: 0.78 }));
    sunDeck.position.set(-20, 0.14, -4.5);
    const paraMat = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.7 });
    for (let px = -36; px <= -4; px += 8) {
      const pCone = new THREE.Mesh(new THREE.ConeGeometry(2.1, 0.9, 8), paraMat);
      pCone.position.set(px, 2.7, -4.5);
      const pPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), fenceMat);
      pPole.position.set(px, 1.4, -4.5);
      ls.add(pCone, pPole);
    }
    ls.add(club, clubUpper, clubRoof, clubGlass, clubGlass2, sunDeck);

    group.add(ls);
  }

  // 4. OBELISCO DOS CANTÓNS (-440, 290), KIOSCO ALFONSO (-455.9, 327.3) & A TERRAZA (-521.2, 375.7)
  {
    const obelisco = new THREE.Group();
    obelisco.position.set(-440, getHeight(-440, 290), 290);
    const base1 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.0, 6.2), graniteMat);
    base1.position.y = 0.5;
    const base2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.6, 3.8), graniteMat);
    base2.position.y = 2.8;
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 4.0), bronzeMat);
    plaque.position.y = 2.8;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 1.02, 17.5, 16), graniteMat);
    shaft.position.y = 13.2;

    // 4-Lantern Capital & Illuminated Clock Sphere
    const capital = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.85, 1.6, 8), graniteMat);
    capital.position.y = 22.5;
    const clockMat = new THREE.MeshStandardMaterial({ color: 0xfff3d1, emissive: 0xffc864, emissiveIntensity: 0.85 });
    nightEmissives.push(clockMat);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), clockMat);
      globe.position.set(Math.cos(a) * 1.45, 22.5, Math.sin(a) * 1.45);
      obelisco.add(globe);
    }
    const topClock = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.5, 1.3), clockMat);
    topClock.position.y = 24.0;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), bronzeMat);
    finial.position.y = 25.3;

    obelisco.add(base1, base2, plaque, shaft, capital, topClock, finial);
    obelisco.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    group.add(obelisco);

    // Kiosco Alfonso (-458.0, 328.6) — Exact OSM position & orientation (+0.640 rad)
    const kiosco = new THREE.Group();
    kiosco.position.set(-458.0, getHeight(-458.0, 328.6), 328.6);
    kiosco.rotation.y = 0.640;
    const kBody = new THREE.Mesh(new THREE.BoxGeometry(32, 9.5, 14), new THREE.MeshStandardMaterial({ color: 0xede6d8, roughness: 0.58 }));
    kBody.position.y = 4.75;
    const kGlass = new THREE.Mesh(new THREE.BoxGeometry(28.5, 6.6, 14.4), glassMat);
    kGlass.position.y = 4.4;
    const kRoof = new THREE.Mesh(new THREE.BoxGeometry(33.2, 1.6, 15.2), darkSlateMat);
    kRoof.position.y = 10.2;
    const kCupolaBase = new THREE.Mesh(new THREE.BoxGeometry(8, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0xede6d8, roughness: 0.58 }));
    kCupolaBase.position.y = 12.2;
    const kDome = new THREE.Mesh(new THREE.SphereGeometry(3.8, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), darkSlateMat);
    kDome.position.y = 13.8;
    kiosco.add(kBody, kGlass, kRoof, kCupolaBase, kDome);
    group.add(kiosco);

    // A Terraza (-521.5, 375.9) — Exact OSM position & orientation (+0.636 rad)
    const terraza = new THREE.Group();
    terraza.position.set(-521.5, getHeight(-521.5, 375.9), 375.9);
    terraza.rotation.y = 0.636;
    const tBody = new THREE.Mesh(new THREE.BoxGeometry(26, 8.2, 13), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.55 }));
    tBody.position.y = 4.1;
    const tGlass = new THREE.Mesh(new THREE.BoxGeometry(23, 5.6, 13.4), glassMat);
    tGlass.position.y = 3.8;
    const tBalustrade = new THREE.Mesh(new THREE.BoxGeometry(26.4, 1.1, 13.4), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.6 }));
    tBalustrade.position.y = 8.75;
    for (const tx of [-11.5, 11.5]) {
      const turret = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.2, 11.5, 10), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.55 }));
      turret.position.set(tx, 5.75, 5.5);
      const tSpire = new THREE.Mesh(new THREE.ConeGeometry(2.2, 3.6, 10), darkSlateMat);
      tSpire.position.set(tx, 13.3, 5.5);
      terraza.add(turret, tSpire);
    }
    terraza.add(tBody, tGlass, tBalustrade);
    group.add(terraza);
  }

  // 5. ESTADIO ABANCA-RIAZOR (-1720, 330) — Structural Tiered Stands & Truss Roof
  {
    const stadium = new THREE.Group();
    stadium.position.set(-1720, getHeight(-1720, 330), 330);
    stadium.rotation.y = 0.18;

    // FIFA-lined green pitch
    const pitch = new THREE.Mesh(
      new THREE.PlaneGeometry(106, 68),
      new THREE.MeshStandardMaterial({ map: textures.pitch, roughness: 0.88 })
    );
    pitch.rotation.x = -Math.PI / 2;
    pitch.position.y = 0.25;
    stadium.add(pitch);

    // Football Goals (3D posts, crossbars & nets)
    const goalMat = new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 0.4 });
    const netMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.45 });
    for (const gx of [-52.5, 52.5]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 7.6), goalMat);
      bar.position.set(gx, 2.55, 0);
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.55, 0.22), goalMat);
      p1.position.set(gx, 1.28, -3.7);
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.55, 0.22), goalMat);
      p2.position.set(gx, 1.28, 3.7);
      const net = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.4, 7.4), netMat);
      net.position.set(gx + (gx > 0 ? 1.0 : -1.0), 1.25, 0);
      stadium.add(bar, p1, p2, net);
    }

    // Tiered Lower (Blue) & Upper (White/Blue) Bowl
    const lowerBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(82, 74, 10, 40, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x1e60b8, roughness: 0.65, side: THREE.DoubleSide })
    );
    lowerBowl.scale.set(1.12, 1, 0.85);
    lowerBowl.position.y = 5;
    stadium.add(lowerBowl);

    const upperTier = new THREE.Mesh(
      new THREE.CylinderGeometry(88, 82, 11, 40, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x2670cf, roughness: 0.6, side: THREE.DoubleSide })
    );
    upperTier.scale.set(1.12, 1, 0.85);
    upperTier.position.y = 15.5;
    stadium.add(upperTier);

    const outerFacade = new THREE.Mesh(
      new THREE.CylinderGeometry(91, 88, 22, 40, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xe6eaf2, roughness: 0.65 })
    );
    outerFacade.scale.set(1.12, 1, 0.85);
    outerFacade.position.y = 11;
    outerFacade.castShadow = true;
    stadium.add(outerFacade);

    // Exterior Concrete Structural Buttress Ribs
    for (let r = 0; r < 24; r++) {
      const a = (r / 24) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(1.4, 22, 3.2), new THREE.MeshStandardMaterial({ color: 0xd0d6e0, roughness: 0.7 }));
      rib.position.set(Math.cos(a) * 90 * 1.12, 11, Math.sin(a) * 90 * 0.85);
      rib.rotation.y = -a + Math.PI / 2;
      stadium.add(rib);
    }

    // Wavy Sky-Blue Cantilevered Roof Ring + Steel Truss Frame
    const roofRing = new THREE.Mesh(
      new THREE.TorusGeometry(76, 9.5, 8, 40),
      new THREE.MeshStandardMaterial({ color: 0x2a7de1, roughness: 0.35, metalness: 0.4 })
    );
    roofRing.rotation.x = Math.PI / 2;
    roofRing.scale.set(1.12, 0.85, 0.38);
    roofRing.position.y = 24.5;
    roofRing.castShadow = true;
    stadium.add(roofRing);

    const roofTruss = new THREE.Mesh(
      new THREE.TorusGeometry(76, 9.8, 6, 36),
      new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.28 })
    );
    roofTruss.rotation.x = Math.PI / 2;
    roofTruss.scale.set(1.12, 0.85, 0.38);
    roofTruss.position.y = 24.6;
    stadium.add(roofTruss);

    // 4 Floodlight towers
    const floodMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdff4ff, emissiveIntensity: 0.9 });
    nightEmissives.push(floodMat);
    for (const [fx, fz] of [[-82, -60], [82, -60], [-82, 60], [82, 60]]) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.95, 38, 8), darkSlateMat);
      mast.position.set(fx, 19, fz);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.8, 1.2), floodMat);
      panel.position.set(fx, 38.5, fz);
      panel.lookAt(-1720, getHeight(-1720, 330), 330);
      stadium.add(mast, panel);
    }

    group.add(stadium);
  }

  // 6. DOMUS — CASA DEL HOMBRE (-856.6, -752.3) — Exact OSM Orientation (Arata Isozaki, 1995) + Sculpted Botero Warrior
  {
    const domus = new THREE.Group();
    const dX = -856.6, dZ = -752.3;
    domus.position.set(dX, getHeight(dX, dZ), dZ);
    domus.rotation.y = -2.05; // Curved slate sail wall faces W/NW toward Orzán & Matadero bay!

    const sailMat = new THREE.MeshStandardMaterial({
      map: textures.domusSlate,
      color: 0x1e232c,
      roughness: 0.34,
      metalness: 0.35,
      side: THREE.DoubleSide,
    });
    const dGraniteMat = new THREE.MeshStandardMaterial({ color: 0xd9d2c4, map: textures.romanGranite, roughness: 0.72 });
    const dSandMat = new THREE.MeshStandardMaterial({ color: 0xb78466, roughness: 0.76 });
    const dMetalMat = new THREE.MeshStandardMaterial({ color: 0x9ca6b2, roughness: 0.32, metalness: 0.78 });
    const dGlassMat = new THREE.MeshStandardMaterial({
      color: 0x16344e,
      emissive: 0xffd28a,
      emissiveIntensity: 0.28,
      roughness: 0.1,
      metalness: 0.85,
    });
    nightEmissives.push(dGlassMat);

    // Solid granite foundation plinth descending cleanly into sloped hillside
    const dSkirt = new THREE.Mesh(new THREE.BoxGeometry(58, 7.0, 56), dGraniteMat);
    dSkirt.position.set(0, -3.5, 0);
    domus.add(dSkirt);

    // Iconic massive curved black Galician slate sail wall facing the sea (+Z in local group)
    const sailGeo = new THREE.CylinderGeometry(42, 42, 21.5, 40, 1, true, -0.8, 1.6);
    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(0, 10.75, -14);
    sail.castShadow = true;
    sail.receiveShadow = true;
    const sailRim = new THREE.Mesh(new THREE.TorusGeometry(42.1, 0.42, 8, 40, 1.6), dMetalMat);
    sailRim.rotation.x = Math.PI / 2;
    sailRim.rotation.z = Math.PI / 2 - 0.8;
    sailRim.position.set(0, 21.5, -14);
    domus.add(sail, sailRim);

    // Vertical structural slate seam ribs curving along the sail wall
    for (let i = -5; i <= 5; i++) {
      const a = i * 0.145;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.28, 21.6, 0.55), dMetalMat);
      rib.position.set(Math.sin(a) * 42.15, 10.8, -14 + Math.cos(a) * 42.15);
      rib.rotation.y = a;
      domus.add(rib);
    }

    // Faceted Gris Mondariz granite rear blocks, warm sandstone tower & recessed glass atrium
    const rearMain = new THREE.Mesh(new THREE.BoxGeometry(46, 14.8, 22), dGraniteMat);
    rearMain.position.set(0, 7.4, -12);
    rearMain.castShadow = true;
    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(17, 18.2, 26), dSandMat);
    rearWing.position.set(-18, 9.1, -6);
    rearWing.castShadow = true;
    const atriumGlass = new THREE.Mesh(new THREE.BoxGeometry(26, 12.2, 16), dGlassMat);
    atriumGlass.position.set(9, 6.4, -2);
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(48, 0.7, 24), dMetalMat);
    roofCap.position.set(0, 15.1, -12);
    domus.add(rearMain, rearWing, atriumGlass, roofCap);

    // Monumental stepped granite terrace & entrance staircase descending toward promenade
    for (let s = 0; s < 6; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(22, 0.9, 3.2), dGraniteMat);
      step.position.set(0, 4.2 - s * 0.75, 29 + s * 2.8);
      domus.add(step);
    }

    // Detailed Sculpted Botero Bronze Warrior ("El Guerrero") on stepped granite plinth
    const bGrp = new THREE.Group();
    bGrp.position.set(22, 0, 34);
    const bPlinth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.3, 4.2), dGraniteMat);
    bPlinth.position.y = 0.65;
    const bBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 3.2), bronzeMat);
    bBase.position.y = 1.55;
    // Muscular rounded legs & greaves
    for (const lx of [-0.62, 0.62]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.36, 2.0, 12), bronzeMat);
      leg.position.set(lx, 2.75, 0);
      bGrp.add(leg);
    }
    // Signature voluptuous Botero cuirass torso & pauldrons
    const torso = new THREE.Mesh(new THREE.SphereGeometry(1.38, 16, 14), bronzeMat);
    torso.scale.set(1.05, 1.25, 0.95);
    torso.position.set(0, 4.75, 0);
    for (const sx of [-1.25, 1.25]) {
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), bronzeMat);
      pauldron.position.set(sx, 5.45, 0);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 1.8, 10), bronzeMat);
      arm.position.set(sx * 1.12, 4.45, 0.28);
      arm.rotation.z = sx > 0 ? -0.22 : 0.22;
      arm.rotation.x = -0.35;
      bGrp.add(pauldron, arm);
    }
    // Round bronze shield on left arm & short sword in right hand
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.18, 16), bronzeMat);
    shield.rotation.z = Math.PI / 2;
    shield.position.set(-1.75, 4.25, 0.55);
    const sword = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.9, 0.14), bronzeMat);
    sword.position.set(1.65, 5.1, 0.85);
    sword.rotation.x = 0.25;
    // Rounded helmeted head + visor + crest plume
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 12), bronzeMat);
    head.position.set(0, 6.55, 0);
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 1.25), bronzeMat);
    crest.position.set(0, 7.25, 0);
    bGrp.add(bPlinth, bBase, torso, shield, sword, head, crest);
    bGrp.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    domus.add(bGrp);

    group.add(domus);
  }

  // 7. OBELISCO MILLENNIUM (-1890, -10)
  {
    const mill = new THREE.Group();
    mill.position.set(-1890, getHeight(-1890, -10), -10);

    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(14, 15, 0.6, 16), graniteMat);
    plaza.position.y = 0.3;
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 7, 3.5, 8), graniteMat);
    plinth.position.y = 2.0;

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x99e6ff,
      emissive: 0x00c8ff,
      emissiveIntensity: 0.65,
      roughness: 0.12,
      metalness: 0.78,
    });
    nightEmissives.push(crystalMat);

    const needle = new THREE.Mesh(new THREE.ConeGeometry(2.6, 44, 4), crystalMat);
    needle.position.y = 25.5;
    needle.castShadow = true;

    // Gold/steel decorative rings along crystal obelisk
    for (let r = 0; r < 5; r++) {
      const ring = new THREE.Mesh(
        new THREE.BoxGeometry(4.2 - r * 0.6, 0.45, 4.2 - r * 0.6),
        new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 })
      );
      ring.position.y = 9 + r * 7;
      mill.add(ring);
    }

    mill.add(plaza, plinth, needle);
    group.add(mill);
  }

  // 8. TORRE DE HÉRCULES (-859.5, -1681.4) — Museum-Grade UNESCO Lighthouse (seated directly on continuous peninsula)
  let lighthouseBeam = null;
  {
    const torre = new THREE.Group();
    const tX = -859.5, tZ = -1681.4;
    const baseY = getHeight(tX, tZ);
    torre.position.set(tX, baseY, tZ);

    const torreTrimMat = new THREE.MeshStandardMaterial({ color: 0xede5d4, roughness: 0.62 });
    const ribMat = new THREE.MeshStandardMaterial({ color: 0x998b73, roughness: 0.82 });
    const shutterMat = new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.55 });

    // Solid granite foundation skirt anchored deeply into the real Punta Herminia hillside (NO floating island cupcake!)
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(36, 12, 36), romanGraniteMat);
    skirt.position.y = -6.0;
    torre.add(skirt);

    // Stepped Neoclassical Casa do Faro Base Terrace Platform + Wide Entrance Stairs
    const terrace = new THREE.Mesh(new THREE.BoxGeometry(34, 4.4, 34), romanGraniteMat);
    terrace.position.y = 2.2;
    terrace.castShadow = true;
    terrace.receiveShadow = true;
    torre.add(terrace);
    for (let s = 0; s < 5; s++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(10 + s * 0.8, 0.55, 2.2), torreTrimMat);
      st.position.set(0, 0.28 + (4 - s) * 0.45, 17.8 + s * 0.9);
      torre.add(st);
    }
    for (const [bx, bz, rot] of [[0, 16.5, 0], [0, -16.5, 0], [16.5, 0, Math.PI / 2], [-16.5, 0, Math.PI / 2]]) {
      const bal = createBalustrade(32.5, 1.2, torreTrimMat, 1.3);
      bal.position.set(bx, 4.4, bz);
      bal.rotation.y = rot;
      torre.add(bal);
    }

    // Main square Roman-granite shaft (11.8m x 11.8m x 34.4m) with corner pilasters, stringcourses & diagonal helical Roman ramp rib
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(11.8, 34.4, 11.8), romanGraniteMat);
    shaft.position.y = 4.4 + 17.2;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    torre.add(shaft);

    // Corner neoclassical stone pilasters
    for (const cx of [-5.85, 5.85]) {
      for (const cz of [-5.85, 5.85]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.95, 34.6, 0.95), torreTrimMat);
        pil.position.set(cx, 21.6, cz);
        torre.add(pil);
      }
    }
    // Horizontal moulded stringcourses dividing the 4 levels
    for (const sy of [13.0, 21.6, 30.2, 38.8]) {
      const course = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.55, 12.6), torreTrimMat);
      course.position.y = sy;
      torre.add(course);
    }

    // Roman arched entrance portal on South (+Z) face
    const door = new THREE.Mesh(new THREE.BoxGeometry(3.1, 4.4, 0.8), darkSlateMat);
    door.position.set(0, 6.6, 6.0);
    const doorArch = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.32, 6, 14, Math.PI), torreTrimMat);
    doorArch.position.set(0, 8.8, 6.12);
    torre.add(door, doorArch);

    // Deeply recessed shuttered vertical windows with sills & lintels on all 4 faces
    for (let lv = 0; lv < 3; lv++) {
      const wy = 16.5 + lv * 8.6;
      for (let face = 0; face < 4; face++) {
        const a = (face * Math.PI) / 2;
        for (const ox of [-2.4, 2.4]) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.4, 0.45), shutterMat);
          win.position.set(Math.sin(a) * 5.95 + Math.cos(a) * ox, wy, Math.cos(a) * 5.95 - Math.sin(a) * ox);
          win.rotation.y = a;
          const sill = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.24, 0.65), torreTrimMat);
          sill.position.set(Math.sin(a) * 6.05 + Math.cos(a) * ox, wy - 1.32, Math.cos(a) * 6.05 - Math.sin(a) * ox);
          sill.rotation.y = a;
          torre.add(win, sill);
        }
      }
    }

    // Iconic continuous diagonal helical stone rib (vestige of original Roman outer ramp)
    for (let level = 0; level < 3; level++) {
      const yBase = 10.5 + level * 9.8;
      for (let face = 0; face < 4; face++) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.9, 0.68), ribMat);
        const angle = (face * Math.PI) / 2;
        rib.position.set(Math.sin(angle) * 6.0, yBase + 3.2, Math.cos(angle) * 6.0);
        rib.rotation.y = angle;
        rib.rotation.z = 0.26;
        torre.add(rib);
      }
    }

    // Projecting top Neoclassical Cornice & Observation Gallery Balustrade
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(15.2, 2.2, 15.2), torreTrimMat);
    cornice.position.y = 39.9;
    torre.add(cornice);
    for (const [bx, bz, rot] of [[0, 7.3, 0], [0, -7.3, 0], [7.3, 0, Math.PI / 2], [-7.3, 0, Math.PI / 2]]) {
      const uBal = createBalustrade(14.4, 1.2, torreTrimMat, 1.1);
      uBal.position.set(bx, 41.0, bz);
      uBal.rotation.y = rot;
      torre.add(uBal);
    }

    // 4 Corner Pyramidal Buttresses (Gianni's transition to octagon)
    for (const [bx, bz] of [[-4.8, -4.8], [4.8, -4.8], [-4.8, 4.8], [4.8, 4.8]]) {
      const buttress = new THREE.Mesh(new THREE.ConeGeometry(2.3, 8.8, 4), romanGraniteMat);
      buttress.position.set(bx, 45.2, bz);
      buttress.rotation.y = Math.PI / 4;
      torre.add(buttress);
    }

    // Octagonal Upper Tower with 8 Arched Gallery Openings
    const upperTower = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.9, 12.2, 8), romanGraniteMat);
    upperTower.position.y = 47.0;
    upperTower.castShadow = true;
    torre.add(upperTower);
    for (let f = 0; f < 8; f++) {
      const a = (f / 8) * Math.PI * 2;
      const arch = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.8, 0.45), darkSlateMat);
      arch.position.set(Math.sin(a) * 4.35, 50.0, Math.cos(a) * 4.35);
      arch.rotation.y = a;
      torre.add(arch);
    }

    // Smaller Octagonal Lantern Room + Glowing Fresnel Beacon + Ribbed Copper Cupola
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff0aa,
      emissiveIntensity: 1.9,
      roughness: 0.1,
    });
    nightEmissives.push(beaconMat);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 4.6, 8), beaconMat);
    lantern.position.y = 55.4;
    torre.add(lantern);

    const dome = createRibbedDome(2.95, 1.05, 8, copperDomeMat, torreTrimMat, copperDomeMat);
    dome.position.y = 57.7;
    torre.add(dome);

    // Rotating Volumetric Lighthouse Light Beam
    lighthouseBeam = new THREE.Group();
    lighthouseBeam.position.y = 55.4;
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfff3b8,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beamGeo = new THREE.ConeGeometry(28, 360, 16, 1, true);
    beamGeo.translate(0, -180, 0);
    beamGeo.rotateX(Math.PI / 2);
    const beam1 = new THREE.Mesh(beamGeo, beamMat);
    const beam2 = new THREE.Mesh(beamGeo, beamMat);
    beam2.rotation.y = Math.PI;
    lighthouseBeam.add(beam1, beam2);
    torre.add(lighthouseBeam);

    group.add(torre);

    // 8b. ROSA DOS VENTOS — Exact OSM Position (-957.3, -1764.0)
    const rX = -957.3, rZ = -1764.0;
    const rosa = new THREE.Mesh(
      new THREE.CylinderGeometry(18, 19, 0.9, 32),
      new THREE.MeshStandardMaterial({ map: textures.rosaDosVentos, roughness: 0.7 })
    );
    rosa.position.set(rX, getHeight(rX, rZ) + 0.45, rZ);
    group.add(rosa);
  }

  // 8c. CAMPOS DE FÚTBOL DE LA TORRE (Arsenio Iglesias) & MINICAMPO DE GOLF ANEXO — Exact OSM Coordinates & Angles
  {
    const ct = new THREE.Group();
    const ctX = -539.3, ctZ = -1381.0; // Midpoint of real OSM pitches (-538.4,-1362) & (-540.2,-1400)
    const ctBaseY = Math.max(
      getHeight(ctX - 65, ctZ - 35),
      getHeight(ctX + 65, ctZ - 35),
      getHeight(ctX - 65, ctZ + 35),
      getHeight(ctX + 65, ctZ + 35)
    ) + 0.8;
    ct.position.set(ctX, ctBaseY, ctZ);
    ct.rotation.y = 0.150; // Exact OSM right-handed rotX (+0.153 / +0.148)

    const turfMat = new THREE.MeshStandardMaterial({ color: 0x2c8a3d, roughness: 0.9 });
    const turfAltMat = new THREE.MeshStandardMaterial({ color: 0x267935, roughness: 0.9 });
    const lineMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.4, metalness: 0.7 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x8d9299, roughness: 0.85 });
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff8dc, emissive: 0xffe8a0, emissiveIntensity: 0.9 });
    nightEmissives.push(lampMat);

    // Solid retaining terrace for the two parallel E-W pitches
    const terraceSkirt = new THREE.Mesh(new THREE.BoxGeometry(156, 8.0, 96), deckMat);
    terraceSkirt.position.set(0, -4.0, 0);
    terraceSkirt.receiveShadow = true;
    ct.add(terraceSkirt);

    const addPitchEW = (px, pz, pw, pd) => {
      const pitch = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.35, pd), turfMat);
      pitch.position.set(px, 0.18, pz);
      pitch.receiveShadow = true;
      const half = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, pd - 2), lineMat);
      half.position.set(px, 0.40, pz);
      const cRing = new THREE.Mesh(new THREE.TorusGeometry(Math.min(pw, pd) * 0.22, 0.2, 6, 24), lineMat);
      cRing.rotation.x = Math.PI / 2;
      cRing.position.set(px, 0.40, pz);
      for (const sx of [-1, 1]) {
        const goal = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.45, 7.3), lineMat);
        goal.position.set(px + sx * (pw * 0.5 - 1.0), 1.5, pz);
        ct.add(goal);
      }
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 16, 6), poleMat);
          mast.position.set(px + sx * (pw * 0.5 + 1.8), 8.0, pz + sz * (pd * 0.5 + 1.8));
          const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.0, 2.6), lampMat);
          lamp.position.set(px + sx * (pw * 0.5 + 1.8), 16.2, pz + sz * (pd * 0.5 + 1.8));
          ct.add(mast, lamp);
        }
      }
      ct.add(pitch, half, cRing);
    };

    addPitchEW(0, -21, 128, 34);
    addPitchEW(0, 20, 142, 42);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(52, 6.8, 10), new THREE.MeshStandardMaterial({ color: 0xeae5dc, roughness: 0.65 }));
    stand.position.set(-10, 3.4, -44);
    stand.castShadow = true;
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(54, 0.6, 13), poleMat);
    canopy.position.set(-10, 7.0, -42);
    ct.add(stand, canopy);

    group.add(ct);

    // Mini Golf / Pitch & Putt de la Torre (-269.3, -1482.2) — Exact OSM Position & Orientation (+0.137 rad)
    const gf = new THREE.Group();
    const gX = -269.3, gZ = -1482.2;
    const gBaseY = Math.max(getHeight(gX - 35, gZ - 60), getHeight(gX + 35, gZ + 60)) + 0.6;
    gf.position.set(gX, gBaseY, gZ);
    gf.rotation.y = 0.137; // Exact OSM right-handed rotZ

    const gSkirt = new THREE.Mesh(new THREE.BoxGeometry(88, 6.0, 198), deckMat);
    gSkirt.position.y = -3.0;
    const fairway = new THREE.Mesh(new THREE.BoxGeometry(86, 0.4, 196), turfAltMat);
    fairway.position.y = 0.2;
    fairway.receiveShadow = true;
    gf.add(gSkirt, fairway);

    const sandMat = new THREE.MeshStandardMaterial({ color: 0xe8d6a8, roughness: 0.95 });
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xd93838, roughness: 0.6 });
    const greens = [[-18, -72], [18, -46], [-16, -8], [20, 30], [-14, 62], [14, 82]];
    for (const [gx, gz] of greens) {
      const green = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 0.48, 18), turfMat);
      green.position.set(gx, 0.26, gz);
      const bunker = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 0.36, 12), sandMat);
      bunker.position.set(gx + 7.5, 0.22, gz + 3.5);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 6), lineMat);
      pin.position.set(gx, 1.9, gz);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.68, 0.08), flagMat);
      flag.position.set(gx + 0.58, 3.15, gz);
      gf.add(green, bunker, pin, flag);
    }
    group.add(gf);
  }

  // 8d. ANTIGUA PRISIÓN PROVINCIAL DE A CORUÑA (-661.7, -1279.4) — Historic 1888 Panoptic Star-Plan Prison
  {
    const pr = new THREE.Group();
    const pX = -661.7, pZ = -1279.4;
    pr.position.set(pX, getHeight(pX, pZ), pZ);
    pr.rotation.y = -0.32;

    const pTrimMat = new THREE.MeshStandardMaterial({ color: 0xece6da, roughness: 0.62 });
    const pWinMat = new THREE.MeshStandardMaterial({ color: 0x1b222b, roughness: 0.4 });

    // Solid granite foundation & outer perimeter curtain wall
    const pSkirt = new THREE.Mesh(new THREE.BoxGeometry(82, 5.0, 74), romanGraniteMat);
    pSkirt.position.y = -2.5;
    pr.add(pSkirt);

    for (const [wx, wz, ww, wd] of [
      [0, -35, 82, 2.2], [0, 35, 82, 2.2], [-40, 0, 2.2, 72], [40, 0, 2.2, 72],
    ]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(ww, 6.2, wd), romanGraniteMat);
      wall.position.set(wx, 3.1, wz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      pr.add(wall);
    }
    // 4 Corner circular sentry watchtowers (garitas)
    for (const sx of [-40, 40]) {
      for (const sz of [-35, 35]) {
        const wt = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 9.5, 10), romanGraniteMat);
        wt.position.set(sx, 4.75, sz);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(2.9, 2.6, 10), tileRoofMat);
        cap.position.set(sx, 10.8, sz);
        pr.add(wt, cap);
      }
    }

    // Central Octagonal Panoptic Rotunda + Ribbed Lantern Dome
    const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12.0, 14.5, 8), romanGraniteMat);
    rotunda.position.y = 7.25;
    rotunda.castShadow = true;
    const rDome = createRibbedDome(10.5, 0.72, 8, copperDomeMat, pTrimMat, pTrimMat);
    rDome.position.y = 14.5;
    pr.add(rotunda, rDome);

    // 4 Radiating Cell-Block Wings with pitched terracotta roofs & barred windows
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const wing = new THREE.Group();
      wing.rotation.y = a;
      const wBody = new THREE.Mesh(new THREE.BoxGeometry(10.5, 10.8, 22), romanGraniteMat);
      wBody.position.set(0, 5.4, 18.5);
      wBody.castShadow = true;
      const wRoof = createMansardRoof(11.0, 22.6, 2.6, 2.0, tileRoofMat);
      wRoof.position.set(0, 10.8, 18.5);
      for (let wz = 12; wz <= 25; wz += 4.2) {
        for (const sx of [-5.3, 5.3]) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.8, 1.2), pWinMat);
          win.position.set(sx, 7.2, wz);
          wing.add(win);
        }
      }
      wing.add(wBody, wRoof);
      pr.add(wing);
    }

    // Monumental arched gatehouse portal facing south (+Z)
    const gate = new THREE.Mesh(new THREE.BoxGeometry(14, 9.2, 5.2), romanGraniteMat);
    gate.position.set(0, 4.6, 35.0);
    const gateArch = new THREE.Mesh(new THREE.BoxGeometry(4.4, 5.0, 5.5), darkSlateMat);
    gateArch.position.set(0, 2.5, 35.0);
    pr.add(gate, gateArch);

    group.add(pr);
  }

  // 8e. PUNTA HERMINIA — CARACOLA, PARQUE ESCULTÓRICO, MIRADOR & ROCA COSTERA (-452.6, -1617.9)
  {
    const ph = new THREE.Group();
    const phX = -452.6, phZ = -1617.9;
    ph.position.set(phX, getHeight(phX, phZ), phZ);

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x565f6b, roughness: 0.45, metalness: 0.78 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x615e57, roughness: 0.94 });
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x456b38, roughness: 0.94 });
    const pathMat = new THREE.MeshStandardMaterial({ color: 0xc5baa4, roughness: 0.92 });

    const mirador = new THREE.Mesh(new THREE.CylinderGeometry(16, 18, 1.6, 20), romanGraniteMat);
    mirador.position.y = 0.8;
    const bal = new THREE.Mesh(new THREE.TorusGeometry(15.6, 0.26, 8, 28), steelMat);
    bal.rotation.x = Math.PI / 2;
    bal.position.y = 2.25;
    // Iconic spiral steel "Caracola" sculpture
    const caracola = new THREE.Mesh(new THREE.TorusGeometry(5.6, 1.35, 14, 28, Math.PI * 1.7), steelMat);
    caracola.position.set(0, 6.8, 0);
    caracola.rotation.y = 0.8;
    caracola.castShadow = true;
    // Coastal granite footpath heading west toward Torre de Hércules
    const footpath = new THREE.Mesh(new THREE.BoxGeometry(110, 0.35, 4.8), pathMat);
    footpath.position.set(-60, 0.2, -10);
    footpath.rotation.y = 0.14;
    // Sculpted coastal hillocks & granite cliff boulders
    for (const [hx, hz, hr, hh] of [[-28, 18, 16, 5.2], [24, -14, 14, 4.6], [-58, 12, 18, 6.0]]) {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(hr, 12, 8), hillMat);
      hill.scale.set(1.2, hh / hr, 1.0);
      hill.position.set(hx, 0.2, hz);
      ph.add(hill);
    }
    for (const [rx, rz, rs] of [[-18, 10, 3.6], [18, -8, 4.2], [10, 16, 2.8], [-12, -16, 4.4], [26, 8, 3.5], [-34, -22, 4.8]]) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), rockMat);
      rock.position.set(rx, rs * 0.35, rz);
      ph.add(rock);
    }
    ph.add(mirador, bal, caracola, footpath);
    group.add(ph);
  }

  // 9. AQUARIUM FINISTERRAE — CASA DOS PEIXES (-1125.8, -1453.7) — Exact OSM Coastal Pavilions & Seal Pool
  {
    const aq = new THREE.Group();
    const aX = -1125.8, aZ = -1453.7;
    aq.position.set(aX, getHeight(aX, aZ), aZ);
    aq.rotation.y = -0.571; // Exact OSM right-handed rotX

    const aqTrimMat = new THREE.MeshStandardMaterial({ color: 0xeae5da, roughness: 0.65 });
    const poolWaterMat = new THREE.MeshStandardMaterial({ color: 0x1e8ec4, roughness: 0.08, metalness: 0.35 });

    // Foundation skirt anchored into rocky headland
    const aqSkirt = new THREE.Mesh(new THREE.BoxGeometry(72, 6.0, 48), romanGraniteMat);
    aqSkirt.position.y = -3.0;
    aq.add(aqSkirt);

    // Low coastal granite museum wing with vaulted patinated copper roof
    const mainHall = new THREE.Mesh(new THREE.BoxGeometry(58, 9.2, 28), romanGraniteMat);
    mainHall.position.set(0, 4.6, 4);
    mainHall.castShadow = true;
    mainHall.receiveShadow = true;
    const vaultGeo = new THREE.CylinderGeometry(14.5, 14.5, 60, 20, 1, false, 0, Math.PI);
    vaultGeo.rotateZ(Math.PI / 2);
    const aqRoof = new THREE.Mesh(vaultGeo, copperDomeMat);
    aqRoof.scale.set(1, 0.32, 1);
    aqRoof.position.set(0, 9.2, 4);
    aq.add(mainHall, aqRoof);

    // Seaward panoramic glass viewing gallery facing Atlantic waves
    const aqGlass = new THREE.Mesh(new THREE.BoxGeometry(34, 6.5, 14), glassMat);
    aqGlass.position.set(-4, 3.8, -14);
    const aqTerrace = new THREE.Mesh(new THREE.BoxGeometry(74, 0.8, 52), aqTrimMat);
    aqTerrace.position.y = 0.4;
    aq.add(aqGlass, aqTerrace);

    // Outdoor oval turquoise Seal Pool (Focario) right beside the shore
    const sealRim = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12.2, 2.2, 20), aqTrimMat);
    sealRim.scale.set(1.4, 1, 0.9);
    sealRim.position.set(26, 1.1, -18);
    const sealWater = new THREE.Mesh(new THREE.CylinderGeometry(10.0, 10.0, 2.35, 20), poolWaterMat);
    sealWater.scale.set(1.4, 1, 0.9);
    sealWater.position.set(26, 1.12, -18);
    aq.add(sealRim, sealWater);

    group.add(aq);
  }

  // 10. MENHIRES POR LA PAZ — CAMPO DA RATA (-540, -1600)
  {
    const menhires = new THREE.Group();
    menhires.position.set(-540, getHeight(-540, -1600), -1600);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = 24;
      const h = 4.2 + (i % 3) * 1.1;
      const stone = new THREE.Mesh(new THREE.BoxGeometry(1.6, h, 1.2), romanGraniteMat);
      stone.position.set(Math.cos(a) * r, h * 0.5, Math.sin(a) * r);
      stone.rotation.y = -a;
      stone.castShadow = true;
      menhires.add(stone);
    }
    group.add(menhires);
  }

  // 11. MONTE DE SAN PEDRO (-3102, -707)
  let elevatorSphere = null;
  {
    const sp = new THREE.Group();
    sp.position.set(-3102, getHeight(-3102, -707) - 34, -707);

    const hill = new THREE.Mesh(
      new THREE.CylinderGeometry(95, 165, 38, 18),
      new THREE.MeshStandardMaterial({ color: 0x456338, roughness: 0.92 })
    );
    hill.position.y = 18;
    hill.receiveShadow = true;
    sp.add(hill);

    // Cúpula Atlántica (geodesic glass dome with structural ring)
    const cupulaBase = new THREE.Mesh(new THREE.CylinderGeometry(16, 17, 4, 16), graniteMat);
    cupulaBase.position.set(-12, 38.5, -8);
    const cupulaDome = new THREE.Mesh(
      new THREE.SphereGeometry(15.5, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: 0x8ad8ff,
        emissive: 0x1a5577,
        emissiveIntensity: 0.45,
        roughness: 0.12,
        metalness: 0.8,
      })
    );
    cupulaDome.position.set(-12, 40.5, -8);
    const cupulaFrame = new THREE.Mesh(
      new THREE.SphereGeometry(15.7, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xd9e8f5, wireframe: true, transparent: true, opacity: 0.4 })
    );
    cupulaFrame.position.copy(cupulaDome.position);
    nightEmissives.push(cupulaDome.material);
    sp.add(cupulaBase, cupulaDome, cupulaFrame);

    // Historic Vickers 381mm Coastal Artillery Cannons
    for (const [cx, cz] of [[24, -18], [32, 12]]) {
      const gunBase = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5, 2.0, 12), graniteMat);
      gunBase.position.set(cx, 37.5, cz);
      const turret = new THREE.Mesh(new THREE.BoxGeometry(5.5, 2.5, 4.5), darkSlateMat);
      turret.position.set(cx, 39.2, cz);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.75, 12, 8), darkSlateMat);
      barrel.rotation.z = Math.PI / 2 - 0.18;
      barrel.position.set(cx + 4.5, 40.2, cz);
      sp.add(gunBase, turret, barrel);
    }

    // Ascensor Panorámico Esférico
    const rail = new THREE.Mesh(new THREE.BoxGeometry(2.4, 46, 2.4), darkSlateMat);
    rail.position.set(112, 20, 12);
    rail.rotation.z = 0.35;
    sp.add(rail);

    elevatorSphere = new THREE.Mesh(
      new THREE.SphereGeometry(4.4, 16, 14),
      new THREE.MeshStandardMaterial({
        color: 0xbef2ff,
        emissive: 0x00d2ff,
        emissiveIntensity: 0.7,
        roughness: 0.1,
        metalness: 0.85,
      })
    );
    elevatorSphere.position.set(112, 22, 12);
    nightEmissives.push(elevatorSphere.material);
    sp.add(elevatorSphere);

    group.add(sp);
  }

  // 12. CASA DE LAS CIENCIAS — PARQUE DE SANTA MARGARITA (-1353, 1074)
  {
    const cc = new THREE.Group();
    cc.position.set(-1353, getHeight(-1353, 1074), 1074);

    const mound = new THREE.Mesh(
      new THREE.CylinderGeometry(44, 62, 7, 16),
      new THREE.MeshStandardMaterial({ color: 0x3b6e3c, roughness: 0.92 })
    );
    mound.position.y = 3.5;
    cc.add(mound);

    // Octagonal Galician palace
    const palace = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 12, 8), graniteMat);
    palace.position.y = 12.5;
    palace.castShadow = true;
    cc.add(palace);

    // 8-hipped dark slate roof
    const slateRoof = new THREE.Mesh(new THREE.ConeGeometry(18, 5, 8), darkSlateMat);
    slateRoof.position.y = 21;
    cc.add(slateRoof);

    // White geodesic planetarium dome
    const planetariumDome = new THREE.Mesh(
      new THREE.SphereGeometry(7.8, 18, 12),
      new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 0.32 })
    );
    planetariumDome.position.y = 24;
    planetariumDome.castShadow = true;
    cc.add(planetariumDome);

    group.add(cc);
  }

  // 13. ESTACIÓN DE A CORUÑA — SAN CRISTÓBAL (-1126, 1965)
  {
    const st = new THREE.Group();
    st.position.set(-1126, getHeight(-1126, 1965), 1965);

    // L-shaped rustic granite terminal
    const front = new THREE.Mesh(new THREE.BoxGeometry(74, 15, 16), romanGraniteMat);
    front.position.y = 7.5;
    front.castShadow = true;
    front.receiveShadow = true;

    const sideWing = new THREE.Mesh(new THREE.BoxGeometry(18, 13, 46), romanGraniteMat);
    sideWing.position.set(-28, 6.5, 22);
    sideWing.castShadow = true;

    // Tall vertical glass bays on plaza facade
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const bay = new THREE.Mesh(new THREE.BoxGeometry(4.2, 10.5, 0.5), glassMat);
      bay.position.set(i * 9.5, 7.5, -8.1);
      st.add(bay);
    }

    // Corner clock tower
    const archTower = new THREE.Mesh(new THREE.BoxGeometry(14, 24, 16), romanGraniteMat);
    archTower.position.set(-28, 12, -2);
    archTower.castShadow = true;

    const clockMat = new THREE.MeshStandardMaterial({ color: 0xfff3d1, emissive: 0xffc864, emissiveIntensity: 0.7 });
    nightEmissives.push(clockMat);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(2.1, 16), clockMat);
    clock.position.set(-28, 19, -10.2);
    clock.rotation.y = Math.PI;

    // Curved steel-and-glass railway train shed
    const shed = new THREE.Mesh(
      new THREE.CylinderGeometry(24, 24, 95, 16, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x4b5663, roughness: 0.45, metalness: 0.55 })
    );
    shed.rotation.z = Math.PI / 2;
    shed.rotation.y = Math.PI / 2;
    shed.scale.set(1, 0.55, 1);
    shed.position.set(6, 0, 56);

    st.add(front, sideWing, archTower, clock, shed);
    group.add(st);
  }

  // ============================================================================
  // BLOQUE 1: IGLESIAS HISTÓRICAS & PLAZAS DE CIUDAD VIEJA
  // ============================================================================
  const roseWinMat = new THREE.MeshStandardMaterial({
    color: 0x3b4d6b,
    emissive: 0xffb85c,
    emissiveIntensity: 0.4,
    roughness: 0.25,
  });
  nightEmissives.push(roseWinMat);

  // 14. COLEGIATA DE SANTA MARÍA DO CAMPO (279.5, 6.7)
  {
    const sm = new THREE.Group();
    sm.position.set(279.0, getHeight(279.0, 6.9), 6.9);
    sm.rotation.y = -0.023; // Exact OSM right-handed rotX (-1.3°)

    // 3-aisle stepped Romanesque nave
    const mainNave = new THREE.Mesh(new THREE.BoxGeometry(14, 11.5, 28), romanGraniteMat);
    mainNave.position.y = 5.75;
    mainNave.castShadow = true;
    mainNave.receiveShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(10.5, 4.5, 4), tileRoofMat);
    roof.scale.set(1, 1, 2.0);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 13.7;

    // Polygonal apse
    const apse = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 9.5, 6), romanGraniteMat);
    apse.position.set(0, 4.75, -15.5);

    // Recessed Romanesque portal with arched ring & Rose Window (Rosetón)
    const portal = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.8, 1.4), darkSlateMat);
    portal.position.set(0, 2.4, 14.1);
    const portalArch = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.35, 6, 12, Math.PI), romanGraniteMat);
    portalArch.position.set(0, 4.4, 14.2);
    const roseton = new THREE.Mesh(new THREE.CircleGeometry(1.8, 16), roseWinMat);
    roseton.position.set(0, 8.2, 14.15);

    // Lateral Romanesque Buttresses along nave
    for (const bz of [-8, 0, 8]) {
      for (const bx of [-7.2, 7.2]) {
        const butt = new THREE.Mesh(new THREE.BoxGeometry(0.9, 10.5, 1.1), romanGraniteMat);
        butt.position.set(bx, 5.25, bz);
        sm.add(butt);
      }
    }

    // Square Romanesque Bell Tower with Arched Belfry Openings & Pyramidal Spire
    const tower = new THREE.Mesh(new THREE.BoxGeometry(5.8, 20, 5.8), romanGraniteMat);
    tower.position.set(-5.5, 10, 10);
    tower.castShadow = true;
    const belfry = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, 6.0), darkSlateMat);
    belfry.position.set(-5.5, 17.2, 10);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(4.4, 5.5, 4), romanGraniteMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.set(-5.5, 22.7, 10);

    // Stone Cruceiro in front of church
    const cBase = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 0.8, 6), graniteMat);
    cBase.position.set(4, 0.4, 19);
    const cShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 4.2, 8), graniteMat);
    cShaft.position.set(4, 2.9, 19);
    const cArm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 0.22), graniteMat);
    cArm.position.set(4, 4.6, 19);

    sm.add(mainNave, roof, apse, portal, portalArch, roseton, tower, belfry, spire, cBase, cShaft, cArm);
    group.add(sm);
  }

  // 15. IGLESIA DE SANTIAGO DA CORUÑA (172.6, 145.5)
  {
    const ig = new THREE.Group();
    ig.position.set(172.2, getHeight(172.2, 145.3), 145.3);
    ig.rotation.y = -0.176; // Exact OSM right-handed rotX (-10.1°)

    const nave = new THREE.Mesh(new THREE.BoxGeometry(13, 11, 26), romanGraniteMat);
    nave.position.y = 5.5;
    nave.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(9.5, 4.2, 4), tileRoofMat);
    roof.scale.set(1, 1, 1.9);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 13.1;

    const apse = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 9.2, 10), romanGraniteMat);
    apse.position.set(0, 4.6, -14);

    const portal = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.8, 1.2), darkSlateMat);
    portal.position.set(0, 2.4, 13.1);
    const roseton = new THREE.Mesh(new THREE.CircleGeometry(1.6, 16), roseWinMat);
    roseton.position.set(0, 7.8, 13.15);

    const tower = new THREE.Mesh(new THREE.BoxGeometry(5.2, 19, 5.2), romanGraniteMat);
    tower.position.set(5.2, 9.5, 9.5);
    tower.castShadow = true;
    const tRoof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 3.6, 4), tileRoofMat);
    tRoof.rotation.y = Math.PI / 4;
    tRoof.position.set(5.2, 20.8, 9.5);

    ig.add(nave, roof, apse, portal, roseton, tower, tRoof);
    group.add(ig);
  }

  // 16. IGLESIA DE SAN JORGE / SAN XURXO (-111.9, -94.7) — Exact OSM Footprint & Orientation
  {
    const sj = new THREE.Group();
    sj.position.set(-111.9, getHeight(-111.9, -94.7), -94.7);
    // Long axis runs WNW->ESE along (+56.54, +17.79); local +Z points toward ESE Plaza de San Jorge facade
    sj.rotation.y = Math.atan2(56.54, 17.79);

    const whiteStoneMat = new THREE.MeshStandardMaterial({ color: 0xeee9df, roughness: 0.65 });
    const darkGlassMat = new THREE.MeshStandardMaterial({ color: 0x1c2c3d, roughness: 0.2, metalness: 0.55 });

    // Long 56m Granite Nave + Lower Side Chapels
    const nave = new THREE.Mesh(new THREE.BoxGeometry(14.5, 14.5, 52), romanGraniteMat);
    nave.position.set(0, 7.25, -2);
    nave.castShadow = true;
    nave.receiveShadow = true;
    const aisles = new THREE.Mesh(new THREE.BoxGeometry(21.5, 8.8, 46), romanGraniteMat);
    aisles.position.set(0, 4.4, -3);
    aisles.castShadow = true;

    // Pitched Terracotta Roof over nave (aligned along Z axis with nave)
    const naveRoof = createMansardRoof(15.2, 52.4, 3.8, 6.0, tileRoofMat);
    naveRoof.position.set(0, 14.5, -2);

    // Lateral Buttresses
    for (let bz = -20; bz <= 16; bz += 9) {
      for (const bx of [-11.0, 11.0]) {
        const butt = new THREE.Mesh(new THREE.BoxGeometry(1.1, 8.6, 1.3), whiteStoneMat);
        butt.position.set(bx, 4.3, bz);
        sj.add(butt);
      }
    }

    // Monumental Baroque Facade (facing Plaza de San Jorge at local +Z = +24.5)
    const facade = new THREE.Mesh(new THREE.BoxGeometry(22.2, 18.0, 2.2), romanGraniteMat);
    facade.position.set(0, 9.0, 24.5);
    facade.castShadow = true;

    // Entrance granite steps
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(12.0 + s * 1.2, 0.25, 1.4 + s * 0.7), whiteStoneMat);
      step.position.set(0, 0.12 + (2 - s) * 0.22, 26.2 + s * 0.45);
      sj.add(step);
    }

    // Giant Baroque Pilasters framing the 3 facade streets
    for (const px of [-9.5, -4.2, 4.2, 9.5]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(1.0, 17.5, 0.8), whiteStoneMat);
      pil.position.set(px, 8.75, 25.8);
      sj.add(pil);
    }

    // Recessed Arched Portal, Choir Window & Saint George Niche
    const portal = new THREE.Mesh(new THREE.BoxGeometry(4.2, 5.4, 0.8), darkSlateMat);
    portal.position.set(0, 3.0, 25.6);
    const portalArch = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.32, 6, 14, Math.PI), whiteStoneMat);
    portalArch.position.set(0, 5.4, 25.8);
    const choirWin = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.8, 0.5), darkGlassMat);
    choirWin.position.set(0, 10.6, 25.7);
    const niche = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.6, 10), whiteStoneMat);
    niche.position.set(0, 15.2, 25.8);

    // Curved Baroque Central Pediment & Cross (facing +Z flat against facade)
    const pedShape = new THREE.Shape();
    pedShape.absarc(0, 0, 4.6, 0, Math.PI, false);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.8, bevelEnabled: false, curveSegments: 16 });
    pedGeo.translate(0, 0, -0.9);
    const ped = new THREE.Mesh(pedGeo, whiteStoneMat);
    ped.position.set(0, 18.0, 24.5);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 0.32), whiteStoneMat);
    crossV.position.set(0, 23.2, 24.5);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.32, 0.32), whiteStoneMat);
    crossH.position.set(0, 23.8, 24.5);

    // Twin Slender Baroque Bell Towers with Arched Belfries, Balustrades & Ribbed Cupolas
    for (const tx of [-8.2, 8.2]) {
      const tBody = new THREE.Mesh(new THREE.BoxGeometry(5.2, 25.5, 5.2), romanGraniteMat);
      tBody.position.set(tx, 12.75, 23.6);
      tBody.castShadow = true;
      const tCornice = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.55, 5.9), whiteStoneMat);
      tCornice.position.set(tx, 25.5, 23.6);
      const tBal = createBalustrade(5.5, 0.9, whiteStoneMat, 1.1);
      tBal.position.set(tx, 25.8, 26.3);
      for (let f = 0; f < 4; f++) {
        const a = (f * Math.PI) / 2;
        const belfry = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.2, 0.5), darkSlateMat);
        belfry.position.set(tx + Math.sin(a) * 2.55, 22.0, 23.6 + Math.cos(a) * 2.55);
        belfry.rotation.y = a;
        sj.add(belfry);
      }
      const cupola = createRibbedDome(2.25, 1.45, 8, romanGraniteMat, whiteStoneMat, whiteStoneMat);
      cupola.position.set(tx, 25.8, 23.6);
      sj.add(tBody, tCornice, tBal, cupola);
    }

    sj.add(nave, aisles, naveRoof, facade, portal, portalArch, choirWin, niche, ped, crossV, crossH);
    group.add(sj);
  }

  // 16b. MERCADO MUNICIPAL DE SAN AGUSTÍN (-167.3, -141.3) — 1932 Rationalist Parabolic Shell
  {
    const ma = new THREE.Group();
    ma.position.set(-167.3, getHeight(-167.3, -141.3), -141.3);
    ma.rotation.y = Math.atan2(4.66, 49.33); // Exact ~5.4° N-S orientation

    const mLen = 64;
    const mW = 38;
    const concreteWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.65 });
    const shellRoofMat = new THREE.MeshStandardMaterial({ color: 0x7a838e, roughness: 0.45, metalness: 0.35 });
    const glassBandMat = new THREE.MeshStandardMaterial({
      color: 0x1e3346,
      emissive: 0xffd58a,
      emissiveIntensity: 0.25,
      roughness: 0.16,
      metalness: 0.6,
    });
    nightEmissives.push(glassBandMat);

    // Lower Rationalist Perimeter Plinth (extends 4m below origin to seat cleanly on sloping plaza) & Recessed Commercial Doors
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(mW, 9.2, mLen), concreteWhiteMat);
    plinth.position.y = 0.6;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    ma.add(plinth);

    for (let z = -mLen / 2 + 6; z <= mLen / 2 - 6; z += 10) {
      for (const side of [-1, 1]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.2, 5.6), glassBandMat);
        win.position.set(side * (mW / 2 + 0.05), 2.5, z);
        ma.add(win);
      }
    }

    // Iconic Parabolic Barrel-Vaulted Concrete Shell Roof (Tenreiro & Estellés, 1932)
    const vaultShape = new THREE.Shape();
    const hw = mW * 0.5;
    vaultShape.moveTo(-hw, 0);
    vaultShape.quadraticCurveTo(0, 14.5, hw, 0);
    vaultShape.lineTo(hw - 1.2, 0);
    vaultShape.quadraticCurveTo(0, 12.8, -hw + 1.2, 0);
    vaultShape.closePath();

    const vaultGeo = new THREE.ExtrudeGeometry(vaultShape, { depth: mLen, bevelEnabled: false, curveSegments: 24 });
    vaultGeo.translate(0, 5.0, -mLen * 0.5);
    const vault = new THREE.Mesh(vaultGeo, shellRoofMat);
    vault.castShadow = true;
    vault.receiveShadow = true;
    ma.add(vault);

    // External white structural concrete ribs across the parabolic shell
    for (let z = -mLen / 2 + 4; z <= mLen / 2 - 4; z += 8) {
      const ribGeo = new THREE.ExtrudeGeometry(vaultShape, { depth: 0.9, bevelEnabled: false, curveSegments: 20 });
      ribGeo.translate(0, 5.18, z - 0.45);
      const rib = new THREE.Mesh(ribGeo, concreteWhiteMat);
      ma.add(rib);
    }

    // Glazed Rationalist End Gables (North & South facades with vertical mullions)
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-hw + 0.8, 0);
    gableShape.quadraticCurveTo(0, 13.0, hw - 0.8, 0);
    gableShape.closePath();
    const gableGeo = new THREE.ShapeGeometry(gableShape, 20);
    for (const sz of [-1, 1]) {
      const gable = new THREE.Mesh(gableGeo, glassBandMat);
      gable.position.set(0, 5.0, sz * (mLen / 2 - 0.35));
      if (sz === -1) gable.rotation.y = Math.PI;
      ma.add(gable);
      // Rationalist vertical mullions across the glazed gable
      for (let mx = -14; mx <= 14; mx += 4.6) {
        const frac = 1 - (mx * mx) / (hw * hw);
        const mh = Math.max(0.5, frac * 12.6);
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.32, mh, 0.38), concreteWhiteMat);
        mullion.position.set(mx, 5.0 + mh * 0.5, sz * (mLen / 2 - 0.25));
        ma.add(mullion);
      }
      // Central entrance canopy
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(14, 0.55, 3.2), concreteWhiteMat);
      canopy.position.set(0, 4.4, sz * (mLen / 2 + 1.2));
      ma.add(canopy);
    }

    group.add(ma);
  }

  // 17. IGLESIA DE SAN NICOLÁS (-211.6, -61.0) — Exact OSM Position & Upgraded Baroque Facade
  {
    const sn = new THREE.Group();
    sn.position.set(-211.6, getHeight(-211.6, -61.0), -61.0);
    sn.rotation.y = 0.279; // Exact OSM -16.0°

    const snTrimMat = new THREE.MeshStandardMaterial({ color: 0xf0ece2, roughness: 0.6 });
    const snSkirt = new THREE.Mesh(new THREE.BoxGeometry(18, 3.0, 32), romanGraniteMat);
    snSkirt.position.set(0, -1.5, 0);
    const nave = new THREE.Mesh(new THREE.BoxGeometry(16.5, 13.5, 30), romanGraniteMat);
    nave.position.y = 6.75;
    nave.castShadow = true;
    const roof = createMansardRoof(17.2, 30.6, 3.6, 4.8, tileRoofMat);
    roof.position.y = 13.5;

    // Lateral buttresses
    for (let bz = -10; bz <= 10; bz += 6.6) {
      for (const bx of [-8.6, 8.6]) {
        const butt = new THREE.Mesh(new THREE.BoxGeometry(1.0, 9.2, 1.2), snTrimMat);
        butt.position.set(bx, 4.6, bz);
        sn.add(butt);
      }
    }

    // Baroque Facade (+Z) with portal, pilasters, curved pediment, cross & tall belfry tower
    const portal = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.8, 0.7), darkSlateMat);
    portal.position.set(0, 2.4, 15.1);
    const portalArch = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.26, 6, 14, Math.PI), snTrimMat);
    portalArch.position.set(0, 4.8, 15.25);
    const roseWin = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.4, 16), new THREE.MeshStandardMaterial({ color: 0x1c2e40, roughness: 0.2 }));
    roseWin.rotation.x = Math.PI / 2;
    roseWin.position.set(0, 9.8, 15.05);
    for (const px of [-7.2, -3.4, 3.4, 7.2]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.9, 13.5, 0.65), snTrimMat);
      pil.position.set(px, 6.75, 15.2);
      sn.add(pil);
    }
    const pedShape = new THREE.Shape();
    pedShape.absarc(0, 0, 4.2, 0, Math.PI, false);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.4, bevelEnabled: false, curveSegments: 16 });
    pedGeo.translate(0, 0, -0.7);
    const ped = new THREE.Mesh(pedGeo, snTrimMat);
    ped.position.set(0, 13.5, 14.6);

    const belfry = new THREE.Mesh(new THREE.BoxGeometry(5.2, 22.5, 5.2), romanGraniteMat);
    belfry.position.set(-5.6, 11.25, 13.4);
    belfry.castShadow = true;
    const bBal = createBalustrade(5.6, 0.9, snTrimMat, 1.1);
    bBal.position.set(-5.6, 22.6, 16.0);
    const bCupola = createRibbedDome(2.35, 1.35, 8, copperDomeMat, snTrimMat, snTrimMat);
    bCupola.position.set(-5.6, 22.7, 13.4);

    sn.add(snSkirt, nave, roof, portal, portalArch, roseWin, ped, belfry, bBal, bCupola);
    group.add(sn);
  }

  // 18. CONVENTO / IGLESIA DE SANTO DOMINGO (406.9, 68.7) — Exact OSM Position & Orientation (+0.453 rad)
  {
    const sd = new THREE.Group();
    sd.position.set(406.9, getHeight(406.9, 68.7), 68.7);
    sd.rotation.y = 0.453;

    const sdTrimMat = new THREE.MeshStandardMaterial({ color: 0xf0ece2, roughness: 0.6 });
    const sdSkirt = new THREE.Mesh(new THREE.BoxGeometry(24, 3.0, 42), romanGraniteMat);
    sdSkirt.position.set(0, -1.5, 0);

    // Main Baroque Church Nave + Adjacent Convent Wing
    const nave = new THREE.Mesh(new THREE.BoxGeometry(16, 14.0, 38), romanGraniteMat);
    nave.position.set(-3, 7.0, 0);
    nave.castShadow = true;
    const naveRoof = createMansardRoof(16.6, 38.6, 3.8, 5.2, tileRoofMat);
    naveRoof.position.set(-3, 14.0, 0);

    const cloister = new THREE.Mesh(new THREE.BoxGeometry(14, 9.5, 28), romanGraniteMat);
    cloister.position.set(11, 4.75, -3);
    cloister.castShadow = true;
    const cloisterRoof = createMansardRoof(14.6, 28.6, 2.8, 3.2, tileRoofMat);
    cloisterRoof.position.set(11, 9.5, -3);

    // Baroque Facade Portal & Niche (+Z)
    const portal = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.0, 0.7), darkSlateMat);
    portal.position.set(-3, 2.5, 19.1);
    const portalArch = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.28, 6, 14, Math.PI), sdTrimMat);
    portalArch.position.set(-3, 5.0, 19.25);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.4, 0.32), sdTrimMat);
    crossV.position.set(-3, 18.6, 18.6);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.32, 0.32), sdTrimMat);
    crossH.position.set(-3, 19.2, 18.6);

    // Iconic Octagonal Baroque Bell Tower of Santo Domingo
    const octTower = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.4, 24, 8), romanGraniteMat);
    octTower.position.set(4.2, 12.0, 15.2);
    octTower.castShadow = true;
    const octCornice = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.6, 8), sdTrimMat);
    octCornice.position.set(4.2, 24.0, 15.2);
    const octCupola = createRibbedDome(2.9, 1.35, 8, romanGraniteMat, sdTrimMat, sdTrimMat);
    octCupola.position.set(4.2, 24.3, 15.2);

    sd.add(sdSkirt, nave, naveRoof, cloister, cloisterRoof, portal, portalArch, crossV, crossH, octTower, octCornice, octCupola);
    group.add(sd);
  }

  // 19. JARDÍN DE SAN CARLOS & FRENTE AMURALLADO (396.1, 200.2) — Real Position Overlooking O Parrote
  {
    const sc = new THREE.Group();
    const scX = 396.1, scZ = 200.2;
    sc.position.set(scX, getHeight(scX, scZ), scZ);
    sc.rotation.y = -0.103; // Aligned cleanly with adjacent Museo Militar & O Parrote wall

    const scTrimMat = new THREE.MeshStandardMaterial({ color: 0xded7c8, roughness: 0.65 });
    const scTreeMat = new THREE.MeshStandardMaterial({ color: 0x2c4d2e, roughness: 0.88 });
    const scTrunkMat = new THREE.MeshStandardMaterial({ color: 0x4b382a, roughness: 0.9 });
    const scGravelMat = new THREE.MeshStandardMaterial({ color: 0xc8bfa9, roughness: 0.94 });

    // Fortified battered stone bastion retaining walls (Muralla de O Parrote) descending to ground/bay
    const wall = new THREE.Mesh(new THREE.BoxGeometry(58, 11.5, 48), romanGraniteMat);
    wall.position.y = -1.2;
    wall.castShadow = true;
    wall.receiveShadow = true;
    const coping = new THREE.Mesh(new THREE.BoxGeometry(59.2, 0.9, 49.2), scTrimMat);
    coping.position.y = 4.6;
    const lawn = new THREE.Mesh(
      new THREE.BoxGeometry(54, 0.4, 44),
      new THREE.MeshStandardMaterial({ map: textures.grass, roughness: 0.92 })
    );
    lawn.position.y = 4.95;
    // Crossed gravel garden walkways
    const pathX = new THREE.Mesh(new THREE.BoxGeometry(52, 0.48, 5.2), scGravelMat);
    pathX.position.y = 5.0;
    const pathZ = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.48, 42), scGravelMat);
    pathZ.position.y = 5.0;
    sc.add(wall, coping, lawn, pathX, pathZ);

    // Corner cylindrical sentry bartizans (garitas) overlooking the harbor
    for (const [gx, gz] of [[-29, 24], [29, 24], [29, -24]]) {
      const sTurret = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.75, 5.8, 10), romanGraniteMat);
      sTurret.position.set(gx, 4.8, gz);
      const sCap = new THREE.Mesh(new THREE.ConeGeometry(2.15, 2.4, 10), scTrimMat);
      sCap.position.set(gx, 8.9, gz);
      sc.add(sTurret, sCap);
    }

    // Perimeter stone parapet balustrade
    const parS = createBalustrade(54, 1.15, scTrimMat, 1.3);
    parS.position.set(0, 5.1, 22.8);
    const parE = createBalustrade(44, 1.15, scTrimMat, 1.3);
    parE.rotation.y = Math.PI / 2;
    parE.position.set(27.8, 5.1, 0);
    sc.add(parS, parE);

    // Mature garden elms & cypresses framing Sir John Moore's tomb
    for (const [tx, tz] of [[-18, -12], [18, -12], [-18, 12], [18, 12], [-10, -14], [10, 14]]) {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 5.5, 6), scTrunkMat);
      tr.position.set(tx, 7.6, tz);
      const cr = new THREE.Mesh(new THREE.SphereGeometry(4.2, 8, 7), scTreeMat);
      cr.position.set(tx, 11.8, tz);
      cr.castShadow = true;
      sc.add(tr, cr);
    }

    // Sir John Moore Neoclassical Granite Mausoleum (stepped plinth + sarcophagus + urn)
    const tombBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.2, 7.2), graniteMat);
    tombBase.position.y = 5.6;
    const tombBody = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.2, 3.8), scTrimMat);
    tombBody.position.y = 7.8;
    const urn = new THREE.Mesh(new THREE.SphereGeometry(1.0, 12, 10), scTrimMat);
    urn.position.y = 10.2;
    sc.add(tombBase, tombBody, urn);

    group.add(sc);
  }

  // 19b. HOSPITAL MILITAR / ABENTE Y LAGO (513.3, 222.4) — Real Position & Alignment (-0.103 rad)
  {
    const hm = new THREE.Group();
    const hmX = 513.3, hmZ = 222.4;
    hm.position.set(hmX, getHeight(hmX, hmZ), hmZ);
    hm.rotation.y = -0.103; // Aligned with Museo Militar & Parrote street grid

    const hmStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, map: textures.romanGranite, roughness: 0.7 });
    const hmTrimMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e7, roughness: 0.54 });
    const hmWinMat = new THREE.MeshStandardMaterial({ color: 0x1a2e42, roughness: 0.2, metalness: 0.55 });

    const hmSkirt = new THREE.Mesh(new THREE.BoxGeometry(58, 4.0, 32), hmStoneMat);
    hmSkirt.position.y = -2.0;
    const hmBody = new THREE.Mesh(new THREE.BoxGeometry(58, 15.0, 30), hmStoneMat);
    hmBody.position.y = 7.5;
    hmBody.castShadow = true;
    hmBody.receiveShadow = true;
    const hmRoof = createMansardRoof(58.6, 30.6, 3.4, 2.8, tileRoofMat);
    hmRoof.position.y = 15.0;
    hm.add(hmSkirt, hmBody, hmRoof);

    // Central projecting pedimented entrance wing
    const center = new THREE.Mesh(new THREE.BoxGeometry(16, 16.5, 32.4), hmStoneMat);
    center.position.y = 8.25;
    const ent = new THREE.Mesh(new THREE.BoxGeometry(4.8, 5.2, 0.8), darkSlateMat);
    ent.position.set(0, 2.6, 16.3);
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-8.2, 0);
    pedShape.lineTo(8.2, 0);
    pedShape.lineTo(0, 3.0);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.0, bevelEnabled: false });
    pedGeo.translate(0, 0, -0.5);
    const ped = new THREE.Mesh(pedGeo, hmTrimMat);
    ped.position.set(0, 16.5, 16.0);
    hm.add(center, ent, ped);

    for (let f = 0; f < 3; f++) {
      const wy = 4.2 + f * 4.1;
      for (let wx = -24; wx <= 24; wx += 4.8) {
        if (f === 0 && Math.abs(wx) < 4) continue;
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.35, 0.3), hmWinMat);
        win.position.set(wx, wy, 15.1 + (Math.abs(wx) <= 8 ? 1.2 : 0));
        hm.add(win);
      }
    }

    group.add(hm);
  }

  // 20. TORRE DE CONTROL MARÍTIMO (775, 303) — Straddling Dique de Abrigo (moved ~200m NW to exact espigón position!)
  {
    const cm = new THREE.Group();
    const cmX = 775, cmZ = 303;
    cm.position.set(cmX, Math.max(2.6, getHeight(cmX, cmZ)), cmZ);
    cm.rotation.y = -0.469 + Math.PI / 2; // Twins piers straddle the Dique de Abrigo breakwater road cleanly!

    const concMat = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, roughness: 0.86, metalness: 0.05 });
    const concDarkMat = new THREE.MeshStandardMaterial({ color: 0x8d9297, roughness: 0.9 });
    const cmSteelMat = new THREE.MeshStandardMaterial({ color: 0x262d35, roughness: 0.36, metalness: 0.78 });
    const cmGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0e2438,
      emissive: 0x8ed6ff,
      emissiveIntensity: 0.22,
      roughness: 0.08,
      metalness: 0.88,
    });
    const beaconMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xff1e1e, emissiveIntensity: 1.6 });
    nightEmissives.push(cmGlassMat, beaconMat);

    // Massive twin parallel vertical exposed-concrete piers (~78m tall) straddling the pier roadway (forming the iconic "H")
    const pierH = 78;
    const pierSep = 11.5; // Half-span from center (total gap allows Dique road traffic underneath!)
    for (const sx of [-1, 1]) {
      const px = sx * pierSep;
      // Foundation skirt into Dique de Abrigo
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(9.6, 4.0, 12.6), concDarkMat);
      skirt.position.set(px, -2.0, 0);
      // Main slip-formed vertical concrete tower pier
      const pier = new THREE.Mesh(new THREE.BoxGeometry(9.2, pierH, 12.2), concMat);
      pier.position.set(px, pierH * 0.5, 0);
      pier.castShadow = true;
      pier.receiveShadow = true;
      // Vertical architectural reveal fins on slip-formed concrete
      for (const fz of [-4.2, 0, 4.2]) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(9.5, pierH - 2, 0.32), concDarkMat);
        fin.position.set(px, pierH * 0.5, fz);
        cm.add(fin);
      }
      // Rooftop pier cap
      const cap = new THREE.Mesh(new THREE.BoxGeometry(9.8, 1.4, 12.8), concDarkMat);
      cap.position.set(px, pierH + 0.7, 0);
      cm.add(skirt, pier, cap);
    }

    // Two suspended dark reflective glass curtain-wall volumes spanning BETWEEN the twin concrete piers:
    // 1) Lower suspended block: Capitanía Marítima (y = 33..45m)
    const lowerBlock = new THREE.Mesh(new THREE.BoxGeometry(pierSep * 2 - 2.0, 12.0, 11.2), cmGlassMat);
    lowerBlock.position.set(0, 39.0, 0);
    lowerBlock.castShadow = true;
    for (const by of [33.0, 37.0, 41.0, 45.0]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(pierSep * 2 - 1.6, 0.55, 11.6), cmSteelMat);
      band.position.set(0, by, 0);
      cm.add(band);
    }
    for (let mx = -7.5; mx <= 7.5; mx += 3.0) {
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.28, 12.2, 11.55), cmSteelMat);
      mull.position.set(mx, 39.0, 0);
      cm.add(mull);
    }

    // 2) Upper panoramic suspended block: Centro de Coordinación de Salvamento Marítimo (y = 58..74m)
    const upperBlock = new THREE.Mesh(new THREE.BoxGeometry(pierSep * 2 - 1.6, 15.6, 13.8), cmGlassMat);
    upperBlock.position.set(0, 65.8, 0);
    upperBlock.castShadow = true;
    for (const by of [58.0, 62.5, 67.5, 73.6]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(pierSep * 2 - 1.2, 0.65, 14.3), cmSteelMat);
      band.position.set(0, by, 0);
      cm.add(band);
    }
    for (let mx = -9.0; mx <= 9.0; mx += 3.0) {
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.30, 15.8, 14.15), cmSteelMat);
      mull.position.set(mx, 65.8, 0);
      cm.add(mull);
    }
    // Lower structural steel beam bridge bracing the upper volume
    const bridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(pierSep * 2 + 1.0, 1.4, 10.6), concDarkMat);
    bridgeBeam.position.set(0, 57.2, 0);

    // Rooftop communications array, radar dome & red aviation obstruction beacons on the twin piers
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 12.0, 8), cmSteelMat);
    mast.position.set(0, 79.6, 0);
    const radarBar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.4, 0.55), concMat);
    radarBar.position.set(0, 83.2, 0);
    const radome = new THREE.Mesh(new THREE.SphereGeometry(1.65, 14, 12), new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.4 }));
    radome.position.set(5.5, 75.2, 0);
    const beaconC = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), beaconMat);
    beaconC.position.set(0, 86.0, 0);
    cm.add(lowerBlock, upperBlock, bridgeBeam, mast, radarBar, radome, beaconC);

    group.add(cm);
  }

  // 21. REAL CLUB NÁUTICO DE A CORUÑA (-121.5, 269.6) — 1950 Rationalist-Nautical Masonry & Glass Clubhouse (Jacobo Rodríguez-Losada)
  {
    const cn = new THREE.Group();
    const cnX = -121.5, cnZ = 269.6;
    cn.position.set(cnX, getHeight(cnX, cnZ), cnZ);
    cn.rotation.y = -0.066; // Exact OSM alignment along Dársena pier

    const cnCreamMat = new THREE.MeshStandardMaterial({ color: 0xf2ede3, roughness: 0.62 });
    const cnStoneMat = new THREE.MeshStandardMaterial({ color: 0xc9c1b4, map: textures.romanGranite, roughness: 0.78 });
    const cnSteelMat = new THREE.MeshStandardMaterial({ color: 0x2a3138, roughness: 0.38, metalness: 0.72 });
    const cnTeakMat = new THREE.MeshStandardMaterial({ color: 0x8a613e, roughness: 0.74 });
    const cnGlassMat = new THREE.MeshStandardMaterial({
      color: 0x163046,
      emissive: 0xffd28a,
      emissiveIntensity: 0.28,
      roughness: 0.12,
      metalness: 0.76,
    });
    nightEmissives.push(cnGlassMat);

    // Foundation skirt dipping solidly into the Dársena quay wall
    const cnSkirt = new THREE.Mesh(new THREE.BoxGeometry(34, 5.0, 22), cnStoneMat);
    cnSkirt.position.set(0, -2.5, 0);
    cn.add(cnSkirt);

    // Ground floor pale masonry boat-hangar podium with shaded colonnade & arched boat bays
    const gf = new THREE.Mesh(new THREE.BoxGeometry(33, 4.4, 19), cnStoneMat);
    gf.position.set(0, 2.2, 0);
    gf.castShadow = true;
    gf.receiveShadow = true;
    const gfTrim = new THREE.Mesh(new THREE.BoxGeometry(34.2, 0.45, 21.0), cnCreamMat);
    gfTrim.position.set(0, 4.4, 0);
    cn.add(gf, gfTrim);
    for (const sz of [-1, 1]) {
      for (let hx = -12; hx <= 12; hx += 6) {
        const bay = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.0, 0.4), cnGlassMat);
        bay.position.set(hx, 1.8, sz * 9.52);
        cn.add(bay);
      }
    }

    // Main 1st-floor nautical saloon (clean cream stucco with tall panoramic windows & horizontal terrace deck)
    const deck1Floor = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.22, 23.0), cnTeakMat);
    deck1Floor.position.set(0, 4.7, 0);
    const hall1 = new THREE.Mesh(new THREE.BoxGeometry(29.0, 3.9, 15.5), cnCreamMat);
    hall1.position.set(-1.0, 6.7, 0);
    hall1.castShadow = true;
    const hall1Glass = new THREE.Mesh(new THREE.BoxGeometry(27.2, 2.6, 15.72), cnGlassMat);
    hall1Glass.position.set(-1.0, 6.85, 0);
    for (let mx = -13; mx <= 11; mx += 3.0) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.7, 15.9), cnCreamMat);
      m.position.set(mx, 6.85, 0);
      cn.add(m);
    }
    // Rounded bow end facing the harbor (+X)
    const bow1 = new THREE.Mesh(new THREE.CylinderGeometry(7.75, 7.75, 3.9, 18, 1, false, 0, Math.PI), cnCreamMat);
    bow1.position.set(13.5, 6.7, 0);
    const bow1Glass = new THREE.Mesh(new THREE.CylinderGeometry(7.82, 7.82, 2.4, 18, 1, false, 0, Math.PI), cnGlassMat);
    bow1Glass.position.set(13.5, 6.85, 0);
    // Slim tubular horizontal nautical terrace railings around 1st floor
    for (const sz of [-1, 1]) {
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.1, 0.1), cnCreamMat);
      topRail.position.set(0, 5.75, sz * 11.4);
      const midRail = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.06, 0.06), cnSteelMat);
      midRail.position.set(0, 5.25, sz * 11.4);
      cn.add(topRail, midRail);
    }
    cn.add(deck1Floor, hall1, hall1Glass, bow1, bow1Glass);

    // 2nd-floor bridge terrace volume with crisp roof cornice & slender yacht mast
    const slab2 = new THREE.Mesh(new THREE.BoxGeometry(32.5, 0.4, 19.5), cnCreamMat);
    slab2.position.set(-0.5, 8.85, 0);
    const hall2 = new THREE.Mesh(new THREE.BoxGeometry(21.0, 3.3, 12.0), cnCreamMat);
    hall2.position.set(-2.5, 10.65, 0);
    hall2.castShadow = true;
    const hall2Glass = new THREE.Mesh(new THREE.BoxGeometry(19.6, 1.9, 12.2), cnGlassMat);
    hall2Glass.position.set(-2.5, 10.8, 0);
    const roof2 = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.45, 14.5), cnCreamMat);
    roof2.position.set(-2.5, 12.5, 0);
    // Slender burgee mast on upper deck
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 9.5, 8), cnCreamMat);
    mast.position.set(6.5, 17.0, 0);
    const yard = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 4.2), cnCreamMat);
    yard.position.set(6.5, 19.2, 0);
    const pennant = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 2.0, 3),
      new THREE.MeshStandardMaterial({ color: 0x0b4c8c, roughness: 0.7 })
    );
    pennant.rotation.z = -Math.PI / 2;
    pennant.position.set(7.6, 20.6, 0);
    cn.add(slab2, hall2, hall2Glass, roof2, mast, yard, pennant);

    group.add(cn);
  }

  // 22. EDIFICIO DE CORREOS Y TELÉGRAFOS — LA MARINA (-314.8, 191.4) — Exact OSM Historicist Palace
  {
    const cr = new THREE.Group();
    const crX = -314.8, crZ = 191.4;
    cr.position.set(crX, getHeight(crX, crZ), crZ);
    cr.rotation.y = 0.631; // Exact OSM right-handed rotZ (+36.1°)

    const crW = 48, crD = 38;
    const crStoneMat = new THREE.MeshStandardMaterial({ color: 0xe3dcd0, map: textures.romanGranite, roughness: 0.68 });
    const crTrimMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e7, roughness: 0.52 });
    const crGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1a2e42,
      emissive: 0xffd082,
      emissiveIntensity: 0.24,
      roughness: 0.15,
      metalness: 0.62,
    });
    nightEmissives.push(crGlassMat);

    const crSkirt = new THREE.Mesh(new THREE.BoxGeometry(crW, 3.0, crD), crStoneMat);
    crSkirt.position.set(0, -1.5, 0);
    const crCore = new THREE.Mesh(new THREE.BoxGeometry(crW - 0.2, 5.4, crD - 3.6), crStoneMat);
    crCore.position.set(0, 2.7, 0);
    const crArches = createArchedWall(crW, 5.6, 1.05, 7, 3.8, 2.9, crStoneMat, crTrimMat);
    crArches.position.set(0, 0, crD * 0.5 - 0.5);
    cr.add(crSkirt, crCore, crArches);

    // 4 Upper historicist floors with corner domed pavilions
    const crUpper = new THREE.Mesh(new THREE.BoxGeometry(crW, 14.4, crD), crStoneMat);
    crUpper.position.set(0, 5.6 + 7.2, 0);
    crUpper.castShadow = true;
    crUpper.receiveShadow = true;
    cr.add(crUpper);

    for (const sz of [-1, 1]) {
      for (let f = 0; f < 4; f++) {
        const wy = 7.6 + f * 3.45;
        for (let wx = -20; wx <= 20; wx += 4.4) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.35, 0.28), crGlassMat);
          win.position.set(wx, wy, sz * (crD * 0.5 + 0.1));
          const sill = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.2, 0.42), crTrimMat);
          sill.position.set(wx, wy - 1.24, sz * (crD * 0.5 + 0.18));
          cr.add(win, sill);
        }
      }
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(crW + 1.2, 0.65, 1.25), crTrimMat);
      cornice.position.set(0, 20.0, sz * (crD * 0.5 + 0.22));
      cr.add(cornice);
    }

    // Corner domed pavilions + mansard roof + central pediment
    for (const sx of [-1, 1]) {
      const pTower = new THREE.Mesh(new THREE.BoxGeometry(8.5, 4.0, 8.5), crStoneMat);
      pTower.position.set(sx * (crW * 0.5 - 4.25), 22.0, crD * 0.5 - 4.25);
      const pDome = createRibbedDome(3.4, 1.15, 8, copperDomeMat, crTrimMat, crTrimMat);
      pDome.position.set(sx * (crW * 0.5 - 4.25), 24.0, crD * 0.5 - 4.25);
      cr.add(pTower, pDome);
    }
    const crRoof = createMansardRoof(crW + 0.2, crD + 0.2, 3.2, 2.4, darkSlateMat);
    crRoof.position.set(0, 20.0, 0);
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-7.2, 0);
    pedShape.lineTo(7.2, 0);
    pedShape.lineTo(0, 2.8);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.0, bevelEnabled: false });
    pedGeo.translate(0, 0, -0.5);
    const ped = new THREE.Mesh(pedGeo, crTrimMat);
    ped.position.set(0, 20.2, crD * 0.5 + 0.15);
    cr.add(crRoof, ped);

    group.add(cr);
  }

  // 23. SUBDELEGACIÓN DEL GOBIERNO (-372.7, 144.4) — Exact OSM Neoclassical Granite Palace
  {
    const sg = new THREE.Group();
    const sgX = -372.7, sgZ = 144.4;
    sg.position.set(sgX, getHeight(sgX, sgZ), sgZ);
    sg.rotation.y = 0.592; // Exact OSM right-handed rotZ (+33.9°)

    const sgW = 28, sgD = 26;
    const sgStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, map: textures.romanGranite, roughness: 0.65 });
    const sgTrimMat = new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.5 });
    const sgGlassMat = new THREE.MeshStandardMaterial({
      color: 0x1a3044,
      emissive: 0xffd182,
      emissiveIntensity: 0.22,
      roughness: 0.15,
      metalness: 0.65,
    });
    nightEmissives.push(sgGlassMat);

    const sgSkirt = new THREE.Mesh(new THREE.BoxGeometry(sgW, 3.0, sgD), sgStoneMat);
    sgSkirt.position.set(0, -1.5, 0);
    const sgBody = new THREE.Mesh(new THREE.BoxGeometry(sgW, 16.5, sgD), sgStoneMat);
    sgBody.position.set(0, 8.25, 0);
    sgBody.castShadow = true;
    sgBody.receiveShadow = true;
    sg.add(sgSkirt, sgBody);

    // Rusticated monumental entrance arch & balcony above
    const entArch = new THREE.Mesh(new THREE.BoxGeometry(4.6, 5.2, 0.8), darkSlateMat);
    entArch.position.set(0, 2.6, sgD * 0.5 + 0.15);
    const entRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.3, 8, 18, Math.PI), sgTrimMat);
    entRing.position.set(0, 5.2, sgD * 0.5 + 0.32);
    const balc = createBalustrade(8.2, 1.0, sgTrimMat, 0.9);
    balc.position.set(0, 6.2, sgD * 0.5 + 0.75);
    const balcSlab = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.35, 1.6), sgTrimMat);
    balcSlab.position.set(0, 6.0, sgD * 0.5 + 0.55);
    sg.add(entArch, entRing, balc, balcSlab);

    for (let f = 0; f < 3; f++) {
      const wy = 7.6 + f * 3.4;
      for (let wx = -10.5; wx <= 10.5; wx += 4.2) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.2, 0.3), sgGlassMat);
        win.position.set(wx, wy, sgD * 0.5 + 0.12);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.25, 0.42), sgTrimMat);
        cap.position.set(wx, wy + 1.22, sgD * 0.5 + 0.18);
        sg.add(win, cap);
      }
    }
    const sgCornice = new THREE.Mesh(new THREE.BoxGeometry(sgW + 1.0, 0.6, 1.2), sgTrimMat);
    sgCornice.position.set(0, 16.5, sgD * 0.5 + 0.25);
    const sgRoof = createMansardRoof(sgW + 0.2, sgD + 0.2, 2.8, 2.2, darkSlateMat);
    sgRoof.position.set(0, 16.5, 0);
    // Twin flagstaffs on main facade
    for (const fx of [-2.4, 2.4]) {
      const fp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.5, 8), sgTrimMat);
      fp.position.set(fx, 18.8, sgD * 0.5 + 0.15);
      sg.add(fp);
    }
    sg.add(sgCornice, sgRoof);

    group.add(sg);
  }

  // 24. CUARTEL DE ATOCHA (215, -286) — Historic Galician Granite Military Barracks Courtyard near María Pita
  {
    const ca = new THREE.Group();
    const caX = 215, caZ = -286;
    ca.position.set(caX, getHeight(caX, caZ), caZ);
    ca.rotation.y = -0.18;

    const caStoneMat = new THREE.MeshStandardMaterial({ color: 0xd0c6b5, map: textures.romanGranite, roughness: 0.78 });
    const caTrimMat = new THREE.MeshStandardMaterial({ color: 0xeee9df, roughness: 0.62 });
    const caWinMat = new THREE.MeshStandardMaterial({ color: 0x1c2836, roughness: 0.25 });

    // Underground skirt & paved parade courtyard (patio de armas)
    const caBase = new THREE.Mesh(new THREE.BoxGeometry(66, 3.0, 48), caStoneMat);
    caBase.position.set(0, -1.5, 0);
    ca.add(caBase);

    // 4 U-shaped / closed courtyard barracks wings
    const addWing = (x, z, w, d, h = 11.2) => {
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), caStoneMat);
      body.position.set(x, h * 0.5, z);
      body.castShadow = true;
      body.receiveShadow = true;
      const roof = createMansardRoof(w + 0.4, d + 0.4, 2.8, 2.2, tileRoofMat);
      roof.position.set(x, h, z);
      ca.add(body, roof);
    };
    addWing(0, -18, 64, 12); // North wing
    addWing(-26, 0, 12, 46); // West wing
    addWing(26, 0, 12, 46);  // East wing
    addWing(0, 18, 64, 11, 10.6); // South front wing facing María Pita / Ciudad Vieja

    // Central monumental military gatehouse arch & stone crest
    const gateArch = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.4, 12.2), darkSlateMat);
    gateArch.position.set(0, 2.7, 18);
    const gateRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.35, 8, 18, Math.PI), caTrimMat);
    gateRing.position.set(0, 5.4, 23.7);
    const gatePed = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.2, 1.0), caTrimMat);
    gatePed.position.set(0, 11.6, 23.3);
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 7.5, 8), caTrimMat);
    flagPole.position.set(0, 15.6, 23.3);
    ca.add(gateArch, gateRing, gatePed, flagPole);

    // Rhythmic barred military barracks windows along south facade
    for (let f = 0; f < 2; f++) {
      const wy = 4.2 + f * 3.8;
      for (let wx = -28; wx <= 28; wx += 4.5) {
        if (Math.abs(wx) < 5) continue;
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.0, 0.3), caWinMat);
        win.position.set(wx, wy, 23.6);
        ca.add(win);
      }
    }

    group.add(ca);
  }

  // 25. MUSEO HISTÓRICO MILITAR / CUARTEL DE SAN FRANCISCO (463.8, 185.4) — Exact OSM
  {
    const mm = new THREE.Group();
    const mmX = 463.8, mmZ = 185.4;
    mm.position.set(mmX, getHeight(mmX, mmZ), mmZ);
    mm.rotation.y = -0.103; // Exact OSM right-handed rotZ (-5.9°)

    const mmStoneMat = new THREE.MeshStandardMaterial({ color: 0xd5cbb9, map: textures.romanGranite, roughness: 0.78 });
    const mmTrimMat = new THREE.MeshStandardMaterial({ color: 0xeee9df, roughness: 0.62 });
    const mmWinMat = new THREE.MeshStandardMaterial({ color: 0x1e2c3a, roughness: 0.25 });

    const mmSkirt = new THREE.Mesh(new THREE.BoxGeometry(40, 3.0, 32), mmStoneMat);
    mmSkirt.position.set(0, -1.5, 0);
    const mmBody = new THREE.Mesh(new THREE.BoxGeometry(40, 11.4, 32), mmStoneMat);
    mmBody.position.set(0, 5.7, 0);
    mmBody.castShadow = true;
    mmBody.receiveShadow = true;
    const mmRoof = createMansardRoof(40.6, 32.6, 3.0, 2.6, tileRoofMat);
    mmRoof.position.set(0, 11.4, 0);

    const mmPortal = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.8, 0.8), darkSlateMat);
    mmPortal.position.set(0, 2.4, 16.15);
    const mmArch = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.3, 6, 16, Math.PI), mmTrimMat);
    mmArch.position.set(0, 4.8, 16.28);
    for (let f = 0; f < 2; f++) {
      const wy = 4.5 + f * 3.8;
      for (let wx = -16; wx <= 16; wx += 4.2) {
        if (f === 0 && Math.abs(wx) < 3.5) continue;
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.0, 0.28), mmWinMat);
        win.position.set(wx, wy, 16.12);
        mm.add(win);
      }
    }
    mm.add(mmSkirt, mmBody, mmRoof, mmPortal, mmArch);
    group.add(mm);
  }

  // 25b. EDIFICIO DE LA MAESTRANZA / RECTORADO UDC (468.8, -66.7) — 18th-Century Neoclassical Granite Palace
  {
    const ma = new THREE.Group();
    const mX = 468.8, mZ = -66.7;
    ma.position.set(mX, getHeight(mX, mZ), mZ);
    ma.rotation.y = -0.15;

    const mTrimMat = new THREE.MeshStandardMaterial({ color: 0xf2ede4, roughness: 0.58 });
    const mWinMat = new THREE.MeshStandardMaterial({ color: 0x1a2e42, roughness: 0.18, metalness: 0.58 });
    const mSkirt = new THREE.Mesh(new THREE.BoxGeometry(52, 4.0, 30), romanGraniteMat);
    mSkirt.position.y = -2.0;
    const mBody = new THREE.Mesh(new THREE.BoxGeometry(52, 13.5, 28), romanGraniteMat);
    mBody.position.y = 6.75;
    mBody.castShadow = true;
    mBody.receiveShadow = true;
    const mRoof = createMansardRoof(52.6, 28.6, 3.2, 2.4, tileRoofMat);
    mRoof.position.y = 13.5;
    const mPortal = createArchedWall(16, 5.2, 1.0, 3, 3.2, 2.8, romanGraniteMat, mTrimMat);
    mPortal.position.set(0, 0, 14.3);
    for (let f = 0; f < 2; f++) {
      for (let wx = -22; wx <= 22; wx += 4.4) {
        if (f === 0 && Math.abs(wx) < 7.5) continue;
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.2, 0.3), mWinMat);
        win.position.set(wx, 4.2 + f * 4.2, 14.12);
        ma.add(win);
      }
    }
    ma.add(mSkirt, mBody, mRoof, mPortal);
    group.add(ma);
  }

  // 26. COLEGIO CALASANZ — ESCOLAPIOS (-2473.4, 917.4) — Multi-Wing Academic Campus & Sports Court
  {
    const cal = new THREE.Group();
    const cX = -2473.4, cZ = 917.4;
    cal.position.set(cX, getHeight(cX, cZ), cZ);
    cal.rotation.y = 0.25;

    const cBrickMat = new THREE.MeshStandardMaterial({ color: 0xb66a4c, roughness: 0.78 });
    const cTrimMat = new THREE.MeshStandardMaterial({ color: 0xf0ebe2, roughness: 0.62 });
    const cGlassMat = new THREE.MeshStandardMaterial({ color: 0x1b3044, roughness: 0.2, metalness: 0.5 });

    const cSkirt = new THREE.Mesh(new THREE.BoxGeometry(92, 5.0, 68), cTrimMat);
    cSkirt.position.y = -2.5;
    const mainWing = new THREE.Mesh(new THREE.BoxGeometry(82, 16.5, 18), cBrickMat);
    mainWing.position.set(0, 8.25, -18);
    mainWing.castShadow = true;
    const eastWing = new THREE.Mesh(new THREE.BoxGeometry(16, 14.5, 48), cTrimMat);
    eastWing.position.set(33, 7.25, 4);
    eastWing.castShadow = true;
    const westWing = new THREE.Mesh(new THREE.BoxGeometry(16, 14.5, 48), cTrimMat);
    westWing.position.set(-33, 7.25, 4);
    westWing.castShadow = true;
    const court = new THREE.Mesh(new THREE.BoxGeometry(44, 0.35, 28), new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.88 }));
    court.position.set(0, 0.18, 12);
    for (let wx = -34; wx <= 34; wx += 6.8) {
      for (let f = 0; f < 3; f++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 0.35), cGlassMat);
        win.position.set(wx, 4.5 + f * 4.2, -8.9);
        cal.add(win);
      }
    }
    cal.add(cSkirt, mainWing, eastWing, westWing, court);
    group.add(cal);
  }

  // 27. COLEGIO SANTA MARÍA DEL MAR — JESUITAS (185.9, 2674.2) — Iconic Campus Overlooking the Ria
  {
    const smm = new THREE.Group();
    const sX = 185.9, sZ = 2674.2;
    smm.position.set(sX, getHeight(sX, sZ), sZ);
    smm.rotation.y = -0.35;

    const sCreamMat = new THREE.MeshStandardMaterial({ color: 0xebe5da, roughness: 0.68 });
    const sSlateMat = new THREE.MeshStandardMaterial({ color: 0x2c3e50, roughness: 0.55 });
    const sGlassMat = new THREE.MeshStandardMaterial({ color: 0x1a3044, roughness: 0.18, metalness: 0.55 });

    const sSkirt = new THREE.Mesh(new THREE.BoxGeometry(108, 6.0, 82), sCreamMat);
    sSkirt.position.y = -3.0;
    const sMain = new THREE.Mesh(new THREE.BoxGeometry(96, 17.5, 22), sCreamMat);
    sMain.position.set(0, 8.75, -20);
    sMain.castShadow = true;
    const sRoof = createMansardRoof(97, 23, 3.2, 2.4, sSlateMat);
    sRoof.position.set(0, 17.5, -20);
    const chapel = new THREE.Mesh(new THREE.BoxGeometry(22, 16.0, 32), sCreamMat);
    chapel.position.set(-34, 8.0, 8);
    chapel.castShadow = true;
    const bell = new THREE.Mesh(new THREE.BoxGeometry(4.5, 26, 4.5), sCreamMat);
    bell.position.set(-34, 13.0, 22);
    const pitch = new THREE.Mesh(new THREE.BoxGeometry(56, 0.35, 34), new THREE.MeshStandardMaterial({ color: 0x2c8a3d, roughness: 0.9 }));
    pitch.position.set(16, 0.18, 16);
    for (let wx = -42; wx <= 42; wx += 7) {
      for (let f = 0; f < 3; f++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.4, 0.35), sGlassMat);
        win.position.set(wx, 4.8 + f * 4.4, -8.9);
        smm.add(win);
      }
    }
    smm.add(sSkirt, sMain, sRoof, chapel, bell, pitch);
    group.add(smm);
  }

  // ============================================================================
  // BLOQUE 3: MERCADO DE PLAZA DE LUGO & CENTROS COMERCIALES
  // ============================================================================

  // 20. MERCADO MUNICIPAL DA PRAZA DE LUGO (-865.5, 520.5) — Exact OSM Footprint & Orientation
  {
    const ml = new THREE.Group();
    ml.position.set(-865.5, getHeight(-865.5, 520.5), 520.5);
    ml.rotation.y = Math.atan2(58.75, 91.79); // Exact NW-SE alignment (~32.6°)

    const marketLen = 109;
    const marketW = 26.5;
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.62 });
    const zincMat = new THREE.MeshStandardMaterial({ color: 0x525d69, roughness: 0.38, metalness: 0.62 });

    // Ground floor recessed commercial base (granite + glass entrance band)
    const groundCore = new THREE.Mesh(new THREE.BoxGeometry(marketW - 2.4, 4.4, marketLen - 2.4), darkSlateMat);
    groundCore.position.y = 2.2;
    groundCore.castShadow = true;
    ml.add(groundCore);

    // Granite perimeter piers creating recessed soportal overhang around market
    for (let z = -marketLen / 2 + 4; z <= marketLen / 2 - 4; z += 9.5) {
      for (const side of [-1, 1]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.4, 1.1), graniteMat);
        pier.position.set(side * (marketW / 2 - 0.6), 2.2, z);
        pier.castShadow = true;
        ml.add(pier);
      }
    }

    // Cantilevered overhang slab above ground floor
    const overhang = new THREE.Mesh(new THREE.BoxGeometry(marketW + 2.2, 0.75, marketLen + 2.2), whiteMat);
    overhang.position.y = 4.65;
    overhang.castShadow = true;
    overhang.receiveShadow = true;
    ml.add(overhang);

    // Upper glazed market hall + rhythmic white structural mullions
    const upperGlass = new THREE.Mesh(new THREE.BoxGeometry(marketW - 0.8, 6.2, marketLen - 0.8), glassMat);
    upperGlass.position.y = 8.1;
    upperGlass.castShadow = true;
    ml.add(upperGlass);

    for (let z = -marketLen / 2; z <= marketLen / 2; z += 5.45) {
      for (const side of [-1, 1]) {
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6.5, 0.55), whiteMat);
        mullion.position.set(side * (marketW / 2 - 0.3), 8.1, z);
        ml.add(mullion);
      }
    }

    // End granite gables
    for (const sz of [-1, 1]) {
      const endWall = new THREE.Mesh(new THREE.BoxGeometry(marketW, 7.2, 1.2), whiteMat);
      endWall.position.set(0, 8.2, sz * (marketLen / 2 - 0.4));
      ml.add(endWall);
    }

    // Sloped dark-zinc roof with continuous clerestory skylight monitor
    const roofBase = new THREE.Mesh(new THREE.BoxGeometry(marketW + 1.8, 1.1, marketLen + 1.8), zincMat);
    roofBase.position.y = 11.7;
    roofBase.castShadow = true;
    const clerestory = new THREE.Mesh(new THREE.BoxGeometry(10.5, 2.2, marketLen - 6), glassMat);
    clerestory.position.y = 13.1;
    const skylightCap = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.7, marketLen - 4), zincMat);
    skylightCap.position.y = 14.4;
    ml.add(roofBase, clerestory, skylightCap);

    group.add(ml);
  }

  // 21. EL CORTE INGLÉS — CUATRO CAMINOS (-558.4, 1824.9)
  {
    const eci = new THREE.Group();
    eci.position.set(-558.4, getHeight(-558.4, 1824.9), 1824.9);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(58, 26, 48),
      new THREE.MeshStandardMaterial({ color: 0xd8dce3, roughness: 0.55, metalness: 0.15 })
    );
    body.position.y = 13;
    body.castShadow = true;
    body.receiveShadow = true;

    const glassAtrium = new THREE.Mesh(new THREE.BoxGeometry(16, 24, 48.6), glassMat);
    glassAtrium.position.y = 12;

    // Ground floor commercial canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(60, 0.8, 52), darkSlateMat);
    canopy.position.y = 4.2;

    // Illuminated green El Corte Inglés rooftop sign
    const signMat = new THREE.MeshStandardMaterial({ color: 0x008b45, emissive: 0x00b85c, emissiveIntensity: 0.9 });
    nightEmissives.push(signMat);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(22, 3.2, 1.2), signMat);
    sign.position.set(0, 27.6, -22);

    eci.add(body, glassAtrium, canopy, sign);
    group.add(eci);
  }

  // 22. CENTRO COMERCIAL LOS ROSALES (-2443.0, -278.5)
  {
    const ccr = new THREE.Group();
    ccr.position.set(-2443.0, getHeight(-2443.0, -278.5), -278.5);

    const mainHall = new THREE.Mesh(
      new THREE.BoxGeometry(64, 14, 44),
      new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.6 })
    );
    mainHall.position.y = 7;
    mainHall.castShadow = true;

    const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 16, 16), glassMat);
    rotunda.position.set(0, 8, 22);
    const rotCap = new THREE.Mesh(new THREE.ConeGeometry(13, 3.5, 16), new THREE.MeshStandardMaterial({ color: 0x1e60b8, roughness: 0.4 }));
    rotCap.position.set(0, 17.7, 22);

    ccr.add(mainHall, rotunda, rotCap);
    group.add(ccr);
  }

  // Build selectable, editable registry covering EVERY top-level landmark group in the city
  const landmarkRegistry = [];
  const locEntries = Object.entries(LANDMARK_LOCATIONS);
  let lmCounter = 0;
  for (const child of group.children) {
    if (!child.isGroup) continue;
    const cx = child.position.x;
    const cz = child.position.z;
    // Match closest LANDMARK_LOCATIONS entry within 110m for readable editor labels
    let bestLabel = `Landmark #${lmCounter + 1}`;
    let bestId = `landmark-${lmCounter}`;
    let bestDist = 110;
    for (const [key, loc] of locEntries) {
      const d = Math.hypot(cx - loc.x, cz - loc.z);
      if (d < bestDist) {
        bestDist = d;
        bestLabel = loc.label;
        bestId = `${key}-${lmCounter}`;
      }
    }
    const meta = {
      id: bestId,
      label: bestLabel,
      object: child,
      origPos: { x: cx, y: child.position.y, z: cz },
      origRotY: child.rotation.y,
      hidden: false,
    };
    child.userData.entityType = 'landmark';
    child.userData.entityId = meta.id;
    child.userData.entityLabel = meta.label;
    child.traverse((node) => {
      node.userData.landmarkRoot = child;
      node.userData.entityType = 'landmark';
      node.userData.entityId = meta.id;
    });
    landmarkRegistry.push(meta);
    lmCounter++;
  }

  function update(elapsed) {
    if (lighthouseBeam) {
      lighthouseBeam.rotation.y = elapsed * 0.55;
    }
    if (elevatorSphere) {
      const t = (Math.sin(elapsed * 0.6) + 1) * 0.5;
      elevatorSphere.position.y = 8 + t * 28;
      elevatorSphere.position.x = 117 - t * 10;
    }
  }

  return { group, nightEmissives, update, landmarkRegistry };
}
