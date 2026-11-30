"""Convert every root-level photo into an optimized WebP and write a manifest."""
import json
import re
from pathlib import Path

import pillow_heif
from PIL import Image, ImageOps

pillow_heif.register_heif_opener()

ROOT = Path(r"E:\tashteb")
MEDIA = ROOT / "public" / "media"
MEDIA.mkdir(parents=True, exist_ok=True)
(ROOT / "data").mkdir(parents=True, exist_ok=True)

EXTS = {".jpg", ".jpeg", ".png", ".heic", ".heif", ".webp", ".gif", ".bmp", ".tif", ".tiff"}
MAX_WIDTH = 2000
QUALITY = 82


def group_for(name: str) -> dict:
    if name.lower().startswith("logo"):
        return {"group": "Brand", "project": "Khrasanti", "kind": "identity"}
    if re.match(r"^\d+\.jpg$", name, re.I):
        return {"group": "Executive Office", "project": "Administrative Office", "kind": "interior"}
    if name.lower().startswith("img_"):
        return {"group": "Valore Mall", "project": "Valore Mall — New Cairo", "kind": "structure"}
    if "2026-04" in name or "2026-08" in name:
        return {"group": "Interior Craft", "project": "Interior Fit-out", "kind": "interior"}
    return {"group": "Archive", "project": "Khrasanti", "kind": "other"}


def slug(name: str) -> str:
    stem = Path(name).stem
    stem = re.sub(r"[^\w\u0600-\u06FF-]+", "-", stem).strip("-").lower()
    return stem or "image"


sources = sorted(
    [p for p in ROOT.iterdir() if p.is_file() and p.suffix.lower() in EXTS],
    key=lambda p: p.name.lower(),
)

manifest = []
for i, src in enumerate(sources, 1):
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        if im.width > MAX_WIDTH:
            h = round(im.height * MAX_WIDTH / im.width)
            im = im.resize((MAX_WIDTH, h), Image.Resampling.LANCZOS)
        name = f"{i:02d}-{slug(src.name)}.webp"
        im.save(MEDIA / name, "WEBP", quality=QUALITY, method=6)
        w, h = im.size

    meta = group_for(src.name)
    manifest.append(
        {
            "id": f"media-{i:02d}",
            "src": f"/media/{name}",
            "original": src.name,
            "width": w,
            "height": h,
            "alt": f"{meta['project']} — {meta['group']} photograph {i:02d}",
            "group": meta["group"],
            "project": meta["project"],
            "kind": meta["kind"],
        }
    )
    print(f"{i:02d} {src.name} -> {name} ({w}x{h})")

(ROOT / "data" / "media.json").write_text(
    json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
)
print("wrote", len(manifest), "images")
