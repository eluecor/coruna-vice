import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Hero landmark exclusion zones (x, z, radius) where custom 3D models replace generic extrusions
const LANDMARK_EXCLUSIONS = [
  { name: 'Palacio Municipal María Pita', x: 0, z: -72, r: 42 },
  { name: 'Estadio Riazor', x: -1720, z: 330, r: 105 },
  { name: 'Castillo de San Antón', x: 578.1, z: 546.3, r: 78 },
  { name: 'Hotel Finisterre', x: 254.2, z: 231.2, r: 34 },
  { name: 'Complejo La Solana', x: 318, z: 286, r: 54 },
  { name: 'Jardín de San Carlos', x: 396.1, z: 200.2, r: 36 },
  { name: 'Hospital Militar', x: 513.3, z: 222.4, r: 36 },
  { name: 'Edificio La Maestranza', x: 468.8, z: -66.7, r: 32 },
  { name: 'Domus', x: -856.6, z: -752.3, r: 58 },
  { name: 'Kiosco Alfonso', x: -455.9, z: 327.3, r: 24 },
  { name: 'A Terraza', x: -521.2, z: 375.7, r: 22 },
  { name: 'Casa Paredes', x: -336.2, z: 140.5, r: 22 },
  { name: 'Autoridad Portuaria', x: -260.4, z: 158.2, r: 38 },
  { name: 'Teatro Rosalía de Castro', x: -213.9, z: 63.6, r: 30 },
  { name: 'Teatro Colón', x: -356.5, z: 224.4, r: 36 },
  { name: 'Torre de Control Marítimo', x: 775, z: 303, r: 28 },
  { name: 'Real Club Náutico', x: -121.5, z: 269.6, r: 24 },
  { name: 'Oficina de Correos', x: -314.8, z: 191.4, r: 34 },
  { name: 'Subdelegación del Gobierno', x: -372.7, z: 144.4, r: 34 },
  { name: 'Cuartel de Atocha', x: 215, z: -286, r: 44 },
  { name: 'Museo Histórico Militar', x: 463.8, z: 185.4, r: 28 },
  { name: 'PALEXCO', x: -254.8, z: 315.4, r: 48 },
  { name: 'Cantones Village', x: -347.9, z: 329.8, r: 62 },
  { name: 'Torre de Hércules', x: -859.5, z: -1681.4, r: 48 },
  { name: 'Campos de la Torre', x: -539.3, z: -1381.0, r: 85 },
  { name: 'Mini Golf Torre', x: -269.3, z: -1482.2, r: 105 },
  { name: 'Antigua Prisión Provincial', x: -661.7, z: -1279.4, r: 48 },
  { name: 'Colegio Calasanz', x: -2473.4, z: 917.4, r: 56 },
  { name: 'Colegio Santa María del Mar', x: 185.9, z: 2674.2, r: 64 },
  { name: 'Aquarium Finisterrae', x: -1125.8, z: -1453.7, r: 56 },
  { name: 'Monte de San Pedro', x: -3102, z: -707, r: 85 },
  { name: 'Casa de las Ciencias', x: -1353, z: 1074, r: 38 },
  { name: 'Estación de San Cristóbal', x: -1126, z: 1965, r: 65 },
  { name: 'Colegiata de Santa María', x: 279.0, z: 6.9, r: 24 },
  { name: 'Iglesia de Santiago', x: 172.2, z: 145.3, r: 22 },
  { name: 'Iglesia de San Jorge', x: -111.0, z: -90.9, r: 34 },
  { name: 'Mercado de San Agustín', x: -164.8, z: -132.3, r: 42 },
  { name: 'Iglesia de San Nicolás', x: -211.6, z: -61.0, r: 26 },
  { name: 'Convento de Santo Domingo', x: 406.9, z: 68.7, r: 34 },
  { name: 'Mercado de Plaza de Lugo', x: -864.1, z: 521.4, r: 58 },
  { name: 'El Corte Inglés', x: -558.4, z: 1824.9, r: 56 },
  { name: 'CC Los Rosales', x: -2443.0, z: -278.5, r: 56 },
];

const STYLE_MIX_BY_BARRIO = {
  'ciudad-vieja': ['ciudadVieja', 'ciudadVieja', 'ciudadVieja', 'pastel', 'pastel', 'marina'],
  pescaderia: ['marina', 'marina', 'pastel', 'ensanche', 'marina', 'stoneModern'],
  ensanche: ['ensanche', 'stoneModern', 'brick', 'ensanche', 'glassOffice', 'stoneModern'],
  riazor: ['modern', 'stoneModern', 'modern', 'glassOffice', 'ensanche'],
  orzan: ['marina', 'pastel', 'modern', 'ensanche', 'stoneModern'],
  'monte-alto': ['pastel', 'brick', 'ensanche', 'pastel', 'modern', 'stoneModern'],
  adormideras: ['modern', 'stoneModern', 'pastel', 'modern'],
  'los-rosales': ['modern', 'stoneModern', 'modern', 'glassOffice', 'brick'],
  'cuatro-caminos': ['stoneModern', 'glassOffice', 'brick', 'modern', 'ensanche'],
  'os-mallos': ['brick', 'brick', 'stoneModern', 'ensanche', 'glassOffice'],
  'santa-margarita': ['ensanche', 'stoneModern', 'brick', 'modern'],
  oza: ['brick', 'glassOffice', 'stoneModern', 'modern'],
  'san-anton': ['ciudadVieja'],
  'torre-hercules': ['ciudadVieja'],
  'monte-san-pedro': ['ciudadVieja'],
};

const STYLE_PALETTES = {
  ciudadVieja: [0xd8cfc0, 0xcabfa8, 0xdfd7c8, 0xbdb3a2, 0xe2d5be],
  marina: [0xffffff, 0xf2f4f7, 0xe8edf2, 0xf7f3eb, 0xe2e7ec],
  ensanche: [0xebe5dc, 0xd8cfc2, 0xe5d6c3, 0xcfd4da, 0xf0ebe3, 0xdccbb8],
  modern: [0xf2f4f7, 0xe2e8f0, 0xf4efe6, 0xd9e1eb],
  brick: [0xffffff, 0xf0dfd0, 0xead2c0, 0xdfd5cb],
  pastel: [0xf6ebd8, 0xead6cb, 0xd8e6ea, 0xeae5d3, 0xf2dce0],
  stoneModern: [0xffffff, 0xe8e4dc, 0xd8dde3, 0xeae7e0],
  glassOffice: [0xffffff, 0xe2ecf5, 0xd6e4f0],
};

function isExcluded(cx, cz) {
  for (const ex of LANDMARK_EXCLUSIONS) {
    if (Math.hypot(cx - ex.x, cz - ex.z) < ex.r) return true;
  }
  // Exclude real La Marina main waterfront strip (east of Teatro Rosalía to María Pita)
  if (cx >= -190 && cx <= -60 && cz >= 33 && cz <= 83) return true;
  // Exclude real La Marina west Dársena curve (west of Teatro Rosalía beside Casa Paredes)
  if (cx >= -326 && cx <= -244 && cz >= 92 && cz <= 140) return true;
  // Exclude Plaza de María Pita arcaded perimeter (West, East & South + Puerta Real + Casa Rey)
  if (cx >= -74 && cx <= -48 && cz >= -54 && cz <= 26) return true;
  if (cx >= 48 && cx <= 76 && cz >= -46 && cz <= 46) return true;
  if (cx >= -66 && cx <= 70 && cz >= 42 && cz <= 80) return true;
  return false;
}

function applyUrbanGroundAndAOShader(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute float aGroundH;\nattribute float aHasGroundBays;\nvarying vec3 vWorldPos;\nvarying vec3 vLocalNorm;\nvarying float vGroundH;\nvarying float vHasGroundBays;'
      )
      .replace(
        '#include <worldpos_vertex>',
        '#include <worldpos_vertex>\nvWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvLocalNorm = normal;\nvGroundH = aGroundH;\nvHasGroundBays = aHasGroundBays;'
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vWorldPos;\nvarying vec3 vLocalNorm;\nvarying float vGroundH;\nvarying float vHasGroundBays;'
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // Only apply ground-floor storefronts/portals/garages on vertical walls of buildings with >= 3 floors
        if (abs(vLocalNorm.y) < 0.35 && vHasGroundBays > 0.5) {
          float vy = vGroundH;
          float overhangShadow = 1.0 - 0.52 * (1.0 - smoothstep(3.2, 3.9, vy));
          float slabEdge = smoothstep(3.75, 3.90, vy) * (1.0 - smoothstep(3.90, 4.10, vy));

          float horizCoord = abs(vLocalNorm.x) > abs(vLocalNorm.z) ? vWorldPos.z : vWorldPos.x;
          float bayId = floor(horizCoord / 5.2);
          float bayU = fract(horizCoord / 5.2);
          float bayKind = fract(sin(bayId * 127.1 + floor(vWorldPos.x * 0.05) * 31.7) * 43758.5453);

          float inGround = 1.0 - smoothstep(3.55, 3.85, vy);
          float inOpening = step(0.14, bayU) * step(bayU, 0.86) * step(vy, 3.15) * step(0.0, vy);

          vec3 stonePier = vec3(0.32, 0.31, 0.29);
          vec3 bayColor = stonePier;

          if (inOpening > 0.5) {
            if (bayKind < 0.55) {
              bayColor = vec3(0.10, 0.16, 0.22);
            } else if (bayKind < 0.80) {
              float doorSplit = step(0.48, bayU) * step(bayU, 0.52);
              bayColor = mix(vec3(0.18, 0.14, 0.11), vec3(0.05, 0.05, 0.06), doorSplit);
            } else {
              float slats = 0.78 + 0.22 * sin(vy * 28.0);
              bayColor = vec3(0.38, 0.40, 0.43) * slats;
            }
          }

          diffuseColor.rgb = mix(diffuseColor.rgb, bayColor * overhangShadow, inGround * 0.88);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.70, 0.66), slabEdge * 0.75);
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        // Break up repeating window-light texture patterns with a world-space per-window stochastic hash
        if (abs(vLocalNorm.y) < 0.35) {
          float wh = abs(vLocalNorm.x) > abs(vLocalNorm.z) ? vWorldPos.z : vWorldPos.x;
          float winX = floor(wh / 3.4);
          float winY = floor(vGroundH / 3.15);
          float bldgSeed = floor(vWorldPos.x * 0.06) * 17.3 + floor(vWorldPos.z * 0.06) * 29.1;
          float rnd = fract(sin(winX * 127.1 + winY * 311.7 + bldgSeed) * 43758.5453);
          float litMask = smoothstep(0.48, 0.54, rnd);
          vec3 tempTint = mix(vec3(1.0, 0.82, 0.58), vec3(0.85, 0.94, 1.0), smoothstep(0.82, 0.96, rnd));
          totalEmissiveRadiance *= litMask * tempTint * 1.45;
          // Do not illuminate ground-floor portals/garages on buildings < 3 floors differently
          if (vHasGroundBays > 0.5 && vGroundH < 3.6) {
            totalEmissiveRadiance *= 0.25;
          }
        }`
      );
  };
  return mat;
}

function applyVertexColor(geo, hexColor) {
  const c = new THREE.Color(hexColor);
  const count = geo.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

/**
 * Builds all 12,280+ real A Coruña building blocks (manzanas) with per-building
 * Galician architectural color variation, rooftop penthouses, and textured roofs.
 */
export function createBuildings(cityData, textures, getHeight = () => 0) {
  const group = new THREE.Group();
  const colliders = [];

  const buckets = {
    ciudadVieja: [],
    marina: [],
    ensanche: [],
    modern: [],
    brick: [],
    pastel: [],
    stoneModern: [],
    glassOffice: [],
  };
  const roofGeos = [];
  const buildingRegistry = [];
  const bucketVertexCursors = {
    ciudadVieja: 0,
    marina: 0,
    ensanche: 0,
    modern: 0,
    brick: 0,
    pastel: 0,
    stoneModern: 0,
    glassOffice: 0,
  };
  const mergedMeshes = {};

  for (let idx = 0; idx < cityData.buildings.length; idx++) {
    const b = cityData.buildings[idx];
    if (!b.pts || b.pts.length < 4) continue;

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    let cx = 0, cz = 0;
    const count = b.pts.length - 1;
    for (let i = 0; i < count; i++) {
      const [px, pz] = b.pts[i];
      cx += px;
      cz += pz;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }
    cx /= Math.max(1, count);
    cz /= Math.max(1, count);

    if (isExcluded(cx, cz)) continue;

    const spanX = maxX - minX;
    const spanZ = maxZ - minZ;
    const height = Math.max(3.2, (b.levels || 5) * 3.15);

    let minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < count; i++) {
      const hy = getHeight(b.pts[i][0], b.pts[i][1]);
      if (hy < minY) minY = hy;
      if (hy > maxY) maxY = hy;
    }
    const baseDepth = minY - 3.5;
    const topY = maxY + height;
    const extrudeDepth = topY - baseDepth;

    const shape = new THREE.Shape();
    shape.moveTo(b.pts[0][0], -b.pts[0][1]);
    for (let i = 1; i < b.pts.length; i++) {
      shape.lineTo(b.pts[i][0], -b.pts[i][1]);
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: extrudeDepth,
      bevelEnabled: false,
    });
    extrudeGeo.rotateX(-Math.PI / 2);
    extrudeGeo.translate(0, baseDepth, 0);

    // Height relative to building's own street level & >=3 floor flag (no portals/garages < 3 floors!)
    const posAttr = extrudeGeo.attributes.position;
    const groundH = new Float32Array(posAttr.count);
    const hasGroundBays = new Float32Array(posAttr.count);
    const bayFlag = (b.levels || 5) >= 3 ? 1.0 : 0.0;
    for (let i = 0; i < posAttr.count; i++) {
      groundH[i] = posAttr.getY(i) - minY;
      hasGroundBays[i] = bayFlag;
    }
    extrudeGeo.setAttribute('aGroundH', new THREE.BufferAttribute(groundH, 1));
    extrudeGeo.setAttribute('aHasGroundBays', new THREE.BufferAttribute(hasGroundBays, 1));

    // Scale UVs so facade textures tile realistically with subtle per-building offset
    const uv = extrudeGeo.attributes.uv;
    const uvOffX = ((idx * 37) % 100) * 0.01;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.055 + uvOffX, uv.getY(i) * 0.075);
    }

    const barrio = b.barrio || 'ensanche';
    const mixList = STYLE_MIX_BY_BARRIO[barrio] || STYLE_MIX_BY_BARRIO.ensanche;
    const styleKey = mixList[(idx * 13 + Math.round(Math.abs(cx + cz))) % mixList.length];
    const palette = STYLE_PALETTES[styleKey] || STYLE_PALETTES.ensanche;
    const tint = palette[(idx * 7 + Math.round(Math.abs(cx))) % palette.length];
    applyVertexColor(extrudeGeo, tint);
    const startVert = bucketVertexCursors[styleKey];
    const vertCount = extrudeGeo.attributes.position.count;
    bucketVertexCursors[styleKey] += vertCount;
    buckets[styleKey].push(extrudeGeo);

    buildingRegistry.push({
      id: idx,
      name: b.name || `Edificio #${idx}`,
      barrio,
      styleKey,
      origStyleKey: styleKey,
      cx,
      cz,
      minX,
      maxX,
      minZ,
      maxZ,
      minY,
      baseDepth,
      extrudeDepth,
      height,
      levels: b.levels || 5,
      pts: b.pts,
      startVert,
      vertCount,
      tint,
      hidden: false,
      customMesh: null,
      origPos: { x: cx, y: baseDepth, z: cz },
      origRotY: 0,
    });

    // Textured roof with Galician terracotta/slate variation
    const roofGeo = new THREE.ShapeGeometry(shape);
    roofGeo.rotateX(-Math.PI / 2);
    roofGeo.translate(0, topY + 0.04, 0);
    const isHistoricRoof = barrio === 'ciudad-vieja' || barrio === 'pescaderia' || (barrio === 'monte-alto' && idx % 2 === 0);
    const roofColor = isHistoricRoof
      ? (idx % 3 === 0 ? 0x8d4c3b : 0x565963)
      : (idx % 2 === 0 ? 0x4b4f58 : 0x5e626c);
    applyVertexColor(roofGeo, roofColor);
    roofGeos.push(roofGeo);

    // Add varied rooftop clusters (elevator penthouses, HVAC units & chimneys)
    if ((b.levels || 5) >= 4 && spanX > 10 && spanZ > 10 && idx % 2 === 0) {
      const cw = Math.min(5.8, spanX * 0.26);
      const cd = Math.min(5.2, spanZ * 0.26);
      const caseton = new THREE.BoxGeometry(cw, 2.4, cd);
      caseton.translate(cx, topY + 1.2, cz);
      applyVertexColor(caseton, idx % 4 === 0 ? 0x8b8e96 : 0x6f747d);
      roofGeos.push(caseton);

      if (spanX > 14 && spanZ > 14) {
        const hvac = new THREE.BoxGeometry(2.1, 1.0, 1.6);
        hvac.translate(cx + cw * 0.65, topY + 0.5, cz - cd * 0.45);
        applyVertexColor(hvac, 0xa2a8b0);
        roofGeos.push(hvac);

        const chimney = new THREE.BoxGeometry(0.9, 1.8, 0.9);
        chimney.translate(cx - cw * 0.7, topY + 0.9, cz + cd * 0.4);
        applyVertexColor(chimney, 0x826356);
        roofGeos.push(chimney);
      }
    }

    colliders.push({ minX, maxX, minZ, maxZ });
  }

  const materials = {
    ciudadVieja: new THREE.MeshStandardMaterial({
      map: textures.ciudadVieja.map,
      emissiveMap: textures.ciudadVieja.emissiveMap,
      roughnessMap: textures.ciudadVieja.roughnessMap,
      bumpMap: textures.ciudadVieja.bumpMap,
      bumpScale: 0.35,
      emissive: new THREE.Color(0xffbe6b),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.12,
      vertexColors: true,
    }),
    marina: new THREE.MeshStandardMaterial({
      map: textures.marina.map,
      emissiveMap: textures.marina.emissiveMap,
      roughnessMap: textures.marina.roughnessMap,
      bumpMap: textures.marina.bumpMap,
      bumpScale: 0.35,
      emissive: new THREE.Color(0xffd28a),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.25,
      vertexColors: true,
    }),
    ensanche: new THREE.MeshStandardMaterial({
      map: textures.ensanche.map,
      emissiveMap: textures.ensanche.emissiveMap,
      roughnessMap: textures.ensanche.roughnessMap,
      bumpMap: textures.ensanche.bumpMap,
      bumpScale: 0.35,
      emissive: new THREE.Color(0xffcf7d),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.16,
      vertexColors: true,
    }),
    modern: new THREE.MeshStandardMaterial({
      map: textures.modern.map,
      emissiveMap: textures.modern.emissiveMap,
      roughnessMap: textures.modern.roughnessMap,
      bumpMap: textures.modern.bumpMap,
      bumpScale: 0.35,
      emissive: new THREE.Color(0xffcf7d),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.22,
      vertexColors: true,
    }),
    brick: new THREE.MeshStandardMaterial({
      map: textures.brick.map,
      emissiveMap: textures.brick.emissiveMap,
      roughnessMap: textures.brick.roughnessMap,
      bumpMap: textures.brick.bumpMap,
      bumpScale: 0.38,
      emissive: new THREE.Color(0xffc970),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.08,
      vertexColors: true,
    }),
    pastel: new THREE.MeshStandardMaterial({
      map: textures.pastel.map,
      emissiveMap: textures.pastel.emissiveMap,
      roughnessMap: textures.pastel.roughnessMap,
      bumpMap: textures.pastel.bumpMap,
      bumpScale: 0.32,
      emissive: new THREE.Color(0xffd280),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.1,
      vertexColors: true,
    }),
    stoneModern: new THREE.MeshStandardMaterial({
      map: textures.stoneModern.map,
      emissiveMap: textures.stoneModern.emissiveMap,
      roughnessMap: textures.stoneModern.roughnessMap,
      bumpMap: textures.stoneModern.bumpMap,
      bumpScale: 0.35,
      emissive: new THREE.Color(0xffdf9a),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: 0.2,
      vertexColors: true,
    }),
    glassOffice: new THREE.MeshStandardMaterial({
      map: textures.glassOffice.map,
      emissiveMap: textures.glassOffice.emissiveMap,
      roughnessMap: textures.glassOffice.roughnessMap,
      bumpMap: textures.glassOffice.bumpMap,
      bumpScale: 0.22,
      emissive: new THREE.Color(0xcde8ff),
      emissiveIntensity: 0.22,
      roughness: 0.85,
      metalness: 0.65,
      vertexColors: true,
    }),
  };

  for (const [barrio, geos] of Object.entries(buckets)) {
    if (geos.length === 0) continue;
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    applyUrbanGroundAndAOShader(materials[barrio]);
    const mesh = new THREE.Mesh(merged, materials[barrio]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mergedMeshes[barrio] = mesh;
    group.add(mesh);
  }

  // Lazy material cache covering ALL 64 facade typologies for instant building style swapping
  const getFacadeMaterial = (styleKey) => {
    if (materials[styleKey]) return materials[styleKey];
    const tex = textures[styleKey];
    if (!tex || !tex.map) return materials.ensanche;
    const mat = new THREE.MeshStandardMaterial({
      map: tex.map,
      emissiveMap: tex.emissiveMap,
      roughnessMap: tex.roughnessMap,
      bumpMap: tex.bumpMap,
      bumpScale: 0.3,
      emissive: new THREE.Color(0xffd28a),
      emissiveIntensity: 0.2,
      roughness: 1.0,
      metalness: styleKey.startsWith('cortina') || styleKey.startsWith('panel') ? 0.55 : 0.15,
    });
    materials[styleKey] = mat;
    return mat;
  };

  // Point-in-polygon check for fast (<0.2ms) 3D editor picking across 12,280+ buildings
  const pip = (x, z, pts) => {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0], zi = pts[i][1];
      const xj = pts[j][0], zj = pts[j][1];
      if (((zi > z) !== (zj > z)) && (x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-9) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  };

  const pickBuildingAt = (wx, wz) => {
    // Check detached/edited custom meshes first (they may have been moved!)
    for (const meta of buildingRegistry) {
      if (!meta.customMesh || meta.hidden) continue;
      const dx = wx - meta.customMesh.position.x;
      const dz = wz - meta.customMesh.position.z;
      if (Math.hypot(dx, dz) < Math.max(meta.maxX - meta.minX, meta.maxZ - meta.minZ) * 0.55) {
        return meta;
      }
    }
    for (const meta of buildingRegistry) {
      if (meta.customMesh || meta.hidden) continue;
      if (wx < meta.minX || wx > meta.maxX || wz < meta.minZ || wz > meta.maxZ) continue;
      if (pip(wx, wz, meta.pts)) return meta;
    }
    return null;
  };

  // Detaches a single building from its merged GPU buffer into a live editable Mesh
  const detachBuilding = (meta) => {
    if (meta.customMesh) return meta.customMesh;
    const merged = mergedMeshes[meta.origStyleKey];
    if (merged) {
      const pos = merged.geometry.attributes.position;
      for (let i = meta.startVert; i < meta.startVert + meta.vertCount; i++) {
        pos.setY(i, -9999);
      }
      pos.needsUpdate = true;
    }
    const shape = new THREE.Shape();
    shape.moveTo(meta.pts[0][0] - meta.cx, -(meta.pts[0][1] - meta.cz));
    for (let i = 1; i < meta.pts.length; i++) {
      shape.lineTo(meta.pts[i][0] - meta.cx, -(meta.pts[i][1] - meta.cz));
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: meta.extrudeDepth, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.055, uv.getY(i) * 0.075);
    }
    const mat = getFacadeMaterial(meta.styleKey).clone();
    mat.vertexColors = false;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(meta.cx, meta.baseDepth, meta.cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.visible = !meta.hidden;
    mesh.userData.entityType = 'building';
    mesh.userData.entityId = meta.id;
    group.add(mesh);
    meta.customMesh = mesh;
    return mesh;
  };

  const setBuildingStyle = (meta, styleKey) => {
    meta.styleKey = styleKey;
    const mesh = detachBuilding(meta);
    const baseMat = getFacadeMaterial(styleKey).clone();
    baseMat.vertexColors = false;
    mesh.material = baseMat;
  };

  const setBuildingVisible = (meta, visible) => {
    meta.hidden = !visible;
    const mesh = detachBuilding(meta);
    mesh.visible = visible;
  };

  if (roofGeos.length > 0) {
    const mergedRoofs = mergeGeometries(roofGeos, false);
    if (mergedRoofs) {
      const roofMat = new THREE.MeshStandardMaterial({
        map: textures.roof,
        roughness: 0.85,
        metalness: 0.06,
        vertexColors: true,
      });
      const roofMesh = new THREE.Mesh(mergedRoofs, roofMat);
      roofMesh.receiveShadow = true;
      group.add(roofMesh);
    }
  }

  return {
    group,
    materials,
    colliders,
    buildingRegistry,
    pickBuildingAt,
    detachBuilding,
    setBuildingStyle,
    setBuildingVisible,
  };
}
