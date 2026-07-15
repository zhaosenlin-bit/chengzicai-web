const STATS = [
  { label: '图像总数', value: '123' },
  { label: '主题分类', value: '9' },
  { label: '图源', value: '公开图库' },
  { label: '许可', value: '公共' },
  { label: '最近更新', value: '2026.07' },
  { label: '浏览方式', value: '主题筛选' }
];

const TOPICS = [
  { key: 'all', label: '全部', prefix: '' },
  { key: 'planets', label: '行星', prefix: 'planets' },
  { key: 'moons', label: '卫星', prefix: 'moons' },
  { key: 'asteroids', label: '小行星', prefix: 'asteroids' },
  { key: 'comets', label: '彗星', prefix: 'comets' },
  { key: 'meteor', label: '流星', prefix: 'meteors-meteorites' },
  { key: 'oort', label: '奥尔特云', prefix: 'oort-cloud' },
  { key: 'stories', label: '故事', prefix: 'stories' },
  { key: 'facts', label: '趣味事实', prefix: 'facts' },
  { key: 'sky', label: '观星', prefix: 'whats-up' }
];

const IMAGES = [
  { topic: 'moons', src: 'assets/images/moons_13.jpg', title: 'moons_13.jpg' },
  { topic: 'moons', src: 'assets/images/moons_14.jpg', title: 'moons_14.jpg' },
  { topic: 'moons', src: 'assets/images/moons_15.jpg', title: 'moons_15.jpg' },
  { topic: 'moons', src: 'assets/images/moons_12.jpg', title: 'moons_12.jpg' },
  { topic: 'moons', src: 'assets/images/moons_09.jpg', title: 'moons_09.jpg' },
  { topic: 'moons', src: 'assets/images/moons_10.jpg', title: 'moons_10.jpg' },
  { topic: 'moons', src: 'assets/images/moons_11.png', title: 'moons_11.png' },
  { topic: 'moons', src: 'assets/images/moons_16.jpg', title: 'moons_16.jpg' },
  { topic: 'moons', src: 'assets/images/moons_22.webp', title: 'moons_22.webp' },
  { topic: 'moons', src: 'assets/images/moons_25.jpg', title: 'moons_25.jpg' },
  { topic: 'moons', src: 'assets/images/moons_26.jpg', title: 'moons_26.jpg' },
  { topic: 'moons', src: 'assets/images/moons_21.webp', title: 'moons_21.webp' },
  { topic: 'moons', src: 'assets/images/moons_17.jpg', title: 'moons_17.jpg' },
  { topic: 'moons', src: 'assets/images/moons_18.jpg', title: 'moons_18.jpg' },
  { topic: 'moons', src: 'assets/images/moons_19.jpg', title: 'moons_19.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_08.jpg', title: 'meteors-meteorites_08.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_09.jpg', title: 'meteors-meteorites_09.jpg' },
  { topic: 'moons', src: 'assets/images/moons_00.jpg', title: 'moons_00.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_07.jpg', title: 'meteors-meteorites_07.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_04.jpg', title: 'meteors-meteorites_04.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_05.jpg', title: 'meteors-meteorites_05.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_06.webp', title: 'meteors-meteorites_06.webp' },
  { topic: 'moons', src: 'assets/images/moons_01.jpg', title: 'moons_01.jpg' },
  { topic: 'moons', src: 'assets/images/moons_06.png', title: 'moons_06.png' },
  { topic: 'moons', src: 'assets/images/moons_07.jpg', title: 'moons_07.jpg' },
  { topic: 'moons', src: 'assets/images/moons_08.webp', title: 'moons_08.webp' },
  { topic: 'moons', src: 'assets/images/moons_05.jpg', title: 'moons_05.jpg' },
  { topic: 'moons', src: 'assets/images/moons_02.jpg', title: 'moons_02.jpg' },
  { topic: 'moons', src: 'assets/images/moons_03.jpg', title: 'moons_03.jpg' },
  { topic: 'moons', src: 'assets/images/moons_04.jpg', title: 'moons_04.jpg' },
  { topic: 'oort', src: 'assets/images/oort-cloud_00.webp', title: 'oort-cloud_00.webp' },
  { topic: 'stories', src: 'assets/images/stories_03.png', title: 'stories_03.png' },
  { topic: 'stories', src: 'assets/images/stories_04.png', title: 'stories_04.png' },
  { topic: 'stories', src: 'assets/images/stories_05.webp', title: 'stories_05.webp' },
  { topic: 'stories', src: 'assets/images/stories_02.jpg', title: 'stories_02.jpg' },
  { topic: 'planets', src: 'assets/images/planets_18.jpg', title: 'planets_18.jpg' },
  { topic: 'stories', src: 'assets/images/stories_00.png', title: 'stories_00.png' },
  { topic: 'stories', src: 'assets/images/stories_01.jpg', title: 'stories_01.jpg' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_00.png', title: 'whats-up-july-2026-skywatching-tips-from-nasa_00.png' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_05.jpg', title: 'whats-up-july-2026-skywatching-tips-from-nasa_05.jpg' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_07.webp', title: 'whats-up-july-2026-skywatching-tips-from-nasa_07.webp' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_08.webp', title: 'whats-up-july-2026-skywatching-tips-from-nasa_08.webp' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_04.jpg', title: 'whats-up-july-2026-skywatching-tips-from-nasa_04.jpg' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_01.jpg', title: 'whats-up-july-2026-skywatching-tips-from-nasa_01.jpg' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_02.jpg', title: 'whats-up-july-2026-skywatching-tips-from-nasa_02.jpg' },
  { topic: 'sky', src: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_03.png', title: 'whats-up-july-2026-skywatching-tips-from-nasa_03.png' },
  { topic: 'planets', src: 'assets/images/planets_04.jpg', title: 'planets_04.jpg' },
  { topic: 'planets', src: 'assets/images/planets_06.jpg', title: 'planets_06.jpg' },
  { topic: 'planets', src: 'assets/images/planets_07.jpg', title: 'planets_07.jpg' },
  { topic: 'planets', src: 'assets/images/planets_03.jpg', title: 'planets_03.jpg' },
  { topic: 'oort', src: 'assets/images/oort-cloud_01.jpg', title: 'oort-cloud_01.jpg' },
  { topic: 'oort', src: 'assets/images/oort-cloud_05.jpg', title: 'oort-cloud_05.jpg' },
  { topic: 'planets', src: 'assets/images/planets_01.jpg', title: 'planets_01.jpg' },
  { topic: 'planets', src: 'assets/images/planets_08.jpg', title: 'planets_08.jpg' },
  { topic: 'planets', src: 'assets/images/planets_13.jpg', title: 'planets_13.jpg' },
  { topic: 'planets', src: 'assets/images/planets_14.jpg', title: 'planets_14.jpg' },
  { topic: 'planets', src: 'assets/images/planets_15.jpg', title: 'planets_15.jpg' },
  { topic: 'planets', src: 'assets/images/planets_12.jpg', title: 'planets_12.jpg' },
  { topic: 'planets', src: 'assets/images/planets_09.jpg', title: 'planets_09.jpg' },
  { topic: 'planets', src: 'assets/images/planets_10.jpg', title: 'planets_10.jpg' },
  { topic: 'planets', src: 'assets/images/planets_11.jpg', title: 'planets_11.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_03.jpg', title: 'meteors-meteorites_03.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_20.jpg', title: 'asteroids_20.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_21.jpg', title: 'asteroids_21.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_22.jpg', title: 'asteroids_22.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_18.jpg', title: 'asteroids_18.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_15.jpg', title: 'asteroids_15.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_16.png', title: 'asteroids_16.png' },
  { topic: 'asteroids', src: 'assets/images/asteroids_17.png', title: 'asteroids_17.png' },
  { topic: 'asteroids', src: 'assets/images/asteroids_23.jpg', title: 'asteroids_23.jpg' },
  { topic: 'comets', src: 'assets/images/comets_04.jpg', title: 'comets_04.jpg' },
  { topic: 'comets', src: 'assets/images/comets_05.jpg', title: 'comets_05.jpg' },
  { topic: 'comets', src: 'assets/images/comets_06.jpg', title: 'comets_06.jpg' },
  { topic: 'comets', src: 'assets/images/comets_03.jpg', title: 'comets_03.jpg' },
  { topic: 'comets', src: 'assets/images/comets_00.jpg', title: 'comets_00.jpg' },
  { topic: 'comets', src: 'assets/images/comets_01.jpg', title: 'comets_01.jpg' },
  { topic: 'comets', src: 'assets/images/comets_02.png', title: 'comets_02.png' },
  { topic: 'asteroids', src: 'assets/images/asteroids_04.jpg', title: 'asteroids_04.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_05.jpg', title: 'asteroids_05.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_06.webp', title: 'asteroids_06.webp' },
  { topic: 'asteroids', src: 'assets/images/asteroids_03.jpg', title: 'asteroids_03.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_00.jpg', title: 'asteroids_00.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_01.jpg', title: 'asteroids_01.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_02.jpg', title: 'asteroids_02.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_07.png', title: 'asteroids_07.png' },
  { topic: 'asteroids', src: 'assets/images/asteroids_12.jpg', title: 'asteroids_12.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_13.png', title: 'asteroids_13.png' },
  { topic: 'asteroids', src: 'assets/images/asteroids_14.jpg', title: 'asteroids_14.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_11.jpg', title: 'asteroids_11.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_08.jpg', title: 'asteroids_08.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_09.jpg', title: 'asteroids_09.jpg' },
  { topic: 'asteroids', src: 'assets/images/asteroids_10.jpg', title: 'asteroids_10.jpg' },
  { topic: 'comets', src: 'assets/images/comets_07.jpg', title: 'comets_07.jpg' },
  { topic: 'facts', src: 'assets/images/facts_06.png', title: 'facts_06.png' },
  { topic: 'facts', src: 'assets/images/facts_07.jpg', title: 'facts_07.jpg' },
  { topic: 'facts', src: 'assets/images/facts_08.jpg', title: 'facts_08.jpg' },
  { topic: 'facts', src: 'assets/images/facts_05.jpg', title: 'facts_05.jpg' },
  { topic: 'facts', src: 'assets/images/facts_02.jpg', title: 'facts_02.jpg' },
  { topic: 'facts', src: 'assets/images/facts_03.jpg', title: 'facts_03.jpg' },
  { topic: 'facts', src: 'assets/images/facts_04.jpg', title: 'facts_04.jpg' },
  { topic: 'facts', src: 'assets/images/facts_09.png', title: 'facts_09.png' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_00.jpg', title: 'meteors-meteorites_00.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_01.jpg', title: 'meteors-meteorites_01.jpg' },
  { topic: 'meteor', src: 'assets/images/meteors-meteorites_02.jpg', title: 'meteors-meteorites_02.jpg' },
  { topic: 'facts', src: 'assets/images/facts_13.png', title: 'facts_13.png' },
  { topic: 'facts', src: 'assets/images/facts_10.jpg', title: 'facts_10.jpg' },
  { topic: 'facts', src: 'assets/images/facts_11.jpg', title: 'facts_11.jpg' },
  { topic: 'facts', src: 'assets/images/facts_12.jpg', title: 'facts_12.jpg' },
  { topic: 'comets', src: 'assets/images/comets_12.jpg', title: 'comets_12.jpg' },
  { topic: 'comets', src: 'assets/images/comets_13.jpg', title: 'comets_13.jpg' },
  { topic: 'comets', src: 'assets/images/comets_14.webp', title: 'comets_14.webp' },
  { topic: 'comets', src: 'assets/images/comets_11.jpg', title: 'comets_11.jpg' },
  { topic: 'comets', src: 'assets/images/comets_08.jpg', title: 'comets_08.jpg' },
  { topic: 'comets', src: 'assets/images/comets_09.jpg', title: 'comets_09.jpg' },
  { topic: 'comets', src: 'assets/images/comets_10.jpg', title: 'comets_10.jpg' },
  { topic: 'comets', src: 'assets/images/comets_15.jpg', title: 'comets_15.jpg' },
  { topic: 'comets', src: 'assets/images/comets_20.jpg', title: 'comets_20.jpg' },
  { topic: 'facts', src: 'assets/images/facts_00.png', title: 'facts_00.png' },
  { topic: 'facts', src: 'assets/images/facts_01.jpg', title: 'facts_01.jpg' },
  { topic: 'comets', src: 'assets/images/comets_19.jpg', title: 'comets_19.jpg' },
  { topic: 'comets', src: 'assets/images/comets_16.jpg', title: 'comets_16.jpg' },
  { topic: 'comets', src: 'assets/images/comets_17.jpg', title: 'comets_17.jpg' },
  { topic: 'comets', src: 'assets/images/comets_18.jpg', title: 'comets_18.jpg' },
];

function buildQuickStats() {
  const wrap = document.getElementById('gallery-quickstats');
  if (!wrap) return;
  wrap.innerHTML = STATS.map((s) => `
    <article class="stat-card">
      <strong>${s.value}</strong>
      <span>${s.label}</span>
    </article>
  `).join('');
}

function buildTabs() {
  const wrap = document.getElementById('gallery-tabs');
  if (!wrap) return;
  wrap.innerHTML = TOPICS.map((t, idx) => `
    <button class="gallery-tab${idx === 0 ? ' active' : ''}" data-topic="${t.key}">${t.label}</button>
  `).join('');
  wrap.addEventListener('click', (event) => {
    const btn = event.target.closest('.gallery-tab');
    if (!btn) return;
    wrap.querySelectorAll('.gallery-tab').forEach((b) => b.classList.toggle('active', b === btn));
    renderGrid(btn.dataset.topic);
  });
}

function renderGrid(topic) {
  const wrap = document.getElementById('gallery-grid');
  if (!wrap) return;
  const list = topic === 'all' ? IMAGES : IMAGES.filter((img) => img.topic === topic);
  if (!list.length) {
    wrap.innerHTML = '<p style="grid-column:1/-1;color:rgba(195,211,240,0.6);text-align:center;padding:40px 0;">这个主题暂无图像</p>';
    return;
  }
  const topicName = Object.fromEntries(TOPICS.map((item) => [item.key, item.label]));
  wrap.innerHTML = list.map((img) => `
    <figure>
      <img src="${img.src}" alt="${topicName[img.topic] || '宇宙图像'}" loading="lazy">
      <figcaption>${topicName[img.topic] || '宇宙图像'}</figcaption>
    </figure>
  `).join('');
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const close = lb.querySelector('.close');
  close.onclick = () => lb.classList.remove('open');
  lb.onclick = (e) => { if (e.target === lb) lb.classList.remove('open'); };
  document.addEventListener('click', (e) => {
    const fig = e.target.closest('#gallery-grid figure');
    if (!fig) return;
    lb.querySelector('img').src = fig.querySelector('img').src;
    lb.classList.add('open');
  });
}

buildQuickStats();
buildTabs();
renderGrid('all');
initLightbox();
