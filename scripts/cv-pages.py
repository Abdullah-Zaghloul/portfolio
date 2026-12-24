"""Draws the pages of the CV as images for the CV page (src/components/CvPage.astro).

Run it after replacing the PDF in public/:  pip install pymupdf pillow && python scripts/cv-pages.py
"""
from pathlib import Path

import pymupdf
from PIL import Image

root = Path(__file__).resolve().parent.parent
out = root / "src/assets/cv"
out.mkdir(parents=True, exist_ok=True)
for old in out.glob("page-*.webp"):
    old.unlink()
for i, page in enumerate(pymupdf.open(root / "public/CV_Abdullah_Zaghloul_EN.pdf"), 1):
    pix = page.get_pixmap(dpi=220)
    image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    image.save(out / f"page-{i}.webp", quality=88, method=6)
    print(f"page-{i}.webp", image.size)
