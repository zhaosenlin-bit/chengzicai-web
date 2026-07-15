const PLANETS = [
  { title: '太阳', desc: '我们唯一的恒星 — 太阳系绝对中心，占据系统 99.86% 质量。表面约 5500℃，核心可达 1500 万℃，每秒把 6 亿吨氢聚变成氦。', href: 'pages/sun.html', image: 'assets/planets/sun_hero.jpg', kind: '恒星 / Star', size: 109.3, distance: 0, color: '#ffb854' },
  { title: '水星', desc: '离太阳最近、最小的行星。一个水星日等于 176 个地球日，昼夜温差超过 600℃。表面布满陨石坑，几乎没有大气。', href: 'pages/mercury.html', image: 'assets/planets/mercury_hero.jpg', kind: '类地行星', size: 0.383, distance: 0.39, color: '#c7b39a' },
  { title: '金星', desc: '太阳系最热的行星，浓厚二氧化碳大气产生极端温室效应，地表温度足以熔化铅。它是夜空中最亮的天体之一。', href: 'pages/venus.html', image: 'assets/planets/venus_hero.jpg', kind: '类地行星', size: 0.949, distance: 0.72, color: '#e9c178' },
  { title: '地球', desc: '我们唯一的家园 — 表面 71% 被液态水覆盖，拥有富氧大气和板块构造。是目前已知唯一孕育生命的天体。', href: 'pages/earth.html', image: 'assets/planets/earth_hero.jpg', kind: '类地行星', size: 1, distance: 1, color: '#4f9bff' },
  { title: '月球', desc: '地球唯一的天然卫星，约 46 亿年前由忒伊亚大碰撞的碎片合并而成。月球稳定了地球自转轴，让生命得以繁荣。', href: 'pages/moon.html', image: 'assets/planets/moon_hero.jpg', kind: '卫星', size: 0.273, distance: 0.00257, color: '#d1d3d9' },
  { title: '火星', desc: '红色行星 — 表面富含氧化铁。拥有太阳系最大的火山（奥林帕斯山）和最深峡谷。多辆探测器正在搜寻古代生命痕迹。', href: 'pages/mars.html', image: 'assets/planets/mars_hero.jpg', kind: '类地行星', size: 0.532, distance: 1.52, color: '#ce5c39' },
  { title: '木星', desc: '太阳系最大行星 — 质量是其他所有行星总和的 2.5 倍。大红斑是一场已持续 350+ 年的巨型风暴。', href: 'pages/jupiter.html', image: 'assets/planets/jupiter_hero.jpg', kind: '气态巨行星', size: 11.21, distance: 5.2, color: '#dca778' },
  { title: '土星', desc: '以壮观的环系闻名，环由无数冰块和碎石碎片组成。密度低于水 — 理论上它能浮在水上。', href: 'pages/saturn.html', image: 'assets/planets/saturn_hero.jpg', kind: '气态巨行星', size: 9.45, distance: 9.58, color: '#e4d09b' },
  { title: '天王星', desc: '侧着自转的行星 — 自转轴倾角 98°。大气富含甲烷，呈蓝绿色。是太阳系最冷的行星之一。', href: 'pages/uranus.html', image: 'assets/planets/uranus_hero.jpg', kind: '冰巨行星', size: 4.01, distance: 19.2, color: '#9fd6e2' },
  { title: '海王星', desc: '太阳系最远的行星 — 拥有最强的风（达 2,100 公里/小时）。深蓝色由大气甲烷吸收红光所致。', href: 'pages/neptune.html', image: 'assets/planets/neptune_hero.jpg', kind: '冰巨行星', size: 3.88, distance: 30.05, color: '#4060c8' },
  { title: '冥王星', desc: '2006 年被重新分类为矮行星。拥有由氮冰构成的心形 Tombaugh Regio。新视野号 2015 年首次飞掠。', href: 'pages/pluto.html', image: 'assets/planets/pluto_hero.jpg', kind: '矮行星', size: 0.187, distance: 39.48, color: '#d4b896' }
];

const STATS = [
  { label: '已收录天体', value: '11' },
  { label: '主行星', value: '8' },
  { label: '矮行星', value: '1' },
  { label: '天然卫星', value: '290+' },
  { label: '最大行星', value: '木星' },
  { label: '最热行星', value: '金星' }
];

function buildQuickStats() {
  const wrap = document.getElementById('planet-quickstats');
  if (!wrap) return;
  wrap.innerHTML = STATS.map((s) => `
    <article class="stat-card">
      <strong>${s.value}</strong>
      <span>${s.label}</span>
    </article>
  `).join('');
}

function buildGrid() {
  const wrap = document.getElementById('planet-grid');
  if (!wrap) return;
  wrap.innerHTML = PLANETS.map((p, idx) => `
    <a class="planet-card" href="${p.href}" style="--planet-hue:${p.color}">
      <div class="planet-card-thumb">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="planet-card-glow"></div>
        <span class="planet-card-idx">${String(idx + 1).padStart(2, '0')}</span>
      </div>
      <div class="planet-card-body">
        <span class="planet-card-kind">${p.kind}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="planet-card-meta">
          <span><em>直径</em><strong>${p.size} 地球</strong></span>
          <span><em>距离</em><strong>${p.distance} AU</strong></span>
        </div>
        <span class="planet-card-go">查看详情 →</span>
      </div>
    </a>
  `).join('');
}

buildQuickStats();
buildGrid();