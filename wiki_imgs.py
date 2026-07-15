# -*- coding: utf-8 -*-
import os, urllib.request, urllib.parse, json

os.makedirs("assets/planets", exist_ok=True)

# 用 Wikipedia API 获取每颗行星的 lead image
bodies = ["Sun","Mercury_(planet)","Venus","Earth","Moon","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"]

UA = "WikiStars/1.0 (local learning; contact: local)"
for b in bodies:
    api = "https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(b)
    try:
        req = urllib.request.Request(api, headers={"User-Agent": UA, "Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=20) as r:
            j = json.loads(r.read())
        img = j.get("originalimage", {}).get("source") or j.get("thumbnail", {}).get("source")
        title = j.get("title", b)
        extract = j.get("extract", "")
        key = b.split("_")[0].lower()
        if key == "mercury": key = "mercury"
        if key == "earth": key = "earth"
        if key == "moon": key = "moon"
        print(b, "->", key, img[:80] if img else None)
        # 下载
        if img:
            req2 = urllib.request.Request(img, headers={"User-Agent": UA})
            with urllib.request.urlopen(req2, timeout=30) as r2:
                data = r2.read()
            fn = f"assets/planets/{key}_hero.jpg"
            with open(fn, "wb") as f:
                f.write(data)
            print("  -> saved", fn, len(data))
    except Exception as e:
        print("ERR", b, e)