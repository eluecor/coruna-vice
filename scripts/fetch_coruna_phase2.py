import json
import math
import urllib.parse
import urllib.request
from pathlib import Path

# Same origin as Phase 1: Plaza de María Pita, A Coruña
ORIGIN_LAT = 43.37085
ORIGIN_LON = -8.39590

# Phase 2 Bounding Box: North Peninsula
# Monte Alto, Zalaeta, Adormideras, San Amaro, Aquarium Finisterrae, Torre de Hércules, Punta Herminia
BBOX = (43.3755, -8.4195, 43.3900, -8.3820)  # south, west, north, east

OVERPASS_URLS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

METERS_PER_DEG_LAT = 111320.0
METERS_PER_DEG_LON = 111320.0 * math.cos(math.radians(ORIGIN_LAT))


def project(lat: float, lon: float) -> list[float]:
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
                return json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            print(f"  Failed ({url}): {e}")
            last_err = e
    raise RuntimeError(f"All Overpass endpoints failed: {last_err}")


def classify_barrio_p2(x: float, z: float) -> str:
    if z < -1150:
        return "torre-hercules"
    if x > 180 and z < -450:
        return "adormideras"
    return "monte-alto"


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
    if barrio == "adormideras":
        return 6
    if barrio == "monte-alto":
        return 5
    return 3


def main():
    s, w, n, e = BBOX
    query = f"""
    [out:json][timeout:60];
    (
      way["building"]({s},{w},{n},{e});
      way["highway"~"^(primary|secondary|tertiary|residential|pedestrian|living_street|unclassified|service|footway)$"]({s},{w},{n},{e});
      way["natural"~"^(beach|park)$"]({s},{w},{n},{e});
      way["leisure"~"^(park|garden|stadium|pitch)$"]({s},{w},{n},{e});
      way["landuse"~"^(grass|recreation_ground|plaza)$"]({s},{w},{n},{e});
      way["place"="square"]({s},{w},{n},{e});
      way["man_made"~"^(pier|breakwater|groyne|lighthouse)$"]({s},{w},{n},{e});
    );
    out body;
    >;
    out skel qt;
    """

    osm = fetch_overpass(query)
    elements = osm.get("elements", [])
    print(f"Downloaded {len(elements)} OSM elements for Phase 2.")

    nodes = {el["id"]: (el["lat"], el["lon"]) for el in elements if el["type"] == "node"}

    roads, buildings, parks, beaches, piers = [], [], [], [], []

    for el in elements:
        if el["type"] != "way":
            continue
        tags = el.get("tags", {})
        pts = [project(*nodes[nid]) for nid in el.get("nodes", []) if nid in nodes]
        if len(pts) < 2:
            continue

        if "highway" in tags:
            hw = tags["highway"]
            if hw == "footway" and not tags.get("name"):
                continue
            roads.append({"type": hw, "name": tags.get("name", ""), "pts": pts})
        elif "building" in tags:
            if len(pts) < 4:
                continue
            cx = sum(p[0] for p in pts[:-1]) / max(1, len(pts) - 1)
            cz = sum(p[1] for p in pts[:-1]) / max(1, len(pts) - 1)
            barrio = classify_barrio_p2(cx, cz)
            buildings.append({
                "pts": pts,
                "levels": estimate_levels(tags, barrio),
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

    out_path = Path(__file__).resolve().parent.parent / "data" / "phase2_city.json"
    payload = {
        "meta": {
            "city": "A Coruña",
            "phase": 2,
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
