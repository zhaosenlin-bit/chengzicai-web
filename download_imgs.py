# -*- coding: utf-8 -*-
import json, os, urllib.request, urllib.parse, time

os.makedirs("assets/images", exist_ok=True)

with open("data/extracted.json", "r", encoding="utf-8") as f:
    data = json.load(f)

UA = "Mozilla/5.0 (LocalLearning)"
seen = set()
saved = 0
errs = 0
for page, info in data.items():
    for i, img in enumerate(info.get("images", [])):
        src = img["src"]
        if src in seen: continue
        seen.add(src)
        ext = ".jpg"
        if ".png" in src.lower(): ext = ".png"
        if ".webp" in src.lower(): ext = ".webp"
        fn = f"assets/images/{page}_{i:02d}{ext}"
        try:
            req = urllib.request.Request(src, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=20) as r:
                with open(fn, "wb") as out:
                    out.write(r.read())
            saved += 1
            print(f"OK {fn}")
        except Exception as e:
            errs += 1
            print(f"ERR {src}: {e}")
print(f"\nsaved={saved} errors={errs}")