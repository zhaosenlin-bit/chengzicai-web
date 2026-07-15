# -*- coding: utf-8 -*-
import os, re
PAGES = r"C:\Users\Administrator\Desktop\chengzicai\universe-explorer\pages"
for fn in os.listdir(PAGES):
    if not fn.endswith(".html"): continue
    p = os.path.join(PAGES, fn)
    with open(p, "r", encoding="utf-8") as f:
        html = f.read()
    # 在 pages 目录下，css/ 和 js/ 需要 ../assets 也需要 ../
    # 但 index.html 链接从 nav 的 href=""指向首页 (需要 ../index.html)
    # 现在修复：
    # 1. nav 中的 <a href="index.html|planets.html|...">  -> ../index.html 等
    # 2. <link href="css/style.css"> -> ../css/style.css
    # 3. <img src="assets/..."> -> ../assets/...
    # 4. <script src="../js/app.js"> 已经是 ../js/app.js, 跳过
    new = html
    # nav links
    new = new.replace('href="index.html"', 'href="../index.html"')
    new = new.replace('href="planets.html"', 'href="../planets.html"')
    new = new.replace('href="stories.html"', 'href="../stories.html"')
    new = new.replace('href="gallery.html"', 'href="../gallery.html"')
    new = new.replace('href="sky.html"', 'href="../sky.html"')
    # CSS
    new = new.replace('href="css/style.css"', 'href="../css/style.css"')
    # assets
    new = new.replace('src="assets/', 'src="../assets/')
    # app.js 已经是 ../js/app.js，OK
    if new != html:
        with open(p, "w", encoding="utf-8") as f:
            f.write(new)
        print("fixed", fn)