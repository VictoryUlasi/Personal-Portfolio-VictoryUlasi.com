"""Run after adding project photos: python make_thumbs.py
Cap project images at 2400px and make 800px thumbnails in a thumbs/ folder next to each."""
import pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent / "images" / "project_Images"
FULL, THUMB = 2400, 800

sources = [f for f in list(root.glob("*.webp")) + list(root.glob("*/*.webp")) if f.parent.name != "thumbs"]
for f in sorted(sources):
    im = Image.open(f)
    im.load()
    if max(im.size) > FULL:
        before = f.stat().st_size // 1024
        big = im.copy()
        big.thumbnail((FULL, FULL), Image.LANCZOS)
        big.save(f, "WEBP", quality=82, method=6)
        print(f"capped {f.parent.name}/{f.name}: {im.size} -> {big.size}, {before} KB -> {f.stat().st_size // 1024} KB")
        im = big
    tdir = f.parent / "thumbs"
    tdir.mkdir(exist_ok=True)
    t = im.copy()
    t.thumbnail((THUMB, THUMB), Image.LANCZOS)
    t.save(tdir / f.name, "WEBP", quality=78, method=6)
print("done")
