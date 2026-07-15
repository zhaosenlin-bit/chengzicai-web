const translations = {
  ballCount: 22
};

const heroImage = document.getElementById('hero-image');
const heroCopy = document.getElementById('hero-copy');
const heroKicker = document.getElementById('hero-kicker');
const edgeLinks = document.getElementById('edge-links');
const filmstrip = document.getElementById('hero-filmstrip');
const videoLink = document.getElementById('nasa-video-link');
const videoPoster = document.getElementById('nasa-video-poster');
const videoTitleCard = document.getElementById('nasa-video-title-card');
const topicStage = document.getElementById('topic-stage');
const highlightStack = document.getElementById('highlight-stack');
const ribbonTrack = document.getElementById('image-ribbon-track');
const resourceMosaic = document.getElementById('resource-mosaic');
const planetShowcase = document.getElementById('planet-showcase');
const deepSpaceGrid = document.getElementById('deep-space-grid');
const storyCorridor = document.getElementById('story-corridor');
const canvas = document.getElementById('ballpit-canvas');

const HOME_COPY = {
  kicker: '太阳系漫游',
  summary: '从太阳出发，穿过行星、卫星与彗星，在一条更清晰的浏览路径里慢慢看完整个太阳系。'
};

const PLANET_SHOWCASE = [
  { title: '太阳', desc: '太阳系真正的中心，所有轨道都围着它展开。', href: 'pages/sun.html', image: 'assets/planets/sun_hero.jpg' },
  { title: '水星', desc: '离太阳最近，白天与黑夜温差非常惊人。', href: 'pages/mercury.html', image: 'assets/planets/mercury_hero.jpg' },
  { title: '金星', desc: '浓密大气包裹着它，是太阳系最热的世界。', href: 'pages/venus.html', image: 'assets/planets/venus_hero.jpg' },
  { title: '地球', desc: '蓝色海洋、云层与生命，让它成为我们唯一的家园。', href: 'pages/earth.html', image: 'assets/planets/earth_hero.jpg' },
  { title: '月球', desc: '离我们最近的天体，也是登月故事的起点。', href: 'pages/moon.html', image: 'assets/planets/moon_hero.jpg' },
  { title: '火星', desc: '红色地表、峡谷和火山，让它一直充满想象。', href: 'pages/mars.html', image: 'assets/planets/mars_hero.jpg' },
  { title: '木星', desc: '巨大的气态世界，一眼就能看到它的体量感。', href: 'pages/jupiter.html', image: 'assets/planets/jupiter_hero.jpg' },
  { title: '土星', desc: '最出名的是环，远看像一枚漂在宇宙里的唱片。', href: 'pages/saturn.html', image: 'assets/planets/saturn_hero.jpg' },
  { title: '天王星', desc: '蓝绿色球体安静地躺在遥远的深空里。', href: 'pages/uranus.html', image: 'assets/planets/uranus_hero.jpg' },
  { title: '海王星', desc: '极深的蓝色和猛烈风场，让它看起来冷而遥远。', href: 'pages/neptune.html', image: 'assets/planets/neptune_hero.jpg' }
];

const DEEP_SPACE_ITEMS = [
  { title: '银河系', desc: '把太阳系放回银河里看，尺度会一下子被拉开。', href: 'gallery.html', image: 'assets/images/planets_13.jpg' },
  { title: '柯伊伯带', desc: '海王星之外，仍然有一整片冰冷的小天体世界。', href: 'gallery.html', image: 'assets/images/kuiper-belt_03.webp' },
  { title: '奥尔特云', desc: '更遥远的边界地带，像太阳系最外层的模糊光环。', href: 'https://science.nasa.gov/solar-system/oort-cloud/', image: 'assets/images/oort-cloud_01.jpg' }
];

const STORY_ITEMS = [
  { title: '月球上的自主导航', desc: '未来月球任务，正在练习不依赖地球的独立飞行。', href: 'stories.html', image: 'assets/images/stories_00.png' },
  { title: '本月星空怎么抬头看', desc: '把观星提示做成更容易看的夜空入口。', href: 'sky.html', image: 'assets/images/whats-up-july-2026-skywatching-tips-from-nasa_01.jpg' },
  { title: '韦布看到的更远宇宙', desc: '从太阳系走出去，宇宙的故事才刚刚开始。', href: 'stories.html', image: 'assets/images/stories_05.webp' }
];

async function loadHomeContent() {
  const response = await fetch('data/nasa_home_content.json');
  if (!response.ok) {
    throw new Error(`home content load failed: ${response.status}`);
  }
  return response.json();
}

function buildEdgeLinks(data) {
  if (!edgeLinks) return;
  const entries = [
    {
      title: data.videoTitleZh,
      meta: 'Featured Motion',
      href: data.heroVideo
    },
    ...data.topics.slice(0, 2).map((topic) => ({
      title: topic.titleZh,
      meta: '主题',
      href: topic.href
    })),
    ...data.highlights.slice(0, 1).map((item) => ({
      title: item.titleZh,
      meta: item.metaZh,
      href: item.href
    }))
  ];

  edgeLinks.innerHTML = entries.map((item, index) => `
    <a class="edge-link" href="${item.href}" target="_blank" rel="noreferrer">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <strong>${item.title}</strong>
      <em>${item.meta}</em>
    </a>
  `).join('');
}

function buildFilmstrip(images) {
  filmstrip.innerHTML = images.slice(0, 3).map((src, index) => `
    <figure class="film-card">
      <img src="${src}" alt="宇宙图像 ${index + 1}" loading="lazy" decoding="async">
    </figure>
  `).join('');
}

function buildTopicStage(topics) {
  topicStage.innerHTML = topics.map((topic, index) => `
    <a class="topic-stage-card topic-stage-card-${index + 1}" href="${topic.href}" target="_blank" rel="noreferrer">
      <img src="${topic.image}" alt="${topic.titleZh}" loading="lazy" decoding="async">
      <span>${topic.titleZh}</span>
    </a>
  `).join('');
}

function buildPlanetShowcase(items) {
  planetShowcase.innerHTML = items.map((item) => `
    <a class="planet-showcase-card" href="${item.href}">
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async">
      <div class="planet-showcase-copy">
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
      </div>
    </a>
  `).join('');
}

function buildHighlightStack(items) {
  highlightStack.innerHTML = items.map((item, index) => `
    <a class="highlight-stack-card highlight-stack-card-${index + 1}" href="${item.href}" target="_blank" rel="noreferrer">
      <img src="${item.image}" alt="${item.titleZh}" loading="lazy" decoding="async">
      <div class="highlight-stack-copy">
        <span>${item.metaZh}</span>
        <strong>${item.titleZh}</strong>
      </div>
    </a>
  `).join('');
}

function buildRibbon(images) {
  const slides = [...images, ...images];
  ribbonTrack.innerHTML = slides.map((src, index) => `
    <figure class="ribbon-card ribbon-card-home">
      <img src="${src}" alt="宇宙图像 ${index + 1}" loading="lazy" decoding="async">
    </figure>
  `).join('');
}

function buildResources(items) {
  resourceMosaic.innerHTML = items.map((item) => `
    <a class="resource-mosaic-card" href="${item.href}" target="_blank" rel="noreferrer">
      <img src="${item.image}" alt="${item.titleZh}" loading="lazy" decoding="async">
      <div class="resource-mosaic-copy">
        <span>延伸阅读</span>
        <strong>${item.titleZh}</strong>
      </div>
    </a>
  `).join('');
}

function buildDeepSpace(items) {
  deepSpaceGrid.innerHTML = items.map((item) => `
    <a class="deep-space-card" href="${item.href}" target="${item.href.startsWith('http') ? '_blank' : '_self'}" rel="noreferrer">
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async">
      <div class="deep-space-copy">
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
      </div>
    </a>
  `).join('');
}

function buildStoryCorridor(items) {
  storyCorridor.innerHTML = items.map((item) => `
    <a class="story-corridor-card" href="${item.href}">
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async">
      <div class="story-corridor-copy">
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
      </div>
    </a>
  `).join('');
}

function initBallpit() {
  const context = canvas.getContext('2d');
  const pointer = { x: 0, y: 0, active: false };
  const balls = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    if (!balls.length) {
      for (let index = 0; index < translations.ballCount; index += 1) {
        balls.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          radius: 60 + Math.random() * 110,
          dx: (Math.random() - 0.5) * 0.35,
          dy: (Math.random() - 0.5) * 0.35,
          hue: 190 + Math.random() * 130,
          alpha: 0.06 + Math.random() * 0.08
        });
      }
    }
  }

  function tick() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    context.clearRect(0, 0, width, height);

    for (const ball of balls) {
      ball.x += ball.dx;
      ball.y += ball.dy;
      if (ball.x < -ball.radius) ball.x = width + ball.radius;
      if (ball.x > width + ball.radius) ball.x = -ball.radius;
      if (ball.y < -ball.radius) ball.y = height + ball.radius;
      if (ball.y > height + ball.radius) ball.y = -ball.radius;

      if (pointer.active) {
        const distanceX = ball.x - pointer.x;
        const distanceY = ball.y - pointer.y;
        const distance = Math.hypot(distanceX, distanceY);
        if (distance < 180) {
          ball.x += distanceX * 0.004;
          ball.y += distanceY * 0.004;
        }
      }

      const gradient = context.createRadialGradient(ball.x, ball.y, ball.radius * 0.12, ball.x, ball.y, ball.radius);
      gradient.addColorStop(0, `hsla(${ball.hue}, 90%, 82%, ${ball.alpha + 0.12})`);
      gradient.addColorStop(0.55, `hsla(${ball.hue}, 88%, 60%, ${ball.alpha})`);
      gradient.addColorStop(1, `hsla(${ball.hue}, 88%, 50%, 0)`);
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      context.fill();
    }

    context.globalCompositeOperation = 'source-over';
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  resize();
  tick();
}

async function init() {
  heroKicker.textContent = HOME_COPY.kicker;
  heroCopy.textContent = HOME_COPY.summary;
  buildPlanetShowcase(PLANET_SHOWCASE);
  buildDeepSpace(DEEP_SPACE_ITEMS);
  buildStoryCorridor(STORY_ITEMS);
  initBallpit();

  try {
    const data = await loadHomeContent();
    heroImage.src = data.heroImage;
    heroImage.fetchPriority = 'high';
    buildEdgeLinks(data);
    buildFilmstrip(data.gallery);
    videoLink.href = data.heroVideo;
    videoPoster.src = data.highlights?.[0]?.image || data.heroImage;
    videoPoster.loading = 'eager';
    videoPoster.decoding = 'async';
    videoTitleCard.textContent = '今日主屏';
    buildTopicStage(data.topics);
    buildHighlightStack(data.highlights);
    buildRibbon(data.gallery);
    buildResources(data.resources);
  } catch (error) {
    console.error(error);
    heroImage.src = PLANET_SHOWCASE[3].image;
    heroImage.fetchPriority = 'high';
    videoLink.href = 'stories.html';
    videoPoster.src = STORY_ITEMS[0].image;
    videoPoster.loading = 'eager';
    videoPoster.decoding = 'async';
    videoTitleCard.textContent = STORY_ITEMS[0].title;
    buildFilmstrip(PLANET_SHOWCASE.slice(0, 3).map((item) => item.image));
    buildTopicStage([
      { titleZh: '3D 探索', href: 'pages/explorer3d.html', image: PLANET_SHOWCASE[0].image },
      { titleZh: '3D 游戏', href: 'pages/explorer3d-game.html', image: PLANET_SHOWCASE[5].image }
    ]);
    buildHighlightStack([
      { titleZh: STORY_ITEMS[0].title, metaZh: '故事', href: STORY_ITEMS[0].href, image: STORY_ITEMS[0].image },
      { titleZh: STORY_ITEMS[1].title, metaZh: '观星', href: STORY_ITEMS[1].href, image: STORY_ITEMS[1].image }
    ]);
    buildRibbon(PLANET_SHOWCASE.slice(0, 5).map((item) => item.image));
    buildResources([
      { titleZh: '行星总览', href: 'planets.html', image: PLANET_SHOWCASE[6].image },
      { titleZh: '资源图库', href: 'gallery.html', image: PLANET_SHOWCASE[1].image }
    ]);
  }
}
init();
