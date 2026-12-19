import * as THREE from 'three';

/**
 * Creates a realistic Atlantic Ocean with Gerstner swells, multi-octave normal ripples,
 * subsurface scattering on wave crests, Fresnel sky reflection, and coastal surf foam.
 */
export function createAtlanticOcean() {
  const geo = new THREE.PlaneGeometry(14000, 14000, 180, 180);
  geo.rotateX(-Math.PI / 2);

  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.4, 0.25, -0.8).normalize() },
    uSunColor: { value: new THREE.Color(0xffb570) },
    uSkyColor: { value: new THREE.Color(0x5288b8) },
    uDeepColor: { value: new THREE.Color(0x041a2b) },
    uShallowColor: { value: new THREE.Color(0x0d546d) },
    uSssColor: { value: new THREE.Color(0x198b88) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;
      varying float vCrest;

      void main() {
        vec3 pos = position;
        float t = uTime;

        // 4 directional Atlantic swells
        float w1 = sin(pos.x * 0.028 + pos.z * 0.015 + t * 1.15) * 0.28;
        float w2 = sin(pos.x * 0.045 - pos.z * 0.035 + t * 1.45) * 0.16;
        float w3 = cos(pos.x * 0.09 + pos.z * 0.08 - t * 1.9) * 0.08;
        float w4 = sin((pos.x - pos.z) * 0.14 + t * 2.4) * 0.04;

        float h = w1 + w2 + w3 + w4;
        pos.y += h;
        vWave = h;
        vCrest = smoothstep(0.12, 0.48, h);

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSssColor;

      varying vec3 vWorldPos;
      varying float vWave;
      varying float vCrest;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // Multi-octave Atlantic capillary & wind-chop normal perturbation
        float n1 = sin(p.x * 0.24 + p.y * 0.18 + t * 1.8) * 0.09;
        float n2 = cos(p.x * 0.62 - p.y * 0.51 + t * 2.5) * 0.055;
        float n3 = sin(p.x * 1.35 + p.y * 1.15 - t * 3.1) * 0.03;
        float micro = (noise(p * 0.55 + vec2(t * 0.4, -t * 0.3)) - 0.5) * 0.08;

        vec3 N = normalize(vec3(n1 + n2 + micro, 1.0, n2 - n3 + micro * 0.8));
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Schlick Fresnel reflection
        float ndotv = max(dot(N, V), 0.0);
        float fresnel = 0.04 + 0.92 * pow(1.0 - ndotv, 4.2);

        // Water body color + subsurface scattering in wave crests
        vec3 waterCol = mix(uDeepColor, uShallowColor, clamp(vWave * 1.6 + 0.45, 0.0, 1.0));
        float backLight = pow(max(dot(V, -uSunDir), 0.0), 3.0);
        waterCol += uSssColor * vCrest * (0.35 + 0.65 * backLight);

        // Sky reflection
        vec3 color = mix(waterCol, uSkyColor, clamp(fresnel, 0.0, 0.92));

        // Crisp sun specular glitter path
        vec3 H = normalize(uSunDir + V);
        float specSharp = pow(max(dot(N, H), 0.0), 320.0);
        float specBroad = pow(max(dot(N, H), 0.0), 28.0) * 0.16;
        color += uSunColor * (specSharp * 2.4 + specBroad);

        // Subtle whitecap foam on high Atlantic crests
        float foamNoise = noise(p * 0.35 + vec2(t * 0.5, t * 0.25));
        float whitecap = smoothstep(0.55, 0.92, vCrest * 0.85 + foamNoise * 0.45);
        color = mix(color, vec3(0.88, 0.93, 0.96), whitecap * 0.55);

        // Horizon atmospheric blend
        float dist = length(cameraPosition.xz - vWorldPos.xz);
        float fogFactor = smoothstep(1600.0, 5200.0, dist);
        color = mix(color, uSkyColor * 0.92, fogFactor);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = -0.35;
  mesh.receiveShadow = false;

  return {
    mesh,
    uniforms,
    update(time, sunDir, sunColor, skyColor, isNight) {
      uniforms.uTime.value = time;
      uniforms.uSunDir.value.copy(sunDir).normalize();
      uniforms.uSunColor.value.copy(sunColor);
      uniforms.uSkyColor.value.copy(skyColor);
      uniforms.uDeepColor.value.setHex(isNight ? 0x020810 : 0x041a2b);
      uniforms.uShallowColor.value.setHex(isNight ? 0x071a2b : 0x0d546d);
      uniforms.uSssColor.value.setHex(isNight ? 0x06242b : 0x198b88);
    },
  };
}
