import json
import math
import time
import urllib.request
from pathlib import Path

ORIGIN_LAT = 43.37085
ORIGIN_LON = -8.39590
METERS_PER_DEG_LAT = 111320.0
METERS_PER_DEG_LON = 111320.0 * math.cos(math.radians(ORIGIN_LAT))

MIN_X, MAX_X = -3900.0, 1200.0
MIN_Z, MAX_Z = -2200.0, 2900.0
COLS, ROWS = 36, 36


def unproject(x: float, z: float) -> tuple[float, float]:
    lat = ORIGIN_LAT - (z / METERS_PER_DEG_LAT)
    lon = ORIGIN_LON + (x / METERS_PER_DEG_LON)
    return round(lat, 6), round(lon, 6)


def fetch_batch(coords: list[tuple[float, float]]) -> list[float]:
    locs = "|".join(f"{lat},{lon}" for lat, lon in coords)
    url = f"https://api.opentopodata.org/v1/eudem25m?locations={locs}"
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "CorunaGTA3D/1.0"})
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return [
                    float(r["elevation"]) if r["elevation"] is not None else 0.0
                    for r in data["results"]
                ]
        except Exception as e:
            print(f"  Retry {attempt+1} after error: {e}")
            time.sleep(1.5)
    return [0.0] * len(coords)


def main():
    points = []
    for rz in range(ROWS):
        z = MIN_Z + (rz / (ROWS - 1)) * (MAX_Z - MIN_Z)
        for cx in range(COLS):
            x = MIN_X + (cx / (COLS - 1)) * (MAX_X - MIN_X)
            points.append(unproject(x, z))

    elevations = []
    batch_size = 100
    for i in range(0, len(points), batch_size):
        batch = points[i : i + batch_size]
        vals = fetch_batch(batch)
        elevations.extend(vals)
        print(f"Fetched {min(i + batch_size, len(points))}/{len(points)} DEM points...")
        time.sleep(1.05)  # Respect opentopodata 1 req/sec rate limit

    # Clamp negative/water nulls to 0.0 and round to 2 decimals
    cleaned = [round(max(0.0, v), 2) for v in elevations]

    out_path = Path(__file__).resolve().parent.parent / "data" / "terrain_dem.json"
    payload = {
        "minX": MIN_X,
        "maxX": MAX_X,
        "minZ": MIN_Z,
        "maxZ": MAX_Z,
        "cols": COLS,
        "rows": ROWS,
        "elevations": cleaned,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"))

    print(f"Saved {out_path} ({out_path.stat().st_size / 1024:.1f} KB), max elev: {max(cleaned)} m")


if __name__ == "__main__":
    main()
