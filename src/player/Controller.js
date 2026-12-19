import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { createProceduralSportsCar, createProceduralCharacter } from './ProceduralModels.js';

// Set to true to recover the local GLB models (assets/models/ferrari.glb & Soldier.glb)
const USE_GLB_MODELS = false;
const GLB_URLS = {
  car: './assets/models/ferrari.glb',
  carRemoteFallback: 'https://raw.githubusercontent.com/mrdoob/three.js/r170/examples/models/gltf/ferrari.glb',
  character: './assets/models/Soldier.glb',
  characterRemoteFallback: 'https://raw.githubusercontent.com/mrdoob/three.js/r170/examples/models/gltf/Soldier.glb',
};

/**
 * Builds a sleek GTA-VI style sculpted sports car with alloy wheels,
 * fastback profile, rear spoiler, LED light bar, and brake lights.
 */
function buildSportsCar() {
  const car = new THREE.Group();

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xff2e88, // Vice-Leonida magenta-crimson
    roughness: 0.14,
    metalness: 0.65,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b121c,
    roughness: 0.06,
    metalness: 0.92,
    clearcoat: 1.0,
  });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x181b20, roughness: 0.55, metalness: 0.35 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdce2ea, roughness: 0.18, metalness: 0.95 });

  // Sculpted fastback body profile extruded across car width
  const profile = new THREE.Shape();
  profile.moveTo(-2.22, 0.28);
  profile.lineTo(2.15, 0.28);   // underbody
  profile.lineTo(2.26, 0.52);   // front splitter / nose
  profile.lineTo(2.08, 0.78);   // low hood tip
  profile.lineTo(1.05, 0.92);   // hood base
  profile.lineTo(0.28, 1.38);   // raked windshield
  profile.lineTo(-0.72, 1.38);  // roofline
  profile.lineTo(-1.75, 0.98);  // fastback rear deck
  profile.lineTo(-2.24, 0.94);  // rear decklip
  profile.lineTo(-2.28, 0.44);  // rear diffuser
  profile.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(profile, {
    depth: 1.86,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 3,
  });
  bodyGeo.center();
  bodyGeo.rotateY(-Math.PI / 2); // Align nose toward +Z
  const body = new THREE.Mesh(bodyGeo, paintMat);
  body.position.y = 0.78;
  body.castShadow = true;
  body.receiveShadow = true;
  car.add(body);

  // Tinted Cabin Canopy
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.42, 1.92), glassMat);
  cabin.position.set(0, 1.15, -0.2);
  car.add(cabin);

  // Front Grille, Splitter & Side Skirts
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 0.12), carbonMat);
  grille.position.set(0, 0.46, 2.26);
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.08, 0.35), carbonMat);
  splitter.position.set(0, 0.26, 2.18);
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.22, 0.26), carbonMat);
  diffuser.position.set(0, 0.35, -2.24);
  car.add(grille, splitter, diffuser);

  // Dual Chrome Exhaust Pipes
  for (const ex of [-0.55, 0.55]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.24, 10), chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.34, -2.32);
    car.add(pipe);
  }

  // Rear GT Spoiler Wing
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.07, 0.32), carbonMat);
  wing.position.set(0, 1.24, -2.08);
  wing.castShadow = true;
  for (const sx of [-0.55, 0.55]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.16), carbonMat);
    strut.position.set(sx, 1.1, -2.06);
    car.add(strut);
  }
  car.add(wing);

  // Side Mirrors
  for (const mx of [-1.05, 1.05]) {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.14), paintMat);
    mirror.position.set(mx, 0.98, 0.62);
    car.add(mirror);
  }

  // LED Headlights & Full-Width Rear Light Bar (brake-reactive)
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdff6ff, emissiveIntensity: 1.8 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xff1133, emissiveIntensity: 1.2 });
  for (const sx of [-0.68, 0.68]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.08), headMat);
    hl.position.set(sx, 0.66, 2.24);
    car.add(hl);
  }
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.1, 0.08), tailMat);
  tailBar.position.set(0, 0.78, -2.28);
  car.add(tailBar);

  // License plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.04), new THREE.MeshStandardMaterial({ color: 0xf4f6f8 }));
  plate.position.set(0, 0.52, -2.30);
  car.add(plate);

  // 4 Sport Alloy Wheels (front wheels steer + all 4 spin)
  const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.27, 18);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.28, 12);
  rimGeo.rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.29, 0.42, 0.06);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.85 });

  const wheels = [];
  const frontSteerPivots = [];
  for (const [wx, wz, isFront] of [
    [-0.98, 1.38, true],
    [0.98, 1.38, true],
    [-0.98, -1.36, false],
    [0.98, -1.36, false],
  ]) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, 0.36, wz);
    const wheelSpin = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, tireMat);
    const rim = new THREE.Mesh(rimGeo, chromeMat);
    const s1 = new THREE.Mesh(spokeGeo, carbonMat);
    const s2 = new THREE.Mesh(spokeGeo, carbonMat);
    s2.rotation.x = Math.PI / 2;
    wheelSpin.add(tire, rim, s1, s2);
    pivot.add(wheelSpin);
    car.add(pivot);
    wheels.push(wheelSpin);
    if (isFront) frontSteerPivots.push(pivot);
  }

  return { car, wheels, frontSteerPivots, tailMat };
}

/**
 * Builds an articulated GTA-style pedestrian character with head, sunglasses,
 * Vice-style jacket, jeans, sneakers, and swinging arms & legs.
 */
function buildPedestrian() {
  const walker = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe0ac8b, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x221c18, roughness: 0.85 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x00b4d8, roughness: 0.55 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.7 });
  const jeansMat = new THREE.MeshStandardMaterial({ color: 0x233142, roughness: 0.8 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.6 });
  const shadesMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.1, metalness: 0.8 });

  // Torso (jacket + inner tee)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.24), jacketMat);
  torso.position.y = 1.18;
  torso.castShadow = true;
  const tee = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.25), shirtMat);
  tee.position.y = 1.18;
  walker.add(torso, tee);

  // Head + Hair + Sunglasses
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), skinMat);
  head.position.y = 1.64;
  head.castShadow = true;
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hair.position.set(0, 1.66, -0.02);
  hair.rotation.x = -0.2;
  const shades = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.08), shadesMat);
  shades.position.set(0, 1.65, 0.13);
  walker.add(head, hair, shades);

  // Articulated Arms (pivoting at shoulders)
  const armGeo = new THREE.BoxGeometry(0.13, 0.52, 0.13);
  armGeo.translate(0, -0.22, 0);
  const handGeo = new THREE.SphereGeometry(0.06, 8, 8);
  handGeo.translate(0, -0.5, 0);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.31, 1.42, 0);
  leftArm.add(new THREE.Mesh(armGeo, jacketMat), new THREE.Mesh(handGeo, skinMat));

  const rightArm = new THREE.Group();
  rightArm.position.set(0.31, 1.42, 0);
  rightArm.add(new THREE.Mesh(armGeo, jacketMat), new THREE.Mesh(handGeo, skinMat));
  walker.add(leftArm, rightArm);

  // Articulated Legs (pivoting at hips)
  const legGeo = new THREE.BoxGeometry(0.18, 0.72, 0.18);
  legGeo.translate(0, -0.36, 0);
  const shoeGeo = new THREE.BoxGeometry(0.19, 0.12, 0.28);
  shoeGeo.translate(0, -0.74, 0.04);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.12, 0.86, 0);
  leftLeg.add(new THREE.Mesh(legGeo, jeansMat), new THREE.Mesh(shoeGeo, shoeMat));

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.12, 0.86, 0);
  rightLeg.add(new THREE.Mesh(legGeo, jeansMat), new THREE.Mesh(shoeGeo, shoeMat));
  walker.add(leftLeg, rightLeg);

  walker.traverse((m) => { if (m.isMesh) m.castShadow = true; });

  return { walker, leftArm, rightArm, leftLeg, rightLeg };
}

/**
 * Handles GTA-VI style Sports Car driving, On-Foot walking, Free Drone camera,
 * building collisions, and ambient harbor boats.
 */
export function createPlayerController(scene, camera, colliders, trafficSegments = [], getHeight = () => 0, isLand = () => true) {
  const keys = {};
  window.addEventListener('keydown', (e) => { keys[e.code] = true; });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  // Mouse orbit around vehicle/player
  let camYaw = 0;
  let camPitch = 0.28;
  let isDragging = false;
  let prevMouse = { x: 0, y: 0 };

  window.addEventListener('mousedown', (e) => {
    if (e.target.tagName !== 'CANVAS') return;
    isDragging = true;
    prevMouse = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('mouseup', () => { isDragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    camYaw -= (e.clientX - prevMouse.x) * 0.005;
    camPitch = THREE.MathUtils.clamp(camPitch + (e.clientY - prevMouse.y) * 0.004, 0.06, 1.15);
    prevMouse = { x: e.clientX, y: e.clientY };
  });

  let car;
  let wheels = [];
  let frontSteerPivots = [];
  let tailMat = null;

  let walker;
  let mixer = null;
  let currentAction = null;
  let actions = {};

  if (USE_GLB_MODELS) {
    car = new THREE.Group();
    scene.add(car);
    walker = new THREE.Group();
    walker.visible = false;
    scene.add(walker);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    gltfLoader.load(GLB_URLS.car, (gltf) => {
      const model = gltf.scene.children[0] || gltf.scene;
      model.rotation.y = Math.PI;
      const bodyPaint = new THREE.MeshPhysicalMaterial({
        color: 0xff1e6e,
        metalness: 0.75,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x101822,
        metalness: 0.25,
        roughness: 0.05,
        transmission: 0.65,
        transparent: true,
      });
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          if (obj.name === 'body' || obj.material?.name === 'body') obj.material = bodyPaint;
          else if (obj.name === 'glass' || obj.material?.name === 'glass') obj.material = glassMat;
        }
      });
      for (const wName of ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr']) {
        const w = model.getObjectByName(wName);
        if (w) wheels.push(w);
      }
      car.add(model);
    });

    gltfLoader.load(GLB_URLS.character, (gltf) => {
      const model = gltf.scene;
      model.rotation.y = Math.PI;
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
      walker.add(model);
      mixer = new THREE.AnimationMixer(model);
      for (const clip of gltf.animations) actions[clip.name] = mixer.clipAction(clip);
      if (actions.Idle) {
        currentAction = actions.Idle;
        currentAction.play();
      }
    });
  } else {
    // 100% Procedural Lofted Supercar & Rigged Bone Character
    const procCar = createProceduralSportsCar();
    car = procCar.car;
    wheels = procCar.wheels;
    frontSteerPivots = procCar.frontSteerPivots;
    tailMat = procCar.tailMat;
    scene.add(car);

    const procChar = createProceduralCharacter();
    walker = procChar.walker;
    mixer = procChar.mixer;
    actions = procChar.actions;
    currentAction = actions.Idle;
    walker.visible = false;
    scene.add(walker);
  }

  // Live A Coruña AI Traffic (City Buses, Taxis & Cars on real avenues)
  const trafficCars = [];
  if (trafficSegments.length > 0) {
    const carColors = [0xffffff, 0xc82333, 0x223344, 0xd8dee9, 0x1e60b8, 0x3a3f47];
    const count = Math.min(36, trafficSegments.length);
    for (let i = 0; i < count; i++) {
      const seg = trafficSegments[(i * 5) % trafficSegments.length];
      const isBus = i % 6 === 0; // Tranvías de A Coruña red/white bus
      const vGroup = new THREE.Group();
      const vBody = new THREE.Mesh(
        new THREE.BoxGeometry(isBus ? 2.4 : 1.85, isBus ? 2.4 : 0.95, isBus ? 8.5 : 4.1),
        new THREE.MeshStandardMaterial({
          color: isBus ? 0xc8202f : carColors[i % carColors.length],
          roughness: 0.35,
          metalness: 0.45,
        })
      );
      vBody.position.y = isBus ? 1.4 : 0.68;
      vBody.castShadow = true;
      vGroup.add(vBody);

      if (isBus) {
        const roofStripe = new THREE.Mesh(
          new THREE.BoxGeometry(2.42, 0.45, 8.52),
          new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.4 })
        );
        roofStripe.position.y = 2.45;
        vGroup.add(roofStripe);
      }

      const dir = i % 2 === 0 ? 1 : -1;
      vGroup.userData = {
        seg,
        t: (i * 0.27) % 1,
        dir,
        speed: (isBus ? 8.5 : 12.5 + (i % 4) * 1.8) / seg.len,
      };
      scene.add(vGroup);
      trafficCars.push(vGroup);
    }
  }

  // State
  let mode = 'car'; // 'car' | 'walk' | 'drone'
  const pos = new THREE.Vector3(0, getHeight(0, 22), 22); // Start at Plaza de María Pita
  let yaw = 0;
  let speed = 0;
  const dronePos = new THREE.Vector3(0, getHeight(0, 90) + 45, 90);

  function collides(x, z, pad = 1.6) {
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) {
        return true;
      }
    }
    return false;
  }

  function setMode(newMode) {
    mode = newMode;
    car.visible = mode === 'car';
    walker.visible = mode === 'walk';
    if (mode === 'drone') {
      dronePos.set(pos.x, Math.max(25, pos.y + 35), pos.z + 40);
    }
  }

  function teleport(x, z, newYaw = 0) {
    const gy = getHeight(x, z);
    pos.set(x, gy, z);
    yaw = newYaw;
    speed = 0;
    if (mode === 'drone') {
      dronePos.set(x, gy + 45, z + 55);
    }
  }

  function update(dt, elapsed) {
    // Animate AI traffic along real avenues
    for (const tc of trafficCars) {
      const d = tc.userData;
      d.t += d.dir * d.speed * dt;
      if (d.t > 1) { d.t = 1; d.dir = -1; }
      else if (d.t < 0) { d.t = 0; d.dir = 1; }
      const s = d.seg;
      const laneOffset = d.dir * (s.w * 0.24);
      const px = s.x1 + (s.x2 - s.x1) * d.t + s.nx * laneOffset;
      const pz = s.z1 + (s.z2 - s.z1) * d.t + s.nz * laneOffset;
      const py = (s.y1 !== undefined ? s.y1 + (s.y2 - s.y1) * d.t : 0) + 0.14;
      tc.position.set(px, py, pz);
      tc.rotation.y = Math.atan2(s.x2 - s.x1, s.z2 - s.z1) + (d.dir < 0 ? Math.PI : 0);
    }

    if (mode === 'car') {
      const accel = (keys['KeyW'] || keys['ArrowUp']) ? 1 : 0;
      const brake = (keys['KeyS'] || keys['ArrowDown']) ? 1 : 0;
      const left = (keys['KeyA'] || keys['ArrowLeft']) ? 1 : 0;
      const right = (keys['KeyD'] || keys['ArrowRight']) ? 1 : 0;
      const turbo = (keys['ShiftLeft'] || keys['ShiftRight']) ? 1.55 : 1.0;
      const handbrake = keys['Space'];

      const maxSpeed = 38 * turbo; // ~135 km/h
      if (accel) speed += 24 * turbo * dt;
      else if (brake) speed -= 22 * dt;
      else speed *= Math.pow(0.18, dt);

      if (handbrake) speed *= Math.pow(0.04, dt);
      speed = THREE.MathUtils.clamp(speed, -14, maxSpeed);

      const steerFactor = Math.min(1, Math.abs(speed) / 6) * (speed >= 0 ? 1 : -1);
      if (left) yaw += 2.15 * steerFactor * dt;
      if (right) yaw -= 2.15 * steerFactor * dt;

      const nx = pos.x + Math.sin(yaw) * speed * dt;
      const nz = pos.z + Math.cos(yaw) * speed * dt;

      if (!collides(nx, nz, 1.8) && isLand(nx, nz)) {
        pos.x = nx;
        pos.z = nz;
      } else {
        speed *= -0.35; // Bounce softly off building facades or seawalls
      }

      const centerY = getHeight(pos.x, pos.z);
      const frontY = getHeight(pos.x + Math.sin(yaw) * 1.8, pos.z + Math.cos(yaw) * 1.8);
      const rearY = getHeight(pos.x - Math.sin(yaw) * 1.8, pos.z - Math.cos(yaw) * 1.8);
      pos.y = Math.max(centerY, (frontY + rearY) * 0.5) + 0.14;
      car.position.copy(pos);
      car.rotation.order = 'YXZ';
      car.rotation.y = yaw;
      car.rotation.x = -Math.atan2(frontY - rearY, 3.6);

      // Animate wheels, front steering & brake light intensity
      const wheelRot = (speed * dt) / 0.35;
      for (const w of wheels) w.rotation.x += USE_GLB_MODELS ? -wheelRot : wheelRot;
      const targetSteer = left ? 0.38 : right ? -0.38 : 0;
      for (const p of frontSteerPivots) p.rotation.y = THREE.MathUtils.lerp(p.rotation.y, targetSteer, 0.25);
      if (tailMat) tailMat.emissiveIntensity = (brake || handbrake) ? 3.2 : 1.2;

      // Smooth third-person chase camera
      const targetYaw = yaw + camYaw;
      const camDist = 9.5 + Math.abs(speed) * 0.08;
      const desiredCam = new THREE.Vector3(
        pos.x - Math.sin(targetYaw) * camDist * Math.cos(camPitch),
        pos.y + 2.4 + Math.sin(camPitch) * camDist,
        pos.z - Math.cos(targetYaw) * camDist * Math.cos(camPitch)
      );
      camera.position.lerp(desiredCam, 1 - Math.pow(0.001, dt));
      camera.lookAt(pos.x, pos.y + 1.6, pos.z);
    } else if (mode === 'walk') {
      const moveSpeed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 11 : 5.5;
      let fwd = 0, strafe = 0;
      if (keys['KeyW'] || keys['ArrowUp']) fwd += 1;
      if (keys['KeyS'] || keys['ArrowDown']) fwd -= 1;
      if (keys['KeyA'] || keys['ArrowLeft']) strafe += 1;
      if (keys['KeyD'] || keys['ArrowRight']) strafe -= 1;

      if (fwd !== 0 || strafe !== 0) {
        const moveAngle = camYaw + Math.atan2(strafe, fwd);
        const nx = pos.x + Math.sin(moveAngle) * moveSpeed * dt;
        const nz = pos.z + Math.cos(moveAngle) * moveSpeed * dt;
        if (!collides(nx, nz, 0.7) && isLand(nx, nz)) {
          pos.x = nx;
          pos.z = nz;
        }
        yaw = moveAngle;
        speed = moveSpeed;
      } else {
        speed = 0;
      }
      pos.y = getHeight(pos.x, pos.z) + 0.12;

      walker.position.copy(pos);
      walker.rotation.y = yaw;

      // Smoothly crossfade skeletal Idle / Walk / Run animations
      if (mixer) {
        const targetName = speed > 7 ? 'Run' : speed > 0.2 ? 'Walk' : 'Idle';
        const nextAction = actions[targetName];
        if (nextAction && nextAction !== currentAction) {
          if (currentAction) currentAction.fadeOut(0.2);
          nextAction.reset().fadeIn(0.2).play();
          currentAction = nextAction;
        }
        mixer.update(dt);
      }

      const desiredCam = new THREE.Vector3(
        pos.x - Math.sin(camYaw) * 5.2,
        pos.y + 2.2 + camPitch * 3.5,
        pos.z - Math.cos(camYaw) * 5.2
      );
      camera.position.lerp(desiredCam, 1 - Math.pow(0.0005, dt));
      camera.lookAt(pos.x, pos.y + 1.4, pos.z);
    } else {
      // Free Drone Mode
      const droneSpeed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 140 : 55;
      const forward = new THREE.Vector3(Math.sin(camYaw), 0, Math.cos(camYaw));
      const right = new THREE.Vector3(Math.cos(camYaw), 0, -Math.sin(camYaw));

      if (keys['KeyW'] || keys['ArrowUp']) dronePos.addScaledVector(forward, -droneSpeed * dt);
      if (keys['KeyS'] || keys['ArrowDown']) dronePos.addScaledVector(forward, droneSpeed * dt);
      if (keys['KeyA'] || keys['ArrowLeft']) dronePos.addScaledVector(right, -droneSpeed * dt);
      if (keys['KeyD'] || keys['ArrowRight']) dronePos.addScaledVector(right, droneSpeed * dt);
      if (keys['Space']) dronePos.y += droneSpeed * 0.7 * dt;
      if (keys['KeyC'] || keys['ControlLeft']) dronePos.y = Math.max(2, dronePos.y - droneSpeed * 0.7 * dt);

      pos.x = dronePos.x;
      pos.z = dronePos.z;
      speed = droneSpeed * 0.5;

      camera.position.copy(dronePos);
      camera.lookAt(
        dronePos.x - Math.sin(camYaw) * 30,
        dronePos.y - camPitch * 22,
        dronePos.z - Math.cos(camYaw) * 30
      );
    }
  }

  return {
    get mode() { return mode; },
    get speedKmh() { return Math.round(Math.abs(speed) * 3.6); },
    get position() { return pos; },
    get yaw() { return yaw; },
    setMode,
    teleport,
    update,
  };
}
