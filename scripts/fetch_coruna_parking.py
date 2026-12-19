import json
import math
import urllib.parse
import urllib.request
from pathlib import Path

ORIGIN_LAT = 43.37085
ORIGIN_LON = -8.39590
BBOX = (43.3460, -8.4410, 43.3900, -8.3820)

OVERPASS_URLS = [
    "https://overpass.private.coffee/api/interpreter",
    "https://overpass-api.de/api/interpreter",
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


def main():
    s, w, n, e = BBOX
    query = f"""
    [out:json][timeout:60];
    (
      way["amenity"="parking"]({s},{w},{n},{e});
    );
    out body;
    >;
    out skel qt;
    """
    osm = fetch_overpass(query)
    elements = osm.get("elements", [])
    nodes = {el["id"]: (el["lat"], el["lon"]) for el in elements if el["type"] == "node"}

    parkings = []
    for el in elements:
        if el["type"] != "way":
            continue
        tags = el.get("tags", {})
        ptype = tags.get("parking", "surface")
        if ptype in ("underground", "multi-storey", "sheds"):
            continue
        pts = [project(*nodes[nid]) for nid in el.get("nodes", []) if nid in nodes]
        if len(pts) < 4:
            continue
        parkings.append({
            "name": tags.get("name", ""),
            "surface": tags.get("surface", "asphalt"),
            "pts": pts,
        })

    out_path = Path(__file__).resolve().parent.parent / "data" / "surface_parking.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(parkings, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Saved {len(parkings)} surface parking lots to {out_path} ({out_path.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
