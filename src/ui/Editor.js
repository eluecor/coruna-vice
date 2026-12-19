import * as THREE from 'three';

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * In-world GTA-VI style Editor panel:
 * - Select & edit ANY landmark or city building (move, rotate, hide/show, reset)
 * - Switch ANY city building across 64 distinct architectural facade typologies
 * - Export selected entity or entire city (JSON)
 * - Create, preview, play, export & import Car / Flight routes (JSON)
 * - Load custom GeoJSON / City JSON cartography with live terrain interpolation
 */
export function createEditor({ scene, camera, renderer, controller, buildings, landmarks, textures, getHeight, cityData }) {
  // Inject compact glassmorphic styles
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    #editor-toggle-btn {
      position: fixed; right: 18px; top: 108px; z-index: 40;
      padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.22);
      background: rgba(14,20,32,0.82); color: #e2f1ff; font: 600 12px/1 Inter, system-ui, sans-serif;
      letter-spacing: 0.08em; cursor: pointer; backdrop-filter: blur(10px);
      transition: background 0.15s, border-color 0.15s;
    }
    #editor-toggle-btn.active { background: rgba(0,180,255,0.28); border-color: #00e5ff; color: #fff; }
    #editor-panel {
      position: fixed; right: 18px; top: 148px; width: 300px; max-height: calc(100vh - 220px);
      overflow-y: auto; z-index: 40; padding: 12px; border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.18); background: rgba(11,17,28,0.88);
      backdrop-filter: blur(14px); color: #e8eef5; font: 500 12px/1.35 Inter, system-ui, sans-serif;
      display: none; box-shadow: 0 12px 32px rgba(0,0,0,0.45);
    }
    #editor-panel.open { display: block; }
    #editor-panel h4 { margin: 8px 0 5px; font-size: 11px; letter-spacing: 0.08em; color: #7ce8ff; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 3px; }
    #editor-panel .ed-row { display: flex; gap: 6px; align-items: center; margin-bottom: 5px; }
    #editor-panel button, #editor-panel select, #editor-panel input[type="number"] {
      background: rgba(255,255,255,0.08); color: #f0f4f8; border: 1px solid rgba(255,255,255,0.18);
      border-radius: 6px; padding: 4px 7px; font-size: 11px;
    }
    #editor-panel button { cursor: pointer; flex: 1; }
    #editor-panel button:hover { background: rgba(0,229,255,0.22); }
    #editor-panel button.ed-active { background: rgba(168,85,247,0.55); border-color: #c084fc; }
    #editor-panel select, #editor-panel input[type="number"] { width: 100%; }
    #editor-panel label { font-size: 11px; color: #9fb0c7; min-width: 18px; }
    #editor-panel input[type="range"] { flex: 1; accent-color: #00e5ff; }
    #editor-status { font-size: 11px; color: #93f5b2; margin-top: 4px; min-height: 15px; }
    #ed-file-route, #ed-file-map { display: none; }
  `;
  document.head.appendChild(styleEl);

  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'editor-toggle-btn';
  toggleBtn.textContent = 'EDITOR (E)';
  document.body.appendChild(toggleBtn);

  const panel = document.createElement('div');
  panel.id = 'editor-panel';
  panel.innerHTML = `
    <div class="ed-row">
      <button id="ed-pick-btn">Seleccionar en 3D</button>
      <button id="ed-export-city-btn">Exportar Ciudad</button>
    </div>
    <div class="ed-row">
      <select id="ed-landmark-select"><option value="">— Elegir Landmark —</option></select>
    </div>
    <h4>Selección Actual</h4>
    <div id="ed-selected-name" style="color:#fff;font-weight:600;margin-bottom:5px;">Ninguno (click en edificio o landmark)</div>
    <div class="ed-row"><label>X</label><input id="ed-pos-x" type="number" step="1"><label>Y</label><input id="ed-pos-y" type="number" step="0.5"><label>Z</label><input id="ed-pos-z" type="number" step="1"></div>
    <div class="ed-row"><label>°</label><input id="ed-rot-y" type="range" min="-180" max="180" step="1" value="0"><span id="ed-rot-val" style="min-width:34px;text-align:right">0°</span></div>
    <div class="ed-row" id="ed-style-row" style="display:none"><select id="ed-style-select"></select></div>
    <div class="ed-row">
      <button id="ed-vis-btn">Ocultar</button>
      <button id="ed-reset-btn">Restaurar</button>
      <button id="ed-export-one-btn">Exportar</button>
    </div>
    <h4>Rutas (Coche / Vuelo)</h4>
    <div class="ed-row">
      <select id="ed-route-type"><option value="car">Ruta Coche</option><option value="flight">Ruta Vuelo</option></select>
      <button id="ed-add-wp-btn">+ Waypoint</button>
    </div>
    <div class="ed-row">
      <button id="ed-play-route-btn">Reproducir</button>
      <button id="ed-clear-route-btn">Limpiar</button>
    </div>
    <div class="ed-row">
      <button id="ed-export-route-btn">Exp. Ruta</button>
      <button id="ed-import-route-btn">Imp. Ruta</button>
      <input id="ed-file-route" type="file" accept=".json">
    </div>
    <h4>Cartografía Propia (GeoJSON/JSON)</h4>
    <div class="ed-row">
      <button id="ed-import-map-btn">Cargar Cartografía</button>
      <input id="ed-file-map" type="file" accept=".json,.geojson">
    </div>
    <div id="editor-status">64 tipologías de fachada listas.</div>
  `;
  document.body.appendChild(panel);

  const pickBtn = panel.querySelector('#ed-pick-btn');
  const exportCityBtn = panel.querySelector('#ed-export-city-btn');
  const lmSelect = panel.querySelector('#ed-landmark-select');
  const selNameEl = panel.querySelector('#ed-selected-name');
  const posXEl = panel.querySelector('#ed-pos-x');
  const posYEl = panel.querySelector('#ed-pos-y');
  const posZEl = panel.querySelector('#ed-pos-z');
  const rotYEl = panel.querySelector('#ed-rot-y');
  const rotValEl = panel.querySelector('#ed-rot-val');
  const styleRow = panel.querySelector('#ed-style-row');
  const styleSelect = panel.querySelector('#ed-style-select');
  const visBtn = panel.querySelector('#ed-vis-btn');
  const resetBtn = panel.querySelector('#ed-reset-btn');
  const exportOneBtn = panel.querySelector('#ed-export-one-btn');
  const routeTypeEl = panel.querySelector('#ed-route-type');
  const addWpBtn = panel.querySelector('#ed-add-wp-btn');
  const playRouteBtn = panel.querySelector('#ed-play-route-btn');
  const clearRouteBtn = panel.querySelector('#ed-clear-route-btn');
  const exportRouteBtn = panel.querySelector('#ed-export-route-btn');
  const importRouteBtn = panel.querySelector('#ed-import-route-btn');
  const fileRouteEl = panel.querySelector('#ed-file-route');
  const importMapBtn = panel.querySelector('#ed-import-map-btn');
  const fileMapEl = panel.querySelector('#ed-file-map');
  const statusEl = panel.querySelector('#editor-status');

  const setStatus = (msg) => { statusEl.textContent = msg; };

  // Populate 64 facade styles dropdown
  for (const st of textures.facadeStyleList || []) {
    const opt = document.createElement('option');
    opt.value = st.key;
    opt.textContent = st.label;
    styleSelect.appendChild(opt);
  }

  // Populate all landmarks dropdown
  for (const lm of landmarks.landmarkRegistry || []) {
    const opt = document.createElement('option');
    opt.value = lm.id;
    opt.textContent = lm.label;
    lmSelect.appendChild(opt);
  }

  // Selection highlight wireframe helper
  let selected = null; // { type: 'landmark'|'building', meta }
  let pickMode = false;
  let helperBox = null;

  const clearHighlight = () => {
    if (helperBox) {
      scene.remove(helperBox);
      helperBox.dispose?.();
      helperBox = null;
    }
  };

  const refreshHighlight = () => {
    clearHighlight();
    if (!selected) return;
    const obj = selected.type === 'landmark' ? selected.meta.object : buildings.detachBuilding(selected.meta);
    if (!obj) return;
    helperBox = new THREE.BoxHelper(obj, 0x00e5ff);
    scene.add(helperBox);
  };

  const syncInspector = () => {
    if (!selected) {
      selNameEl.textContent = 'Ninguno';
      styleRow.style.display = 'none';
      clearHighlight();
      return;
    }
    if (selected.type === 'landmark') {
      const obj = selected.meta.object;
      selNameEl.textContent = `[Landmark] ${selected.meta.label}`;
      posXEl.value = obj.position.x.toFixed(1);
      posYEl.value = obj.position.y.toFixed(1);
      posZEl.value = obj.position.z.toFixed(1);
      const deg = Math.round(THREE.MathUtils.radToDeg(obj.rotation.y)) % 360;
      rotYEl.value = Math.max(-180, Math.min(180, deg > 180 ? deg - 360 : deg));
      rotValEl.textContent = `${rotYEl.value}°`;
      visBtn.textContent = selected.meta.hidden ? 'Mostrar' : 'Ocultar';
      styleRow.style.display = 'none';
    } else {
      const m = selected.meta;
      const obj = buildings.detachBuilding(m);
      selNameEl.textContent = `[Edificio] ${m.name} (${m.levels} pl.)`;
      posXEl.value = obj.position.x.toFixed(1);
      posYEl.value = obj.position.y.toFixed(1);
      posZEl.value = obj.position.z.toFixed(1);
      const deg = Math.round(THREE.MathUtils.radToDeg(obj.rotation.y)) % 360;
      rotYEl.value = Math.max(-180, Math.min(180, deg > 180 ? deg - 360 : deg));
      rotValEl.textContent = `${rotYEl.value}°`;
      visBtn.textContent = m.hidden ? 'Mostrar' : 'Ocultar';
      styleRow.style.display = 'flex';
      styleSelect.value = m.styleKey;
    }
    refreshHighlight();
  };

  const applyTransform = () => {
    if (!selected) return;
    const obj = selected.type === 'landmark' ? selected.meta.object : buildings.detachBuilding(selected.meta);
    obj.position.set(parseFloat(posXEl.value) || 0, parseFloat(posYEl.value) || 0, parseFloat(posZEl.value) || 0);
    const deg = parseFloat(rotYEl.value) || 0;
    obj.rotation.y = THREE.MathUtils.degToRad(deg);
    rotValEl.textContent = `${deg}°`;
    if (helperBox) helperBox.update();
  };

  [posXEl, posYEl, posZEl, rotYEl].forEach((el) => el.addEventListener('input', applyTransform));

  styleSelect.addEventListener('change', () => {
    if (!selected || selected.type !== 'building') return;
    buildings.setBuildingStyle(selected.meta, styleSelect.value);
    setStatus(`Fachada cambiada a: ${styleSelect.options[styleSelect.selectedIndex].text}`);
    refreshHighlight();
  });

  visBtn.addEventListener('click', () => {
    if (!selected) return;
    if (selected.type === 'landmark') {
      selected.meta.hidden = !selected.meta.hidden;
      selected.meta.object.visible = !selected.meta.hidden;
    } else {
      buildings.setBuildingVisible(selected.meta, selected.meta.hidden);
    }
    syncInspector();
  });

  resetBtn.addEventListener('click', () => {
    if (!selected) return;
    const m = selected.meta;
    const obj = selected.type === 'landmark' ? m.object : buildings.detachBuilding(m);
    obj.position.set(m.origPos.x, m.origPos.y, m.origPos.z);
    obj.rotation.y = m.origRotY;
    m.hidden = false;
    obj.visible = true;
    if (selected.type === 'building') buildings.setBuildingStyle(m, m.origStyleKey);
    syncInspector();
    setStatus('Entidad restaurada.');
  });

  lmSelect.addEventListener('change', () => {
    const lm = (landmarks.landmarkRegistry || []).find((l) => l.id === lmSelect.value);
    if (!lm) return;
    selected = { type: 'landmark', meta: lm };
    controller.teleport(lm.object.position.x, lm.object.position.z + 75, 0);
    syncInspector();
  });

  // 3D Raycast picking (landmarks first, then fast 2D building polygon pick)
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  renderer.domElement.addEventListener('click', (e) => {
    if (!pickMode) return;
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);

    const lmHits = raycaster.intersectObjects(landmarks.group.children, true);
    if (lmHits.length > 0) {
      let root = lmHits[0].object;
      while (root && !root.userData.landmarkRoot) root = root.parent;
      const lmObj = root?.userData.landmarkRoot;
      const meta = (landmarks.landmarkRegistry || []).find((l) => l.object === lmObj);
      if (meta) {
        selected = { type: 'landmark', meta };
        syncInspector();
        setStatus(`Landmark: ${meta.label}`);
        return;
      }
    }

    const pt = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(groundPlane, pt)) {
      const bMeta = buildings.pickBuildingAt(pt.x, pt.z);
      if (bMeta) {
        selected = { type: 'building', meta: bMeta };
        syncInspector();
        setStatus(`Edificio: ${bMeta.name}`);
      }
    }
  });

  pickBtn.addEventListener('click', () => {
    pickMode = !pickMode;
    pickBtn.classList.toggle('ed-active', pickMode);
    renderer.domElement.style.cursor = pickMode ? 'crosshair' : '';
    setStatus(pickMode ? 'Click en un edificio o landmark en 3D...' : 'Modo selección desactivado.');
  });

  const toggleEditor = () => {
    const open = panel.classList.toggle('open');
    toggleBtn.classList.toggle('active', open);
    if (!open && pickMode) {
      pickMode = false;
      pickBtn.classList.remove('ed-active');
      renderer.domElement.style.cursor = '';
    }
  };
  toggleBtn.addEventListener('click', toggleEditor);
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyE' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
      toggleEditor();
    }
  });

  // Export single selected entity or entire city
  exportOneBtn.addEventListener('click', () => {
    if (!selected) return;
    if (selected.type === 'landmark') {
      const m = selected.meta;
      downloadJSON({
        type: 'landmark',
        id: m.id,
        label: m.label,
        position: m.object.position.toArray(),
        rotationY: m.object.rotation.y,
        hidden: m.hidden,
      }, `${m.id}.json`);
    } else {
      const m = selected.meta;
      const obj = m.customMesh;
      downloadJSON({
        type: 'building',
        id: m.id,
        name: m.name,
        barrio: m.barrio,
        styleKey: m.styleKey,
        levels: m.levels,
        pts: m.pts,
        position: obj ? obj.position.toArray() : [m.cx, m.baseDepth, m.cz],
        rotationY: obj ? obj.rotation.y : 0,
        hidden: m.hidden,
      }, `edificio_${m.id}.json`);
    }
    setStatus('Elemento exportado en JSON.');
  });

  exportCityBtn.addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      landmarks: (landmarks.landmarkRegistry || []).map((m) => ({
        id: m.id,
        label: m.label,
        position: m.object.position.toArray(),
        rotationY: m.object.rotation.y,
        hidden: m.hidden,
      })),
      modifiedBuildings: (buildings.buildingRegistry || [])
        .filter((m) => m.customMesh || m.hidden || m.styleKey !== m.origStyleKey)
        .map((m) => ({
          id: m.id,
          name: m.name,
          styleKey: m.styleKey,
          hidden: m.hidden,
          position: m.customMesh ? m.customMesh.position.toArray() : [m.cx, m.baseDepth, m.cz],
          rotationY: m.customMesh ? m.customMesh.rotation.y : 0,
        })),
      totalBuildings: (buildings.buildingRegistry || []).length,
      route: { type: routeTypeEl.value, waypoints: routePoints },
    };
    downloadJSON(payload, 'coruna-ciudad-export.json');
    setStatus('Ciudad completa exportada en JSON.');
  });

  // =========================================================================
  // CAR / FLIGHT ROUTES (CatmullRom Spline Preview, Playback, Export/Import)
  // =========================================================================
  let routePoints = [];
  let routeLine = null;
  let routePlaying = false;
  let routeT = 0;
  let routeCurve = null;

  const rebuildRouteVisual = () => {
    if (routeLine) { scene.remove(routeLine); routeLine.geometry.dispose(); routeLine = null; }
    if (routePoints.length < 2) { routeCurve = null; return; }
    const vecs = routePoints.map((p) => new THREE.Vector3(p.x, p.y, p.z));
    routeCurve = new THREE.CatmullRomCurve3(vecs, false);
    const geo = new THREE.BufferGeometry().setFromPoints(routeCurve.getPoints(Math.max(40, routePoints.length * 16)));
    routeLine = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: routeTypeEl.value === 'flight' ? 0x00e5ff : 0xffd24c }));
    scene.add(routeLine);
  };

  addWpBtn.addEventListener('click', () => {
    const p = controller.position;
    routePoints.push({ x: +p.x.toFixed(2), y: +(routeTypeEl.value === 'flight' ? p.y : getHeight(p.x, p.z) + 1.2).toFixed(2), z: +p.z.toFixed(2) });
    rebuildRouteVisual();
    setStatus(`Waypoint #${routePoints.length} añadido.`);
  });

  playRouteBtn.addEventListener('click', () => {
    if (!routeCurve) { setStatus('Añade al menos 2 waypoints.'); return; }
    routePlaying = !routePlaying;
    routeT = 0;
    if (routePlaying && routeTypeEl.value === 'flight') controller.setMode('drone');
    playRouteBtn.textContent = routePlaying ? 'Detener' : 'Reproducir';
    playRouteBtn.classList.toggle('ed-active', routePlaying);
  });

  clearRouteBtn.addEventListener('click', () => {
    routePoints = [];
    routePlaying = false;
    playRouteBtn.textContent = 'Reproducir';
    playRouteBtn.classList.remove('ed-active');
    rebuildRouteVisual();
    setStatus('Ruta limpiada.');
  });

  exportRouteBtn.addEventListener('click', () => {
    downloadJSON({ type: routeTypeEl.value, waypoints: routePoints }, `ruta-${routeTypeEl.value}.json`);
    setStatus('Ruta exportada.');
  });

  importRouteBtn.addEventListener('click', () => fileRouteEl.click());
  fileRouteEl.addEventListener('change', async () => {
    const f = fileRouteEl.files[0];
    if (!f) return;
    try {
      const json = JSON.parse(await f.text());
      routeTypeEl.value = json.type === 'flight' ? 'flight' : 'car';
      routePoints = Array.isArray(json.waypoints) ? json.waypoints : [];
      rebuildRouteVisual();
      setStatus(`Ruta importada (${routePoints.length} puntos).`);
    } catch { setStatus('Error al leer JSON de ruta.'); }
  });

  // =========================================================================
  // CUSTOM CARTOGRAPHY LOADER (GeoJSON / City JSON interpolated on terrain)
  // =========================================================================
  const customCartoGroup = new THREE.Group();
  scene.add(customCartoGroup);

  importMapBtn.addEventListener('click', () => fileMapEl.click());
  fileMapEl.addEventListener('change', async () => {
    const f = fileMapEl.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      customCartoGroup.clear();
      const customMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45, metalness: 0.25, transparent: true, opacity: 0.85 });
      const roadMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      let added = 0;

      // Support GeoJSON FeatureCollection or City JSON { buildings, roads }
      if (data.type === 'FeatureCollection' && Array.isArray(data.features)) {
        for (const ft of data.features) {
          const g = ft.geometry;
          if (!g) continue;
          if (g.type === 'LineString') {
            const pts = g.coordinates.map(([x, z]) => new THREE.Vector3(x, getHeight(x, z) + 0.5, z));
            customCartoGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), roadMat));
            added++;
          } else if (g.type === 'Polygon' && g.coordinates[0]?.length >= 3) {
            const ring = g.coordinates[0];
            const h = (ft.properties?.levels || 4) * 3.15;
            const sh = new THREE.Shape();
            ring.forEach(([x, z], idx) => { if (idx === 0) sh.moveTo(x, -z); else sh.lineTo(x, -z); });
            const eg = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false });
            eg.rotateX(-Math.PI / 2);
            const hy = getHeight(ring[0][0], ring[0][1]);
            const m = new THREE.Mesh(eg, customMat);
            m.position.y = hy;
            customCartoGroup.add(m);
            added++;
          }
        }
      } else {
        for (const b of data.buildings || []) {
          if (!b.pts || b.pts.length < 3) continue;
          const h = (b.levels || 4) * 3.15;
          const sh = new THREE.Shape();
          b.pts.forEach(([x, z], idx) => { if (idx === 0) sh.moveTo(x, -z); else sh.lineTo(x, -z); });
          const eg = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false });
          eg.rotateX(-Math.PI / 2);
          const m = new THREE.Mesh(eg, customMat);
          m.position.y = getHeight(b.pts[0][0], b.pts[0][1]);
          customCartoGroup.add(m);
          added++;
        }
      }
      setStatus(`Cartografía cargada: ${added} elementos interpolados.`);
    } catch { setStatus('Error al cargar cartografía JSON/GeoJSON.'); }
  });

  function update(dt) {
    if (routePlaying && routeCurve) {
      routeT += dt * (routeTypeEl.value === 'flight' ? 0.04 : 0.06);
      if (routeT >= 1) { routeT = 0; }
      const pos = routeCurve.getPointAt(routeT);
      const ahead = routeCurve.getPointAt(Math.min(1, routeT + 0.01));
      const yaw = Math.atan2(ahead.x - pos.x, ahead.z - pos.z);
      controller.position.set(pos.x, pos.y, pos.z);
      controller.yaw = yaw;
      if (routeTypeEl.value === 'flight') {
        camera.position.copy(pos);
        camera.lookAt(ahead);
      }
    }
  }

  return { update };
}
