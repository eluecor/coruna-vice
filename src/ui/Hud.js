import { LANDMARK_LOCATIONS } from '../landmarks/Landmarks.js';

function getBarrioName(x, z) {
  if (x < -2550 && z < 350) return 'MONTE DE SAN PEDRO';
  if (x < -1850 && z < 1100) return 'LOS ROSALES · LABAÑOU';
  if (x >= -1650 && x <= -700 && z >= 700 && z <= 1450) return 'PARQUE DE SANTA MARGARITA';
  if (x > -400 && z > 1200) return 'OZA · SAN DIEGO';
  if (x >= -900 && x <= -200 && z > 1100) return 'CUATRO CAMINOS';
  if (z > 1450) return 'OS MALLOS · SAN CRISTÓBAL';
  if (z < -1280) return 'TORRE DE HÉRCULES · PUNTA HERMINIA';
  if (x > 120 && z < -450) return 'ADORMIDERAS · SAN AMARO';
  if (z < -420) return 'MONTE ALTO · ZALAETA';
  if (x > 450 && z > 180) return 'CASTILLO DE SAN ANTÓN';
  if (x > -80 && z < 280 && x < 620) return z < -180 && x < 120 ? 'ORZÁN · PASEO MARÍTIMO' : 'CIUDAD VIEJA';
  if (x >= -650 && x <= -80 && z >= -250 && z <= 350) return 'PESCADERÍA · LA MARINA';
  if (x < -650 && z < 550) return 'RIAZOR · FACHADA ATLÁNTICA';
  if (z < -200 && x < -80) return 'ORZÁN · MATADERO';
  return 'ENSANCHE · JUAN FLÓREZ';
}

/**
 * Manages the GTA-VI HUD: live street/barrio readout, real-time OSM minimap,
 * teleportation, and time-of-day / mode controls.
 */
export function createHud(cityData, controller, onTimeChange) {
  const barrioEl = document.getElementById('hud-barrio');
  const streetEl = document.getElementById('hud-street');
  const speedEl = document.getElementById('hud-speed');
  const modeBadgeEl = document.getElementById('hud-mode-badge');
  const fpsEl = document.getElementById('hud-fps');
  const minimapCanvas = document.getElementById('minimap-canvas');
  const ctx = minimapCanvas.getContext('2d');
  let lastMapPx = 0, lastMapPz = 0, lastMapScale = 0.25;

  // Click anywhere on the minimap to teleport directly to that world coordinate!
  minimapCanvas.style.pointerEvents = 'auto';
  minimapCanvas.style.cursor = 'crosshair';
  minimapCanvas.title = 'Haz click para desplazarte a este punto';
  minimapCanvas.addEventListener('click', (e) => {
    const rect = minimapCanvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * minimapCanvas.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * minimapCanvas.height;
    const wx = lastMapPx + (clickX - minimapCanvas.width * 0.5) / lastMapScale;
    const wz = lastMapPz + (clickY - minimapCanvas.height * 0.5) / lastMapScale;
    controller.teleport(wx, wz, controller.yaw);
  });

  // Pre-collect named road midpoints for fast nearest-street lookup
  const namedRoads = [];
  for (const r of cityData.roads) {
    if (!r.name) continue;
    const mid = r.pts[Math.floor(r.pts.length / 2)];
    namedRoads.push({ name: r.name, x: mid[0], z: mid[1] });
  }

  // Time buttons
  const timeBtns = document.querySelectorAll('#time-buttons button');
  timeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      timeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      onTimeChange(btn.dataset.time);
    });
  });

  // Mode buttons
  const modeBtns = document.querySelectorAll('#mode-buttons button');
  function syncModeUI(m) {
    modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
    modeBadgeEl.textContent = m === 'car' ? 'COCHE' : m === 'walk' ? 'A PIE' : 'DRON';
  }
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.setMode(btn.dataset.mode);
      syncModeUI(btn.dataset.mode);
    });
  });

  // Keyboard shortcuts: V = cycle mode
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyV') {
      const order = ['car', 'walk', 'drone'];
      const next = order[(order.indexOf(controller.mode) + 1) % order.length];
      controller.setMode(next);
      syncModeUI(next);
    }
  });

  // Teleport dropdown
  const teleportSelect = document.getElementById('teleport-select');
  teleportSelect.addEventListener('change', () => {
    const loc = LANDMARK_LOCATIONS[teleportSelect.value];
    if (loc) controller.teleport(loc.x, loc.z, loc.yaw);
  });

  let frameCount = 0;
  let fpsTimer = 0;
  let streetTimer = 0;

  // Pre-render land/ocean silhouette with crisp shoreline border (borde marítimo)
  const mmMinX = -3900, mmMaxX = 1200, mmMinZ = -2200, mmMaxZ = 2900;
  const mmSize = 512;
  const mmScale = mmSize / (mmMaxX - mmMinX);
  const landCanvas = document.createElement('canvas');
  landCanvas.width = mmSize;
  landCanvas.height = mmSize;
  {
    const lctx = landCanvas.getContext('2d');
    const toMM = (x, z) => [(x - mmMinX) * mmScale, (z - mmMinZ) * mmScale];

    // Step 1: Bright coastal shoreline border stroke (expanded)
    lctx.strokeStyle = '#6ec6e6';
    lctx.fillStyle = '#6ec6e6';
    lctx.lineWidth = 6.5;
    lctx.lineCap = 'round';
    lctx.lineJoin = 'round';
    for (const r of cityData.roads) {
      if (r.pts.length < 2) continue;
      lctx.beginPath();
      r.pts.forEach((pt, idx) => {
        const [sx, sy] = toMM(pt[0], pt[1]);
        if (idx === 0) lctx.moveTo(sx, sy); else lctx.lineTo(sx, sy);
      });
      lctx.stroke();
    }
    for (const b of cityData.buildings) {
      if (b.pts.length < 3) continue;
      lctx.beginPath();
      b.pts.forEach((pt, idx) => {
        const [sx, sy] = toMM(pt[0], pt[1]);
        if (idx === 0) lctx.moveTo(sx, sy); else lctx.lineTo(sx, sy);
      });
      lctx.closePath();
      lctx.stroke();
      lctx.fill();
    }

    // Step 2: Fill interior landmass slightly narrower to reveal crisp coastal border
    lctx.strokeStyle = '#182636';
    lctx.fillStyle = '#182636';
    lctx.lineWidth = 4.6;
    for (const r of cityData.roads) {
      if (r.pts.length < 2) continue;
      lctx.beginPath();
      r.pts.forEach((pt, idx) => {
        const [sx, sy] = toMM(pt[0], pt[1]);
        if (idx === 0) lctx.moveTo(sx, sy); else lctx.lineTo(sx, sy);
      });
      lctx.stroke();
    }
    for (const b of cityData.buildings) {
      if (b.pts.length < 3) continue;
      lctx.beginPath();
      b.pts.forEach((pt, idx) => {
        const [sx, sy] = toMM(pt[0], pt[1]);
        if (idx === 0) lctx.moveTo(sx, sy); else lctx.lineTo(sx, sy);
      });
      lctx.closePath();
      lctx.fill();
    }

    // Step 3: Draw harbor piers with crisp coping border
    lctx.fillStyle = '#2b394a';
    lctx.strokeStyle = '#8ad4ee';
    lctx.lineWidth = 1.2;
    for (const p of cityData.piers || []) {
      if (p.pts.length < 2) continue;
      lctx.beginPath();
      p.pts.forEach((pt, idx) => {
        const [sx, sy] = toMM(pt[0], pt[1]);
        if (idx === 0) lctx.moveTo(sx, sy); else lctx.lineTo(sx, sy);
      });
      lctx.stroke();
      if (p.pts.length >= 4) lctx.fill();
    }
  }

  function drawMinimap(px, pz, yaw) {
    const w = minimapCanvas.width;
    const h = minimapCanvas.height;
    const scale = 0.22; // pixels per meter
    lastMapPx = px;
    lastMapPz = pz;
    lastMapScale = scale;

    ctx.fillStyle = '#071422'; // Deep ocean
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);

    // Draw pre-rendered landmass + shoreline border (borde marítimo)
    const drawScale = scale / mmScale;
    const offX = -(px - mmMinX) * scale;
    const offY = -(pz - mmMinZ) * scale;
    ctx.drawImage(landCanvas, offX, offY, mmSize * drawScale, mmSize * drawScale);

    // Draw beaches
    ctx.fillStyle = 'rgba(220, 196, 142, 0.55)';
    ctx.strokeStyle = '#f0e2be';
    ctx.lineWidth = 1.0;
    for (const b of cityData.beaches) {
      if (b.pts.length < 3) continue;
      ctx.beginPath();
      b.pts.forEach((pt, idx) => {
        const sx = (pt[0] - px) * scale;
        const sy = (pt[1] - pz) * scale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Draw roads
    ctx.strokeStyle = 'rgba(195, 210, 235, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const r of cityData.roads) {
      if (r.type === 'footway' || r.type === 'service') continue;
      for (let i = 0; i < r.pts.length; i++) {
        const sx = (r.pts[i][0] - px) * scale;
        const sy = (r.pts[i][1] - pz) * scale;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();

    // Draw landmark pins
    for (const loc of Object.values(LANDMARK_LOCATIONS)) {
      const lx = (loc.x - px) * scale;
      const ly = (loc.z - pz) * scale;
      if (Math.abs(lx) < w * 0.6 && Math.abs(ly) < h * 0.6) {
        ctx.fillStyle = '#ff5ec4';
        ctx.beginPath();
        ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Player arrow
    ctx.rotate(-yaw);
    ctx.fillStyle = '#00e5ff';
    ctx.beginPath();
    ctx.moveTo(0, 7);
    ctx.lineTo(-5, -5);
    ctx.lineTo(0, -2);
    ctx.lineTo(5, -5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function update(dt) {
    const p = controller.position;
    speedEl.textContent = `${controller.speedKmh} km/h`;

    frameCount++;
    fpsTimer += dt;
    if (fpsTimer >= 0.5) {
      fpsEl.textContent = `${Math.round(frameCount / fpsTimer)} FPS`;
      frameCount = 0;
      fpsTimer = 0;
    }

    streetTimer += dt;
    if (streetTimer >= 0.25) {
      streetTimer = 0;
      barrioEl.textContent = getBarrioName(p.x, p.z);
      let bestName = 'A Coruña';
      let bestDist = Infinity;
      for (let i = 0; i < namedRoads.length; i++) {
        const r = namedRoads[i];
        const d = (r.x - p.x) ** 2 + (r.z - p.z) ** 2;
        if (d < bestDist) {
          bestDist = d;
          bestName = r.name;
        }
      }
      streetEl.textContent = bestName;
    }

    drawMinimap(p.x, p.z, controller.yaw);
  }

  return { update };
}
