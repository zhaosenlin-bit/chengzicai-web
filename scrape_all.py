# -*- coding: utf-8 -*-
from scrapling.fetchers import Fetcher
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
import os
os.makedirs("data/raw", exist_ok=True)
for u in urls:
    name = u.rstrip("/").split("/")[-1] or "root"
    try:
        p = Fetcher.get(u, stealthy_headers=True)
        path = f"data/raw/{name}.html"
        with open(path, "wb") as f:
            f.write(p.html_content.encode("utf-8"))
        print(f"{p.status} {len(p.html_content):>8} {name}")
    except Exception as e:
        print(f"ERR {name}: {e}")