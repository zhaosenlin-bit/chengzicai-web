const STATS = [
  { label: '本月亮点', value: '10' },
  { label: '行星合相', value: '3' },
  { label: '彗星过境', value: '1' },
  { label: '流星窗口', value: '1' },
  { label: '满月', value: '07.10' },
  { label: '新月', value: '07.24' }
];

const ENTRIES = [
  { date: '7 月 1–10 日', title: '月初：夜间静观银河', desc: '新月前后的无月夜最适合观星。夏季银河中心在午夜后升起，从东方地平线横扫南方天空。' },
  { date: '7 月 11–12 日', title: '黎明前：月球与行星连珠', desc: '7 月 11 日和 12 日日出前，朝东方望去可见月球与行星排列成链。残月指向火星，土星在附近天空闪烁。' },
  { date: '7 月 14 日', title: '天王星同片天空', desc: '天王星也在同一片天空，但更暗，需要用双筒镜或望远镜才能看到。' },
  { date: '7 月 14 日', title: '彗星 10P/坦普尔 2', desc: '新月期间，彗星 10P/坦普尔 2 飞掠地球。这是一颗短周期彗星，每约 5.5 年回归太阳系一次。不过它不是那种肉眼可见的壮观彗星，需通过双筒镜或望远镜观测。' },
  { date: '7 月 14 日', title: '夜观银河', desc: '7 月 14 日新月前后这些漆黑的夜晚，是本月夜观银河的最佳时机。在远离城市灯光的暗处，银河从天蝎座横跨至人马座，宛如牛奶般发光的云带。它明亮的部分标示着银河系中心方向 — 所以看起来如此密集，是因为我们正朝银河系最拥挤的区域之一看过去，那里有无数恒星在黑色的宇宙薄雾后闪烁。' },
  { date: '7 月 15–20 日', title: '夏季大三角与牛郎织女', desc: '深夜，朝南方低空望去，会看到一串形状如大写 A 或燕尾的恒星 — 这就是天蝎座。银河明亮的部分就在附近，靠着另一串称为人马座的恒星。' },
  { date: '7 月 25 日', title: '夜观星群', desc: '想看银河？请到暗处，给眼睛时间适应，试着不要看手机。' },
  { date: '7 月下旬', title: '土星环', desc: '7 月下旬，土星是望远镜爱好者的极佳目标。土星环从我们的视角仍处于非常斜的角度，看起来纤细且精雕细琢。环并没有消失，只是从地球看上去的形状在变化。这是很好的提醒：我们的太阳系视角始终在运动之中。' }
];

function buildQuickStats() {
  const wrap = document.getElementById('sky-quickstats');
  if (!wrap) return;
  wrap.innerHTML = STATS.map((s) => `
    <article class="stat-card">
      <strong>${s.value}</strong>
      <span>${s.label}</span>
    </article>
  `).join('');
}

function buildTimeline() {
  const wrap = document.getElementById('sky-timeline');
  if (!wrap) return;
  wrap.innerHTML = ENTRIES.map((e) => `
    <article class="sky-entry">
      <h3>${e.title} <em>${e.date}</em></h3>
      <p>${e.desc}</p>
    </article>
  `).join('');
}

buildQuickStats();
buildTimeline();