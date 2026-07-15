/* ============================================================
 * 深空信标救援 · Deep Space Beacon Run
 * 真实 NASA 3D 模型 · Three.js · 第一人称座舱视角
 * ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from './vendor/three/GLTFLoader.js';

const MODEL_BASE = '/assets/models/';

/* ---------- 模型加载 ---------- */
const gltf = new GLTFLoader();

function loadGLB(file) {
  return new Promise((resolve, reject) => {
    gltf.load(MODEL_BASE + file,
      (g) => resolve(g.scene),
      undefined,
      (e) => reject(e));
  });
}

const cache = {};

async function getModel(file) {
  if (cache[file]) return cache[file].clone(true);
  try {
    const obj = await loadGLB(file);
    cache[file] = obj;
    return obj.clone(true);
  } catch (err) {
    // Keep the demo stable in environments where Draco-compressed NASA assets
    // cannot be decoded consistently at runtime.
    const fb = buildPrimitiveFallback(file);
    cache[file] = fb;
    return fb.clone(true);
  }
}

// GLB 含 Draco 压缩但本地缺新版 decoder 时，用程序几何作为兜底
function buildPrimitiveFallback(file) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.5, 2.2, 6, 12),
    new THREE.MeshStandardMaterial({ color: 0xc9d6ec, metalness: 0.6, roughness: 0.4 })
  );
  body.rotation.z = Math.PI / 2;
  g.add(body);
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.06, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x9fb3d8, metalness: 0.3, roughness: 0.6 })
  );
  g.add(wing);
  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.7, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x9fb3d8 })
  );
  tail.position.set(-1.1, 0, 0);
  g.add(tail);
  // 着色提示（不同模型换不同色）
  if (/space shuttle/i.test(file)) body.material.color.setHex(0xdfe7f3);
  if (/mir/i.test(file)) body.material.color.setHex(0xb8b8c0);
  if (/jwst/i.test(file)) body.material.color.setHex(0xc8a060);
  if (/cassini/i.test(file)) body.material.color.setHex(0xd0d4dc);
  if (/parker/i.test(file)) body.material.color.setHex(0xfff0c2);
  if (/voyager/i.test(file)) body.material.color.setHex(0xb5c2d6);
  if (/hubble/i.test(file)) body.material.color.setHex(0xdadbe0);
  if (/chandra/i.test(file)) body.material.color.setHex(0x6f7b8a);
  if (/spitzer/i.test(file)) body.material.color.setHex(0xa86a3a);
  if (/dawn/i.test(file)) body.material.color.setHex(0xc9a96c);
  if (/astronaut/i.test(file)) body.material.color.setHex(0xe8e8ee);
  return g;
}

/* ---------- 关卡配置 ---------- */
const LEVELS = [
  {
    id: 'neo',
    name: '近地 NEO 闪避',
    objective: '抵达和平号空间站',
    player: 'apollo_lm_unpacked.glb',
    target: { file: 'mir_unpacked.glb', scale: 4, label: '和平号空间站' },
    asteroids: { count: 90, range: 600, sizeRange: [1.2, 4.5] },
    beacons: 3,
    distance: 1200,
    time: 120,
    sky: '#040714',
    fog: 0.0028,
    ambient: 0.55,
    sunColor: 0xfff0c2,
    sunIntensity: 3.6,
    starColor: 0xffffff,
    skybox: 'orbit',
    speed: { cruise: 1.0, boost: 2.4, strafe: 0.65 },
    collectables: ['jwst_unpacked.glb', 'spitzer_unpacked.glb']
  },
  {
    id: 'jupiter',
    name: '木星极地追踪',
    objective: '回收 5 枚 JWST 信标',
    player: 'apollo_lm_unpacked.glb',
    target: { file: 'cassini_unpacked.glb', scale: 1.5, label: '卡西尼号' },
    asteroids: { count: 60, range: 800, sizeRange: [1.0, 3.5] },
    beacons: 5,
    distance: 1800,
    time: 150,
    sky: '#0a0612',
    fog: 0.0024,
    ambient: 0.45,
    sunColor: 0xfff0c2,
    sunIntensity: 3.2,
    starColor: 0xffeacc,
    skybox: 'jupiter',
    planet: { radius: 90, distance: 600, color: 0xdca778, swirl: 0xe2b07c },
    speed: { cruise: 1.2, boost: 2.6, strafe: 0.7 },
    collectables: ['cassini_unpacked.glb', 'jwst_unpacked.glb', 'apollo_lm_unpacked.glb']
  },
  {
    id: 'sun',
    name: '太阳贴身冲刺',
    objective: '三次掠过帕克探针',
    player: 'apollo_lm_unpacked.glb',
    target: { file: 'parker_unpacked.glb', scale: 4, label: '帕克太阳探针' },
    asteroids: { count: 40, range: 700, sizeRange: [1.5, 5] },
    beacons: 3,
    distance: 1400,
    time: 110,
    sky: '#1c0900',
    fog: 0.0020,
    ambient: 0.85,
    sunColor: 0xffd17a,
    sunIntensity: 7.5,
    starColor: 0xffeac0,
    skybox: 'sun',
    planet: { radius: 120, distance: 320, color: 0xffae3b, glow: 0xffe27a },
    speed: { cruise: 1.6, boost: 3.2, strafe: 0.85 },
    collectables: ['dawn_unpacked.glb', 'parker_unpacked.glb', 'apollo_lm_unpacked.glb']
  }
];

/* ---------- 全局 ---------- */
const $ = (id) => document.getElementById(id);
const canvas = $('three-canvas');
const reticleEl = document.querySelector('.reticle');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x040714, 0.0028);

const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 6000);

const controls = new OrbitControls(camera, canvas);
controls.enabled = false;

const ambient = new THREE.AmbientLight(0xffffff, 0.55);
scene.add(ambient);

const sunLight = new THREE.PointLight(0xfff0c2, 4.0, 0, 1.8);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
scene.add(sunLight);

const hemi = new THREE.HemisphereLight(0x9dc2ff, 0x17110e, 0.6);
scene.add(hemi);

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
});

/* ---------- 星空 ---------- */
function buildStarfield(count = 2400) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0x9dc2ff),
    new THREE.Color(0xffd2a8),
    new THREE.Color(0xb5d8ff)
  ];
  for (let i = 0; i < count; i++) {
    const r = 2400 + Math.random() * 1400;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(p) * Math.cos(t);
    positions[i * 3 + 1] = r * Math.cos(p);
    positions[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 2.6,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    sizeAttenuation: true,
    depthWrite: false
  });
  return new THREE.Points(geom, mat);
}
const starfield = buildStarfield();
scene.add(starfield);

/* ---------- 行星/太阳近景 ---------- */
const planetGroup = new THREE.Group();
scene.add(planetGroup);

function buildPlanetSphere(level) {
  const g = new THREE.Group();
  if (!level.planet) return g;
  const { radius, color, swirl, glow } = level.planet;
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 64, 48),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.85,
      metalness: 0.05,
      emissive: new THREE.Color(color).multiplyScalar(0.04)
    })
  );
  sphere.position.set(-level.planet.distance, 0, -level.planet.distance * 0.6);
  sphere.castShadow = false;
  sphere.receiveShadow = false;
  g.add(sphere);
  if (swirl) {
    const belt = new THREE.Mesh(
      new THREE.RingGeometry(radius * 1.15, radius * 1.55, 96),
      new THREE.MeshBasicMaterial({
        color: swirl,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    belt.rotation.x = Math.PI * 0.48;
    belt.position.copy(sphere.position);
    belt.rotation.z = Math.PI * 0.06;
    g.add(belt);
  }
  if (glow) {
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.04, 48, 32),
      new THREE.MeshBasicMaterial({
        color: glow,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.BackSide
      })
    );
    halo.position.copy(sphere.position);
    g.add(halo);
  }
  return g;
}

/* ---------- 小行星 ---------- */
const asteroidGroup = new THREE.Group();
scene.add(asteroidGroup);

function buildAsteroidField(level) {
  asteroidGroup.clear();
  const { count, range, sizeRange } = level.asteroids;
  const baseGeom = new THREE.IcosahedronGeometry(1, 1);
  const colors = [0x6b625a, 0x8a7866, 0x4f463f, 0x9d7f63];
  for (let i = 0; i < count; i++) {
    const size = THREE.MathUtils.lerp(sizeRange[0], sizeRange[1], Math.random());
    const mat = new THREE.MeshStandardMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      roughness: 0.95,
      metalness: 0.04,
      flatShading: true
    });
    const mesh = new THREE.Mesh(baseGeom, mat);
    mesh.scale.setScalar(size);
    // 在玩家前方走廊两侧和上下错落
    const forward = (Math.random() - 0.2) * range;
    const lateral = (Math.random() - 0.5) * range * 1.1;
    const vertical = (Math.random() - 0.5) * range * 0.6;
    mesh.position.set(lateral, vertical, -forward);
    mesh.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI);
    mesh.castShadow = true;
    mesh.userData.angularVel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4
    );
    asteroidGroup.add(mesh);
  }
}

/* ---------- 信标收集物 ---------- */
const beaconGroup = new THREE.Group();
scene.add(beaconGroup);

const propGroup = new THREE.Group();
scene.add(propGroup);

function buildBeacons(level) {
  beaconGroup.clear();
  for (let i = 0; i < level.beacons; i++) {
    const geo = new THREE.IcosahedronGeometry(0.45, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x9ce6ff,
      emissive: 0x58c8ff,
      emissiveIntensity: 1.5,
      metalness: 0.3,
      roughness: 0.2
    });
    const mesh = new THREE.Mesh(geo, mat);
    const t = (i + 1) / (level.beacons + 1);
    mesh.position.set(
      Math.sin(i * 1.7) * 22,
      Math.cos(i * 1.3) * 8 + 6,
      -t * level.distance * 0.85
    );
    mesh.userData = {
      type: 'beacon',
      index: i,
      initialY: mesh.position.y,
      collected: false,
      phase: Math.random() * Math.PI * 2
    };
    // 加一圈发光环
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 1.15, 32),
      new THREE.MeshBasicMaterial({
        color: 0x9ce6ff,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    halo.position.copy(mesh.position);
    mesh.userData.halo = halo;
    beaconGroup.add(mesh, halo);
  }
}

/* ---------- 玩家飞船 ---------- */
let player = null;
async function buildPlayer(level) {
  if (player) {
    scene.remove(player);
    player.traverse(o => { if (o.isMesh) o.geometry?.dispose(); });
  }
  const obj = await getModel(level.player);
  const playerScale = level.player.includes('apollo') ? 1.15 : level.player.includes('voyager') ? 0.9 : 0.55;
  obj.scale.setScalar(playerScale);
  // 让模型朝向 -Z（前方）
  obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  // 引擎尾焰
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.4, 1.8, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x9ce6ff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  flame.rotation.x = Math.PI / 2;
  flame.position.set(0, 0, 1.4);
  obj.add(flame);
  player = obj;
  player.position.set(0, 4, 40);
  player.rotation.set(0, Math.PI, 0); // 模型面对 +Z 默认，我们想向前看 -Z
  scene.add(player);
  return obj;
}

/* ---------- 目标（航点） ---------- */
let targetObj = null;
async function buildTarget(level) {
  if (targetObj) {
    scene.remove(targetObj);
  }
  targetObj = await getModel(level.target.file);
  targetObj.scale.setScalar(level.target.scale);
  targetObj.position.set(0, 12, -level.distance);
  // 让目标缓慢自转
  targetObj.userData.spin = 0.005;
  scene.add(targetObj);
}

async function buildDecorProps(level) {
  propGroup.clear();
  const files = level.collectables || [];
  for (let index = 0; index < files.length; index++) {
    const file = files[index];
    const prop = await getModel(file);
    const scale = file.includes('jwst') ? 9 : file.includes('apollo') ? 6.5 : file.includes('hubble') ? 7 : 5.5;
    prop.scale.setScalar(scale);
    prop.position.set(
      (index % 2 === 0 ? -1 : 1) * (22 + index * 8),
      8 + Math.sin(index * 1.7) * 8,
      -180 - index * 220
    );
    prop.rotation.set(Math.random() * 0.3, Math.random() * Math.PI, Math.random() * 0.2);
    prop.userData.spin = 0.18 + index * 0.05;
    propGroup.add(prop);
  }
}

/* ---------- 信号弹（玩家投射） ---------- */
const projectileGroup = new THREE.Group();
scene.add(projectileGroup);
const projectiles = [];

function spawnBeacon() {
  if (state.beaconsLeft <= 0) return;
  const geo = new THREE.SphereGeometry(0.3, 12, 8);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffd17a });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(camera.position);
  // 朝玩家当前视线方向射出
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  mesh.position.add(dir.clone().multiplyScalar(1.5));
  mesh.userData = {
    vel: dir.multiplyScalar(40),
    life: 6,
    type: 'signal'
  };
  const trail = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 12, 8),
    new THREE.MeshBasicMaterial({
      color: 0xffd17a,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  mesh.add(trail);
  projectileGroup.add(mesh);
  projectiles.push(mesh);
  state.beaconsLeft -= 1;
  updateHUD();
  audio.beacon();
}

/* ---------- 撞击/爆炸粒子 ---------- */
const fxGroup = new THREE.Group();
scene.add(fxGroup);
const fxList = [];

function spawnBurst(position, color = 0xffb060, count = 18, scale = 1) {
  const particles = [];
  for (let i = 0; i < count; i++) {
    const g = new THREE.SphereGeometry(0.3 * scale, 8, 6);
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
    const p = new THREE.Mesh(g, m);
    p.position.copy(position);
    p.userData = {
      vel: new THREE.Vector3((Math.random()-0.5)*2, (Math.random()-0.5)*2, (Math.random()-0.5)*2).multiplyScalar(8 * scale),
      life: 1.2
    };
    fxGroup.add(p);
    particles.push(p);
  }
  fxList.push(...particles);
}

/* ---------- 状态 ---------- */
const state = {
  phase: 'title', // title | playing | paused | ending
  levelIndex: 0,
  shield: 100,
  beaconsLeft: 3,
  score: 0,
  combo: 0,
  startedAt: 0,
  timeLimit: 0,
  distance: 0,
  traveled: 0,
  boosters: 0,
  viewMode: 0, // 0: FPS, 1: chase, 2: top
  totalScore: 0,
  asteroidsHit: 0,
  beaconsCollected: 0
};

const keys = {};
window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Escape') {
    if (state.phase === 'playing') pauseGame();
    else if (state.phase === 'paused') resumeGame();
  }
  if (state.phase !== 'playing') return;
  keys[e.code] = true;
  if (e.code === 'Space') { e.preventDefault(); spawnBeacon(); }
  if (e.code === 'KeyF') cycleView();
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

function cycleView() {
  state.viewMode = (state.viewMode + 1) % 3;
  audio.click();
}

/* ---------- 音频（程序生成） ---------- */
const audio = (() => {
  let ctx = null;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function blip(freq = 660, dur = 0.12, type = 'sine', vol = 0.06) {
    const c = ensure(); if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g).connect(c.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.stop(c.currentTime + dur);
  }
  function noise(dur = 0.25, vol = 0.05, freq = 220) {
    const c = ensure(); if (!c) return;
    const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2-1) * (1 - i/d.length);
    const src = c.createBufferSource(); src.buffer = buf;
    const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = freq;
    const g = c.createGain(); g.gain.value = vol;
    src.connect(filter).connect(g).connect(c.destination);
    src.start();
  }
  return {
    init: ensure,
    thrust: () => { if (state.phase === 'playing' && keys['ShiftLeft']) noise(0.3, 0.04, 480); },
    beacon: () => blip(880, 0.18, 'triangle', 0.07),
    collect: () => { blip(660, 0.12, 'sine', 0.05); setTimeout(()=>blip(990, 0.14, 'sine', 0.05), 90); },
    hit: () => { noise(0.4, 0.16, 120); setTimeout(()=>blip(120, 0.18, 'sawtooth', 0.08), 30); },
    win: () => { blip(523, 0.18, 'triangle', 0.07); setTimeout(()=>blip(659, 0.18, 'triangle', 0.07), 160); setTimeout(()=>blip(784, 0.3, 'triangle', 0.08), 320); },
    lose: () => { blip(220, 0.3, 'sawtooth', 0.08); setTimeout(()=>blip(110, 0.5, 'sawtooth', 0.08), 280); },
    click: () => blip(440, 0.05, 'square', 0.04)
  };
})();

/* ---------- 玩家推进 & 视角 ---------- */
const velocity = new THREE.Vector3();
const _tmpDir = new THREE.Vector3();
const _tmpRight = new THREE.Vector3();
const _tmpUp = new THREE.Vector3(0, 1, 0);
const _tmpForward = new THREE.Vector3();
const _tmpPitchObj = new THREE.Object3D();

function updatePlayer(dt) {
  if (state.phase !== 'playing') return;
  const lvl = LEVELS[state.levelIndex];
  const speed = lvl.speed;

  // 输入 → 推力
  const accel = new THREE.Vector3();
  if (keys['KeyW'] || keys['ArrowUp']) accel.z -= 1;
  if (keys['KeyS'] || keys['ArrowDown']) accel.z += 1;
  if (keys['KeyA'] || keys['ArrowLeft']) accel.x -= 1;
  if (keys['KeyD'] || keys['ArrowRight']) accel.x += 1;
  if (keys['KeyQ']) accel.y -= 1;
  if (keys['KeyE']) accel.y += 1;

  if (accel.lengthSq() > 0) accel.normalize();

  // Shift 加速 / 减速;Space 已用于信号弹
  const boost = (keys['ShiftLeft'] || keys['ShiftRight']) ? speed.boost : 1;

  // 巡航动量：玩家始终以 cruise 速度前进
  const cruise = -speed.cruise * 14 * boost;
  accel.z += -1; // 默认向 -Z 推进
  accel.multiplyScalar(speed.strafe * 9 * boost);
  accel.z += cruise;

  // 简单阻尼
  velocity.add(accel.multiplyScalar(dt));
  velocity.multiplyScalar(Math.pow(0.92, dt * 60));

  // 应用到 player + 相机 (FPS)
  player.position.addScaledVector(velocity, dt);

  // 视野俯仰偏航：鼠标未启用，用 WSAD 微弱倾斜
  const targetPitch = (keys['KeyS'] ? 0.2 : 0) - (keys['KeyW'] ? 0.18 : 0);
  const targetRoll  = (keys['KeyA'] ? -0.3 : 0) + (keys['KeyD'] ? 0.3 : 0);
  camera.rotation.x += (targetPitch - camera.rotation.x) * Math.min(1, dt * 4);
  // roll
  const rollLerp = Math.min(1, dt * 5);
  // 暂存相机 rotation.z
  camera.rotation.z += ((keys['KeyA'] ? -0.3 : 0) + (keys['KeyD'] ? 0.3 : 0) - camera.rotation.z) * rollLerp;

  // 始终面朝飞行方向
  _tmpForward.set(velocity.x, velocity.y, velocity.z);
  if (_tmpForward.lengthSq() > 0.01) {
    _tmpForward.normalize();
    const target = Math.atan2(_tmpForward.x, -_tmpForward.z);
    let cur = player.rotation.y;
    // 模型本身已经旋转了 Math.PI 让头朝 -Z，因此 player 不需要再额外转
    // 实际我们让 player.rotation.y 轻微跟随
    cur += (target - cur) * Math.min(1, dt * 2);
    player.rotation.y = cur;
  }

  // 视图模式
  applyViewMode(dt);
}

function applyViewMode(dt) {
  if (state.viewMode === 0) {
    player.visible = false;
    // 第一人称：相机在飞船内
    const localOffset = new THREE.Vector3(0, 1.6, 2.6);
    localOffset.applyEuler(player.rotation);
    camera.position.lerp(player.position.clone().add(localOffset), Math.min(1, dt * 8));
    reticleEl.classList.add('active');
  } else if (state.viewMode === 1) {
    player.visible = true;
    // 第三人称追逐：相机在飞船后方
    const back = new THREE.Vector3(0, 3, 12).applyEuler(new THREE.Euler(0, player.rotation.y, 0));
    const targetPos = player.position.clone().add(back);
    camera.position.lerp(targetPos, Math.min(1, dt * 5));
    camera.lookAt(player.position);
    reticleEl.classList.add('active');
  } else {
    player.visible = true;
    // 顶视图：看飞行走廊
    const targetPos = player.position.clone().add(new THREE.Vector3(0, 60, 10));
    camera.position.lerp(targetPos, Math.min(1, dt * 4));
    camera.lookAt(player.position.x, player.position.y, player.position.z - 30);
    reticleEl.classList.remove('active');
  }
  // 让相机也跟随 player 的 pitch
  if (state.viewMode !== 1) {
    const lookTarget = player.position.clone().add(new THREE.Vector3(0, 0, -30));
    camera.lookAt(lookTarget);
  }
}

/* ---------- 碰撞 ---------- */
const _tmpV = new THREE.Vector3();
function checkCollisions(dt) {
  if (state.phase !== 'playing') return;

  // 信标收集（近距）
  beaconGroup.children.forEach(child => {
    if (child.userData?.type !== 'beacon') return;
    if (child.userData.collected) return;
    _tmpV.copy(child.position).sub(player.position);
    if (_tmpV.lengthSq() < 8) {
      child.userData.collected = true;
      child.visible = false;
      child.userData.halo.visible = false;
      state.beaconsCollected += 1;
      state.combo += 1;
      state.score += 50 + state.combo * 10;
      audio.collect();
      spawnBurst(child.position, 0x9ce6ff, 22, 1.4);
    }
  });

  // 撞击陨石
  asteroidGroup.children.forEach(a => {
    _tmpV.copy(a.position).sub(player.position);
    if (_tmpV.lengthSq() < (a.scale.x + 2) ** 2) {
      // 撞到
      a.position.x += (Math.random() - 0.5) * 8;
      a.position.z += (Math.random() - 0.5) * 8;
      state.shield = Math.max(0, state.shield - 12);
      state.combo = 0;
      state.asteroidsHit += 1;
      spawnBurst(player.position.clone().add(_tmpV.clone().multiplyScalar(0.4)), 0xff7a59, 28, 1.6);
      audio.hit();
      updateHUD();
      if (state.shield <= 0) {
        endGame(false);
      }
    }
  });

  // 抵达目标
  if (targetObj) {
    _tmpV.copy(targetObj.position).sub(player.position);
    state.distance = Math.round(_tmpV.length());
    if (_tmpV.lengthSq() < 80) {
      endGame(true);
    }
  }

  // 信号弹飞行
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.position.addScaledVector(p.userData.vel, dt);
    p.userData.life -= dt;
    if (p.userData.life <= 0) {
      projectileGroup.remove(p);
      p.geometry.dispose(); p.material.dispose();
      projectiles.splice(i, 1);
    }
  }

  // fx
  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i];
    f.position.addScaledVector(f.userData.vel, dt);
    f.material.opacity = Math.max(0, f.userData.life);
    f.userData.life -= dt * 1.4;
    f.userData.vel.multiplyScalar(0.96);
    if (f.userData.life <= 0) {
      fxGroup.remove(f);
      f.geometry.dispose(); f.material.dispose();
      fxList.splice(i, 1);
    }
  }
}

/* ---------- HUD 更新 ---------- */
function updateHUD() {
  const lvl = LEVELS[state.levelIndex];
  $('level-eyebrow').textContent = `任务 ${String(state.levelIndex + 1).padStart(2, '0')} / ${String(LEVELS.length).padStart(2, '0')}`;
  $('level-name').textContent = lvl.name;
  $('level-objective').textContent = lvl.objective;
  $('shield-num').textContent = Math.max(0, Math.round(state.shield));
  $('beacon-num').textContent = state.beaconsLeft;
  $('score-num').textContent = state.score;
  $('distance-num').textContent = state.distance > 0 ? `${state.distance} u` : '—';

  const shieldBar = $('shield-bar');
  shieldBar.style.width = Math.max(0, state.shield) + '%';
  shieldBar.classList.toggle('low', state.shield < 35);

  const beaconBar = $('beacon-bar');
  beaconBar.style.width = Math.min(100, (state.beaconsLeft / 3) * 100) + '%';
}

/* ---------- 关卡 ---------- */
async function startLevel(idx) {
  state.levelIndex = idx;
  state.shield = 100;
  state.beaconsLeft = 3;
  state.combo = 0;
  state.beaconsCollected = 0;
  state.asteroidsHit = 0;
  state.distance = 0;
  state.score = 0;
  state.traveled = 0;
  state.startedAt = performance.now();
  const lvl = LEVELS[idx];

  // 场景环境
  scene.background = new THREE.Color(lvl.sky);
  scene.fog.color = new THREE.Color(lvl.sky);
  scene.fog.density = lvl.fog;
  ambient.intensity = lvl.ambient;
  sunLight.color = new THREE.Color(lvl.sunColor);
  sunLight.intensity = lvl.sunIntensity;
  sunLight.position.set(0, 60, -600);

  // 行星
  planetGroup.clear();
  const planet = buildPlanetSphere(lvl);
  planetGroup.add(planet);

  buildAsteroidField(lvl);
  buildBeacons(lvl);
  await buildPlayer(lvl);
  await buildTarget(lvl);
  buildDecorProps(lvl).catch(() => {});

  // 摄像机与 player 同步
  camera.position.copy(player.position).add(new THREE.Vector3(0, 1.6, 2.6));
  camera.rotation.set(0, 0, 0);

  reticleEl.classList.add('active');

  updateHUD();

  // 控制提示淡入淡出
  const hint = $('controls-hint');
  hint.classList.remove('faded');
  setTimeout(() => hint.classList.add('faded'), 4500);
}

async function nextLevel() {
  if (state.levelIndex + 1 >= LEVELS.length) {
    endGame(true);
    return;
  }
  await startLevel(state.levelIndex + 1);
  $('end-screen').setAttribute('hidden', '');
}

/* ---------- 流程控制 ---------- */
function pauseGame() {
  state.phase = 'paused';
  $('pause-screen').removeAttribute('hidden');
}
function resumeGame() {
  state.phase = 'playing';
  state.startedAt = performance.now() - state.elapsedMs;
  $('pause-screen').setAttribute('hidden', '');
}
async function startGame() {
  audio.init();
  $('title-screen').setAttribute('hidden', '');
  await startLevel(0);
  state.phase = 'playing';
  state.startedAt = performance.now();
}
async function endGame(success) {
  state.phase = 'ending';
  reticleEl.classList.remove('active');
  const lvl = LEVELS[state.levelIndex];
  state.totalScore += state.score;
  const endEyebrow = $('end-eyebrow');
  const endTitle = $('end-title');
  const endSummary = $('end-summary');
  const endStats = $('end-stats');
  endStats.innerHTML = '';

  const isFinal = success && state.levelIndex + 1 >= LEVELS.length;
  endEyebrow.textContent = success ? (isFinal ? 'MISSION COMPLETE' : `第 ${state.levelIndex + 1} 关完成`) : 'MISSION FAILED';
  endTitle.textContent = success
    ? (isFinal ? '你已成为合格的深空领航员' : `下一关：${LEVELS[state.levelIndex + 1].name}`)
    : '护盾归零';
  endSummary.textContent = success
    ? (isFinal
        ? `三关全部完成。陨石撞击 ${state.asteroidsHit} 次，信标 ${state.beaconsCollected} 个，总得分 ${state.totalScore}。`
        : `${lvl.objective}完成，得分 ${state.score}。`)
    : `${lvl.name} 中护盾耗尽。再来一次？`;

  const stats = success
    ? [
        ['得分', state.score],
        ['信标', state.beaconsCollected],
        ['撞击', state.asteroidsHit]
      ]
    : [
        ['护盾', 0],
        ['信标', state.beaconsCollected],
        ['得分', state.score]
      ];
  stats.forEach(([label, value]) => {
    const div = document.createElement('div');
    div.innerHTML = `<b>${value}</b><span>${label}</span>`;
    endStats.appendChild(div);
  });

  const restart = $('restart-mission');
  if (success && !isFinal) {
    restart.textContent = '下一关 →';
    restart.onclick = async () => { audio.click(); await nextLevel(); };
  } else {
    restart.textContent = '重新开始';
    restart.onclick = async () => { audio.click(); await restartGame(); };
  }
  $('end-screen').removeAttribute('hidden');
  if (success) audio.win(); else audio.lose();
}
async function restartGame() {
  state.totalScore = 0;
  $('end-screen').setAttribute('hidden', '');
  await startGame();
}

/* ---------- 启动循环 ---------- */
let lastT = performance.now();
function tick(t) {
  requestAnimationFrame(tick);
  const dt = Math.min(0.05, (t - lastT) / 1000);
  lastT = t;

  // 时间计数
  if (state.phase === 'playing') {
    state.elapsedMs = t - state.startedAt;
    const remaining = Math.max(0, LEVELS[state.levelIndex].time - state.elapsedMs / 1000);
    $('level-objective').textContent = `${LEVELS[state.levelIndex].objective} · 剩余 ${remaining.toFixed(0)}s`;
    if (remaining <= 0) {
      endGame(false);
    }
  }

  // 玩家
  updatePlayer(dt);
  // 星空和行星缓慢自转
  starfield.rotation.y += dt * 0.005;
  if (targetObj) targetObj.rotation.y += targetObj.userData.spin || 0;
  // 信标浮动 + 旋转
  beaconGroup.children.forEach(child => {
    if (child.userData?.type !== 'beacon') return;
    child.position.y = child.userData.initialY + Math.sin(performance.now() * 0.001 + child.userData.phase) * 0.8;
    child.rotation.y += dt * 1.2;
    child.rotation.x += dt * 0.7;
    if (child.userData.halo) {
      child.userData.halo.position.copy(child.position);
      child.userData.halo.lookAt(camera.position);
    }
  });
  // 小行星自转
  asteroidGroup.children.forEach(a => {
    a.rotation.x += a.userData.angularVel.x * dt;
    a.rotation.y += a.userData.angularVel.y * dt;
    a.rotation.z += a.userData.angularVel.z * dt;
  });
  // 距离推进
  if (state.phase === 'playing' && targetObj) {
    state.distance = Math.round(targetObj.position.distanceTo(player.position));
  }

  checkCollisions(dt);
  audio.thrust();

  renderer.render(scene, camera);
}

/* ---------- 启动 ---------- */
async function init() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  scene.add(starfield);
  // 初始化场景但玩家在标题屏之外
  // 标题屏操作
  $('start-mission').addEventListener('click', async () => { audio.init(); await startGame(); });
  $('quit-mission').addEventListener('click', async () => {
    audio.click();
    $('pause-screen').setAttribute('hidden', '');
    $('title-screen').removeAttribute('hidden');
    state.phase = 'title';
    scene.background = new THREE.Color(0x040814);
    camera.position.set(0, 8, 30);
    starfield.rotation.set(0, 0, 0);
  });
  $('resume-mission').addEventListener('click', () => { audio.click(); resumeGame(); });

  // 启动 RAF 循环
  requestAnimationFrame(tick);
}

init();


