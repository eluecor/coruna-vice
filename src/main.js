import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { createCityTextures } from './world/Textures.js';
import { createElevationSampler } from './world/Elevation.js';
import { createAtlanticOcean } from './world/Ocean.js';
import { createHarborFleet } from './world/Harbor.js';
import { createTerrain } from './world/Terrain.js';
import { createRoads } from './world/Roads.js';
import { createBuildings } from './world/Buildings.js';
import { createSurfaceParking } from './world/Parking.js';
import { createLandmarks } from './landmarks/Landmarks.js';
import { createPlayerController } from './player/Controller.js';
import { createHud } from './ui/Hud.js';
import { createEditor } from './ui/Editor.js';

const TIME_PRESETS = {
  dawn: {
    elevation: 9,
    azimuth: 105,
    sunColor: 0xffb38a,
    sunIntensity: 2.1,
    skyColor: 0x89a8c9,
    fogColor: 0xa7b4c9,
    emissive: 0.35,
    exposure: 0.55,
    isNight: false,
  },
  noon: {
    elevation: 52,
    azimuth: 165,
    sunColor: 0xfff5e4,
    sunIntensity: 2.8,
    skyColor: 0x6ea6d8,
    fogColor: 0x9ec0de,
    emissive: 0.04,
    exposure: 0.52,
    isNight: false,
  },
  sunset: {
    elevation: 5.5,
    azimuth: 252,
    sunColor: 0xff824c,
    sunIntensity: 2.4,
    skyColor: 0x695b8e,
    fogColor: 0x8c5e7a,
    emissive: 0.65,
    exposure: 0.62,
    isNight: false,
  },
  night: {
    elevation: -4,
    azimuth: 270,
    sunColor: 0x4b6a9e,
    sunIntensity: 0.45,
    skyColor: 0x0b1326,
    fogColor: 0x0b1326,
    emissive: 1.35,
    exposure: 0.72,
    isNight: true,
  },
};

function setProgress(pct, msg) {
  const bar = document.getElementById('loading-progress');
  const txt = document.getElementById('loading-status');
  if (bar) bar.style.width = `${pct}%`;
  if (txt) txt.textContent = msg;
}

async function init() {
  const container = document.getElementById('canvas-container');

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x8c5e7a, 0.00042);

  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.5, 6500);
  camera.position.set(0, 12, 45);

  // Sky & PMREM
  const sky = new Sky();
  sky.scale.setScalar(10000);
  scene.add(sky);
  const skyUniforms = sky.material.uniforms;
  skyUniforms['turbidity'].value = 6.5;
  skyUniforms['rayleigh'].value = 2.4;
  skyUniforms['mieCoefficient'].value = 0.005;
  skyUniforms['mieDirectionalG'].value = 0.84;

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  // Lights
  const hemiLight = new THREE.HemisphereLight(0xaec6ff, 0x3b3530, 0.75);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xff824c, 2.4);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 1800;
  const d = 420;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Load Phase 1 + Phase 2 + Phase 3 OSM City Data, Surface Parking & EU-DEM 25m
  setProgress(25, 'Cargando Fases 1, 2 y 3 (A Coruña completa) + modelo digital del terreno...');
  const [resp1, resp2, resp3, respPkg, respDem] = await Promise.all([
    fetch('./data/phase1_city.json'),
    fetch('./data/phase2_city.json'),
    fetch('./data/phase3_city.json'),
    fetch('./data/surface_parking.json'),
    fetch('./data/terrain_dem.json'),
  ]);
  const [p1, p2, p3, parkingList, demData] = await Promise.all([
    resp1.json(),
    resp2.json(),
    resp3.json(),
    respPkg.json(),
    respDem.json(),
  ]);
  const getHeight = createElevationSampler(demData);
  const cityData = {
    roads: [...p1.roads, ...p2.roads, ...p3.roads],
    buildings: [...p1.buildings, ...p2.buildings, ...p3.buildings],
    parks: [...p1.parks, ...p2.parks, ...p3.parks],
    beaches: [...p1.beaches, ...p2.beaches, ...p3.beaches],
    piers: [...p1.piers, ...p2.piers, ...p3.piers],
  };

  setProgress(48, 'Generando texturas PBR de Galerías, Granito y Asfalto...');
  const textures = createCityTextures();

  setProgress(62, 'Construyendo península, playas de Riazor/Orzán y puerto...');
  const ocean = createAtlanticOcean();
  scene.add(ocean.mesh);

  const terrain = createTerrain(cityData, textures, getHeight);
  scene.add(terrain.group);

  setProgress(75, 'Trazando 3.173 calles, Paseo Marítimo y 128 aparcamientos...');
  const roads = createRoads(cityData, textures, getHeight);
  scene.add(roads.group);

  const parking = createSurfaceParking(parkingList, textures, getHeight);
  scene.add(parking);

  setProgress(88, 'Levantando 4.406 edificios de Pescadería, Ciudad Vieja y Ensanche...');
  const buildings = createBuildings(cityData, textures, getHeight);
  scene.add(buildings.group);

  setProgress(95, 'Colocando María Pita, La Marina, San Antón, Riazor y Domus...');
  const landmarks = createLandmarks(textures, getHeight);
  scene.add(landmarks.group);

  const harbor = createHarborFleet(scene);

  const controller = createPlayerController(scene, camera, buildings.colliders, roads.trafficSegments, getHeight, terrain.isLand);

  // Time-of-Day State
  let currentSunDir = new THREE.Vector3(0.4, 0.25, -0.8).normalize();
  let currentPreset = TIME_PRESETS.sunset;

  function applyTimeOfDay(key) {
    const p = TIME_PRESETS[key] || TIME_PRESETS.sunset;
    currentPreset = p;

    const phi = THREE.MathUtils.degToRad(90 - p.elevation);
    const theta = THREE.MathUtils.degToRad(p.azimuth);
    currentSunDir.setFromSphericalCoords(1, phi, theta);

    skyUniforms['sunPosition'].value.copy(currentSunDir);
    sunLight.color.setHex(p.sunColor);
    sunLight.intensity = p.sunIntensity;
    hemiLight.intensity = p.isNight ? 0.35 : 0.78;
    scene.fog.color.setHex(p.fogColor);
    scene.fog.density = p.isNight ? 0.00052 : 0.00038;
    renderer.toneMappingExposure = p.exposure;

    roads.bulbMat.emissiveIntensity = p.isNight ? 2.2 : p.emissive * 0.8;
    for (const mat of Object.values(buildings.materials)) {
      mat.emissiveIntensity = p.emissive;
    }
    for (const mat of landmarks.nightEmissives) {
      mat.emissiveIntensity = p.isNight ? 1.5 : p.emissive;
    }
    for (const mat of harbor.nightEmissives) {
      mat.emissiveIntensity = p.isNight ? 1.4 : p.emissive * 0.7;
    }

    if (envRT) envRT.dispose();
    envRT = pmremGenerator.fromScene(sky);
    scene.environment = envRT.texture;
  }

  applyTimeOfDay('sunset');

  const hud = createHud(cityData, controller, applyTimeOfDay);
  const editor = createEditor({ scene, camera, renderer, controller, buildings, landmarks, textures, getHeight, cityData });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  setProgress(100, '¡Listo! Bienvenido a A Coruña.');
  setTimeout(() => {
    document.getElementById('loading-screen')?.classList.add('hidden');
  }, 350);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    controller.update(dt, elapsed);
    landmarks.update(elapsed);
    harbor.update(elapsed);

    // Keep directional shadow frustum centered near player
    const p = controller.position;
    sunLight.position.copy(p).addScaledVector(currentSunDir, 600);
    sunLight.target.position.copy(p);

    ocean.update(
      elapsed,
      currentSunDir,
      new THREE.Color(currentPreset.sunColor),
      new THREE.Color(currentPreset.skyColor),
      currentPreset.isNight
    );

    hud.update(dt);
    editor.update(dt);
    renderer.render(scene, camera);
  }

  animate();
}

init().catch((err) => {
  console.error(err);
  setProgress(100, `Error: ${err.message}`);
});
