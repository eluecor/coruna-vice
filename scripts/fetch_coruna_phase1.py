import json
import math
import urllib.parse
import urllib.request
from pathlib import Path

# Origin: Plaza de María Pita, A Coruña
ORIGIN_LAT = 43.37085
ORIGIN_LON = -8.39590

# Phase 1 Bounding Box:
# Covers Ciudad Vieja, Castillo de San Antón, La Marina, Pescadería,
# Ensanche (Juan Flórez / Plaza de Lugo / Pontevedra), Orzán, and Riazor (Estadio + Playa)
BBOX = (43.3595, -8.4195, 43.3765, -8.3865)  # south, west, north, east

OVERPASS_URLS = [
    "https://overpass.private.coffee/api/interpreter",
    "https://overpass-api.de/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

METERS_PER_DEG_LAT = 111320.0
METERS_PER_DEG_LON = 111320.0 * math.cos(math.radians(ORIGIN_LAT))


def project(lat: float, lon: float) -> list[float]:
    """Project (lat, lon) to local metric (x, z) where +x=East, +z=South."""
    x = (lon - ORIGIN_LON) * METERS_PER_DEG_LON
    z = -(lat - ORIGIN_LAT) * METERS_PER_DEG_LAT
    return [round(x, 2), round(z, 2)]


def fetch_overpass(query: str) -> dict:
    data = urllib.parse.urlencode({"data": query}).encode("utf-8")
    last_err = None
    for url in OVERPASS_URLS:
        try:
            print(f"Querying {url}...")
            req = urllib.request.Request(
                url,
                data=data,
                headers={"User-Agent": "CorunaGTA3D/1.0", "Accept": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=60) as resp:
                raw = resp.read().decode("utf-8")
                return json.loads(raw)
        except Exception as e:
            print(f"  Failed ({url}): {e}")
            last_err = e
    raise RuntimeError(f"All Overpass endpoints failed: {last_err}")


def classify_barrio(x: float, z: float) -> str:
    """Approximate barrio classification in local meters relative to María Pita (0,0)."""
    # Castillo de San Antón
    if x > 450 and z > 180:
        return "san-anton"
    # Ciudad Vieja (east of María Pita / north of harbor)
    if x > -80 and z < 280 and x < 620:
        if z < -180 and x < 120:
            return "orzan"
        return "ciudad-vieja"
    # La Marina / Pescadería (west of María Pita, north of harbor, east of Plaza Pontevedra)
    if -650 <= x <= -80 and -250 <= z <= 350:
        return "pescaderia"
    # Riazor / Orzán coastal strip
    if x < -650 and z < 550:
        return "riazor"
    if z < -200 and x < -80:
        return "orzan"
    # Ensanche (south of Pescadería)
    return "ensanche"


def estimate_levels(tags: dict, barrio: str) -> int:
    if "building:levels" in tags:
        try:
            val = float(str(tags["building:levels"]).split(";")[0].replace(",", "."))
            if 1 <= val <= 35:
                return max(1, round(val))
        except ValueError:
            pass
    if "height" in tags:
        try:
            h_str = str(tags["height"]).lower().replace("m", "").strip()
            h = float(h_str.split(";")[0])
            if 2 <= h <= 120:
                return max(1, round(h / 3.2))
        except ValueError:
            pass

    btype = tags.get("building", "yes")
    if btype in ("church", "cathedral", "chapel"):
        return 5
    if btype in ("kiosk", "pavilion", "roof", "shed"):
        return 1
    if barrio == "ciudad-vieja":
        return 4
    if barrio == "pescaderia":
        return 5
    if barrio == "ensanche":
        return 7
    if barrio == "riazor":
        return 6
    return 5


def main():
    s, w, n, e = BBOX
    query = f"""
    [out:json][timeout:60];
    (
      way["building"]({s},{w},{n},{e});
      way["highway"~"^(primary|secondary|tertiary|residential|pedestrian|living_street|unclassified|service|footway)$"]({s},{w},{n},{e});
      way["natural"~"^(beach|coastline|water|park)$"]({s},{w},{n},{e});
      way["leisure"~"^(park|garden|stadium|pitch)$"]({s},{w},{n},{e});
      way["landuse"~"^(grass|recreation_ground|plaza)$"]({s},{w},{n},{e});
      way["place"="square"]({s},{w},{n},{e});
      way["man_made"~"^(pier|breakwater|groyne)$"]({s},{w},{n},{e});
    );
    out body;
    >;
    out skel qt;
    """

    osm = fetch_overpass(query)
    elements = osm.get("elements", [])
    print(f"Downloaded {len(elements)} OSM elements.")

    nodes = {}
    for el in elements:
        if el["type"] == "node":
            nodes[el["id"]] = (el["lat"], el["lon"])

    roads = []
    buildings = []
    parks = []
    beaches = []
    piers = []

    for el in elements:
        if el["type"] != "way":
            continue
        tags = el.get("tags", {})
        nds = el.get("nodes", [])
        pts = []
        for nid in nds:
            if nid in nodes:
                pts.append(project(*nodes[nid]))
        if len(pts) < 2:
            continue

        if "highway" in tags:
            hw = tags["highway"]
            # Skip tiny unnamed footways to keep road mesh clean, keep major pedestrian plazas/streets
            if hw == "footway" and not tags.get("name"):
                continue
            roads.append({
                "type": hw,
                "name": tags.get("name", ""),
                "pts": pts,
            })
        elif "building" in tags:
            if len(pts) < 4:
                continue
            # Compute centroid
            cx = sum(p[0] for p in pts[:-1]) / max(1, len(pts) - 1)
            cz = sum(p[1] for p in pts[:-1]) / max(1, len(pts) - 1)
            barrio = classify_barrio(cx, cz)
            levels = estimate_levels(tags, barrio)
            buildings.append({
                "pts": pts,
                "levels": levels,
                "barrio": barrio,
                "type": tags.get("building", "yes"),
                "name": tags.get("name", ""),
            })
        elif tags.get("natural") == "beach":
            beaches.append({"name": tags.get("name", "Playa"), "pts": pts})
        elif tags.get("man_made") in ("pier", "breakwater", "groyne"):
            piers.append({"name": tags.get("name", ""), "pts": pts})
        elif (
            tags.get("leisure") in ("park", "garden")
            or tags.get("landuse") in ("grass", "recreation_ground")
            or tags.get("place") == "square"
        ):
            parks.append({
                "name": tags.get("name", ""),
                "kind": tags.get("place") or tags.get("leisure") or tags.get("landuse"),
                "pts": pts,
            })

    out_dir = Path(__file__).resolve().parent.parent / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / "phase1_city.json"

    payload = {
        "meta": {
            "city": "A Coruña",
            "phase": 1,
            "origin": {"lat": ORIGIN_LAT, "lon": ORIGIN_LON, "name": "Plaza de María Pita"},
            "counts": {
                "roads": len(roads),
                "buildings": len(buildings),
                "parks": len(parks),
                "beaches": len(beaches),
                "piers": len(piers),
            },
        },
        "roads": roads,
        "buildings": buildings,
        "parks": parks,
        "beaches": beaches,
        "piers": piers,
    }

    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))

    print(f"Saved {out_path} ({out_path.stat().st_size / 1024:.1f} KB)")
    print("Counts:", payload["meta"]["counts"])


if __name__ == "__main__":
    main()
