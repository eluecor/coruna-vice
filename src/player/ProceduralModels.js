import * as THREE from 'three';

function buildLoftedSurface(sections, uScale = 1, vScale = 1) {
  const rows = sections.length;
  const cols = sections[0].pts.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let r = 0; r < rows; r++) {
    const sec = sections[r];
    for (let c = 0; c < cols; c++) {
      const [x, y] = sec.pts[c];
      positions.push(x, y, sec.z);
      uvs.push((c / (cols - 1)) * uScale, (r / (rows - 1)) * vScale);
    }
  }

  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const d = (r + 1) * cols + c;
      const e = d + 1;
      indices.push(a, d, b);
      indices.push(b, d, e);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function resampleSections(keySections, targetSlices = 48) {
  const cols = keySections[0].pts.length;
  const curves = [];
  for (let c = 0; c < cols; c++) {
    const ctrl = keySections.map((s) => new THREE.Vector3(s.pts[c][0], s.pts[c][1], s.z));
    curves.push(new THREE.CatmullRomCurve3(ctrl, false, 'centripetal', 0.45));
  }

  const out = [];
  for (let i = 0; i < targetSlices; i++) {
    const t = i / (targetSlices - 1);
    const pts = [];
    let zAvg = 0;
    for (let c = 0; c < cols; c++) {
      const v = curves[c].getPoint(t);
      pts.push([v.x, v.y]);
      zAvg += v.z;
    }
    out.push({ z: zAvg / cols, pts });
  }
  return out;
}

function makePlateTexture(text = '4821 LCG') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f6f8';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#003399';
  ctx.fillRect(0, 0, 30, 64);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('E', 9, 50);
  ctx.fillStyle = '#111418';
  ctx.font = 'bold 36px monospace';
  ctx.fillText(text, 44, 45);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCarbonTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#14171c';
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 8) {
    for (let x = 0; x < 64; x += 8) {
      const even = ((x + y) / 8) % 2 === 0;
      ctx.fillStyle = even ? '#20252e' : '#101318';
      ctx.fillRect(x, y, 4, 8);
      ctx.fillStyle = even ? '#12151a' : '#242933';
      ctx.fillRect(x + 4, y, 4, 8);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFabricTexture(baseHex, highlight, shadow, repeat = 3) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2400; i++) {
    const x = (i * 37) % 128;
    const y = (i * 73) % 128;
    ctx.fillStyle = i % 2 === 0 ? highlight : shadow;
    ctx.fillRect(x, y, 2, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDenimTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#1e2c3e');
  g.addColorStop(0.45, '#2b4059');
  g.addColorStop(1, '#1a2738');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2800; i++) {
    const x = (i * 31) % 128;
    const y = (i * 59) % 128;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(200,220,255,0.06)' : 'rgba(0,0,0,0.09)';
    ctx.fillRect(x, y, 1, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFaceTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#e3ad8c');
  g.addColorStop(0.65, '#dc9f7d');
  g.addColorStop(1, '#c98867');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle stubble / jawline shading
  const stubble = ctx.createLinearGradient(0, 155, 0, 240);
  stubble.addColorStop(0, 'rgba(60, 42, 34, 0.0)');
  stubble.addColorStop(1, 'rgba(55, 38, 30, 0.22)');
  ctx.fillStyle = stubble;
  ctx.fillRect(0, 155, 256, 90);

  // Eyebrows (visible on front-center U ≈ 0.5)
  ctx.fillStyle = '#2c201a';
  ctx.fillRect(96, 102, 26, 6);
  ctx.fillRect(134, 102, 26, 6);

  // Subtle lips
  ctx.fillStyle = '#b46f5c';
  ctx.beginPath();
  ctx.ellipse(128, 174, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(75, 42, 34, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(112, 174);
  ctx.lineTo(144, 174);
  ctx.stroke();

  // Warm cheek blush
  ctx.fillStyle = 'rgba(210, 110, 95, 0.14)';
  ctx.beginPath();
  ctx.ellipse(92, 146, 20, 12, 0, 0, Math.PI * 2);
  ctx.ellipse(164, 146, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHairTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1b1512';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 400; i++) {
    const x = (i * 19) % 128;
    ctx.strokeStyle = i % 3 === 0 ? '#322620' : '#120e0c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + Math.sin(i) * 4, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a refined 100% procedural supercar with:
 * - High-res 48-slice × 17-point lofted bodywork (DoubleSide + solid underbody, zero backface gaps)
 * - Recessed wheel-well drums + carbon arch lips
 * - Flush integrated LED headlights + sculpted intake grille with vertical strakes
 * - Glass louvered V8 engine bay, bucket-seat interior, center console & instrument cluster
 * - Drilled brake rotors, Brembo calipers, and LatheGeometry tires & 10-spoke alloy rims
 */
export function createProceduralSportsCar() {
  const car = new THREE.Group();

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xe61c63,
    metalness: 0.78,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    side: THREE.DoubleSide,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c1622,
    metalness: 0.18,
    roughness: 0.04,
    transmission: 0.65,
    transparent: true,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    map: makeCarbonTexture(),
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.35,
  });
  const underbodyMat = new THREE.MeshStandardMaterial({ color: 0x101216, roughness: 0.9, metalness: 0.1 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe8edf3, roughness: 0.14, metalness: 0.96 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x1d1f26, roughness: 0.72 });
  const accentTrimMat = new THREE.MeshStandardMaterial({ color: 0xff2e88, roughness: 0.45 });

  // Symmetric 17-point cross-section helper (9 right-side pts mirrored cleanly)
  const sym = (z, halfPts) => {
    const left = [...halfPts].slice(1).reverse().map(([x, y]) => [-x, y]);
    return { z, pts: [...left, ...halfPts] };
  };

  // High-density supercar profile: smooth rounded fenders, pinched beltline, zero door gaps
  const keyBodySections = [
    sym(-2.22, [[0, 0.32], [0.50, 0.32], [0.78, 0.35], [0.90, 0.48], [0.94, 0.66], [0.93, 0.82], [0.80, 0.90], [0.46, 0.93], [0, 0.94]]),
    sym(-1.82, [[0, 0.25], [0.56, 0.25], [0.84, 0.28], [0.96, 0.46], [0.99, 0.68], [0.97, 0.88], [0.82, 0.98], [0.48, 1.02], [0, 1.03]]),
    sym(-1.36, [[0, 0.25], [0.58, 0.25], [0.78, 0.28], [0.98, 0.64], [1.01, 0.76], [0.98, 0.92], [0.80, 1.05], [0.46, 1.12], [0, 1.14]]),
    sym(-0.85, [[0, 0.24], [0.58, 0.24], [0.88, 0.25], [0.97, 0.42], [0.98, 0.66], [0.95, 0.88], [0.76, 1.10], [0.44, 1.22], [0, 1.25]]),
    sym(-0.20, [[0, 0.24], [0.58, 0.24], [0.86, 0.25], [0.93, 0.42], [0.94, 0.64], [0.91, 0.86], [0.70, 1.14], [0.38, 1.28], [0, 1.32]]),
    sym(0.48,  [[0, 0.24], [0.58, 0.24], [0.86, 0.25], [0.94, 0.42], [0.95, 0.65], [0.92, 0.85], [0.72, 1.06], [0.42, 1.14], [0, 1.15]]),
    sym(0.95,  [[0, 0.24], [0.58, 0.24], [0.88, 0.25], [0.97, 0.44], [0.98, 0.66], [0.95, 0.85], [0.72, 0.87], [0.40, 0.84], [0, 0.82]]),
    sym(1.36,  [[0, 0.25], [0.56, 0.25], [0.76, 0.28], [0.95, 0.62], [0.97, 0.72], [0.94, 0.82], [0.70, 0.80], [0.36, 0.76], [0, 0.74]]),
    sym(1.86,  [[0, 0.26], [0.52, 0.26], [0.80, 0.27], [0.91, 0.42], [0.92, 0.56], [0.86, 0.66], [0.64, 0.66], [0.34, 0.63], [0, 0.62]]),
    sym(2.22,  [[0, 0.27], [0.42, 0.27], [0.66, 0.29], [0.76, 0.36], [0.77, 0.44], [0.70, 0.50], [0.50, 0.50], [0.24, 0.48], [0, 0.47]]),
  ];

  const bodyMesh = new THREE.Mesh(buildLoftedSurface(resampleSections(keyBodySections, 48)), paintMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  car.add(bodyMesh);

  // Solid sealed underbody pan & dark door-sill backing (prevents any see-through gaps!)
  const floorPan = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.14, 4.18), underbodyMat);
  floorPan.position.set(0, 0.28, -0.02);
  car.add(floorPan);
  const innerTub = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.38, 1.9), underbodyMat);
  innerTub.position.set(0, 0.48, -0.15);
  car.add(innerTub);

  // Solid front & rear nose/tail caps
  const rearCap = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.54, 0.12), paintMat);
  rearCap.position.set(0, 0.60, -2.18);
  car.add(rearCap);

  // Curved Tinted Glass Canopy + Windshield Frame
  const keyGlassSections = [
    sym(-1.58, [[0, 1.00], [0.42, 1.00], [0.60, 1.01], [0.48, 1.08], [0, 1.10]]),
    sym(-0.85, [[0, 0.94], [0.46, 0.94], [0.66, 0.95], [0.52, 1.24], [0, 1.28]]),
    sym(-0.15, [[0, 0.92], [0.46, 0.92], [0.64, 0.93], [0.50, 1.31], [0, 1.34]]),
    sym(0.45,  [[0, 0.90], [0.44, 0.90], [0.62, 0.91], [0.46, 1.16], [0, 1.19]]),
    sym(0.96,  [[0, 0.85], [0.42, 0.85], [0.58, 0.86], [0.42, 0.88], [0, 0.89]]),
  ];
  car.add(new THREE.Mesh(buildLoftedSurface(resampleSections(keyGlassSections, 26)), glassMat));

  // Visible Interior: Sculpted Bucket Seats with Headrests, Center Console, Screen & Steering Wheel
  for (const sx of [-0.34, 0.34]) {
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.13, 0.48), leatherMat);
    seatBase.position.set(sx, 0.46, -0.15);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.11), leatherMat);
    seatBack.position.set(sx, 0.76, -0.36);
    seatBack.rotation.x = -0.22;
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.09), leatherMat);
    headrest.position.set(sx, 1.07, -0.43);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.12), accentTrimMat);
    stripe.position.set(sx, 0.76, -0.36);
    stripe.rotation.x = -0.22;
    car.add(seatBase, seatBack, headrest, stripe);
  }
  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 1.15), leatherMat);
  consoleBox.position.set(0, 0.54, 0.02);
  const dash = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.22, 0.36), leatherMat);
  dash.position.set(0, 0.76, 0.44);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.13),
    new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00b8ff, emissiveIntensity: 0.9 })
  );
  screen.position.set(0, 0.82, 0.255);
  screen.rotation.y = Math.PI;
  const steerWheel = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.022, 8, 18), leatherMat);
  steerWheel.position.set(-0.34, 0.82, 0.26);
  steerWheel.rotation.x = 0.36;
  car.add(consoleBox, dash, screen, steerWheel);

  // Visible Mid-Engine V8 Bay with Red Valve Covers & Glass Louvers
  const v8Block = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.68), chromeMat);
  v8Block.position.set(0, 0.78, -1.25);
  const valveCoverMat = new THREE.MeshStandardMaterial({ color: 0xc81424, roughness: 0.32, metalness: 0.45 });
  for (const vx of [-0.19, 0.19]) {
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.60), valveCoverMat);
    cover.position.set(vx, 0.92, -1.25);
    car.add(cover);
  }
  for (let l = 0; l < 4; l++) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.08), carbonMat);
    louver.position.set(0, 1.07 - l * 0.025, -0.96 - l * 0.19);
    louver.rotation.x = -0.18;
    car.add(louver);
  }
  car.add(v8Block);

  // Sealed Wheel-Well Inner Drums (tucked inward behind tires so rims stay 100% visible!)
  const wellGeo = new THREE.CylinderGeometry(0.39, 0.39, 0.24, 18, 1, false, 0, Math.PI);
  wellGeo.rotateZ(Math.PI / 2);
  for (const [ax, az] of [[-0.74, 1.36], [0.74, 1.36], [-0.76, -1.36], [0.76, -1.36]]) {
    const drum = new THREE.Mesh(wellGeo, underbodyMat);
    drum.position.set(ax, 0.35, az);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.395, 0.028, 8, 18, Math.PI), carbonMat);
    arch.rotation.y = Math.PI / 2;
    arch.position.set(ax > 0 ? 0.96 : -0.96, 0.35, az);
    car.add(drum, arch);
  }

  // Front Intake Grille with Vertical Strakes, Splitter, Side Skirts & Side Intakes
  const grilleRecess = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 0.10), underbodyMat);
  grilleRecess.position.set(0, 0.36, 2.16);
  car.add(grilleRecess);
  for (let s = -4; s <= 4; s++) {
    const strake = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.15, 0.12), carbonMat);
    strake.position.set(s * 0.14, 0.36, 2.17);
    car.add(strake);
  }
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.05, 0.30), carbonMat);
  splitter.position.set(0, 0.25, 2.13);
  car.add(splitter);

  for (const side of [-1, 1]) {
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.44), underbodyMat);
    intake.position.set(side * 0.94, 0.64, -0.78);
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 1.82), carbonMat);
    skirt.position.set(side * 0.91, 0.24, 0.0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.032, 0.16), chromeMat);
    handle.position.set(side * 0.93, 0.78, -0.22);
    car.add(intake, skirt, handle);
  }

  // Rear Carbon Diffuser with Vertical Fins
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.16, 0.20), carbonMat);
  diffuser.position.set(0, 0.32, -2.20);
  car.add(diffuser);
  for (const fx of [-0.66, -0.22, 0.22, 0.66]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.18, 0.22), carbonMat);
    fin.position.set(fx, 0.31, -2.21);
    car.add(fin);
  }

  // Swan-Neck Carbon GT Rear Wing with Endplates
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.045, 0.28), carbonMat);
  wing.position.set(0, 1.18, -2.06);
  wing.castShadow = true;
  for (const sx of [-0.46, 0.46]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.14), carbonMat);
    strut.position.set(sx, 1.05, -2.04);
    car.add(strut);
  }
  for (const ex of [-0.90, 0.90]) {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.34), carbonMat);
    endplate.position.set(ex, 1.16, -2.06);
    car.add(endplate);
  }
  car.add(wing);

  // Quad Chrome Exhausts & Spanish License Plate ("4821 LCG")
  for (const ex of [-0.54, -0.40, 0.40, 0.54]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.2, 14), chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.31, -2.26);
    car.add(pipe);
  }
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.115),
    new THREE.MeshStandardMaterial({ map: makePlateTexture('4821 LCG'), roughness: 0.4 })
  );
  plate.rotation.y = Math.PI;
  plate.position.set(0, 0.52, -2.25);
  car.add(plate);

  // Aero Side Mirrors
  for (const side of [-1, 1]) {
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.055), carbonMat);
    stalk.position.set(side * 0.91, 0.89, 0.62);
    const housing = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), paintMat);
    housing.scale.set(1.45, 0.82, 1.08);
    housing.position.set(side * 0.99, 0.91, 0.60);
    car.add(stalk, housing);
  }

  // Flush Recessed LED Headlights (tucked cleanly into front fender contour!)
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdff6ff, emissiveIntensity: 2.0 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xff1133, emissiveIntensity: 1.3 });
  for (const side of [-1, 1]) {
    const hBase = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.06, 0.18), underbodyMat);
    hBase.position.set(side * 0.60, 0.52, 1.98);
    hBase.rotation.set(0.22, side * 0.32, 0);
    const hStrip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.032, 0.06), headMat);
    hStrip.position.set(side * 0.60, 0.52, 2.05);
    hStrip.rotation.set(0.22, side * 0.32, 0);
    car.add(hBase, hStrip);

    const tlRing = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.022, 8, 18), tailMat);
    tlRing.position.set(side * 0.66, 0.78, -2.24);
    car.add(tlRing);
  }
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.048, 0.055), tailMat);
  tailBar.position.set(0, 0.78, -2.24);
  car.add(tailBar);

  // Lathe-Sculpted Tires, 10-Spoke Alloy Wheels, Drilled Rotors & Red Calipers
  const tireProfile = [
    new THREE.Vector2(0.24, -0.13),
    new THREE.Vector2(0.30, -0.14),
    new THREE.Vector2(0.335, -0.10),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.335, 0.10),
    new THREE.Vector2(0.30, 0.14),
    new THREE.Vector2(0.24, 0.13),
  ];
  const tireGeo = new THREE.LatheGeometry(tireProfile, 32);
  tireGeo.rotateZ(Math.PI / 2);

  const rimProfile = [
    new THREE.Vector2(0.05, -0.05),
    new THREE.Vector2(0.23, -0.11),
    new THREE.Vector2(0.245, 0.0),
    new THREE.Vector2(0.23, 0.11),
    new THREE.Vector2(0.06, 0.05),
  ];
  const rimGeo = new THREE.LatheGeometry(rimProfile, 28);
  rimGeo.rotateZ(Math.PI / 2);

  const rotorGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.028, 20);
  rotorGeo.rotateZ(Math.PI / 2);

  const tireMat = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.85 });
  const rotorMat = new THREE.MeshStandardMaterial({ color: 0xaab2bd, roughness: 0.35, metalness: 0.9 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xd91b2c, roughness: 0.32 });
  const hubMat = new THREE.MeshStandardMaterial({ color: 0xffd11a, roughness: 0.28, metalness: 0.65 });

  const wheels = [];
  const frontSteerPivots = [];
  for (const [wx, wz, isFront] of [
    [-0.90, 1.36, true],
    [0.90, 1.36, true],
    [-0.92, -1.36, false],
    [0.92, -1.36, false],
  ]) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, 0.34, wz);

    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.135, 0.11), caliperMat);
    caliper.position.set(wx > 0 ? 0.02 : -0.02, 0.05, -0.14);
    pivot.add(caliper);

    const wheelSpin = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    const rim = new THREE.Mesh(rimGeo, chromeMat);
    const rotor = new THREE.Mesh(rotorGeo, rotorMat);
    wheelSpin.add(tire, rim, rotor);

    for (let s = 0; s < 10; s++) {
      const a = (s / 10) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.43, 0.028), chromeMat);
      spoke.position.x = wx > 0 ? 0.08 : -0.08;
      spoke.rotation.x = a;
      wheelSpin.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.23, 14), hubMat);
    hub.rotation.z = Math.PI / 2;
    wheelSpin.add(hub);

    pivot.add(wheelSpin);
    car.add(pivot);
    wheels.push(wheelSpin);
    if (isFront) frontSteerPivots.push(pivot);
  }

  return { car, wheels, frontSteerPivots, tailMat };
}

function makeOrganicLimb(profilePts, radialSegs = 22) {
  return new THREE.LatheGeometry(profilePts.map(([r, y]) => new THREE.Vector2(r, y)), radialSegs);
}

/**
 * Builds a refined 100% procedural rigged humanoid with:
 * - High-res 22-segment LatheGeometry organic limbs + spherical joint caps (no visible seams!)
 * - Painted facial CanvasTexture (brows, lips, stubble, blush) + textured layered hair + gold aviators
 * - Fabric-textured bomber jacket with ribbed collar/cuffs/hem, indigo denim jeans, sculpted sneakers
 * - Hip-bob, arm-swing, elbow/knee flex & head stabilization AnimationClips
 */
export function createProceduralCharacter() {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdfa786, roughness: 0.62 });
  const faceMat = new THREE.MeshStandardMaterial({ map: makeFaceTexture(), roughness: 0.62 });
  const hairMat = new THREE.MeshStandardMaterial({ map: makeHairTexture(), roughness: 0.85 });
  const jacketMat = new THREE.MeshStandardMaterial({
    map: makeFabricTexture('#009dc4', 'rgba(255,255,255,0.06)', 'rgba(0,0,0,0.08)'),
    roughness: 0.56,
  });
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0x0c3e4d, roughness: 0.72 });
  const shirtMat = new THREE.MeshStandardMaterial({
    map: makeFabricTexture('#eef1f5', 'rgba(255,255,255,0.08)', 'rgba(0,0,0,0.05)'),
    roughness: 0.78,
  });
  const jeansMat = new THREE.MeshStandardMaterial({ map: makeDenimTexture(), roughness: 0.84 });
  const shoeSoleMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.58 });
  const shoeUpperMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.62 });
  const shadesMat = new THREE.MeshStandardMaterial({ color: 0x0b0f15, roughness: 0.05, metalness: 0.92 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.22, metalness: 0.9 });

  const hips = new THREE.Bone();
  hips.name = 'hips';
  hips.position.set(0, 0.95, 0);

  const spine = new THREE.Bone();
  spine.name = 'spine';
  spine.position.set(0, 0.14, 0);
  hips.add(spine);

  const chest = new THREE.Bone();
  chest.name = 'chest';
  chest.position.set(0, 0.24, 0);
  spine.add(chest);

  const headBone = new THREE.Bone();
  headBone.name = 'head';
  headBone.position.set(0, 0.26, 0);
  chest.add(headBone);

  const upperArmL = new THREE.Bone();
  upperArmL.name = 'upperArmL';
  upperArmL.position.set(-0.22, 0.18, 0);
  chest.add(upperArmL);

  const forearmL = new THREE.Bone();
  forearmL.name = 'forearmL';
  forearmL.position.set(0, -0.27, 0);
  upperArmL.add(forearmL);

  const upperArmR = new THREE.Bone();
  upperArmR.name = 'upperArmR';
  upperArmR.position.set(0.22, 0.18, 0);
  chest.add(upperArmR);

  const forearmR = new THREE.Bone();
  forearmR.name = 'forearmR';
  forearmR.position.set(0, -0.27, 0);
  upperArmR.add(forearmR);

  const thighL = new THREE.Bone();
  thighL.name = 'thighL';
  thighL.position.set(-0.098, -0.04, 0);
  hips.add(thighL);

  const shinL = new THREE.Bone();
  shinL.name = 'shinL';
  shinL.position.set(0, -0.43, 0);
  thighL.add(shinL);

  const thighR = new THREE.Bone();
  thighR.name = 'thighR';
  thighR.position.set(0.098, -0.04, 0);
  hips.add(thighR);

  const shinR = new THREE.Bone();
  shinR.name = 'shinR';
  shinR.position.set(0, -0.43, 0);
  thighR.add(shinR);

  root.add(hips);

  // Pelvis + Leather Belt + Gold Buckle
  const pelvisMesh = new THREE.Mesh(
    makeOrganicLimb([[0.01, -0.07], [0.155, -0.01], [0.148, 0.14], [0.01, 0.17]]),
    jeansMat
  );
  pelvisMesh.scale.set(1.16, 1, 0.78);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.042, 20), new THREE.MeshStandardMaterial({ color: 0x241b15, roughness: 0.65 }));
  belt.scale.set(1.12, 1, 0.78);
  belt.position.y = 0.11;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.044, 0.02), goldMat);
  buckle.position.set(0, 0.11, 0.13);
  hips.add(pelvisMesh, belt, buckle);

  // Ribbed Hem Bomber Jacket Torso + Open Front Tee + Collar
  const torsoMesh = new THREE.Mesh(
    makeOrganicLimb([[0.01, -0.02], [0.142, 0.01], [0.162, 0.08], [0.178, 0.24], [0.194, 0.36], [0.135, 0.44], [0.01, 0.46]]),
    jacketMat
  );
  torsoMesh.scale.set(1.22, 1, 0.74);
  torsoMesh.position.y = -0.18;
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.146, 0.05, 22), cuffMat);
  hem.scale.set(1.18, 1, 0.74);
  hem.position.y = -0.15;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.026, 10, 18, Math.PI * 1.4), cuffMat);
  collar.rotation.x = Math.PI / 2;
  collar.rotation.z = -0.6;
  collar.position.set(0, 0.25, -0.01);
  const teeStrip = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.072, 0.42, 14), shirtMat);
  teeStrip.scale.set(1.0, 1, 0.58);
  teeStrip.position.set(0, 0.04, 0.074);
  chest.add(torsoMesh, hem, collar, teeStrip);

  // Contoured Head with Painted Face Texture, Ears, Nose, Textured Layered Hair & Gold Aviators
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.068, 0.13, 14), skinMat);
  neck.position.y = 0.03;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.122, 24, 18), faceMat);
  head.scale.set(0.90, 1.12, 0.98);
  head.rotation.y = -Math.PI / 2; // Align face center U=0.5 toward +Z forward
  head.position.y = 0.16;

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.046, 8), skinMat);
  nose.rotation.x = Math.PI / 2.25;
  nose.position.set(0, 0.145, 0.124);
  for (const ex of [-0.11, 0.11]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), skinMat);
    ear.scale.set(0.45, 1.25, 0.8);
    ear.position.set(ex, 0.155, 0);
    headBone.add(ear);
  }
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.132, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  hairCap.scale.set(0.94, 1.10, 1.04);
  hairCap.position.set(0, 0.18, -0.015);
  hairCap.rotation.x = -0.24;
  const hairFront = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 10), hairMat);
  hairFront.scale.set(1.35, 0.65, 1.25);
  hairFront.position.set(0, 0.275, 0.042);
  headBone.add(neck, head, nose, hairCap, hairFront);

  // Aviator Sunglasses with Gold Frame & Temples
  for (const gx of [-0.046, 0.046]) {
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.012, 14), shadesMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(gx, 0.168, 0.116);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.004, 6, 14), goldMat);
    rim.position.set(gx, 0.168, 0.120);
    headBone.add(lens, rim);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.009, 0.012), goldMat);
  bridge.position.set(0, 0.182, 0.12);
  for (const tx of [-0.105, 0.105]) {
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.12), goldMat);
    temple.position.set(tx, 0.168, 0.06);
    headBone.add(temple);
  }
  headBone.add(bridge);

  // Seamless Joint Spheres + Tapered Arms, Cuffs, Wristwatch & Sculpted Hands
  const shoulderCapGeo = new THREE.SphereGeometry(0.068, 14, 12);
  const elbowCapGeo = new THREE.SphereGeometry(0.049, 12, 10);
  const uArmGeo = makeOrganicLimb([[0.047, -0.27], [0.056, -0.14], [0.067, 0.0], [0.01, 0.03]]);
  const fArmGeo = makeOrganicLimb([[0.038, -0.24], [0.046, -0.12], [0.049, 0.0], [0.01, 0.02]]);
  const cuffGeo = new THREE.CylinderGeometry(0.041, 0.039, 0.035, 16);
  const handGeo = new THREE.SphereGeometry(0.044, 14, 10);
  handGeo.scale(0.75, 1.32, 0.65);
  handGeo.translate(0, -0.275, 0.006);

  upperArmL.add(new THREE.Mesh(shoulderCapGeo, jacketMat), new THREE.Mesh(uArmGeo, jacketMat));
  const cuffL = new THREE.Mesh(cuffGeo, cuffMat);
  cuffL.position.y = -0.22;
  const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.022, 16), goldMat);
  watch.position.y = -0.24;
  forearmL.add(new THREE.Mesh(elbowCapGeo, jacketMat), new THREE.Mesh(fArmGeo, jacketMat), cuffL, watch, new THREE.Mesh(handGeo, skinMat));

  upperArmR.add(new THREE.Mesh(shoulderCapGeo, jacketMat), new THREE.Mesh(uArmGeo, jacketMat));
  const cuffR = new THREE.Mesh(cuffGeo, cuffMat);
  cuffR.position.y = -0.22;
  forearmR.add(new THREE.Mesh(elbowCapGeo, jacketMat), new THREE.Mesh(fArmGeo, jacketMat), cuffR, new THREE.Mesh(handGeo, skinMat));

  // Tapered Jeans with Knee Joint Caps + Two-Tone Sculpted Sneakers
  const hipCapGeo = new THREE.SphereGeometry(0.088, 14, 12);
  const kneeCapGeo = new THREE.SphereGeometry(0.064, 14, 12);
  const thighGeo = makeOrganicLimb([[0.064, -0.43], [0.079, -0.22], [0.088, 0.0], [0.01, 0.04]]);
  const shinGeo = makeOrganicLimb([[0.048, -0.40], [0.062, -0.18], [0.064, 0.0], [0.01, 0.03]]);

  const sneakerShape = new THREE.Shape();
  sneakerShape.moveTo(-0.075, 0.0);
  sneakerShape.lineTo(0.165, 0.0);
  sneakerShape.lineTo(0.175, 0.042);
  sneakerShape.lineTo(0.075, 0.09);
  sneakerShape.lineTo(-0.065, 0.09);
  sneakerShape.closePath();
  const shoeUpperGeo = new THREE.ExtrudeGeometry(sneakerShape, { depth: 0.095, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012 });
  shoeUpperGeo.center();
  shoeUpperGeo.rotateY(-Math.PI / 2);
  shoeUpperGeo.translate(0, -0.425, 0.048);

  const shoeSoleGeo = new THREE.BoxGeometry(0.118, 0.032, 0.255);
  shoeSoleGeo.translate(0, -0.466, 0.048);

  for (const [tBone, sBone] of [[thighL, shinL], [thighR, shinR]]) {
    tBone.add(new THREE.Mesh(hipCapGeo, jeansMat), new THREE.Mesh(thighGeo, jeansMat));
    sBone.add(new THREE.Mesh(kneeCapGeo, jeansMat), new THREE.Mesh(shinGeo, jeansMat), new THREE.Mesh(shoeUpperGeo, shoeUpperMat), new THREE.Mesh(shoeSoleGeo, shoeSoleMat));
  }

  root.traverse((m) => { if (m.isMesh) m.castShadow = true; });

  // AnimationClips (hips.position.y stays >= 0.94 so sneaker soles never sink)
  const qTrack = (boneName, times, eulerAngles) => {
    const values = [];
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    for (const [rx, ry, rz] of eulerAngles) {
      e.set(rx, ry, rz);
      q.setFromEuler(e);
      values.push(q.x, q.y, q.z, q.w);
    }
    return new THREE.QuaternionKeyframeTrack(`${boneName}.quaternion`, times, values);
  };

  const idleClip = new THREE.AnimationClip('Idle', 2.4, [
    qTrack('spine', [0, 1.2, 2.4], [[0.02, 0, 0], [-0.01, 0, 0], [0.02, 0, 0]]),
    qTrack('head', [0, 1.2, 2.4], [[0, -0.08, 0], [0, 0.08, 0], [0, -0.08, 0]]),
    qTrack('upperArmL', [0, 1.2, 2.4], [[0.06, 0, 0.08], [0.09, 0, 0.09], [0.06, 0, 0.08]]),
    qTrack('upperArmR', [0, 1.2, 2.4], [[0.06, 0, -0.08], [0.09, 0, -0.09], [0.06, 0, -0.08]]),
    qTrack('forearmL', [0, 2.4], [[-0.18, 0, 0], [-0.18, 0, 0]]),
    qTrack('forearmR', [0, 2.4], [[-0.18, 0, 0], [-0.18, 0, 0]]),
    qTrack('thighL', [0, 2.4], [[0, 0, 0], [0, 0, 0]]),
    qTrack('thighR', [0, 2.4], [[0, 0, 0], [0, 0, 0]]),
    qTrack('shinL', [0, 2.4], [[0, 0, 0], [0, 0, 0]]),
    qTrack('shinR', [0, 2.4], [[0, 0, 0], [0, 0, 0]]),
    new THREE.VectorKeyframeTrack('hips.position', [0, 2.4], [0, 0.95, 0, 0, 0.95, 0]),
  ]);

  const walkClip = new THREE.AnimationClip('Walk', 0.8, [
    new THREE.VectorKeyframeTrack('hips.position', [0, 0.2, 0.4, 0.6, 0.8], [0, 0.95, 0, 0, 0.99, 0, 0, 0.95, 0, 0, 0.99, 0, 0, 0.95, 0]),
    qTrack('thighL', [0, 0.2, 0.4, 0.6, 0.8], [[-0.45, 0, 0], [0, 0, 0], [0.42, 0, 0], [0.05, 0, 0], [-0.45, 0, 0]]),
    qTrack('thighR', [0, 0.2, 0.4, 0.6, 0.8], [[0.42, 0, 0], [0.05, 0, 0], [-0.45, 0, 0], [0, 0, 0], [0.42, 0, 0]]),
    qTrack('shinL', [0, 0.2, 0.4, 0.6, 0.8], [[0.08, 0, 0], [0.15, 0, 0], [0.12, 0, 0], [0.68, 0, 0], [0.08, 0, 0]]),
    qTrack('shinR', [0, 0.2, 0.4, 0.6, 0.8], [[0.12, 0, 0], [0.68, 0, 0], [0.08, 0, 0], [0.15, 0, 0], [0.12, 0, 0]]),
    qTrack('upperArmL', [0, 0.4, 0.8], [[0.38, 0, 0.06], [-0.38, 0, 0.06], [0.38, 0, 0.06]]),
    qTrack('upperArmR', [0, 0.4, 0.8], [[-0.38, 0, -0.06], [0.38, 0, -0.06], [-0.38, 0, -0.06]]),
    qTrack('forearmL', [0, 0.4, 0.8], [[-0.25, 0, 0], [-0.48, 0, 0], [-0.25, 0, 0]]),
    qTrack('forearmR', [0, 0.4, 0.8], [[-0.48, 0, 0], [-0.25, 0, 0], [-0.48, 0, 0]]),
    qTrack('spine', [0, 0.2, 0.4, 0.6, 0.8], [[0.04, 0.07, 0], [0.02, 0, 0], [0.04, -0.07, 0], [0.02, 0, 0], [0.04, 0.07, 0]]),
    qTrack('head', [0, 0.2, 0.4, 0.6, 0.8], [[-0.02, -0.05, 0], [0, 0, 0], [-0.02, 0.05, 0], [0, 0, 0], [-0.02, -0.05, 0]]),
  ]);

  const runClip = new THREE.AnimationClip('Run', 0.56, [
    new THREE.VectorKeyframeTrack('hips.position', [0, 0.14, 0.28, 0.42, 0.56], [0, 0.94, 0, 0, 1.01, 0, 0, 0.94, 0, 0, 1.01, 0, 0, 0.94, 0]),
    qTrack('thighL', [0, 0.14, 0.28, 0.42, 0.56], [[-0.78, 0, 0], [0, 0, 0], [0.72, 0, 0], [0.1, 0, 0], [-0.78, 0, 0]]),
    qTrack('thighR', [0, 0.14, 0.28, 0.42, 0.56], [[0.72, 0, 0], [0.1, 0, 0], [-0.78, 0, 0], [0, 0, 0], [0.72, 0, 0]]),
    qTrack('shinL', [0, 0.14, 0.28, 0.42, 0.56], [[0.18, 0, 0], [0.25, 0, 0], [0.35, 0, 0], [1.15, 0, 0], [0.18, 0, 0]]),
    qTrack('shinR', [0, 0.14, 0.28, 0.42, 0.56], [[0.35, 0, 0], [1.15, 0, 0], [0.18, 0, 0], [0.25, 0, 0], [0.35, 0, 0]]),
    qTrack('upperArmL', [0, 0.28, 0.56], [[0.72, 0, 0.08], [-0.72, 0, 0.08], [0.72, 0, 0.08]]),
    qTrack('upperArmR', [0, 0.28, 0.56], [[-0.72, 0, -0.08], [0.72, 0, -0.08], [-0.72, 0, -0.08]]),
    qTrack('forearmL', [0, 0.28, 0.56], [[-0.85, 0, 0], [-1.05, 0, 0], [-0.85, 0, 0]]),
    qTrack('forearmR', [0, 0.28, 0.56], [[-1.05, 0, 0], [-0.85, 0, 0], [-1.05, 0, 0]]),
    qTrack('spine', [0, 0.14, 0.28, 0.42, 0.56], [[0.16, 0.1, 0], [0.12, 0, 0], [0.16, -0.1, 0], [0.12, 0, 0], [0.16, 0.1, 0]]),
    qTrack('head', [0, 0.14, 0.28, 0.42, 0.56], [[-0.12, -0.08, 0], [-0.1, 0, 0], [-0.12, 0.08, 0], [-0.1, 0, 0], [-0.12, -0.08, 0]]),
  ]);

  const mixer = new THREE.AnimationMixer(root);
  const actions = {
    Idle: mixer.clipAction(idleClip),
    Walk: mixer.clipAction(walkClip),
    Run: mixer.clipAction(runClip),
  };
  actions.Idle.play();

  return { walker: root, mixer, actions };
}
