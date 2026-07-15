# -*- coding: utf-8 -*-
import os, re, json
from bs4 import BeautifulSoup

raw_dir = "data/raw"
files = sorted(os.listdir(raw_dir))
out = {}
for fn in files:
    if not fn.endswith(".html"): continue
    with open(os.path.join(raw_dir, fn), "r", encoding="utf-8") as f:
        html = f.read()
    soup = BeautifulSoup(html, "lxml")
    title = soup.title.text.strip() if soup.title else fn
    # 抽取主文段落 (article 或 main)
    main = soup.select_one("article") or soup.select_one("main") or soup.body
    paras = []
    for p in main.find_all(["p", "h2", "h3", "li"]):
        t = p.get_text(" ", strip=True)
        if t and len(t) > 20:
            paras.append({"tag": p.name, "text": t})
    # 抽取图片
    imgs = []
    for img in main.find_all("img"):
        src = img.get("src") or img.get("data-src")
        alt = img.get("alt", "")
        if src and "science.nasa.gov" in (src if src.startswith("http") else "https://science.nasa.gov"+src):
            imgs.append({"src": src if src.startswith("http") else "https://science.nasa.gov"+src, "alt": alt})
    out[fn[:-5]] = {
        "title": title,
        "paragraphs": paras[:200],
        "images": imgs[:30],
        "url": "https://science.nasa.gov/solar-system/" + fn[:-5] + "/",
    }
    print(fn, "-", len(paras), "paras,", len(imgs), "imgs")
with open("data/extracted.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
print("saved extracted.json")