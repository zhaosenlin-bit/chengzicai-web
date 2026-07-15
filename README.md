# Universe Explorer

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

Run a local server:

```bash
npm run dev
```

Then open `http://127.0.0.1:8080`.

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

## 3D 体验

- `pages/explorer3d.html` 是独立的 3D 动画介绍页，用来展示飞行器、镜头和任务氛围。
- `pages/explorer3d-game.html` 是交互式 3D 游戏探索页，保留轨道、接近、着陆和模型模式。
- 行星纹理来自 `assets/planets/`；3D 渲染库 `three.js` 本地化于 `js/vendor/three/`；NASA 模型来自 [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources)（CC0）。
- 首页 hero 和导航现在拆成两个入口：`3D 动画` 与 `3D 游戏`。
