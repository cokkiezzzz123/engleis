from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent
with ZipFile(root / "English6-90min.zip", "w", ZIP_DEFLATED) as archive:
    for name in ("index.html", "style.css", "data.js", "app.js", "LICENSE", "README.md", "pack.py"):
        archive.write(root / name, name)
