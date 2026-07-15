# -*- coding: utf-8 -*-
import json, os, urllib.request, urllib.parse, time

os.makedirs("assets/planets", exist_ok=True)

bodies = [
    ("sun", "sun our star"),
    ("mercury", "mercury planet"),
    ("venus", "venus planet"),
    ("earth", "earth planet"),
    ("mars", "mars planet"),
    ("jupiter", "jupiter planet"),
    ("saturn", "saturn planet"),
    ("uranus", "uranus planet"),
    ("neptune", "neptune planet"),
    ("pluto", "pluto dwarf planet"),
    ("moon", "earth moon"),
]

UA = "Mozilla/5.0"
results = {}
for key, q in bodies:
    url = "https://images-api.nasa.gov/search?q=" + urllib.parse.quote(q) + "&media_type=image"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            payload = json.loads(r.read())
        items = payload.get("collection", {}).get("items", [])[:5]
        results[key] = []
        for it in items:
            d = it.get("data", [{}])[0]
            l = it.get("links", [{}])[0]
            results[key].append({
                "title": d.get("title"),
                "description": (d.get("description") or "")[:300],
                "nasa_id": d.get("nasa_id"),
                "image": l.get("href"),
                "date": d.get("date_created"),
            })
        print(key, "-", len(items), "images")
    except Exception as e:
        print("ERR", key, e)
        results[key] = []
    time.sleep(0.3)

with open("data/planets_nasa.json", "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

# 下载每个天体前 3 张图
saved = 0
for key, imgs in results.items():
    for i, img in enumerate(imgs[:3]):
        if not img.get("image"): continue
        ext = ".jpg"
        url = img["image"]
        if "thumb" in url:
            # NASA API 返回的 thumb 通常带 ~thumb 后缀，去掉可拿到原图
            url = url.replace("~thumb", "~orig")
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
            # 探测真实扩展名
            if data[:2] == b"\xff\xd8": ext = ".jpg"
            elif data[:8] == b"\x89PNG\r\n\x1a\n": ext = ".png"
            elif data[:4] == b"RIFF": ext = ".webp"
            fn = f"assets/planets/{key}_{i}{ext}"
            with open(fn, "wb") as f:
                f.write(data)
            saved += 1
            print("OK", fn)
        except Exception as e:
            print("DL ERR", key, i, e)
print("saved planets:", saved)