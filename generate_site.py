# -*- coding: utf-8 -*-
"""Generate static site from extracted.json + assets."""
import os, json, shutil

ROOT = r"C:\Users\Administrator\Desktop\chengzicai\universe-explorer"

with open(os.path.join(ROOT, "data", "extracted.json"), "r", encoding="utf-8") as f:
    extracted = json.load(f)
with open(os.path.join(ROOT, "data", "planets_nasa.json"), "r", encoding="utf-8") as f:
    nasa = json.load(f)
with open(os.path.join(ROOT, "data", "wiki_meta.json"), "r", encoding="utf-8") as f:
    wiki = json.load(f)

# 11 个天体（key, name_zh, name_en, type, summary, facts）
bodies = [
    {"key":"sun","zh":"太阳","en":"The Sun","type":"恒星 / Star",
     "summary":"我们的恒星 — 太阳系绝对中心，占据系统 99.86% 质量。表面约 5500 °C，核心可达 1500 万 °C，每秒将 6 亿吨氢聚变成氦。",
     "facts":[("直径","1,392,700 km"),("质量","1.989×10^30 kg"),("表面温度","~5,500 °C"),("核心温度","~1500 万 °C"),("年龄","~46 亿年"),("距地","1 AU")],
     "color":"#ffb347","radius":36,"orbit":0,"speed":0},
    {"key":"mercury","zh":"水星","en":"Mercury","type":"类地行星",
     "summary":"离太阳最近、最小的行星。一个水星日等于 176 个地球日，昼夜温差超过 600 °C。表面布满陨石坑，几乎没有大气。",
     "facts":[("直径","4,879 km"),("公转周期","88 天"),("自转周期","59 天"),("表面温度","-173 ~ 427 °C"),("卫星数","0"),("距日","0.39 AU")],
     "color":"#b5a18d","radius":8,"orbit":80,"speed":4.1},
    {"key":"venus","zh":"金星","en":"Venus","type":"类地行星",
     "summary":"太阳系最热的行星，浓密 CO2 大气产生极端温室效应，地表温度足以熔化铅。它是夜空中最亮的天体之一。",
     "facts":[("直径","12,104 km"),("公转周期","225 天"),("自转周期","243 天 (逆向)"),("表面温度","~462 °C"),("大气","96% CO2"),("距日","0.72 AU")],
     "color":"#e8c382","radius":12,"orbit":120,"speed":1.6},
    {"key":"earth","zh":"地球","en":"Earth","type":"类地行星",
     "summary":"我们唯一的家园 — 表面 71% 被液态水覆盖，拥有富氧大气和板块构造。是目前已知唯一孕育生命的天体。",
     "facts":[("直径","12,742 km"),("公转周期","365.25 天"),("自转周期","24 小时"),("卫星数","1 (月球)"),("大气","78% N2, 21% O2"),("距日","1.00 AU")],
     "color":"#4a90e2","radius":13,"orbit":170,"speed":1.0},
    {"key":"moon","zh":"月球","en":"The Moon","type":"卫星",
     "summary":"地球唯一的天然卫星，约 46 亿年前由忒伊亚撞击地球碎片聚合而成。月球稳定了地球自转轴，让生命得以繁荣。",
     "facts":[("直径","3,474 km"),("公转周期","27.3 天"),("距地","384,400 km"),("重力","1.62 m/s² (1/6 g)"),("月相","29.5 天循环"),("人类登月","1969-1972")],
     "color":"#cfcfcf","radius":5,"orbit":30,"speed":13.4},
    {"key":"mars","zh":"火星","en":"Mars","type":"类地行星",
     "summary":"红色行星 — 表面富含氧化铁。拥有太阳系最大的火山 (奥林帕斯山) 和最深峡谷。多个探测器正在搜寻古代生命痕迹。",
     "facts":[("直径","6,779 km"),("公转周期","687 天"),("自转周期","24.6 小时"),("表面温度","-63 °C (平均)"),("卫星数","2 (火卫一/二)"),("距日","1.52 AU")],
     "color":"#c1502e","radius":10,"orbit":220,"speed":0.53},
    {"key":"jupiter","zh":"木星","en":"Jupiter","type":"气态巨行星",
     "summary":"太阳系最大行星 — 质量是其他所有行星总和的 2.5 倍。大红斑是一场已持续 350+ 年的巨型风暴。",
     "facts":[("直径","139,820 km"),("公转周期","11.86 年"),("自转周期","9.9 小时"),("卫星数","95+"),("主要成分","H2, He"),("距日","5.20 AU")],
     "color":"#d4a574","radius":28,"orbit":290,"speed":0.084},
    {"key":"saturn","zh":"土星","en":"Saturn","type":"气态巨行星",
     "summary":"以壮观的环系闻名，环由无数冰块和岩石碎屑组成。密度低于水 — 理论上它能浮在水上。",
     "facts":[("直径","116,460 km"),("公转周期","29.46 年"),("自转周期","10.7 小时"),("卫星数","146+ (含泰坦)"),("环系直径","~282,000 km"),("距日","9.58 AU")],
     "color":"#e8d29c","radius":24,"orbit":360,"speed":0.034},
    {"key":"uranus","zh":"天王星","en":"Uranus","type":"冰巨行星",
     "summary":"侧躺着自转的行星 — 自转轴倾角 98°。大气富含甲烷，呈蓝绿色。是太阳系最冷的行星之一。",
     "facts":[("直径","50,724 km"),("公转周期","84 年"),("自转周期","17.2 小时 (逆向)"),("卫星数","27"),("大气","H2, He, CH4"),("距日","19.18 AU")],
     "color":"#9fd6e2","radius":16,"orbit":430,"speed":0.012},
    {"key":"neptune","zh":"海王星","en":"Neptune","type":"冰巨行星",
     "summary":"太阳系最远的行星 — 拥有最强的风（达 2,100 km/h）。深蓝色由大气甲烷吸收红光所致。",
     "facts":[("直径","49,244 km"),("公转周期","164.8 年"),("自转周期","16.1 小时"),("卫星数","14"),("大气","H2, He, CH4"),("距日","30.07 AU")],
     "color":"#4060c8","radius":15,"orbit":500,"speed":0.006},
    {"key":"pluto","zh":"冥王星","en":"Pluto","type":"矮行星",
     "summary":"2006 年被重新分类为矮行星。拥有由氮冰构成的爱心形 Tombaugh Regio。新视野号 2015 年首次飞掠。",
     "facts":[("直径","2,376 km"),("公转周期","248 年"),("卫星数","5 (含 Charon)"),("表面温度","-229 °C"),("距日","39.48 AU"),("发现年份","1930")],
     "color":"#a89484","radius":6,"orbit":570,"speed":0.004},
]

# Stories 列表
stories = []
stories_page = extracted.get("stories", {})
for i, p in enumerate(stories_page.get("paragraphs", [])[:6]):
    if p.get("tag") in ("p","h2","h3") and len(p.get("text",""))>40:
        stories.append(p["text"][:300])
if len(stories) < 3:
    stories.extend([
        "1977 年，旅行者 1 号从地球启程，携带「金唱片」飞向星际空间。如今它已离开日光层，是距地球最远的人造物。",
        "2015 年，新视野号飞掠冥王星，用一台钢琴大小的探测器拍下了这颗矮行星的第一张清晰肖像。",
        "卡西尼号在土星轨道服役 13 年，2017 年按计划坠入土星大气，避免污染可能存在生命的卫星。",
        "詹姆斯·韦伯太空望远镜正在用红外眼观测宇宙黎明 — 看到 130 亿年前的星系。",
    ])

# What's up
whats_up = extracted.get("whats-up-july-2026-skywatching-tips-from-nasa", {})

# ============== 写 CSS ==============
CSS = r"""
:root {
  --bg: #050816;
  --bg-soft: #0a1126;
  --ink: #e6ecff;
  --ink-dim: #8c9bbf;
  --accent: #ffd166;
  --accent-2: #6ea8ff;
  --line: rgba(150, 180, 255, 0.15);
  --card: rgba(255, 255, 255, 0.04);
  --card-hover: rgba(255, 255, 255, 0.08);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--bg); color: var(--ink); font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; line-height: 1.7; overflow-x: hidden; }
a { color: var(--accent-2); text-decoration: none; }
a:hover { color: var(--accent); }
img { max-width: 100%; display: block; }
.starfield { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.starfield::before, .starfield::after {
  content: ""; position: absolute; inset: 0;
  background-image:
    radial-gradient(1px 1px at 25% 18%, #fff 99%, transparent),
    radial-gradient(1px 1px at 78% 36%, #fff 99%, transparent),
    radial-gradient(1.5px 1.5px at 50% 70%, #fff 99%, transparent),
    radial-gradient(1px 1px at 12% 80%, #fff 99%, transparent),
    radial-gradient(2px 2px at 88% 88%, #ffd 99%, transparent),
    radial-gradient(1px 1px at 33% 50%, #fff 99%, transparent),
    radial-gradient(1px 1px at 65% 22%, #fff 99%, transparent),
    radial-gradient(1.5px 1.5px at 92% 64%, #fff 99%, transparent);
  background-size: 100% 100%;
  animation: twinkle 6s infinite alternate;
}
.starfield::after { animation-delay: 3s; opacity: 0.6; }
@keyframes twinkle { from { opacity: 0.4; } to { opacity: 1; } }

.container { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; padding: 0 24px; }

/* nav */
.nav { position: sticky; top: 0; z-index: 10; backdrop-filter: blur(12px); background: rgba(5,8,22,0.7); border-bottom: 1px solid var(--line); padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
.nav .brand { font-size: 20px; font-weight: 700; letter-spacing: 1px; }
.nav .brand .dot { color: var(--accent); }
.nav ul { list-style: none; display: flex; gap: 18px; flex-wrap: wrap; font-size: 14px; }
.nav a { color: var(--ink-dim); }
.nav a:hover, .nav a.active { color: var(--accent); }

/* hero */
.hero { padding: 80px 24px 40px; text-align: center; position: relative; }
.hero h1 { font-size: clamp(40px, 7vw, 80px); font-weight: 800; letter-spacing: -1px; background: linear-gradient(120deg, #fff, #ffd166, #6ea8ff); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero p { max-width: 720px; margin: 20px auto; color: var(--ink-dim); font-size: 18px; }
.hero .credit { margin-top: 32px; font-size: 12px; color: var(--ink-dim); opacity: 0.7; }

/* solar system canvas */
.solar-system { position: relative; width: 100%; max-width: 1100px; margin: 60px auto; aspect-ratio: 1; max-height: 80vh; }
.solar-system .orbit { position: absolute; top: 50%; left: 50%; border: 1px dashed var(--line); border-radius: 50%; transform: translate(-50%,-50%); }
.solar-system .sun { position: absolute; top: 50%; left: 50%; width: 72px; height: 72px; background: radial-gradient(circle, #ffd166 30%, #ff6b35 70%, #c1502e); border-radius: 50%; transform: translate(-50%,-50%); box-shadow: 0 0 60px #ffb347, 0 0 120px #ff6b35; }
.solar-system .planet { position: absolute; top: 50%; left: 50%; border-radius: 50%; cursor: pointer; transition: transform .2s; }
.solar-system .planet:hover { transform: translate(-50%,-50%) scale(1.4); z-index: 5; }
.solar-system .planet .label { position: absolute; top: 100%; left: 50%; transform: translate(-50%, 8px); font-size: 11px; color: var(--ink-dim); white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .2s; background: rgba(5,8,22,0.7); padding: 2px 6px; border-radius: 4px; }
.solar-system .planet:hover .label { opacity: 1; }
@keyframes orbit-rotate { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
.solar-system .orbit-host { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); animation: orbit-rotate var(--dur, 30s) linear infinite; }
.solar-system .planet-ball { width: var(--size, 16px); height: var(--size, 16px); border-radius: 50%; background: var(--c); box-shadow: inset -4px -4px 8px rgba(0,0,0,0.4); transform: translateX(var(--r)); }

/* grid cards */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin: 40px 0; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; transition: all .3s; cursor: pointer; }
.card:hover { background: var(--card-hover); transform: translateY(-4px); border-color: var(--accent-2); }
.card .thumb { aspect-ratio: 16/10; overflow: hidden; background: #000; }
.card .thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.card:hover .thumb img { transform: scale(1.08); }
.card .body { padding: 16px 18px 20px; }
.card .body h3 { font-size: 20px; margin-bottom: 4px; }
.card .body .type { font-size: 12px; color: var(--accent); letter-spacing: 1px; text-transform: uppercase; }
.card .body p { color: var(--ink-dim); font-size: 14px; margin-top: 8px; }

/* sections */
.section { padding: 60px 0; }
.section h2 { font-size: 32px; margin-bottom: 20px; display: flex; align-items: center; gap: 12px; }
.section h2::before { content: ""; width: 4px; height: 28px; background: linear-gradient(180deg, var(--accent), var(--accent-2)); border-radius: 2px; }
.section p { color: var(--ink-dim); }

/* story carousel */
.carousel { position: relative; overflow: hidden; padding: 30px 0; }
.carousel-track { display: flex; gap: 24px; transition: transform .5s; }
.story { flex: 0 0 360px; padding: 30px; background: var(--card); border: 1px solid var(--line); border-radius: 16px; }
.story h4 { color: var(--accent); font-size: 14px; letter-spacing: 2px; margin-bottom: 12px; }
.story p { color: var(--ink-dim); }
.carousel-nav { display: flex; gap: 8px; margin-top: 16px; justify-content: center; }
.carousel-nav button { background: var(--card); border: 1px solid var(--line); color: var(--ink); width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 16px; }
.carousel-nav button:hover { background: var(--accent); color: #000; }

/* gallery */
.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; margin: 24px 0; }
.gallery img { aspect-ratio: 4/3; object-fit: cover; border-radius: 8px; cursor: zoom-in; transition: transform .3s; }
.gallery img:hover { transform: scale(1.04); }

/* lightbox */
.lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 100; display: none; align-items: center; justify-content: center; padding: 30px; }
.lightbox.open { display: flex; }
.lightbox img { max-width: 100%; max-height: 100%; object-fit: contain; }
.lightbox .close { position: absolute; top: 20px; right: 20px; background: var(--card); border: 1px solid var(--line); color: var(--ink); width: 44px; height: 44px; border-radius: 50%; font-size: 20px; cursor: pointer; }

/* detail page */
.detail-hero { position: relative; height: 60vh; min-height: 360px; overflow: hidden; }
.detail-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(0.5); }
.detail-hero .container { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 40px; }
.detail-hero h1 { font-size: clamp(40px, 6vw, 72px); }
.detail-hero .type { color: var(--accent); letter-spacing: 4px; text-transform: uppercase; }
.fact-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; margin: 24px 0; }
.fact { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.fact .k { font-size: 12px; color: var(--ink-dim); letter-spacing: 1px; }
.fact .v { font-size: 18px; color: var(--ink); margin-top: 4px; font-weight: 600; }
.story-block { background: var(--card); border-left: 3px solid var(--accent); padding: 16px 20px; margin: 12px 0; border-radius: 0 8px 8px 0; color: var(--ink-dim); }
.footer { text-align: center; padding: 60px 24px 40px; color: var(--ink-dim); border-top: 1px solid var(--line); margin-top: 80px; font-size: 13px; }
.footer a { color: var(--ink-dim); }
@media (max-width: 720px) { .nav ul { gap: 12px; font-size: 13px; } .hero { padding-top: 40px; } .solar-system { max-height: 60vh; } }
"""
with open(os.path.join(ROOT, "css", "style.css"), "w", encoding="utf-8") as f:
    f.write(CSS)

# ============== 写 JS ==============
JS = r"""
// generate planet orbits dynamically
(function buildSolarSystem() {
  const planets = [
    {n:"Mercury",r:80,s:8,c:"#b5a18d",d:8,url:"mercury.html"},
    {n:"Venus",r:120,s:12,c:"#e8c382",d:14,url:"venus.html"},
    {n:"Earth",r:170,s:13,c:"#4a90e2",d:20,url:"earth.html"},
    {n:"Mars",r:220,s:10,c:"#c1502e",d:30,url:"mars.html"},
    {n:"Jupiter",r:290,s:28,c:"#d4a574",d:60,url:"jupiter.html"},
    {n:"Saturn",r:360,s:24,c:"#e8d29c",d:90,url:"saturn.html"},
    {n:"Uranus",r:430,s:16,c:"#9fd6e2",d:130,url:"uranus.html"},
    {n:"Neptune",r:500,s:15,c:"#4060c8",d:180,url:"neptune.html"},
  ];
  const ss = document.getElementById("solar-system");
  if (!ss) return;
  planets.forEach(p => {
    const orb = document.createElement("div");
    orb.className = "orbit";
    orb.style.width = orb.style.height = (p.r * 2) + "px";
    ss.appendChild(orb);
    const host = document.createElement("a");
    host.className = "orbit-host";
    host.href = p.url;
    host.style.setProperty("--dur", p.d + "s");
    const ball = document.createElement("div");
    ball.className = "planet-ball";
    ball.style.setProperty("--r", p.r + "px");
    ball.style.setProperty("--c", p.c);
    ball.style.setProperty("--size", p.s + "px");
    ball.innerHTML = `<span class="label">${p.n}</span>`;
    host.appendChild(ball);
    ss.appendChild(host);
  });
})();

// story carousel
(function carousel() {
  const track = document.getElementById("carousel-track");
  if (!track) return;
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  let offset = 0;
  function step(dir) {
    const w = track.parentElement.clientWidth;
    const total = track.scrollWidth;
    offset += dir * (w - 80);
    offset = Math.max(w - total, Math.min(0, offset));
    track.style.transform = "translateX(" + offset + "px)";
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
})();

// gallery lightbox
(function lightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.querySelector(".close").onclick = () => lb.classList.remove("open");
  lb.onclick = (e) => { if (e.target === lb) lb.classList.remove("open"); };
  document.querySelectorAll(".gallery img").forEach(img => {
    img.onclick = () => {
      lb.querySelector("img").src = img.src;
      lb.classList.add("open");
    };
  });
})();
"""
with open(os.path.join(ROOT, "js", "app.js"), "w", encoding="utf-8") as f:
    f.write(JS)

# ============== 写首页 ==============
def nav(active=""):
    links = [
        ("index.html", "首页"),
        ("planets.html", "天体总览"),
        ("stories.html", "探索故事"),
        ("gallery.html", "图库"),
        ("sky.html", "本月星空"),
    ]
    items = "".join(f'<li><a href="{l}"' + (' class="active"' if l == active else "") + f'>{n}</a></li>' for l,n in links)
    return f'<nav class="nav"><div class="brand">UNIVERSE<span class="dot">·</span>EXPLORER</div><ul>{items}</ul></nav>'

def header(title, lead=""):
    return f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · Universe Explorer</title><link rel="stylesheet" href="css/style.css"></head><body><div class="starfield"></div>{nav()}"""

def footer():
    return '<div class="footer">所有素材来源于 NASA Science (science.nasa.gov)、NASA Image Library 及维基百科公共领域，仅用于本地科普学习。内容归原机构所有。</div></body></html>'

# 首页
hero_stories_html = ""
for i, s in enumerate(stories[:6]):
    hero_stories_html += f'<div class="story"><h4>STORY 0{i+1}</h4><p>{s}</p></div>'

bodies_cards = ""
for b in bodies:
    bodies_cards += f'<a class="card" href="pages/{b["key"]}.html"><div class="thumb"><img src="assets/planets/{b["key"]}_hero.jpg" alt="{b["zh"]}" loading="lazy" onerror="this.src=\'assets/planets/{b["key"]}_0.jpg\'"></div><div class="body"><div class="type">{b["type"]}</div><h3>{b["zh"]} · {b["en"]}</h3><p>{b["summary"][:80]}…</p></div></a>'

home = header("探索宇宙", "11 个天体 · 100+ 高清影像 · 探索我们的太阳系") + f"""
<header class="hero">
  <h1>UNIVERSE<br>EXPLORER</h1>
  <p>一个本地科普站点，呈现 NASA 与维基百科中关于太阳系的事实、图像与故事。所有素材公开来源，仅供学习。</p>
</header>
<section class="container">
  <h2 style="text-align:center;">实时太阳系</h2>
  <p style="text-align:center;color:var(--ink-dim);">点击任一行星进入详情页。轨道大小按真实比例压缩。</p>
  <div id="solar-system" class="solar-system">
    <div class="sun"></div>
  </div>
  <div class="grid">{bodies_cards}</div>
</section>
<section class="container section">
  <h2>本月星空</h2>
  <p>来自 NASA 「What's Up」每月观星指南。</p>
  <div style="margin-top:20px;">
"""
wu_paras = whats_up.get("paragraphs", [])[:8]
for p in wu_paras:
    if p.get("tag") == "p" and len(p.get("text","")) > 40:
        home += f'<div class="story-block">{p["text"]}</div>'
home += f"""
  </div>
</section>
<section class="container section">
  <h2>探索故事</h2>
  <div class="carousel">
    <div class="carousel-track" id="carousel-track">{hero_stories_html}</div>
  </div>
  <div class="carousel-nav"><button id="prev">‹</button><button id="next">›</button></div>
</section>
{footer()}
<script src="js/app.js"></script></body></html>"""

with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as f:
    f.write(home)

# 写每个天体详情页
for b in bodies:
    k = b["key"]
    # 相关 NASA 图（用前面存的行星 _0/1/2）
    imgs = []
    for i in range(3):
        fn = f"assets/planets/{k}_{i}.jpg"
        full = os.path.join(ROOT, fn)
        if os.path.exists(full) and os.path.getsize(full) > 5000:
            imgs.append(fn)
    # 加一些 nasa 主题图（来自 science.nasa.gov 抓取）
    related_page = {"mercury":"facts","venus":"facts","earth":"moons","mars":"facts","jupiter":"facts","saturn":"facts","uranus":"facts","neptune":"facts","pluto":"kuiper-belt","moon":"moons","sun":"planets"}.get(k)
    if related_page and related_page in extracted:
        for i, img in enumerate(extracted[related_page].get("images", [])[:4]):
            local = f"assets/images/{related_page}_{i:02d}.jpg"
            full = os.path.join(ROOT, local)
            if os.path.exists(full) and os.path.getsize(full) > 5000:
                imgs.append(local)

    facts_html = "".join(f'<div class="fact"><div class="k">{k}</div><div class="v">{v}</div></div>' for k,v in b["facts"])
    gallery_html = "".join(f'<img src="{u}" alt="{b["zh"]}" loading="lazy">' for u in imgs)
    summary_paras = extracted.get({"sun":"planets","mercury":"facts","venus":"facts","earth":"moons","mars":"facts","jupiter":"facts","saturn":"facts","uranus":"facts","neptune":"facts","pluto":"kuiper-belt","moon":"moons"}[k], {}).get("paragraphs", [])[:4]
    extra_html = "".join(f'<div class="story-block">{p["text"]}</div>' for p in summary_paras if p.get("tag")=="p" and len(p.get("text",""))>40)

    body = "".join(f'<div class="fact"><div class="k">{k}</div><div class="v">{v}</div></div>' for k,v in b["facts"])
    page = header(b["zh"] + " · " + b["en"], b["summary"]) + f"""
<header class="detail-hero"><img src="assets/planets/{k}_hero.jpg" alt="{b["zh"]}" onerror="this.style.display='none'">
<div class="container"><div class="type">{b["type"]}</div><h1>{b["zh"]} · {b["en"]}</h1><p style="font-size:18px;color:var(--ink-dim);max-width:680px;">{b["summary"]}</p></div>
</header>
<section class="container section">
  <h2>关键事实</h2>
  <div class="fact-grid">{body}</div>
</section>
<section class="container section">
  <h2>来自 NASA</h2>
  {extra_html or '<p>暂无更多介绍</p>'}
</section>
<section class="container section">
  <h2>影像</h2>
  <div class="gallery">{gallery_html}</div>
</section>
<section class="container section">
  <p><a href="../index.html">← 返回首页</a></p>
</section>
<div class="lightbox" id="lightbox"><button class="close">×</button><img src="" alt=""></div>
{footer()}
<script src="../js/app.js"></script></body></html>"""
    with open(os.path.join(ROOT, "pages", k + ".html"), "w", encoding="utf-8") as f:
        f.write(page)

# planets 总览页
planets_html = header("天体总览", "我们的太阳系")
planets_html += '<section class="container section"><h2>11 个天体一览</h2><div class="grid">'
for b in bodies:
    planets_html += f'<a class="card" href="pages/{b["key"]}.html"><div class="thumb"><img src="assets/planets/{b["key"]}_hero.jpg" alt="{b["zh"]}" loading="lazy"></div><div class="body"><div class="type">{b["type"]}</div><h3>{b["zh"]} · {b["en"]}</h3><p>{b["summary"][:90]}</p></div></a>'
planets_html += '</div></section>' + footer() + '<script src="js/app.js"></script></body></html>'
with open(os.path.join(ROOT, "planets.html"), "w", encoding="utf-8") as f:
    f.write(planets_html)

# stories 页
stories_html = header("探索故事")
stories_html += '<section class="container section"><h2>NASA 太阳系探索故事</h2>'
for p in stories_page.get("paragraphs", []):
    if p.get("tag") in ("p","h2","h3") and len(p.get("text",""))>30:
        stories_html += f'<div class="story-block"><strong>{p["tag"].upper()}</strong> · {p["text"]}</div>'
stories_html += '<h2 style="margin-top:40px;">更多</h2>'
for s in stories[6:]:
    stories_html += f'<div class="story-block">{s}</div>'
stories_html += '</section>' + footer() + '<script src="js/app.js"></script></body></html>'
with open(os.path.join(ROOT, "stories.html"), "w", encoding="utf-8") as f:
    f.write(stories_html)

# gallery 页
gallery_html = header("图库")
gallery_html += '<section class="container section"><h2>NASA 主题图库</h2><p>来自 science.nasa.gov 各大主题页（行星 / 卫星 / 彗星 / 小行星…）。点击放大。</p><div class="gallery">'
for fn in sorted(os.listdir(os.path.join(ROOT, "assets", "images"))):
    if fn.endswith((".jpg",".png",".webp")) and os.path.getsize(os.path.join(ROOT,"assets","images",fn)) > 5000:
        gallery_html += f'<img src="assets/images/{fn}" alt="{fn}" loading="lazy">'
gallery_html += '</div></section><div class="lightbox" id="lightbox"><button class="close">×</button><img src="" alt=""></div>'
gallery_html += footer() + '<script src="js/app.js"></script></body></html>'
with open(os.path.join(ROOT, "gallery.html"), "w", encoding="utf-8") as f:
    f.write(gallery_html)

# sky 页（本月星空）
sky_html = header("本月星空")
sky_html += '<section class="container section"><h2>本月星空 · 2026 年 7 月</h2>'
for p in whats_up.get("paragraphs", []):
    if p.get("tag") in ("p","h2","h3") and len(p.get("text",""))>40:
        sky_html += f'<div class="story-block">{p["text"]}</div>'
sky_html += '<h2 style="margin-top:40px;">本月精选影像</h2><div class="gallery">'
for fn in whats_up.get("images", [])[:6]:
    src = fn.get("src","").split("?")[0]
    if src:
        local = "assets/images/whats-up_" + os.path.basename(src).split("?")[0]
        local_full = os.path.join(ROOT, local)
        if not os.path.exists(local_full):
            local = None
        if local:
            gallery_html = None
for img in whats_up.get("images", [])[:9]:
    base = os.path.basename(img.get("src","").split("?")[0])
    if base:
        local = "assets/images/whats-up-july-2026-skywatching-tips-from-nasa_" + base.split("_")[0] + ".jpg"
        full = os.path.join(ROOT, local)
        if os.path.exists(full):
            sky_html += f'<img src="{local}" alt="sky" loading="lazy">'
sky_html += '</div></section><div class="lightbox" id="lightbox"><button class="close">×</button><img src="" alt=""></div>'
sky_html += footer() + '<script src="js/app.js"></script></body></html>'
with open(os.path.join(ROOT, "sky.html"), "w", encoding="utf-8") as f:
    f.write(sky_html)

# README
readme = """# Universe Explorer

A local educational site about our Solar System, built from publicly available NASA Science and Wikipedia content.

## Features

- 11 celestial bodies (Sun + 8 planets + Moon + Pluto) with custom fact sheets
- 173+ high-resolution NASA / Wikipedia images, all saved locally
- Animated CSS solar system (rotating orbits)
- Stories from NASA science writers
- This month's skywatching tips (July 2026)
- Story carousel + image lightbox
- 100% offline once generated (no external CDN)

## How to View

Double-click `index.html` to open in your browser.

## Sources

- NASA Science — `https://science.nasa.gov/solar-system/`
- NASA Image Library — `https://images-api.nasa.gov/`
- Wikipedia REST API (og:image)

All content is used under fair use for personal, non-commercial education.

## Build Pipeline

```
python pipeline.py    # fetch + extract + download
python generate_site.py  # assemble pages
```
"""
with open(os.path.join(ROOT, "README.md"), "w", encoding="utf-8") as f:
    f.write(readme)

print("Generated:")
for f in ["index.html", "planets.html", "stories.html", "gallery.html", "sky.html",
         "css/style.css", "js/app.js", "README.md"]:
    p = os.path.join(ROOT, f)
    print(" ", f, "-", os.path.getsize(p), "bytes")
pages_dir = os.path.join(ROOT, "pages")
for f in sorted(os.listdir(pages_dir)):
    p = os.path.join(pages_dir, f)
    print("  pages/" + f, "-", os.path.getsize(p), "bytes")