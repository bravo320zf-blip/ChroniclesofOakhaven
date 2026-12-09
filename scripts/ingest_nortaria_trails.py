"""Ingest user-generated Nortaria biome trail battlemaps from images/battlemaps/Incoming."""

import argparse
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from PIL import Image

REPO = Path(__file__).resolve().parent.parent
BLUEPRINT_PATH = REPO / "scripts" / "nortaria_world_blueprint.json"
LOG_PATH = REPO / "scripts" / "nortaria_world_log.json"
INCOMING_DIR = REPO / "images" / "battlemaps" / "Incoming"
ALLOWED_EXTS = {".png", ".jpg", ".jpeg", ".webp"}


def normalized_base_stem(filename: str) -> str:
    """Return lowercased stem with chained image extensions stripped (e.g., .png.jpeg)."""
    stem = filename.lower()
    while True:
        suffix = Path(stem).suffix
        if suffix in ALLOWED_EXTS:
            stem = stem[: -len(suffix)]
        else:
            break
    return stem


def main() -> None:
    parser = argparse.ArgumentParser(description="Ingest Nortaria biome trail battlemaps.")
    parser.add_argument("--force", action="store_true", help="Re-process already completed trails if present in Incoming.")
    args = parser.parse_args()

    blueprint = json.loads(BLUEPRINT_PATH.read_text(encoding="utf-8"))
    log_data = json.loads(LOG_PATH.read_text(encoding="utf-8"))

    trails = blueprint.get("biomeTrailMaps", [])
    completed_list = list(log_data.get("completedTrails", []))
    completed_set = set(completed_list)

    incoming_files = {}
    if INCOMING_DIR.exists():
        for f in sorted(INCOMING_DIR.iterdir()):
            if not f.is_file():
                continue
            ext = f.suffix.lower()
            if ext not in ALLOWED_EXTS:
                continue
            base = normalized_base_stem(f.name)
            incoming_files[base] = f

    ingested_ids = []
    for trail in trails:
        tid = trail["id"]
        short_id = tid[len("trail_") :] if tid.startswith("trail_") else tid
        if tid in completed_set and not args.force:
            continue
        src = incoming_files.get(tid.lower()) or incoming_files.get(short_id.lower())
        if not src:
            continue

        with Image.open(src) as im:
            w, h = im.size
            ratio = w / float(h)
            if not (1.45 <= ratio <= 1.55):
                raise ValueError(f"{src.name} has non-3:2 aspect ratio {w}x{h} ({ratio:.3f})")
            rgb = im.convert("RGB")
            resized = rgb.resize((1200, 800), Image.Resampling.LANCZOS)

        out_path = REPO / trail["imgPath"]
        out_path.parent.mkdir(parents=True, exist_ok=True)
        resized.save(out_path, format="JPEG", quality=88, optimize=True, progressive=True)

        if tid not in completed_set:
            completed_list.append(tid)
            completed_set.add(tid)
        ingested_ids.append(tid)

    counts = log_data.setdefault("counts", {})
    counts["totalTrails"] = len(trails)
    counts["completedTrails"] = len(completed_list)
    log_data["completedTrails"] = completed_list
    log_data["incomingBattlemapsDir"] = "images/battlemaps/Incoming"

    if ingested_ids:
        history = log_data.setdefault("history", [])
        history.append({
            "timestamp": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "action": "ingest_trails",
            "addedCount": len(ingested_ids),
            "addedIds": ingested_ids,
            "totalCompletedTrails": len(completed_list),
        })

    LOG_PATH.write_text(json.dumps(log_data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(json.dumps({
        "ingestedCount": len(ingested_ids),
        "ingestedIds": ingested_ids,
        "completedTrails": len(completed_list),
        "totalTrails": len(trails),
        "remainingTrails": len(trails) - len(completed_list),
    }, indent=2))

    # Rebuild persistent Nortaria world graph so newly ingested art goes live immediately
    builder = REPO / "scripts" / "build_nortaria_world_graph.py"
    if builder.exists():
        subprocess.run([sys.executable, str(builder)], check=True)


if __name__ == "__main__":
    main()
