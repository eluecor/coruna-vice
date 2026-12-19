import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeTexture(canvas, repeatX = 1, repeatY = 1, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Automatically derives PBR bumpMap (recessed dark glass vs raised masonry/frames)
 * and roughnessMap (glossy glass vs matte brick/granite/plaster) from a facade canvas.
 */
function deriveFacadeMaps(colorCanvas) {
  const w = colorCanvas.width;
  const h = colorCanvas.height;
  const srcCtx = colorCanvas.getContext('2d');
  const src = srcCtx.getImageData(0, 0, w, h);
  const data = src.data;

  const bumpCanvas = makeCanvas(w, h);
  const roughCanvas = makeCanvas(w, h);
  const bCtx = bumpCanvas.getContext('2d');
  const rCtx = roughCanvas.getContext('2d');
  const bImg = bCtx.createImageData(w, h);
  const rImg = rCtx.createImageData(w, h);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const isGlass = luma < 85 && b >= r * 0.9;

    // Bump: glass recessed (dark), masonry/frames raised (bright)
    const bumpVal = isGlass ? 40 : Math.min(255, Math.round(135 + luma * 0.45));
    // Roughness: glass glossy (low ~32), masonry/frames matte (high ~220)
    const roughVal = isGlass ? 32 : 218;

    bImg.data[i] = bImg.data[i + 1] = bImg.data[i + 2] = bumpVal;
    bImg.data[i + 3] = 255;
    rImg.data[i] = rImg.data[i + 1] = rImg.data[i + 2] = roughVal;
    rImg.data[i + 3] = 255;
  }

  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  return {
    bumpMap: makeTexture(bumpCanvas, 1, 1, false),
    roughnessMap: makeTexture(roughCanvas, 1, 1, false),
  };
}

/**
 * Generates procedural PBR facade & ground textures tailored to A Coruña's architecture.
 */
export function createCityTextures() {
  // 1. Galerías de La Marina (Iconic white wood-and-glass galleries, 1024x1024)
  const marinaColor = makeCanvas(1024, 1024);
  const marinaEmissive = makeCanvas(1024, 1024);
  const marinaRough = makeCanvas(1024, 1024);
  {
    const ctx = marinaColor.getContext('2d');
    const ectx = marinaEmissive.getContext('2d');
    const rctx = marinaRough.getContext('2d');
    ctx.fillStyle = '#f6f7f2';
    ctx.fillRect(0, 0, 1024, 1024);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 1024, 1024);
    rctx.fillStyle = '#c4c4c4'; // matte white painted timber
    rctx.fillRect(0, 0, 1024, 1024);

    const cols = 10;
    const rows = 4;
    const cw = 1024 / cols;
    const rh = 1024 / rows;

    for (let r = 0; r < rows; r++) {
      // Floor slab cornice band
      ctx.fillStyle = '#dcdfd8';
      ctx.fillRect(0, r * rh, 1024, 12);
      ctx.fillStyle = '#aeb3aa';
      ctx.fillRect(0, r * rh + 12, 1024, 4);

      for (let c = 0; c < cols; c++) {
        const x = c * cw + 6;
        const y = r * rh + 22;
        const w = cw - 12;
        const spandrelH = 44; // Classic lower white painted wooden wainscot panel
        const glassH = rh - 28 - spandrelH;

        const lit = ((r * 7 + c * 11) % 6) === 0;
        const grad = ctx.createLinearGradient(x, y, x, y + glassH);
        grad.addColorStop(0, '#325472');
        grad.addColorStop(0.45, '#192d42');
        grad.addColorStop(1, '#0d1824');
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, glassH);

        // Glossy reflective glass in roughness map
        rctx.fillStyle = '#121212';
        rctx.fillRect(x, y, w, glassH);

        if (lit) {
          ectx.fillStyle = '#ffcf80';
          ectx.fillRect(x + 4, y + 4, w - 8, glassH - 8);
        }

        // Crisp white gallery outer frame & fine muntin grid (cuarterones)
        ctx.strokeStyle = '#fafbf7';
        ctx.lineWidth = 6;
        ctx.strokeRect(x, y, w, glassH);

        ctx.lineWidth = 2.6;
        ctx.beginPath();
        // Central vertical mullion + fine sub-mullions
        ctx.moveTo(x + w * 0.5, y);
        ctx.lineTo(x + w * 0.5, y + glassH);
        // Horizontal transoms (upper fanlight + mid transoms)
        const fanY = y + glassH * 0.22;
        ctx.moveTo(x, fanY);
        ctx.lineTo(x + w, fanY);
        ctx.moveTo(x, y + glassH * 0.50);
        ctx.lineTo(x + w, y + glassH * 0.50);
        ctx.moveTo(x, y + glassH * 0.76);
        ctx.lineTo(x + w, y + glassH * 0.76);
        ctx.stroke();

        // Delicate upper arch accent inside fanlight
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(x + w * 0.5, fanY, Math.min(w * 0.34, fanY - y - 4), Math.PI, 0, false);
        ctx.stroke();

        // Lower white wooden wainscot spandrel with recessed panel rectangle
        const sy = y + glassH + 4;
        ctx.fillStyle = '#f2f3ee';
        ctx.fillRect(x, sy, w, spandrelH - 4);
        ctx.strokeStyle = '#c9cdc4';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 7, sy + 6, w - 14, spandrelH - 16);
      }
    }
  }

  // 2. Ciudad Vieja (Galician granite stone + shuttered windows)
  const viejaColor = makeCanvas(512, 512);
  const viejaEmissive = makeCanvas(512, 512);
  {
    const ctx = viejaColor.getContext('2d');
    const ectx = viejaEmissive.getContext('2d');
    ctx.fillStyle = '#9a9488';
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);

    // Granite stone blocks
    for (let y = 0; y < 512; y += 24) {
      const offset = (y / 24) % 2 === 0 ? 0 : 28;
      for (let x = -32; x < 512; x += 56) {
        const shade = 135 + ((x * 17 + y * 31) % 32);
        ctx.fillStyle = `rgb(${shade}, ${shade - 5}, ${shade - 14})`;
        ctx.fillRect(x + offset + 1, y + 1, 54, 22);
      }
    }

    const cols = 4;
    const rows = 4;
    const cw = 512 / cols;
    const rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 34;
        const y = r * rh + 24;
        const w = cw - 68;
        const h = rh - 44;

        // Stone lintel
        ctx.fillStyle = '#b9b2a4';
        ctx.fillRect(x - 6, y - 6, w + 12, h + 12);

        const lit = ((r * 11 + c * 5) % 4) === 0;
        ctx.fillStyle = '#1b2836';
        ctx.fillRect(x, y, w, h);

        if (lit) {
          ectx.fillStyle = '#ffbe61';
          ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
        }

        // Dark green/brown wooden shutters
        ctx.fillStyle = '#2d4035';
        ctx.fillRect(x - 10, y, 8, h);
        ctx.fillRect(x + w + 2, y, 8, h);
      }
    }
  }

  // 3. Ensanche / Riazor (Urban stone/stucco + modern balconies & windows)
  const ensancheColor = makeCanvas(512, 512);
  const ensancheEmissive = makeCanvas(512, 512);
  {
    const ctx = ensancheColor.getContext('2d');
    const ectx = ensancheEmissive.getContext('2d');
    ctx.fillStyle = '#c9c2b8';
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);

    const cols = 5;
    const rows = 5;
    const cw = 512 / cols;
    const rh = 512 / rows;

    for (let r = 0; r < rows; r++) {
      // Floor band
      ctx.fillStyle = r % 2 === 0 ? '#bdb5aa' : '#cfc8be';
      ctx.fillRect(0, r * rh, 512, rh);
      ctx.fillStyle = '#a39b90';
      ctx.fillRect(0, r * rh, 512, 4);

      for (let c = 0; c < cols; c++) {
        const x = c * cw + 18;
        const y = r * rh + 16;
        const w = cw - 36;
        const h = rh - 32;

        const lit = ((r * 7 + c * 9) % 3) === 0;
        ctx.fillStyle = '#1f3245';
        ctx.fillRect(x, y, w, h);

        if (lit) {
          ectx.fillStyle = '#ffc76b';
          ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
        }

        // Window frame & balcony railing
        ctx.strokeStyle = '#ece9e2';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = '#2d323b';
        ctx.fillRect(x - 4, y + h - 8, w + 8, 8);
      }
    }
  }

  // 3b. Modern Coastal & Residential (Los Rosales, Riazor, Adormideras, Cuatro Caminos)
  const modernColor = makeCanvas(512, 512);
  const modernEmissive = makeCanvas(512, 512);
  {
    const ctx = modernColor.getContext('2d');
    const ectx = modernEmissive.getContext('2d');
    ctx.fillStyle = '#d4d8df';
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);

    const rows = 5;
    const rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      // Horizontal terrace / concrete slab band
      ctx.fillStyle = r % 2 === 0 ? '#e3e6ec' : '#c6ccd6';
      ctx.fillRect(0, r * rh, 512, rh);
      ctx.fillStyle = '#9aa2af';
      ctx.fillRect(0, r * rh + rh - 10, 512, 10);

      // Continuous horizontal ribbon windows & terraces
      for (let c = 0; c < 4; c++) {
        const x = c * 128 + 10;
        const y = r * rh + 14;
        const w = 108;
        const h = rh - 34;
        ctx.fillStyle = '#1c2f42';
        ctx.fillRect(x, y, w, h);

        // Glass terrace railing
        ctx.fillStyle = 'rgba(160, 205, 235, 0.35)';
        ctx.fillRect(x - 4, y + h - 14, w + 8, 14);
        ctx.strokeStyle = '#687382';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 4, y + h - 14, w + 8, 14);

        const lit = ((r * 5 + c * 11) % 4) === 0;
        if (lit) {
          ectx.fillStyle = '#ffd080';
          ectx.fillRect(x + 3, y + 3, w - 6, h - 18);
        }
      }
    }
  }

  // 4. Realistic Worn Asphalt Texture (512x512)
  const asphaltCanvas = makeCanvas(512, 512);
  {
    const ctx = asphaltCanvas.getContext('2d');
    ctx.fillStyle = '#282c33';
    ctx.fillRect(0, 0, 512, 512);
    // Subtle wheel-track wear bands
    const g1 = ctx.createLinearGradient(0, 0, 512, 0);
    g1.addColorStop(0, 'rgba(0,0,0,0.12)');
    g1.addColorStop(0.28, 'rgba(255,255,255,0.04)');
    g1.addColorStop(0.5, 'rgba(0,0,0,0.08)');
    g1.addColorStop(0.72, 'rgba(255,255,255,0.04)');
    g1.addColorStop(1, 'rgba(0,0,0,0.12)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 16000; i++) {
      const x = (i * 73 + (i % 7) * 19) % 512;
      const y = (i * 137 + (i % 11) * 23) % 512;
      const v = 28 + (i % 28);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // 5. Galician Granite Sidewalk & Plaza Pavers (512x512)
  const graniteCanvas = makeCanvas(512, 512);
  {
    const ctx = graniteCanvas.getContext('2d');
    ctx.fillStyle = '#9e9b94'; // mortar joints
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 32) {
      for (let x = 0; x < 512; x += 64) {
        const off = (y / 32) % 2 === 0 ? 0 : 32;
        const v = 166 + ((x * 13 + y * 29) % 28);
        ctx.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
        ctx.fillRect((x + off) % 512 + 2, y + 2, 60, 28);
      }
    }
  }

  // 5b. Organic Park Grass & Turf Texture (512x512)
  const grassCanvas = makeCanvas(512, 512);
  {
    const ctx = grassCanvas.getContext('2d');
    ctx.fillStyle = '#366935';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14000; i++) {
      const x = (i * 89) % 512;
      const y = (i * 151) % 512;
      const g = 82 + (i % 46);
      const r = 40 + (i % 24);
      const b = 36 + (i % 18);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 3, 3);
    }
  }

  // 6. Warm Ochre/Grey Roman Granite Ashlar (Torre de Hércules & San Cristóbal)
  const romanGraniteCanvas = makeCanvas(512, 512);
  {
    const ctx = romanGraniteCanvas.getContext('2d');
    ctx.fillStyle = '#a89b84';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 32) {
      const off = (y / 32) % 2 === 0 ? 0 : 32;
      for (let x = -32; x < 512; x += 64) {
        const s = 148 + ((x * 19 + y * 37) % 34);
        ctx.fillStyle = `rgb(${s + 10}, ${s}, ${s - 18})`;
        ctx.fillRect(x + off + 1, y + 1, 62, 30);
      }
    }
  }

  // 7. Galician Black Slate Tiles (Domus curved sail & mansard roofs)
  const slateCanvas = makeCanvas(512, 512);
  {
    const ctx = slateCanvas.getContext('2d');
    ctx.fillStyle = '#1b1e24';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 16) {
      const off = (y / 16) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < 512; x += 32) {
        const s = 26 + ((x * 13 + y * 23) % 16);
        ctx.fillStyle = `rgb(${s}, ${s + 3}, ${s + 8})`;
        ctx.fillRect(x + off + 1, y + 1, 30, 14);
      }
    }
  }

  // 8. Football Pitch with white markings (Estadio Abanca-Riazor)
  const pitchCanvas = makeCanvas(1024, 512);
  {
    const ctx = pitchCanvas.getContext('2d');
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#277a32' : '#2f8a3b';
      ctx.fillRect(i * 64, 0, 64, 512);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 976, 464);
    ctx.beginPath();
    ctx.moveTo(512, 24);
    ctx.lineTo(512, 488);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(512, 256, 72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(24, 136, 130, 240);
    ctx.strokeRect(870, 136, 130, 240);
  }

  // 9. Rosa dos Ventos (Torre de Hércules Compass Rose Mosaic)
  const rosaCanvas = makeCanvas(512, 512);
  {
    const ctx = rosaCanvas.getContext('2d');
    ctx.fillStyle = '#c9bfae';
    ctx.fillRect(0, 0, 512, 512);
    ctx.translate(256, 256);
    ctx.strokeStyle = '#2d3748';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 230, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 190, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 4);
      ctx.fillStyle = i % 2 === 0 ? '#1f4e78' : '#8b3a2b';
      ctx.beginPath();
      ctx.moveTo(0, -215);
      ctx.lineTo(24, -40);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e8e2d5';
      ctx.beginPath();
      ctx.moveTo(0, -215);
      ctx.lineTo(-24, -40);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // 10. Galician Terracotta / Urban Roof Texture
  const roofCanvas = makeCanvas(512, 512);
  {
    const ctx = roofCanvas.getContext('2d');
    ctx.fillStyle = '#585c66';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 16) {
      for (let x = 0; x < 512; x += 32) {
        const s = 76 + ((x * 17 + y * 29) % 24);
        ctx.fillStyle = `rgb(${s}, ${s + 2}, ${s + 7})`;
        ctx.fillRect(x + 1, y + 1, 30, 14);
      }
    }
  }

  // 11. Golden Galician Beach Sand (512x512)
  const sandCanvas = makeCanvas(512, 512);
  {
    const ctx = sandCanvas.getContext('2d');
    ctx.fillStyle = '#dec693';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 8) {
      ctx.fillStyle = (y / 8) % 2 === 0 ? 'rgba(255,245,215,0.08)' : 'rgba(165,135,85,0.08)';
      ctx.fillRect(0, y, 512, 4);
    }
    for (let i = 0; i < 16000; i++) {
      const x = (i * 83) % 512;
      const y = (i * 149) % 512;
      const v = 195 + (i % 38);
      ctx.fillStyle = `rgb(${v}, ${v - 20}, ${v - 65})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // 12. Surface Parking Lot Stalls Texture (512x512)
  const parkingCanvas = makeCanvas(512, 512);
  {
    const ctx = parkingCanvas.getContext('2d');
    ctx.fillStyle = '#2d3139';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6000; i++) {
      const x = (i * 71) % 512;
      const y = (i * 131) % 512;
      const v = 38 + (i % 18);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
      ctx.fillRect(x, y, 2, 2);
    }
    // White parking stall lines (2 rows + central driving aisle)
    ctx.strokeStyle = 'rgba(240, 242, 245, 0.85)';
    ctx.lineWidth = 4;
    for (let x = 0; x <= 512; x += 64) {
      // Top row bays
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 148);
      ctx.stroke();
      // Bottom row bays
      ctx.beginPath();
      ctx.moveTo(x, 364);
      ctx.lineTo(x, 500);
      ctx.stroke();
    }
    // Horizontal bay end-lines
    ctx.beginPath();
    ctx.moveTo(0, 148);
    ctx.lineTo(512, 148);
    ctx.moveTo(0, 364);
    ctx.lineTo(512, 364);
    ctx.stroke();
    // Blue disabled parking bay accent
    ctx.fillStyle = 'rgba(38, 120, 210, 0.55)';
    ctx.fillRect(4, 16, 56, 128);
  }

  // 13. Exposed Galician Brick Facade (Os Mallos, Agra do Orzán, Monte Alto 70s-80s)
  const brickColor = makeCanvas(512, 512);
  const brickEmissive = makeCanvas(512, 512);
  {
    const ctx = brickColor.getContext('2d');
    const ectx = brickEmissive.getContext('2d');
    ctx.fillStyle = '#a86b4d';
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 12) {
      const off = (y / 12) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < 512; x += 32) {
        const s = (x * 13 + y * 29) % 28;
        ctx.fillStyle = `rgb(${155 + s}, ${92 + (s >> 1)}, ${66 + (s >> 2)})`;
        ctx.fillRect(x + off + 1, y + 1, 30, 10);
      }
    }
    const cols = 4, rows = 4, cw = 512 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = '#d8d0c4';
      ctx.fillRect(0, r * rh, 512, 6);
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 22, y = r * rh + 22, w = cw - 44, h = rh - 42;
        ctx.fillStyle = '#e5dfd6';
        ctx.fillRect(x - 5, y - 5, w + 10, h + 10);
        ctx.fillStyle = '#1d2b38';
        ctx.fillRect(x, y, w, h);
        // Roller shutter (persiana) half-down on some windows
        if ((r + c) % 3 === 0) {
          ctx.fillStyle = '#9aa0a8';
          ctx.fillRect(x, y, w, h * 0.35);
        }
        ctx.fillStyle = '#2d3238';
        ctx.fillRect(x - 4, y + h - 8, w + 8, 8);
        if ((r * 7 + c * 11) % 4 === 0) {
          ectx.fillStyle = '#ffc970';
          ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
        }
      }
    }
  }

  // 14. Painted Coastal Plaster / Traditional Mariners (Monte Alto, Zalaeta, Pescadería)
  const pastelColor = makeCanvas(512, 512);
  const pastelEmissive = makeCanvas(512, 512);
  {
    const ctx = pastelColor.getContext('2d');
    const ectx = pastelEmissive.getContext('2d');
    ctx.fillStyle = '#e6ddd0';
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);
    const cols = 4, rows = 4, cw = 512 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = '#d4cabd';
      ctx.fillRect(0, r * rh, 512, 5);
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 28, y = r * rh + 22, w = cw - 56, h = rh - 40;
        ctx.fillStyle = '#f5f2eb';
        ctx.fillRect(x - 5, y - 5, w + 10, h + 10);
        ctx.fillStyle = '#1e3447';
        ctx.fillRect(x, y, w, h);
        // Classic coastal shutters
        ctx.fillStyle = '#3b6a7a';
        ctx.fillRect(x - 11, y, 9, h);
        ctx.fillRect(x + w + 2, y, 9, h);
        ctx.strokeStyle = '#f5f2eb';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        if ((r * 5 + c * 13) % 5 === 0) {
          ectx.fillStyle = '#ffd280';
          ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
        }
      }
    }
  }

  // 15. Ventilated Granite Cladding (Juan Flórez, Cuatro Caminos, Riazor)
  const stoneModernColor = makeCanvas(512, 512);
  const stoneModernEmissive = makeCanvas(512, 512);
  {
    const ctx = stoneModernColor.getContext('2d');
    const ectx = stoneModernEmissive.getContext('2d');
    ctx.fillStyle = '#c8c4bc';
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 32) {
      for (let x = 0; x < 512; x += 64) {
        const s = 192 + ((x * 11 + y * 19) % 20);
        ctx.fillStyle = `rgb(${s}, ${s - 3}, ${s - 8})`;
        ctx.fillRect(x + 1, y + 1, 62, 30);
      }
    }
    const cols = 5, rows = 4, cw = 512 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 14, y = r * rh + 18, w = cw - 28, h = rh - 34;
        ctx.fillStyle = '#182430';
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#5c646d';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, w, h);
        if ((r * 9 + c * 7) % 4 === 0) {
          ectx.fillStyle = '#ffdf9a';
          ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
        }
      }
    }
  }

  // 16. Reflective Curtain-Wall Office Glass (Alfonso Molina, Linares Rivas, Oza)
  const glassOfficeColor = makeCanvas(512, 512);
  const glassOfficeEmissive = makeCanvas(512, 512);
  {
    const ctx = glassOfficeColor.getContext('2d');
    const ectx = glassOfficeEmissive.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#365873');
    grad.addColorStop(0.5, '#264359');
    grad.addColorStop(1, '#1a2e40');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);
    const cols = 6, rows = 6, cw = 512 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 3, y = r * rh + 3, w = cw - 6, h = rh - 6;
        const shade = (r * 7 + c * 11) % 3;
        ctx.fillStyle = shade === 0 ? '#406a8a' : shade === 1 ? '#2c4c66' : '#1f384d';
        ctx.fillRect(x, y, w, h);
        if ((r * 13 + c * 5) % 4 === 0) {
          ectx.fillStyle = '#cde8ff';
          ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
        }
      }
    }
  }

  // 17. Roman-Numeral Clock Dial (Palacio Municipal de María Pita)
  const clockCanvas = makeCanvas(256, 256);
  {
    const ctx = clockCanvas.getContext('2d');
    ctx.fillStyle = '#faf3e0';
    ctx.fillRect(0, 0, 256, 256);
    ctx.translate(128, 128);
    ctx.strokeStyle = '#2b241c';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, 0, 118, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.save();
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = '#1f1914';
      ctx.fillRect(-4, -110, 8, 18);
      ctx.restore();
    }
    // Clock hands (approx 10:10)
    ctx.strokeStyle = '#1a1510';
    ctx.lineCap = 'round';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-42, -32);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(56, -42);
    ctx.stroke();
    ctx.fillStyle = '#8b6a2b';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // 18. María Pita Bronze Plaque
  const plaqueCanvas = makeCanvas(256, 128);
  {
    const ctx = plaqueCanvas.getContext('2d');
    ctx.fillStyle = '#2f342d';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#c9a45c';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 240, 112);
    ctx.fillStyle = '#e5c882';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MARÍA PITA', 128, 56);
    ctx.font = '18px Georgia, serif';
    ctx.fillText('· 1589 ·', 128, 92);
  }

  const marinaMaps = deriveFacadeMaps(marinaColor);
  const viejaMaps = deriveFacadeMaps(viejaColor);
  const ensancheMaps = deriveFacadeMaps(ensancheColor);
  const modernMaps = deriveFacadeMaps(modernColor);
  const brickMaps = deriveFacadeMaps(brickColor);
  const pastelMaps = deriveFacadeMaps(pastelColor);
  const stoneModernMaps = deriveFacadeMaps(stoneModernColor);
  const glassOfficeMaps = deriveFacadeMaps(glassOfficeColor);

  // Build 64 distinct architectural facade typologies (8 hero + 56 parametric procedural facades)
  const EXTRA_FACADE_SPECS = [
    ['galeriaCrema', 'Galería Crema', '#f0e9da', '#d8cfbc', '#1c3448', 'gallery', 8, 4, '#faf8f2', false],
    ['galeriaAzul', 'Galería Azul Marino', '#e5ecf2', '#c2cfdb', '#13283c', 'gallery', 6, 4, '#f6f8fa', false],
    ['galeriaVerde', 'Galería Verde Agua', '#e4eee9', '#bfd1c7', '#1a3536', 'gallery', 8, 3, '#f7faf8', false],
    ['galeriaOcre', 'Galería Ocre Antiguo', '#ede1cc', '#d4c2a3', '#1c2f40', 'gallery', 6, 3, '#f8f3e8', false],
    ['galeriaGris', 'Galería Gris Perla', '#e2e6ea', '#c1c8cf', '#182b3d', 'gallery', 10, 4, '#f5f7f9', false],
    ['galeriaRosa', 'Galería Rosa Antiguo', '#f0e0de', '#d5bab7', '#1f3040', 'gallery', 6, 4, '#faf5f4', false],
    ['granitoOscuro', 'Granito Gris Oscuro', '#989a9c', '#74777a', '#1b2b3a', 'ashlar', 4, 4, '#d8d5ce', true],
    ['granitoDorado', 'Granito Dorado Gallego', '#cbbd9f', '#a89878', '#1d2d3d', 'ashlar', 4, 4, '#ede6d8', true],
    ['granitoRosado', 'Granito Rosado', '#c9b3a7', '#a68d80', '#1e2c3a', 'ashlar', 5, 4, '#eee4de', true],
    ['granitoClaro', 'Granito Claro Sillares', '#dcd8cf', '#bab4a8', '#1b2d3e', 'ashlar', 6, 4, '#f2efe9', false],
    ['granitoRustico', 'Granito Rústico Vieja', '#b4ab9c', '#8f8678', '#1d2730', 'ashlar', 3, 3, '#e3dcd0', true],
    ['granitoPazo', 'Pazo Señorial', '#cfc6b6', '#a89f8e', '#1a2a38', 'arch', 4, 3, '#f0ebe2', false],
    ['ladrilloRojo', 'Ladrillo Rojo Clásico', '#9e4c3a', '#7c3627', '#1b2c3b', 'brick', 6, 4, '#ece5da', false],
    ['ladrilloOcre', 'Ladrillo Ocre Tostado', '#b87d4b', '#925e33', '#1c2b3a', 'brick', 5, 4, '#f0e8dc', false],
    ['ladrilloMarron', 'Ladrillo Marrón Oscuro', '#7a4d3b', '#5b3627', '#182633', 'brick', 6, 4, '#e5dcd0', false],
    ['ladrilloBeige', 'Ladrillo Beige Moderno', '#d2be9e', '#b39d7b', '#1b2c3c', 'brick', 6, 5, '#f2ece1', false],
    ['ladrilloGris', 'Ladrillo Caravista Gris', '#929699', '#6e7377', '#182838', 'brick', 6, 4, '#e3e6e9', false],
    ['ladrilloTerracota', 'Ladrillo Terracota', '#b55d45', '#8f4430', '#1d2c3a', 'brick', 4, 4, '#f0e6dd', true],
    ['ladrilloBurdeos', 'Ladrillo Burdeos', '#7c3b3f', '#5c272a', '#1b2835', 'brick', 5, 4, '#e8e0dc', false],
    ['ladrilloCrema', 'Ladrillo Crema Claro', '#e0d3be', '#c2b39c', '#1c3142', 'brick', 7, 4, '#f5f1ea', false],
    ['estucoBlanco', 'Estuco Blanco Atlántico', '#f2f1ed', '#d8d5ce', '#1d364d', 'shutter', 5, 4, '#1f4e5f', true],
    ['estucoAmarillo', 'Estuco Amarillo Maíz', '#ead69c', '#ccb575', '#1d2e3d', 'shutter', 5, 4, '#3a5a40', true],
    ['estucoSalmon', 'Estuco Salmón Costero', '#e2b19a', '#c48f78', '#1e2f3d', 'shutter', 4, 4, '#f4efe6', true],
    ['estucoAzul', 'Estuco Azul Cielo', '#b8cddb', '#93adc0', '#172d40', 'shutter', 5, 4, '#f5f7f9', true],
    ['estucoMenta', 'Estuco Verde Menta', '#bcd4c7', '#96b3a3', '#19302e', 'shutter', 4, 4, '#f4f7f5', true],
    ['estucoLavanda', 'Estuco Lavanda Suave', '#d4cddc', '#b2a8be', '#202b3c', 'shutter', 5, 3, '#f6f4f8', true],
    ['estucoArena', 'Estuco Arena Cálida', '#dfd0b8', '#bfa98d', '#1c2b39', 'shutter', 5, 4, '#6b4f3a', true],
    ['estucoCoral', 'Estuco Coral Vivo', '#df9b84', '#be7860', '#1b2b38', 'shutter', 4, 4, '#f7f1ec', true],
    ['estucoMostaza', 'Estuco Mostaza', '#d6b05c', '#b38d3c', '#1d2935', 'shutter', 5, 4, '#f2eee4', true],
    ['estucoTurquesa', 'Estuco Turquesa', '#9dc7c9', '#7aa4a6', '#162f38', 'shutter', 5, 3, '#f4f8f8', true],
    ['ensancheBalcon', 'Ensanche Balcones', '#e5ded1', '#c7bfb0', '#1a2d3e', 'balcony', 5, 4, '#24292e', false],
    ['ensancheArcos', 'Ensanche Arcos Piedra', '#dfd6c5', '#bfb4a0', '#1c2d3d', 'arch', 4, 4, '#f2ede3', false],
    ['ensancheBeige', 'Ensanche Beige Clásico', '#ebe3d5', '#ccc2b0', '#1a2c3c', 'balcony', 6, 4, '#22262b', false],
    ['ensancheGris', 'Ensanche Gris Urbano', '#c7cbd0', '#a3a8af', '#18293a', 'balcony', 5, 5, '#1e2226', false],
    ['ensancheOcre', 'Ensanche Ocre Señorial', '#ddcbb0', '#bca88b', '#1b2a38', 'arch', 5, 4, '#f0e9dc', false],
    ['ensancheNoble', 'Ensanche Noble', '#d8d0c3', '#b8ae9e', '#182838', 'balcony', 4, 4, '#d4af37', false],
    ['ribbonBlanco', 'Moderno Bandas Blancas', '#edf0f2', '#cdd3d9', '#163148', 'ribbon', 4, 5, '#f8f9fa', false],
    ['ribbonGris', 'Moderno Bandas Grises', '#bcc2c9', '#949ca5', '#152d42', 'ribbon', 5, 5, '#e2e6ea', false],
    ['ribbonBeige', 'Moderno Bandas Arena', '#e3dbcd', '#c5baa7', '#1a3044', 'ribbon', 4, 5, '#f3efe7', false],
    ['ribbonOscuro', 'Moderno Bandas Grafito', '#4a525c', '#323840', '#10293e', 'ribbon', 4, 5, '#cbd2da', false],
    ['ribbonTerracota', 'Moderno Terracota', '#c9886e', '#a56750', '#172e40', 'ribbon', 4, 4, '#efe5de', false],
    ['ribbonVerde', 'Moderno Verde Salvia', '#9fb3a8', '#7d9488', '#152c36', 'ribbon', 4, 5, '#e5ece8', false],
    ['cortinaAzul', 'Muro Cortina Azul', '#234a6b', '#18344c', '#0e283d', 'curtain', 8, 6, '#b5c7d6', false],
    ['cortinaVerde', 'Muro Cortina Esmeralda', '#1f4f4b', '#143835', '#0e2e2c', 'curtain', 8, 6, '#aec4c0', false],
    ['cortinaBronce', 'Muro Cortina Bronce', '#57463a', '#3b2e25', '#211c18', 'curtain', 6, 6, '#cbb89d', false],
    ['cortinaPlata', 'Muro Cortina Plata', '#6b7785', '#4c5661', '#142738', 'curtain', 8, 5, '#e1e7ee', false],
    ['cortinaGrafito', 'Muro Cortina Grafito', '#2d3540', '#1b2028', '#0d1d2d', 'curtain', 10, 6, '#8f9aa6', false],
    ['hormigonBruto', 'Hormigón Brutalista', '#9c9e9a', '#787a76', '#1b2630', 'ribbon', 5, 4, '#c2c4c0', false],
    ['hormigonBlanco', 'Hormigón Blanco', '#dcdfd9', '#bfc3bc', '#192d3e', 'ribbon', 6, 5, '#f1f3f0', false],
    ['hormigonCalido', 'Hormigón Ocre', '#c9bfb0', '#a69b8a', '#1b2b39', 'balcony', 4, 5, '#e5dfd5', false],
    ['pizarraModerna', 'Pizarra Contemporánea', '#3a414a', '#242930', '#13283c', 'panel', 6, 4, '#a6b0bc', false],
    ['panelAluminio', 'Panel Aluminio Satinado', '#c8ced6', '#a2aab5', '#152e42', 'panel', 8, 5, '#e9edf2', false],
    ['panelZinc', 'Panel Zinc Azulado', '#6d7b8a', '#4e5b68', '#14283b', 'panel', 6, 4, '#cfd6de', false],
    ['maderaCedro', 'Lamas Madera Cedro', '#a87148', '#805332', '#192b3a', 'panel', 5, 4, '#e5d4c2', false],
    ['ceramicaBlanca', 'Cerámica Blanca Gres', '#ebeae6', '#cfcdc6', '#193246', 'panel', 6, 5, '#d5d8dc', false],
    ['ceramicaAzul', 'Azulejo Azul Gallego', '#4b7194', '#335270', '#142638', 'shutter', 5, 4, '#f2f5f7', true],
  ];

  const generateExtraFacade = (spec) => {
    const [key, label, baseCol, altCol, winCol, style, cols, rows, trimCol, shutters] = spec;
    const sz = 256;
    const colC = makeCanvas(sz, sz);
    const emC = makeCanvas(sz, sz);
    const ctx = colC.getContext('2d');
    const ectx = emC.getContext('2d');
    ctx.fillStyle = baseCol;
    ctx.fillRect(0, 0, sz, sz);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, sz, sz);

    // Subtle cladding texture
    if (style === 'ashlar') {
      ctx.strokeStyle = altCol;
      ctx.lineWidth = 1.2;
      for (let y = 0; y < sz; y += 16) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(sz, y); ctx.stroke();
        const off = ((y / 16) % 2) * 16;
        for (let x = off; x < sz; x += 32) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 16); ctx.stroke();
        }
      }
    } else if (style === 'brick') {
      ctx.strokeStyle = altCol;
      ctx.lineWidth = 1;
      for (let y = 0; y < sz; y += 8) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(sz, y); ctx.stroke();
        const off = ((y / 8) % 2) * 10;
        for (let x = off; x < sz; x += 20) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 8); ctx.stroke();
        }
      }
    } else if (style === 'panel' || style === 'curtain') {
      ctx.strokeStyle = altCol;
      ctx.lineWidth = 1.2;
      for (let x = 0; x < sz; x += sz / cols) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, sz); ctx.stroke();
      }
      for (let y = 0; y < sz; y += sz / rows) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(sz, y); ctx.stroke();
      }
    }

    const cw = sz / cols;
    const rh = sz / rows;
    for (let r = 0; r < rows; r++) {
      // Floor cornice / slab band
      ctx.fillStyle = altCol;
      ctx.fillRect(0, r * rh, sz, style === 'ribbon' ? 8 : 4);
      if (style === 'ribbon') {
        const gy = r * rh + 12;
        const gh = rh - 20;
        ctx.fillStyle = winCol;
        ctx.fillRect(0, gy, sz, gh);
        for (let c = 0; c < cols; c++) {
          ctx.fillStyle = trimCol;
          ctx.fillRect(c * cw, gy, 3, gh);
          if (((r * 5 + c * 9) % 4) === 0) {
            ectx.fillStyle = '#ffcf80';
            ectx.fillRect(c * cw + 3, gy + 2, cw - 6, gh - 4);
          }
        }
        continue;
      }

      for (let c = 0; c < cols; c++) {
        const padX = style === 'gallery' || style === 'curtain' ? 3 : cw * 0.2;
        const padY = style === 'gallery' || style === 'curtain' ? 6 : rh * 0.18;
        const x = c * cw + padX;
        const y = r * rh + padY;
        const w = cw - padX * 2;
        const h = rh - padY * 2;

        ctx.fillStyle = winCol;
        if (style === 'arch') {
          ctx.beginPath();
          ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
          ctx.lineTo(x + w, y + h);
          ctx.lineTo(x, y + h);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(x, y, w, h);
        }

        if (((r * 7 + c * 13 + key.length) % 5) === 0) {
          ectx.fillStyle = '#ffcf82';
          ectx.fillRect(x + 2, y + 2, Math.max(2, w - 4), Math.max(2, h - 4));
        }

        // Frame / mullions
        ctx.strokeStyle = trimCol;
        ctx.lineWidth = style === 'gallery' ? 2 : 1.5;
        ctx.strokeRect(x, y, w, h);
        if (style === 'gallery' || style === 'curtain') {
          ctx.beginPath();
          ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
          ctx.moveTo(x, y + h * 0.35); ctx.lineTo(x + w, y + h * 0.35);
          ctx.moveTo(x, y + h * 0.7); ctx.lineTo(x + w, y + h * 0.7);
          ctx.stroke();
        }
        if (shutters) {
          ctx.fillStyle = trimCol;
          ctx.fillRect(x - 4, y, 3, h);
          ctx.fillRect(x + w + 1, y, 3, h);
        }
        if (style === 'balcony') {
          ctx.fillStyle = trimCol;
          ctx.fillRect(x - 2, y + h - 5, w + 4, 5);
          ctx.fillStyle = '#d4d0c8';
          ctx.fillRect(x - 3, y + h, w + 6, 3);
        }
      }
    }
    const maps = deriveFacadeMaps(colC);
    return {
      label,
      map: makeTexture(colC, 1, 1, true),
      emissiveMap: makeTexture(emC, 1, 1, true),
      roughnessMap: maps.roughnessMap,
      bumpMap: maps.bumpMap,
    };
  };

  const result = {
    marina: {
      label: 'Galería de La Marina (Hero)',
      map: makeTexture(marinaColor, 1, 1, true),
      emissiveMap: makeTexture(marinaEmissive, 1, 1, true),
      roughnessMap: marinaMaps.roughnessMap,
      bumpMap: marinaMaps.bumpMap,
    },
    ciudadVieja: {
      label: 'Ciudad Vieja Granito (Hero)',
      map: makeTexture(viejaColor, 1, 1, true),
      emissiveMap: makeTexture(viejaEmissive, 1, 1, true),
      roughnessMap: viejaMaps.roughnessMap,
      bumpMap: viejaMaps.bumpMap,
    },
    ensanche: {
      label: 'Ensanche Piedra (Hero)',
      map: makeTexture(ensancheColor, 1, 1, true),
      emissiveMap: makeTexture(ensancheEmissive, 1, 1, true),
      roughnessMap: ensancheMaps.roughnessMap,
      bumpMap: ensancheMaps.bumpMap,
    },
    modern: {
      label: 'Moderno Atlántico (Hero)',
      map: makeTexture(modernColor, 1, 1, true),
      emissiveMap: makeTexture(modernEmissive, 1, 1, true),
      roughnessMap: modernMaps.roughnessMap,
      bumpMap: modernMaps.bumpMap,
    },
    brick: {
      label: 'Ladrillo Clásico (Hero)',
      map: makeTexture(brickColor, 1, 1, true),
      emissiveMap: makeTexture(brickEmissive, 1, 1, true),
      roughnessMap: brickMaps.roughnessMap,
      bumpMap: brickMaps.bumpMap,
    },
    pastel: {
      label: 'Pastel Costero (Hero)',
      map: makeTexture(pastelColor, 1, 1, true),
      emissiveMap: makeTexture(pastelEmissive, 1, 1, true),
      roughnessMap: pastelMaps.roughnessMap,
      bumpMap: pastelMaps.bumpMap,
    },
    stoneModern: {
      label: 'Piedra Moderna (Hero)',
      map: makeTexture(stoneModernColor, 1, 1, true),
      emissiveMap: makeTexture(stoneModernEmissive, 1, 1, true),
      roughnessMap: stoneModernMaps.roughnessMap,
      bumpMap: stoneModernMaps.bumpMap,
    },
    glassOffice: {
      label: 'Oficina Cristal (Hero)',
      map: makeTexture(glassOfficeColor, 1, 1, true),
      emissiveMap: makeTexture(glassOfficeEmissive, 1, 1, true),
      roughnessMap: glassOfficeMaps.roughnessMap,
      bumpMap: glassOfficeMaps.bumpMap,
    },
    asphalt: makeTexture(asphaltCanvas, 1, 1, true),
    granite: makeTexture(graniteCanvas, 1800, 1800, true),
    sidewalk: makeTexture(graniteCanvas, 0.45, 0.45, true),
    grass: makeTexture(grassCanvas, 0.08, 0.08, true),
    romanGranite: makeTexture(romanGraniteCanvas, 2, 4, true),
    domusSlate: makeTexture(slateCanvas, 6, 3, true),
    roof: makeTexture(roofCanvas, 0.08, 0.08, true),
    sand: makeTexture(sandCanvas, 0.06, 0.06, true),
    parking: makeTexture(parkingCanvas, 0.05, 0.05, true),
    pitch: makeTexture(pitchCanvas, 1, 1, true),
    rosaDosVentos: makeTexture(rosaCanvas, 1, 1, true),
    clockDial: makeTexture(clockCanvas, 1, 1, true),
    plaqueMariaPita: makeTexture(plaqueCanvas, 1, 1, true),
  };

  result.facadeStyleList = [
    { key: 'marina', label: result.marina.label },
    { key: 'ciudadVieja', label: result.ciudadVieja.label },
    { key: 'ensanche', label: result.ensanche.label },
    { key: 'modern', label: result.modern.label },
    { key: 'brick', label: result.brick.label },
    { key: 'pastel', label: result.pastel.label },
    { key: 'stoneModern', label: result.stoneModern.label },
    { key: 'glassOffice', label: result.glassOffice.label },
  ];
  for (const spec of EXTRA_FACADE_SPECS) {
    result[spec[0]] = generateExtraFacade(spec);
    result.facadeStyleList.push({ key: spec[0], label: spec[1] });
  }
  return result;
}
