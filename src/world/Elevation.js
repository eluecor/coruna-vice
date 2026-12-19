/**
 * Creates a fast bilinear elevation sampler getHeight(x, z) from EU-DEM 25m data.
 */
export function createElevationSampler(demData) {
  if (!demData || !demData.elevations) {
    return () => 0;
  }

  const { minX, maxX, minZ, maxZ, cols, rows, elevations } = demData;
  const spanX = maxX - minX;
  const spanZ = maxZ - minZ;

  return function getHeight(x, z) {
    const u = ((x - minX) / spanX) * (cols - 1);
    const v = ((z - minZ) / spanZ) * (rows - 1);

    const cx = Math.max(0, Math.min(cols - 2, Math.floor(u)));
    const cz = Math.max(0, Math.min(rows - 2, Math.floor(v)));
    const fx = Math.max(0, Math.min(1, u - cx));
    const fz = Math.max(0, Math.min(1, v - cz));

    const h00 = elevations[cz * cols + cx];
    const h10 = elevations[cz * cols + (cx + 1)];
    const h01 = elevations[(cz + 1) * cols + cx];
    const h11 = elevations[(cz + 1) * cols + (cx + 1)];

    const h0 = h00 + (h10 - h00) * fx;
    const h1 = h01 + (h11 - h01) * fx;
    let h = h0 + (h1 - h0) * fz;

    // Normalize EU-DEM urban DSM spike so beaches kiss the sea (~0.45m) while staying dry above max wave (+0.21m)
    h = Math.max(0.45, h - 8.2);
    if (x >= -360 && x <= 560 && z >= 155 && z <= 580) {
      // Smoothly clamp inner Dársena de La Marina / harbor apron toward realistic quay level (~2.2m)
      h = Math.min(h, 2.2);
    }
    return h;
  };
}
