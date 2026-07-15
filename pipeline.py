# -*- coding: utf-8 -*-
"""Final unified pipeline - all paths absolute."""
import os, json, urllib.request, urllib.parse, time
from bs4 import BeautifulSoup
from scrapling.fetchers import Fetcher

ROOT = r"C:\Users\Administrator\Desktop\chengzicai\universe-explorer"
RAW_DIR = os.path.join(ROOT, "data", "raw")
IMG_DIR = os.path.join(ROOT, "assets", "images")
PLANET_DIR = os.path.join(ROOT, "assets", "planets")
os.makedirs(RAW_DIR, exist_ok=True)
os.makedirs(IMG_DIR, exist_ok=True)
os.makedirs(PLANET_DIR, exist_ok=True)

UA = "Mozilla/5.0 (LocalLearning)"

print("=" * 60)
print("[1] Scraping NASA pages ...")
urls = [
    "https://science.nasa.gov/solar-system/planets/",
    "https://science.nasa.gov/solar-system/facts/",
    "https://science.nasa.gov/solar-system/moons/",
    "https://science.nasa.gov/solar-system/asteroids/",
    "https://science.nasa.gov/solar-system/comets/",
    "https://science.nasa.gov/solar-system/meteors-meteorites/",
    "https://science.nasa.gov/solar-system/kuiper-belt/",
    "https://science.nasa.gov/solar-system/oort-cloud/",
    "https://science.nasa.gov/solar-system/stories/",
    "https://science.nasa.gov/solar-system/whats-up-july-2026-skywatching-tips-from-nasa/",
]
for u in urls:
    name = u.rstrip("/").split("/")[-1] or "root"
    out_path = os.path.join(RAW_DIR, name + ".html")
    try:
        p = Fetcher.get(u, stealthy_headers=True)
        with open(out_path, "wb") as f:
            f.write(p.html_content.encode("utf-8"))
        print("  " + str(p.status) + " " + str(len(p.html_content)).rjust(8) + " " + name)
    except Exception as e:
        print("  ERR " + name + ": " + str(e))

print("=" * 60)
print("[2] Extracting ...")
data = {}
for fn in sorted(os.listdir(RAW_DIR)):
    if not fn.endswith(".html"): continue
    p = os.path.join(RAW_DIR, fn)
    with open(p, "r", encoding="utf-8") as f:
        html = f.read()
    soup = BeautifulSoup(html, "lxml")
    title = (soup.title.text.strip() if soup.title else fn).replace(" - NASA Science", "")
    main = soup.select_one("article") or soup.select_one("main") or soup.body
    paras = []
    for q in main.find_all(["p","h2","h3","li"]):
        t = q.get_text(" ", strip=True)
        if t and len(t) > 20:
            paras.append({"tag": q.name, "text": t})
    imgs = []
    for img in main.find_all("img"):
        src = img.get("src") or img.get("data-src")
        alt = img.get("alt","")
        if not src: continue
        if not src.startswith("http"):
            src = "https://science.nasa.gov" + src
        if "science.nasa.gov" in src:
            imgs.append({"src": src, "alt": alt})
    data[fn[:-5]] = {
        "title": title,
        "paragraphs": paras[:200],
        "images": imgs[:30],
        "url": "https://science.nasa.gov/solar-system/" + fn[:-5] + "/",
    }
    print("  " + fn + ": " + str(len(paras)) + " paras, " + str(len(imgs)) + " imgs")
with open(os.path.join(ROOT, "data", "extracted.json"), "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
print("  saved extracted.json")

print("=" * 60)
print("[3] Downloading NASA page images ...")
seen = set(); saved = 0
for page, info in data.items():
    for i, img in enumerate(info.get("images", [])):
        src = img["src"]
        if src in seen: continue
        seen.add(src)
        ext = ".jpg"
        if ".png" in src.lower(): ext = ".png"
        if ".webp" in src.lower(): ext = ".webp"
        out = os.path.join(IMG_DIR, page + "_" + str(i).zfill(2) + ext)
        try:
            req = urllib.request.Request(src, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=20) as r:
                with open(out, "wb") as fp: fp.write(r.read())
            saved += 1
        except Exception as e:
            print("  ERR " + src + ": " + str(e))
print("  saved " + str(saved) + " page images")

print("=" * 60)
print("[4] NASA Image Library: planets ...")
bodies = [
    ("sun","sun our star"),("mercury","mercury planet MESSENGER"),
    ("venus","venus planet Magellan"),("earth","earth planet blue marble"),
    ("mars","mars planet rover"),("jupiter","jupiter planet Juno"),
    ("saturn","saturn planet Cassini rings"),("uranus","uranus planet Voyager"),
    ("neptune","neptune planet Voyager"),("pluto","pluto New Horizons"),
    ("moon","moon lunar surface"),
]
nasa_results = {}
for key, q in bodies:
    api_url = "https://images-api.nasa.gov/search?q=" + urllib.parse.quote(q) + "&media_type=image"
    try:
        req = urllib.request.Request(api_url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            payload = json.loads(r.read())
        items = payload.get("collection", {}).get("items", [])[:5]
        nasa_results[key] = []
        for it in items:
            d = it.get("data", [{}])[0]
            l = it.get("links", [{}])[0]
            nasa_results[key].append({
                "title": d.get("title"),
                "description": (d.get("description") or "")[:200],
                "image": l.get("href"),
                "date": d.get("date_created"),
            })
        time.sleep(0.3)
        print("  " + key + ": " + str(len(items)))
    except Exception as e:
        nasa_results[key] = []
        print("  ERR " + key + ": " + str(e))
with open(os.path.join(ROOT, "data", "planets_nasa.json"), "w", encoding="utf-8") as f:
    json.dump(nasa_results, f, ensure_ascii=False, indent=2)

print("=" * 60)
print("[5] Wikipedia og:image hero ...")
wiki_bodies = ["Sun","Mercury_(planet)","Venus","Earth","Moon","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"]
wiki = {}
for b in wiki_bodies:
    wurl = "https://en.wikipedia.org/wiki/" + b
    try:
        p = Fetcher.get(wurl, stealthy_headers=True)
        og = p.css('meta[property="og:image"]::attr(content)').get()
        title = p.css('meta[property="og:title"]::attr(content)').get()
        desc = p.css('meta[property="og:description"]::attr(content)').get()
        wiki[b] = {"title": title, "image": og, "desc": desc}
        print("  " + b + " -> " + (og[:60] if og else "None"))
    except Exception as e:
        wiki[b] = None
        print("  ERR " + b + ": " + str(e))
with open(os.path.join(ROOT, "data", "wiki_meta.json"), "w", encoding="utf-8") as f:
    json.dump(wiki, f, ensure_ascii=False, indent=2)

for b, info in wiki.items():
    if not info or not info.get("image"): continue
    img_url = info["image"]
    key = b.split("_")[0].lower()
    out = os.path.join(PLANET_DIR, key + "_hero.jpg")
    try:
        req = urllib.request.Request(img_url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            data_b = r.read()
        with open(out, "wb") as f: f.write(data_b)
        print("  saved " + out + " (" + str(len(data_b)) + " bytes)")
    except Exception as e:
        print("  DL ERR " + key + ": " + str(e))

print("=" * 60)
print("DONE.")