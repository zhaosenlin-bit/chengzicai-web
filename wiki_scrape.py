# -*- coding: utf-8 -*-
import os, json
from scrapling.fetchers import Fetcher

os.makedirs("assets/planets", exist_ok=True)

bodies = ["Sun","Mercury_(planet)","Venus","Earth","Moon","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"]
results = {}
for b in bodies:
    url = "https://en.wikipedia.org/wiki/" + b
    try:
        p = Fetcher.get(url, stealthy_headers=True)
        # og:image 通常是 <meta property="og:image">
        og = p.css("meta[property=\"og:image\"]::attr(content)").get()
        title = p.css("meta[property=\"og:title\"]::attr(content)").get()
        desc = p.css("meta[property=\"og:description\"]::attr(content)").get()
        print(b, "->", title, og[:80] if og else None)
        results[b] = {"title": title, "image": og, "desc": desc}
    except Exception as e:
        print("ERR", b, e)
        results[b] = None

with open("data/wiki_meta.json", "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)
print("saved wiki_meta.json")