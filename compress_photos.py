"""
Drop your DSLR/phone JPEGs into a folder, run this script, and it outputs
WebP copies sized for the site:
  - images/<section>/thumbs/<name>.webp  (~800px wide, for grids/cards)
  - images/<section>/full/<name>.webp    (~2400px wide, for the lightbox)

<section> is "photography" (default) or "cooking".

Usage:
  python compress_photos.py <input_folder> [photography|cooking]

Examples:
  python compress_photos.py "C:/Users/Victo/Pictures/DSLR/batch1"
  python compress_photos.py "C:/Users/Victo/Pictures/Food" cooking
"""

import sys
from pathlib import Path
from PIL import Image, ImageOps

SUPPORTED = {".jpg", ".jpeg", ".png", ".tiff", ".tif", ".bmp"}
SECTIONS = {"photography", "cooking"}

THUMB_MAX = 800
THUMB_QUALITY = 80

FULL_MAX = 2400
FULL_QUALITY = 85


def resize_and_save(img, max_px, out_path, quality):
    w, h = img.size
    if w > max_px or h > max_px:
        img = img.copy()
        img.thumbnail((max_px, max_px), Image.LANCZOS)
    img.save(out_path, "WEBP", quality=quality)
    kb = out_path.stat().st_size // 1024
    print(f"  -> {out_path.name}  ({kb} KB)")


def process(input_folder, section):
    folder = Path(input_folder)
    if not folder.is_dir():
        print(f"Not a directory: {input_folder}")
        sys.exit(1)

    thumb_out = Path(f"images/{section}/thumbs")
    full_out = Path(f"images/{section}/full")
    thumb_out.mkdir(parents=True, exist_ok=True)
    full_out.mkdir(parents=True, exist_ok=True)

    files = [f for f in sorted(folder.iterdir()) if f.suffix.lower() in SUPPORTED]
    if not files:
        print("No supported image files found.")
        sys.exit(0)

    print(f"Processing {len(files)} file(s) from {folder}\n")

    for f in files:
        print(f"{f.name}")
        with Image.open(f) as img:
            # Phone photos store their rotation in EXIF; bake it in so they aren't sideways
            img = ImageOps.exif_transpose(img).convert("RGB")
            stem = f.stem
            resize_and_save(img, THUMB_MAX, thumb_out / f"{stem}.webp", THUMB_QUALITY)
            resize_and_save(img, FULL_MAX, full_out / f"{stem}.webp", FULL_QUALITY)
        print()

    print("Done.")
    if section == "cooking":
        print("\nUse these in a recipe's photos array, or in plates, in Script/recipes.js:")
    else:
        print("\nAdd these to the photos array in Script/photos.js (and set a category):")
    for f in files:
        stem = f.stem
        print(
            f'  {{ thumb: "images/{section}/thumbs/{stem}.webp", '
            f'full: "images/{section}/full/{stem}.webp", alt: "" }},'
        )


if __name__ == "__main__":
    if len(sys.argv) < 2 or (len(sys.argv) > 2 and sys.argv[2] not in SECTIONS):
        print(__doc__)
        sys.exit(1)
    process(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "photography")
