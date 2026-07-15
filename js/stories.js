const STATS = [
  { label: '已收录故事', value: '10' },
  { label: '涉及探测器', value: '12' },
  { label: '最新更新', value: '2025.12' },
  { label: '延伸阅读', value: '6' },
  { label: '图片来源', value: '公开图像' },
  { label: '覆盖主题', value: '8' }
];

const STORIES = [
  { idx: '01', title: '地月自主导航', desc: '未来的月球任务正在练习更独立的飞行方式，即使暂时看不到地球，也能完成导航与通信。CAPSTONE 的验证，让这件事离真实应用更近了一步。', tag: 'CAPSTONE · 自主导航', image: 'assets/images/stories_00.png' },
  { idx: '02', title: '7 月观星亮点', desc: '黎明前的月球与行星相会、回摆的彗星、观测银河的绝佳机会，以及土星环以全新角度亮相 — 本期「What’s Up」将告诉你何时何地抬眼望这些天象。', tag: '观星指南 · What\u2019s Up', image: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_01.jpg' },
  { idx: '03', title: '学生挑战赛', desc: '一场围绕金星与漫游车观察的学生挑战赛刚刚结束，来自各地的参与者把太空想象力变成了具体方案与作品。', tag: 'NESSP · 学生竞赛', image: 'assets/images/stories_01.jpg' },
  { idx: '04', title: '双任务拼车发射', desc: '两项不同方向的太空观测任务被安排在同一次发射窗口中升空，让有限的发射机会承载更多科学目标。', tag: 'PolSIR · TSIS-2', image: 'assets/images/stories_02.jpg' },
  { idx: '05', title: '阿波罗地质学家', desc: '阿波罗登月船员在亚平宁山 4 万英尺前演示了他们作为月表地质学家的角色 — 他们学习如何识别火成碎屑、绘制地质图，为真正的登月任务做准备。', tag: '阿波罗 · 地质', image: 'assets/images/stories_03.png' },
  { idx: '06', title: '斯皮策望远镜观察星际彗星', desc: '当星际彗星 3I/ATLAS 逐渐远离太阳，研究者抓紧时间继续观测它的化学成分，希望从中读出更多来自太阳系外的信息。', tag: '3I/ATLAS · 斯皮策', image: 'assets/images/stories_04.png' },
  { idx: '07', title: 'ERNEST 极端地形火星车', desc: '一辆紧凑的四驱火星车正在崎岖地带做长距离测试，目标不是炫技，而是让未来在火星和月球上的移动更稳、更省人工干预。', tag: 'ERNEST · 火星车', image: 'assets/images/stories_05.webp' },
  { idx: '08', title: '贝努小行星上的水', desc: '对贝努的近距离观察显示，这颗看似粗粝的小天体曾经历过复杂的演化过程，内部与表面的线索远比想象中丰富。', tag: 'OSIRIS-REx · 贝努', image: 'assets/images/asteroids_01.jpg' },
  { idx: '09', title: '阿尔忒弥斯 II 任务', desc: '下一阶段的载人深空任务，正在为之后更长期的月面行动打基础。很多今天的测试，都会决定明天人在月球上怎么工作。', tag: '阿尔忒弥斯 · 月球', image: 'assets/images/stories_00.png' },
  { idx: '10', title: '至日的天文学起源', desc: '夏至和冬至是人类最早的天文观测之一，太阳崇拜历史在许多古代典籍中被颂扬。从巨石阵到冬至石阵，人类用建筑和仪式标记这些特殊日子。', tag: '至日 · 天文史', image: 'assets/images/stories_03.png' }
];

function buildQuickStats() {
  const wrap = document.getElementById('story-quickstats');
  if (!wrap) return;
  wrap.innerHTML = STATS.map((s) => `
    <article class="stat-card">
      <strong>${s.value}</strong>
      <span>${s.label}</span>
    </article>
  `).join('');
}

function buildList() {
  const wrap = document.getElementById('story-list');
  if (!wrap) return;
  wrap.innerHTML = STORIES.map((s) => `
    <article class="story-card">
      <div class="story-card-img">
        <img src="${s.image}" alt="${s.title}" loading="lazy">
      </div>
      <div class="story-card-body">
        <span class="story-card-idx">${s.idx} · ${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    </article>
  `).join('');
}

buildQuickStats();
buildList();
