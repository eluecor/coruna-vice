import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Exact dependency order (no local imports needed once concatenated)
MODULE_ORDER = [
    "src/world/Elevation.js",
    "src/world/Textures.js",
    "src/world/Ocean.js",
    "src/world/Harbor.js",
    "src/world/Terrain.js",
    "src/world/Roads.js",
    "src/world/Buildings.js",
    "src/world/Parking.js",
    "src/landmarks/LandmarkHelpers.js",
    "src/landmarks/Landmarks.js",
    "src/player/ProceduralModels.js",
    "src/player/Controller.js",
    "src/ui/Hud.js",
    "src/ui/Editor.js",
    "src/main.js",
]


def strip_local_and_three_imports(code: str) -> str:
    # Remove import statements (single-line)
    code = re.sub(r"^\s*import\s+.*?;\s*$", "", code, flags=re.MULTILINE)
    # Remove `export ` keywords on declarations
    code = re.sub(r"^\s*export\s+(?=(?:function|const|let|var|class|async)\b)", "", code, flags=re.MULTILINE)
    return code


def main():
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles" / "hud.css").read_text(encoding="utf-8")

    # Load all 5 datasets and embed inline
    data_files = {
        "p1": ROOT / "data" / "phase1_city.json",
        "p2": ROOT / "data" / "phase2_city.json",
        "p3": ROOT / "data" / "phase3_city.json",
        "parkingList": ROOT / "data" / "surface_parking.json",
        "demData": ROOT / "data" / "terrain_dem.json",
    }
    embedded_parts = []
    for key, path in data_files.items():
        raw = path.read_text(encoding="utf-8").strip()
        embedded_parts.append(f'"{key}":{raw}')
    embedded_data_js = "window.__CORUNA_DATA__={" + ",".join(embedded_parts) + "};"

    # Concatenate all JS modules in topological order
    js_chunks = [
        "import * as THREE from 'three';",
        "import { Sky } from 'three/addons/objects/Sky.js';",
        "import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';",
        "import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';",
        "import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';",
        "",
    ]

    for rel in MODULE_ORDER:
        code = (ROOT / rel).read_text(encoding="utf-8")
        cleaned = strip_local_and_three_imports(code)
        if rel == "src/world/Parking.js":
            cleaned = re.sub(r"function\s+pointInPoly\s*\([^)]*\)\s*\{[\s\S]*?\n\}", "", cleaned, count=1)
        if rel == "src/main.js":
            # Replace fetch() calls with embedded inline data
            pattern = r"const\s+\[resp1,\s*resp2,\s*resp3,\s*respPkg,\s*respDem\]\s*=\s*await\s+Promise\.all\(\[[\s\S]*?const\s+\[p1,\s*p2,\s*p3,\s*parkingList,\s*demData\]\s*=\s*await\s+Promise\.all\(\[[\s\S]*?\]\);"
            replacement = "const { p1, p2, p3, parkingList, demData } = window.__CORUNA_DATA__;"
            cleaned, count = re.subn(pattern, replacement, cleaned)
            if count == 0:
                raise RuntimeError("Could not patch fetch() block in src/main.js")
        js_chunks.append(f"// === {rel} ===")
        js_chunks.append(cleaned)
        js_chunks.append("")

    bundle_js = "\n".join(js_chunks)

    # Inject CSS, embedded data, and single module script into index.html
    out_html = index_html.replace(
        '<link rel="stylesheet" href="./styles/hud.css" />',
        f"<style>\n{css}\n</style>",
    )
    out_html = out_html.replace(
        '<script type="module" src="./src/main.js"></script>',
        f"<script>\n{embedded_data_js}\n</script>\n<script type=\"module\">\n{bundle_js}\n</script>",
    )

    out_path = ROOT / "coruna-gta-vi-monolitico.html"
    out_path.write_text(out_html, encoding="utf-8")
    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"Created monolithic app: {out_path} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
