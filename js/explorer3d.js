/* ============================================================
 * \u6df1\u7a7a\u4fe1\u6807\u6551\u63f4 \u00b7 Deep Space Beacon Run
 * \u771f\u5b9e NASA 3D \u6a21\u578b \u00b7 Three.js \u00b7 6DOF \u7b2c\u4e00/\u4e09\u4eba\u79f0\u64cd\u63a7
 * ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from './vendor/three/GLTFLoader.js';

const MODEL_BASE = '/assets/models/';
const PI2 = Math.PI * 2;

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
    const obj = await Promise.race([
      loadGLB(file),
      new Promise(function(_, rej) { setTimeout(function() { rej(new Error("GLB timeout")); }, 4000); })
    ]);
    cache[file] = obj;
    return obj.clone(true);
  } catch (err) {
    const fb = buildPrimitiveFallback(file);
    cache[file] = fb;
    return fb.clone(true);
  }
}
function buildPrimitiveFallback(file) {
  const g = new THREE.Group();
  // Main fuselage - elongated capsule (along Z axis so nose faces -Z)
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.55, 2.8, 6, 12),
    new THREE.MeshStandardMaterial({ color: 0xd6dff0, metalness: 0.7, roughness: 0.35, emissive: 0x223040, emissiveIntensity: 0.4 })
  );
  body.rotation.x = Math.PI / 2;
  g.add(body);
  // Pointed nose cone (points -Z = forward)
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.2, 12),
    new THREE.MeshStandardMaterial({ color: 0xb8c8e0, metalness: 0.7, roughness: 0.3 })
  );
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0, -2.0);
  g.add(nose);
  // Wings - span X axis (perpendicular to forward -Z)
  const wingShape = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.05, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x9fb3d8, metalness: 0.4, roughness: 0.55, emissive: 0x1a2336, emissiveIntensity: 0.4 })
  );
  wingShape.position.set(0.95, 0, 0);
  wingShape.rotation.z = -0.18;
  g.add(wingShape);
  const wingShape2 = wingShape.clone();
  wingShape2.position.set(-0.95, 0, 0);
  wingShape2.rotation.z = 0.18;
  g.add(wingShape2);
  // Vertical stabilizer (at +Z rear)
  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.9, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x9fb3d8 })
  );
  tail.position.set(0, 0.35, 1.3);
  g.add(tail);
  // Engine glow at rear (+Z)
  const engine = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0x9ce6ff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  engine.position.set(0, 0, 1.5);
  g.add(engine);
  // small cockpit window highlight
  const windowM = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xfff6cf, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  windowM.position.set(0, 0.18, -1.0);
  g.add(windowM);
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
/* ---------- 模型加载 ---------- */
const LEVELS = [
  {
    id: 'neo',
    name: '\u8fd1\u5730 NEO \u95ea\u907f',
    objective: '抵达和平号空间站',
    player: 'apollo_lm_unpacked.glb',
    target: { file: 'mir_unpacked.glb', scale: 4, label: '和平号空间站' },
    asteroids: { count: 220, range: 280, sizeRange: [1.5, 6.0] },
    beacons: 3,
    distance: 1200,
    time: 120,
    sky: '#142440',
    fog: 0.0005,
    ambient: 2.0,
    sunColor: 0xfff0c2,
    sunIntensity: 2.8,
    starColor: 0xffffff,
    skybox: 'orbit',
    speed: { cruise: 1.0, boost: 2.4, strafe: 0.65 },
    collectables: ['jwst_unpacked.glb', 'spitzer_unpacked.glb'],
    planet: { radius: 110, distance: 380, color: 0x4ea0ff, glow: 0x80c5ff, ring: 0x9ec6ff, mood: 'earth', tiltDeg: -8 }
  },
  {
    id: 'jupiter',
    name: '木星极地追踪',
    objective: '回收 5 枚 JWST 信标',
    player: 'apollo_lm_unpacked.glb',
    target: { file: 'cassini_unpacked.glb', scale: 1.5, label: '卡西尼号' },
    asteroids: { count: 180, range: 500, sizeRange: [1.2, 4.5] },
    beacons: 5,
    distance: 1800,
    time: 150,
    sky: '#0e0820',
    fog: 0.0007,
    ambient: 1.2,
    sunColor: 0xfff0c2,
    sunIntensity: 3.2,
    starColor: 0xffeacc,
    skybox: 'jupiter',
    planet: { radius: 180, distance: 520, color: 0xdca778, glow: 0xffd6a0, ring: 0xe6b585, mood: 'jupiter', tiltDeg: -3 },
    speed: { cruise: 1.2, boost: 2.6, strafe: 0.7 },
    collectables: ['cassini_unpacked.glb', 'jwst_unpacked.glb', 'apollo_lm_unpacked.glb']
  },
  {
    id: 'sun',
    name: '太阳贴身冲刺',
    objective: '三次掠过帕克探针',
    player: 'apollo_lm_unpacked.glb',
    target: { file: 'parker_unpacked.glb', scale: 4, label: '和平号空间站' },
    asteroids: { count: 140, range: 450, sizeRange: [2.0, 6.0] },
    beacons: 0,
    distance: 1400,
    time: 110,
    sky: '#3a1500',
    fog: 0.0006,
    ambient: 1.4,
    sunColor: 0xffd17a,
    sunIntensity: 7.5,
    starColor: 0xffeac0,
    skybox: 'sun',
    planet: { radius: 240, distance: 720, color: 0xffc04a, glow: 0xffe27a, ring: 0xffd17a, mood: 'sun', tiltDeg: 0 },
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
renderer.toneMappingExposure = 1.55;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0a1228, 0.0009);

const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 6000);
camera.rotation.order = 'YXZ';

const ambient = new THREE.AmbientLight(0xf2f8ff, 1.4);
scene.add(ambient);

const sunLight = new THREE.PointLight(0xfff0c2, 4.0, 0, 1.8);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
scene.add(sunLight);

const hemi = new THREE.HemisphereLight(0xbcd6ff, 0x3a2818, 1.8);
scene.add(hemi);

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
});

/* ---------- 全局 ---------- */
function buildStarfield() {
  // Layer A: dense distant stars filling the sky (fog:false so always visible)
  const far = (() => {
    const N = 4200;
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0x9dc2ff),
      new THREE.Color(0xffd2a8),
      new THREE.Color(0xb5d8ff),
      new THREE.Color(0xffeac0)
    ];
    for (let i = 0; i < N; i++) {
      const r = 2800 + Math.random() * 1800;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      positions[i * 3]     = r * Math.sin(p) * Math.cos(t);
      positions[i * 3 + 1] = r * Math.cos(p);
      positions[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
      const c = palette[Math.floor(Math.random() * palette.length)];
      const boost = 1.6 + Math.random() * 0.8;
      colors[i * 3]     = Math.min(1, c.r * boost);
      colors[i * 3 + 1] = Math.min(1, c.g * boost);
      colors[i * 3 + 2] = Math.min(1, c.b * boost);
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 6.0, vertexColors: true, transparent: true, opacity: 1.0,
      sizeAttenuation: true, depthWrite: false, fog: false
    });
    return new THREE.Points(geom, mat);
  })();
  // Layer B: brighter closer named stars
  const near = (() => {
    const N = 600;
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xa6c8ff),
      new THREE.Color(0xffd6a8),
      new THREE.Color(0xffe5b8),
      new THREE.Color(0xc8b8ff)
    ];
    for (let i = 0; i < N; i++) {
      const r = 1500 + Math.random() * 1200;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      positions[i * 3]     = r * Math.sin(p) * Math.cos(t);
      positions[i * 3 + 1] = r * Math.cos(p);
      positions[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
      const c = palette[Math.floor(Math.random() * palette.length)];
      const boost = 2.0 + Math.random() * 1.2;
      colors[i * 3]     = Math.min(1, c.r * boost);
      colors[i * 3 + 1] = Math.min(1, c.g * boost);
      colors[i * 3 + 2] = Math.min(1, c.b * boost);
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 9.0, vertexColors: true, transparent: true, opacity: 1.0,
      sizeAttenuation: true, depthWrite: false, fog: false
    });
    return new THREE.Points(geom, mat);
  })();
  const g = new THREE.Group();
  g.add(far);
  g.add(near);
  return g;
}
const starfield = buildStarfield();
scene.add(starfield);

/* 太空尘埃层: 高速 +Z 飞过玩家，营造"高速穿越太空"的动感。 */
let dustField = null;
let dustVel = null;
const DUST_HALF = 700;
const DUST_HALF_X = 1400;
const DUST_HALF_Y = 700;
function buildDustField() {
  const N = 1400;
  const positions = new Float32Array(N * 3);
  const colors = new Float32Array(N * 3);
  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xbcd6ff),
    new THREE.Color(0xffd9a8),
    new THREE.Color(0xffeac0)
  ];
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - 0.5) * DUST_HALF_X;
    const y = (Math.random() - 0.5) * DUST_HALF_Y;
    const z = (Math.random() - 0.5) * (DUST_HALF * 2);
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3]     = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 2.6,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false
  });
  dustField = new THREE.Points(geom, mat);
  dustVel = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    dustVel[i * 3]     = (Math.random() - 0.5) * 0.8;
    dustVel[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
    dustVel[i * 3 + 2] = 70 + Math.random() * 200; // 70-270 u/s
  }
  return dustField;
}
buildDustField();
scene.add(dustField);

function updateDustField(dt) {
  if (!dustField) return;
  const pos = dustField.geometry.attributes.position.array;
  const pz = player ? player.position.z : 0;
  for (let i = 0; i < pos.length; i += 3) {
    pos[i]     += dustVel[i]     * dt;
    pos[i + 1] += dustVel[i + 1] * dt;
    pos[i + 2] += dustVel[i + 2] * dt;
    if (pos[i + 2] > pz + DUST_HALF) {
      pos[i]     = (Math.random() - 0.5) * DUST_HALF_X;
      pos[i + 1] = (Math.random() - 0.5) * DUST_HALF_Y;
      pos[i + 2] = pz - DUST_HALF - Math.random() * 300;
    }
  }
  dustField.geometry.attributes.position.needsUpdate = true;
}

/* 体积星云 */
function buildNebula() {
  const g = new THREE.Group();
  // Muted palette, lower opacity (avoid giant purple blobs in view)
  const palette = [0x183050, 0x2a1040, 0x301020, 0x102040, 0x200c30];
  for (let i = 0; i < 4; i++) {
    const r = 600 + Math.random() * 400;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(r, 24, 16),
      new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.04 + Math.random() * 0.04,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        fog: false
      })
    );
    const ang = Math.random() * PI2;
    const tilt = (Math.random() - 0.5) * 0.8;
    m.position.set(Math.cos(ang) * 1800, tilt * 800, Math.sin(ang) * 1800);
    m.userData.spin = (Math.random() - 0.5) * 0.002;
    g.add(m);
  }
  return g;
}
const nebulaGroup = buildNebula();
scene.add(nebulaGroup);

/* ---------- 行星/太阳近景 ---------- */
const planetGroup = new THREE.Group();
scene.add(planetGroup);
function buildPlanetSphere(level) {
  const g = new THREE.Group();
  if (!level.planet) return g;
  const { radius, color, glow, ring, mood, tiltDeg } = level.planet;
  const distance = level.planet.distance;
  // Position the planet in front-right of the player so it's visible from start
  const offX = mood === 'sun' ? 0 : radius * 0.7;
  const offY = mood === 'sun' ? radius * 0.35 : -radius * 0.20;

  // === Main planet body ===
  const sphereGeom = new THREE.SphereGeometry(radius, 96, 64);
  let sphereMat;
  if (mood === 'earth') {
    // Procedural Earth: blue water + green/tan continents using a noisy vertex color approach
    const colorAttr = new Float32Array(sphereGeom.attributes.position.count * 3);
    const baseWater = new THREE.Color(0x2860b0);
    const baseLand = new THREE.Color(0x3a6f30);
    const baseSand = new THREE.Color(0xa89070);
    const tmpV = new THREE.Vector3();
    for (let i = 0; i < sphereGeom.attributes.position.count; i++) {
      tmpV.fromBufferAttribute(sphereGeom.attributes.position, i).normalize();
      // Multi-octave smooth noise
      const n1 = Math.sin(tmpV.x * 2.3 + tmpV.y * 1.7) * Math.cos(tmpV.z * 2.1);
      const n2 = Math.sin(tmpV.x * 4.7 + tmpV.z * 3.9) * Math.cos(tmpV.y * 3.1);
      const n3 = Math.sin(tmpV.y * 6.3 + tmpV.z * 1.7);
      let t = (n1 * 0.55 + n2 * 0.30 + n3 * 0.15);
      const tmpT = new THREE.Color();
      let c;
      if (t > 0.05) {
        const tt = Math.min(1, (t - 0.05) * 0.9);
        c = tmpT.copy(baseLand).lerp(baseSand, tt * 0.6);
      } else if (t > -0.25) {
        const tt = (t + 0.25) / 0.30;
        c = tmpT.copy(baseWater).lerp(baseLand, tt * 0.7);
      } else {
        c = baseWater.clone();
      }
      const poleBlend = Math.max(0, (Math.abs(tmpV.y) - 0.72) / 0.28);
      if (poleBlend > 0) c.lerp(new THREE.Color(0xeff5fb), Math.min(1, poleBlend));
      colorAttr[i * 3]     = c.r;
      colorAttr[i * 3 + 1] = c.g;
      colorAttr[i * 3 + 2] = c.b;
    }
    sphereGeom.setAttribute('color', new THREE.BufferAttribute(colorAttr, 3));
    sphereMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.92, metalness: 0.02,
      emissive: 0x081a30, emissiveIntensity: 0.18
    });
  } else if (mood === 'jupiter') {
    // Jupiter bands: stripe by latitude
    const colorAttr = new Float32Array(sphereGeom.attributes.position.count * 3);
    const c1 = new THREE.Color(0xc88f5c); // mid band
    const c2 = new THREE.Color(0xefd3a8); // light band
    const c3 = new THREE.Color(0x8a5a3b); // dark band
    const c4 = new THREE.Color(0xffefd8); // highlight
    const tmpV = new THREE.Vector3();
    for (let i = 0; i < sphereGeom.attributes.position.count; i++) {
      tmpV.fromBufferAttribute(sphereGeom.attributes.position, i).normalize();
      const lat = tmpV.y;
      // turbulence by longitude
      const turb = Math.sin(lat * 14 + Math.cos(tmpV.x * 6) * 2) * 0.5 + 0.5;
      let c;
      const band = Math.sin(lat * 12) * 0.5 + 0.5;
      if (band > 0.85) c = c2.clone().lerp(c4, turb * 0.5);
      else if (band > 0.55) c = c1.clone();
      else if (band > 0.25) c = c3.clone().lerp(c1, band * 2);
      else c = c3.clone();
      // Great red spot near (x=0.5, y=-0.3)
      const spot = Math.exp(-((tmpV.x - 0.55) * (tmpV.x - 0.55) * 6 + (tmpV.y + 0.3) * (tmpV.y + 0.3) * 12));
      if (spot > 0.05) c.lerp(new THREE.Color(0xc94c2a), Math.min(0.9, spot * 1.5));
      colorAttr[i * 3]     = c.r;
      colorAttr[i * 3 + 1] = c.g;
      colorAttr[i * 3 + 2] = c.b;
    }
    sphereGeom.setAttribute('color', new THREE.BufferAttribute(colorAttr, 3));
    sphereMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.55, metalness: 0.1,
      emissive: 0x6a3818, emissiveIntensity: 0.55
    });
  } else {
    // Sun: emissive dominant
    sphereMat = new THREE.MeshBasicMaterial({ color: 0xffd17a, fog: false });
  }

  const sphere = new THREE.Mesh(sphereGeom, sphereMat);
  sphere.position.set(offX, offY, -distance);
  if (tiltDeg) sphere.rotation.z = tiltDeg * Math.PI / 180;
  sphere.userData.spin = mood === 'sun' ? 0.05 : 0.008;
  g.add(sphere);

  // === Glow halo (outer atmosphere) ===
  if (glow && mood !== 'sun') {
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.04, 48, 32),
      new THREE.MeshBasicMaterial({
        color: glow, transparent: true, opacity: 0.18,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false
      })
    );
    halo.position.copy(sphere.position);
    g.add(halo);
    // Soft outermost halo (white-blue tint to avoid green-yellow band)
    const halo2 = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.10, 48, 32),
      new THREE.MeshBasicMaterial({
        color: 0xbfd6ff, transparent: true, opacity: 0.08,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false
      })
    );
    halo2.position.copy(sphere.position);
    g.add(halo2);
  }
  if (mood === 'sun') {
    // Sun corona
    const corona1 = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.06, 48, 32),
      new THREE.MeshBasicMaterial({
        color: 0xffb04a, transparent: true, opacity: 0.55,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false
      })
    );
    corona1.position.copy(sphere.position);
    g.add(corona1);
    const corona2 = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.3, 48, 32),
      new THREE.MeshBasicMaterial({
        color: 0xff8a30, transparent: true, opacity: 0.25,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false
      })
    );
    corona2.position.copy(sphere.position);
    g.add(corona2);
  }

  // === Ring (Saturn-like for jupiter/sun, soft band for earth/sun) ===
  if (ring && (mood === 'jupiter' || mood === 'sun')) {
    const ringGeom = new THREE.RingGeometry(radius * 1.25, radius * 1.95, 128);
    // gradient via vertex colors
    const colorAttr = new Float32Array(ringGeom.attributes.position.count * 3);
    const inner = new THREE.Color(0xfff0d6);
    const outer = new THREE.Color(ring);
    const tmpV = new THREE.Vector3();
    for (let i = 0; i < ringGeom.attributes.position.count; i++) {
      tmpV.fromBufferAttribute(ringGeom.attributes.position, i);
      const r = tmpV.length();
      const t = (r - radius * 1.25) / (radius * 0.7);
      const c = inner.clone().lerp(outer, Math.min(1, Math.max(0, t)));
      colorAttr[i * 3] = c.r; colorAttr[i * 3 + 1] = c.g; colorAttr[i * 3 + 2] = c.b;
    }
    ringGeom.setAttribute('color', new THREE.BufferAttribute(colorAttr, 3));
    const ringMat = new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.55,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false
    });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.position.copy(sphere.position);
    ringMesh.rotation.x = Math.PI / 2 + (tiltDeg || 0) * Math.PI / 180;
    ringMesh.rotation.z = 0.06;
    g.add(ringMesh);
  }

  // === Moon (earth only) ===
  if (mood === 'earth') {
    const moonGeom = new THREE.SphereGeometry(radius * 0.18, 24, 16);
    const moonMat = new THREE.MeshStandardMaterial({
      color: 0xd1d3d9, roughness: 0.9, metalness: 0.05,
      emissive: 0x222222, emissiveIntensity: 0.4
    });
    const moon = new THREE.Mesh(moonGeom, moonMat);
    moon.userData.orbit = { radius: radius * 1.7, phase: 0, speed: 0.6 };
    moon.userData.spin = 0.01;
    // initial position computed in tick
    g.add(moon);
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
  // Brighter, more varied palette so asteroids read clearly against deep space
  const colors = [0xa89c8a, 0xc8b69a, 0x8a7e72, 0xb5a08a, 0x9c8a76, 0xd4c4a8, 0x7e726a, 0xbfa888];
  for (let i = 0; i < count; i++) {
    const size = THREE.MathUtils.lerp(sizeRange[0], sizeRange[1], Math.random());
    const color = colors[Math.floor(Math.random() * colors.length)];
    const mat = new THREE.MeshStandardMaterial({
      color, roughness: 0.7, metalness: 0.12, flatShading: true,
      emissive: new THREE.Color(color).multiplyScalar(0.18),
      emissiveIntensity: 1.0
    });
    const mesh = new THREE.Mesh(baseGeom, mat);
    mesh.scale.setScalar(size);
    // forward 为玩家前方的距离（正数），陨石分布在玩家前方 z = -40..-(40+range)
    const forward = 40 + Math.random() * range;
    const lateral = (Math.random() - 0.5) * range * 0.9;
    const vertical = (Math.random() - 0.5) * range * 0.55;
    mesh.position.set(lateral, vertical, -forward);
    mesh.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI);
    mesh.castShadow = true;
    mesh.userData.angularVel = new THREE.Vector3((Math.random()-0.5)*0.4, (Math.random()-0.5)*0.4, (Math.random()-0.5)*0.4);
    // Drift toward +Z so asteroids visibly approach the player (in front of camera/ship).
    // Range of speeds keeps the field from looking uniform; lateral drift is tiny so motion reads as forward.
    mesh.userData.vel = new THREE.Vector3(
      (Math.random()-0.5) * 1.5,
      (Math.random()-0.5) * 1.0,
      6 + Math.random() * 14
    );
    mesh.userData.forward = forward;
    mesh.userData.lateral = lateral;
    mesh.userData.vertical = vertical;
    mesh.userData.range = range;
    mesh.userData.sizeRange = sizeRange;
    mesh.userData.dead = false;
    mesh.userData.nearPulsed = false;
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
      color: 0x9ce6ff, emissive: 0x58c8ff, emissiveIntensity: 1.5,
      metalness: 0.3, roughness: 0.2
    });
    const mesh = new THREE.Mesh(geo, mat);
    const t = (i + 1) / (level.beacons + 1);
    mesh.position.set(
      Math.sin(i * 1.7) * 22,
      Math.cos(i * 1.3) * 8 + 6,
      -t * level.distance * 0.85
    );
    mesh.userData = {
      type: 'beacon', index: i,
      initialY: mesh.position.y,
      collected: false,
      phase: Math.random() * Math.PI * 2
    };
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 1.15, 32),
      new THREE.MeshBasicMaterial({ color: 0x9ce6ff, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    halo.position.copy(mesh.position);
    mesh.userData.halo = halo;
    beaconGroup.add(mesh, halo);
  }
}
/* ---------- 模型加载 ---------- */
let player = null;
let engineFlame = null;
let engineParticles = null;
let engineParticleList = [];
async function buildPlayer(level) {
  if (player) {
    scene.remove(player);
    player.traverse(o => { if (o.isMesh) o.geometry?.dispose(); });
  }
  // Show fallback ship immediately so user sees it on first frame
  const playerScale = level.player.includes('apollo') ? 1.6 : level.player.includes('voyager') ? 1.2 : 0.7;
  player = buildPrimitiveFallback(level.player);
  player.scale.setScalar(playerScale);
  player.position.set(0, 6, 30);
  scene.add(player);
  // Try to upgrade to real GLB model in background
  getModel(level.player).then(realModel => {
    if (!realModel || realModel === player) return;
    realModel.scale.setScalar(playerScale);
    realModel.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    realModel.position.copy(player.position);
    realModel.quaternion.copy(player.quaternion);
    scene.remove(player);
    player.traverse(o => { if (o.isMesh) o.geometry?.dispose(); });
    player = realModel;
    scene.add(player);
  }).catch(() => {});
  // Attach engine flame & particles to fallback
  engineFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.4, 1.8, 14, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x9ce6ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  engineFlame.rotation.x = Math.PI / 2;
  engineFlame.position.set(0, 0, 1.4);
  player.add(engineFlame);
  engineParticles = new THREE.Group();
  player.add(engineParticles);
  return player;
}


function spawnEngineParticle() {
  if (!engineParticles) return;
  const g = new THREE.SphereGeometry(0.12, 6, 4);
  const m = new THREE.MeshBasicMaterial({
    color: Math.random() > 0.5 ? 0x9ce6ff : 0xffffff,
    transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const p = new THREE.Mesh(g, m);
  p.position.set(0, 0, 1.4);
  // 沿模型 +Z 喷出
  p.userData = {
    vel: new THREE.Vector3(0, 0, 28 + Math.random() * 14),
    life: 0.6 + Math.random() * 0.4,
    scale: 0.6 + Math.random() * 0.6
  };
  p.scale.setScalar(p.userData.scale);
  engineParticles.add(p);
  engineParticleList.push(p);
}

function updateEngineParticles(dt) {
  for (let i = engineParticleList.length - 1; i >= 0; i--) {
    const p = engineParticleList[i];
    p.position.addScaledVector(p.userData.vel, dt);
    p.userData.life -= dt;
    p.material.opacity = Math.max(0, p.userData.life * 1.6);
    p.scale.setScalar(p.userData.scale * Math.max(0.2, p.userData.life));
    if (p.userData.life <= 0) {
      engineParticles.remove(p);
      p.geometry.dispose(); p.material.dispose();
      engineParticleList.splice(i, 1);
    }
  }
}

/* ---------- 目标 ---------- */
let targetObj = null;
async function buildTarget(level) {
  if (targetObj) scene.remove(targetObj);
  // Show fallback target immediately
  const fbScale = level.target.scale;
  targetObj = buildPrimitiveFallback(level.target.file);
  targetObj.scale.setScalar(fbScale);
  targetObj.position.set(0, 12, -level.distance);
  targetObj.userData.spin = 0.005;
  scene.add(targetObj);
  // Add the target ring (visible indicator)
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(level.target.scale * 2.4, level.target.scale * 2.7, 64),
    new THREE.MeshBasicMaterial({ color: 0x79f7c5, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  ring.userData.isTargetRing = true;
  targetObj.add(ring);
  ring.position.set(0, 0, 0);
  ring.rotation.x = Math.PI / 2;
  // Upgrade to real GLB model in background
  getModel(level.target.file).then(realModel => {
    if (!realModel || realModel === targetObj) return;
    realModel.scale.setScalar(fbScale);
    realModel.position.copy(targetObj.position);
    scene.remove(targetObj);
    targetObj.traverse(o => { if (o.isMesh) o.geometry?.dispose(); });
    targetObj = realModel;
    targetObj.userData.spin = 0.005;
    scene.add(targetObj);
    // re-attach ring to new model
    const newRing = new THREE.Mesh(
      new THREE.RingGeometry(level.target.scale * 2.4, level.target.scale * 2.7, 64),
      ring.material
    );
    newRing.userData.isTargetRing = true;
    targetObj.add(newRing);
    newRing.position.set(0, 0, 0);
    newRing.rotation.x = Math.PI / 2;
  }).catch(() => {});
}

async function buildDecorProps(level) {
  propGroup.clear();
  const files = level.collectables || [];
  for (let index = 0; index < files.length; index++) {
    const file = files[index];
    try {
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
    } catch (e) { /* 陝瓦信标 */ }
  }
}

/* ---------- 小行星 ---------- */
const projectileGroup = new THREE.Group();
scene.add(projectileGroup);
const projectiles = [];
function spawnBeacon() {
  if (state.beaconsLeft <= 0) return;
  const geo = new THREE.SphereGeometry(0.3, 12, 8);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffd17a });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(camera.position);
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  mesh.position.add(dir.clone().multiplyScalar(1.5));
  mesh.userData = { vel: dir.multiplyScalar(80), life: 5, type: 'signal', damage: 35 };
  const trail = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd17a, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  mesh.add(trail);
  projectileGroup.add(mesh);
  projectiles.push(mesh);
  state.beaconsLeft -= 1;
  updateHUD();
  audio.beacon();
}

/* ---------- 行星/太阳近景 ---------- */
const fxGroup = new THREE.Group();
scene.add(fxGroup);
const fxList = [];
function spawnBurst(position, color = 0xffb060, count = 18, scale = 1) {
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
    fxList.push(p);
  }
}
/* ---------- 全局 ---------- */
const state = {
  phase: 'title',
  levelIndex: 0,
  shield: 100,
  beaconsLeft: 3,
  score: 0,
  combo: 0,
  startedAt: 0,
  elapsedMs: 0,
  distance: 0,
  traveled: 0,
  viewMode: 0,
  totalScore: 0,
  asteroidsHit: 0,
  asteroidsDestroyed: 0,
  beaconsCollected: 0,
  passCount: 0,
  bestStreak: 0
};

/* 6DOF 飞行状态 */
const flight = {
  yaw: Math.PI,
  pitch: 0,
  roll: 0,
  targetRoll: 0,
  targetPitch: 0,
  speed: 0,
  shake: 0,
  hitFlash: 0,
  invuln: 0,
  nearMissPulse: 0,
  slowmo: 1,
  boostTrail: 0,
  targetLock: 0
};

const keys = {};
window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Escape') {
    if (state.phase === 'playing') pauseGame();
    else if (state.phase === 'paused') resumeGame();
    return;
  }
  if (state.phase !== 'playing') return;
  keys[e.code] = true;
  if (e.code === 'Space') { e.preventDefault(); spawnBeacon(); }
  if (e.code === 'KeyF') cycleView();
  if (e.code === 'KeyR' && state.beaconsLeft < 3) {
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

function cycleView() {
  state.viewMode = (state.viewMode + 1) % 3;
  audio.click();
}

/* ---------- 全局 ---------- */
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
  function engineHum(intensity) {
    const c = ensure(); if (!c) return;
    if (c._hum) { c._hum.gain.value = 0.02 * intensity; return; }
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sawtooth'; o.frequency.value = 90;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    g.gain.value = 0.02 * intensity;
    o.connect(lp).connect(g).connect(c.destination);
    o.start();
    c._hum = g;
  }
  return {
    init: ensure,
    thrust: () => { engineHum(flight.boostTrail); },
    beacon: () => blip(880, 0.18, 'triangle', 0.07),
    collect: () => { blip(660, 0.12, 'sine', 0.05); setTimeout(()=>blip(990, 0.14, 'sine', 0.05), 90); },
    hit: () => { noise(0.4, 0.16, 120); setTimeout(()=>blip(120, 0.18, 'sawtooth', 0.08), 30); },
    nearMiss: () => blip(1320, 0.06, 'sine', 0.04),
    win: () => { blip(523, 0.18, 'triangle', 0.07); setTimeout(()=>blip(659, 0.18, 'triangle', 0.07), 160); setTimeout(()=>blip(784, 0.3, 'triangle', 0.08), 320); },
    lose: () => { blip(220, 0.3, 'sawtooth', 0.08); setTimeout(()=>blip(110, 0.5, 'sawtooth', 0.08), 280); },
    click: () => blip(440, 0.05, 'square', 0.04)
  };
})();
/* ---------- 推进 & 视角 6DOF + 鼨标 ---------- */
const _tmpForward = new THREE.Vector3();
function updatePlayer(dt) {
  if (state.phase !== 'playing') {
    flight.boostTrail *= 0.95;
    flight.shake *= 0.9;
    flight.hitFlash = Math.max(0, flight.hitFlash - dt * 2.5);
    return;
  }
  const effDt = dt * flight.slowmo;
  const lvl = LEVELS[state.levelIndex];
  const sp = lvl.speed;

  // 汽门 W/S Shift
  const fwd = (keys['KeyW'] || keys['ArrowUp'] ? 1 : 0) - (keys['KeyS'] || keys['ArrowDown'] ? 0.65 : 0);
  const boosting = (keys['ShiftLeft'] || keys['ShiftRight']) ? sp.boost : 1;
  const targetSpeed = Math.max(0, Math.min(1.05, fwd)) * sp.cruise * 14 * boosting;
  flight.speed += (targetSpeed - flight.speed) * Math.min(1, effDt * 1.6);
  flight.boostTrail += ((boosting > 1 ? 0.6 : 0) + (fwd > 0 ? 0.4 : 0) - flight.boostTrail) * Math.min(1, effDt * 5);
  flight.boostTrail = Math.max(0, Math.min(1, flight.boostTrail));

  // 平移 A/D Q/E?
  const strafe = new THREE.Vector3();
  if (keys['KeyA'] || keys['ArrowLeft'])  strafe.x -= 1;
  if (keys['KeyD'] || keys['ArrowRight']) strafe.x += 1;
  if (keys['KeyQ']) strafe.y -= 1;
  if (keys['KeyE']) strafe.y += 1;
  if (strafe.lengthSq() > 0) strafe.normalize();
  const sin = Math.sin(flight.yaw);
  const cos = Math.cos(flight.yaw);
  player.position.x += (strafe.x * cos + strafe.z * sin) * sp.strafe * 9 * effDt;
  player.position.z += (-strafe.x * sin + strafe.z * cos) * sp.strafe * 9 * effDt;
  player.position.y += strafe.y * sp.strafe * 9 * effDt;

  // 精碳
  _tmpForward.set(
    -Math.sin(flight.yaw) * Math.cos(flight.pitch),
     Math.sin(flight.pitch),
    -Math.cos(flight.yaw) * Math.cos(flight.pitch)
  );
  player.position.addScaledVector(_tmpForward, flight.speed * effDt);

  // 自动倾斜
  flight.targetRoll  = (keys['KeyA'] || keys['ArrowLeft']  ? -0.5 : 0)
                     + (keys['KeyD'] || keys['ArrowRight'] ?  0.5 : 0);
  flight.targetPitch = (keys['KeyS'] || keys['ArrowDown'] ? 0.15 : 0)
                     - (keys['KeyW'] || keys['ArrowUp']   ? 0.10 : 0);
  flight.roll  += (flight.targetRoll  - flight.roll)  * Math.min(1, effDt * 4);
  flight.pitch += (flight.targetPitch - flight.pitch) * Math.min(1, effDt * 3);

  // 片子 yaw/pitch/roll — use YXZ order so the ship behaves like an FPS camera
  player.rotation.order = 'YXZ';
  player.rotation.set(flight.pitch * 0.6, flight.yaw, flight.roll);

  // 
  flight.invuln = Math.max(0, flight.invuln - dt);
  flight.shake = Math.max(0, flight.shake - dt * 1.8);
  flight.hitFlash = Math.max(0, flight.hitFlash - dt * 2.5);
  flight.nearMissPulse = Math.max(0, flight.nearMissPulse - dt);
  if (flight.nearMissPulse <= 0 && flight.slowmo !== 1) {
    flight.slowmo += (1 - flight.slowmo) * Math.min(1, dt * 4);
    if (Math.abs(flight.slowmo - 1) < 0.01) flight.slowmo = 1;
  }

  //  引擎粒子搜尸: 
  if (flight.speed > 1) {
    const rate = Math.min(8, Math.floor(flight.speed / 4 + flight.boostTrail * 6));
    for (let i = 0; i < rate; i++) if (Math.random() < 0.6) spawnEngineParticle();
  }

  // ?
  if (targetObj) {
    const dist = targetObj.position.distanceTo(player.position);
    flight.targetProximity = dist;
    const dirToTarget = targetObj.position.clone().sub(player.position).normalize();
    const dot = _tmpForward.dot(dirToTarget);
    const inFront = dot > 0.94 && dist < 1500;
    flight.targetLock += ((inFront ? 1 : 0) - flight.targetLock) * Math.min(1, effDt * 4);
  }

  applyViewMode(effDt);
}

function applyViewMode(dt) {
  if (state.viewMode === 0) {
    player.visible = false;
    //  引擎粒子搜尸  (no roll)
    const eye = new THREE.Vector3(0, 1.4, 0.8);
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, flight.yaw, 0));
    eye.applyMatrix4(m);
    const target = player.position.clone().add(eye);
    if (flight.shake > 0) {
      target.x += (Math.random() - 0.5) * flight.shake * 0.5;
      target.y += (Math.random() - 0.5) * flight.shake * 0.5;
      target.z += (Math.random() - 0.5) * flight.shake * 0.5;
    }
    camera.position.lerp(target, Math.min(1, dt * 14));
    camera.rotation.set(flight.pitch, flight.yaw, flight.roll * 0.35);
    reticleEl?.classList.add('active');
  } else if (state.viewMode === 1) {
    player.visible = true;
    const back = new THREE.Vector3(0, 3, 14);
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, flight.yaw, 0));
    back.applyMatrix4(m);
    const target = player.position.clone().add(back);
    camera.position.lerp(target, Math.min(1, dt * 5));
    const lookAhead = new THREE.Vector3(0, 0, -10);
    const m2 = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, flight.yaw, 0));
    lookAhead.applyMatrix4(m2);
    camera.lookAt(player.position.clone().add(lookAhead));
    reticleEl?.classList.add('active');
  } else {
    player.visible = true;
    const target = player.position.clone().add(new THREE.Vector3(0, 90, 20));
    camera.position.lerp(target, Math.min(1, dt * 4));
    camera.lookAt(player.position.x, player.position.y - 20, player.position.z - 80);
    reticleEl?.classList.remove('active');
  }
}
/* ---------- 全局 ---------- */
const _tmpV = new THREE.Vector3();
function checkCollisions(dt) {
  if (state.phase !== 'playing') return;
  const effDt = dt * flight.slowmo;

  // 精碳
  beaconGroup.children.forEach(child => {
    if (child.userData?.type !== 'beacon') return;
    if (child.userData.collected) return;
    _tmpV.copy(child.position).sub(player.position);
    const reach = 7 + child.scale.x * 2;
    if (_tmpV.lengthSq() < reach * reach) {
      child.userData.collected = true;
      child.visible = false;
      if (child.userData.halo) child.userData.halo.visible = false;
      state.beaconsCollected += 1;
      state.combo += 1;
      state.bestStreak = Math.max(state.bestStreak, state.combo);
      state.score += 100 + state.combo * 25;
      audio.collect();
      spawnBurst(child.position, 0x9ce6ff, 30, 1.6);
      flight.shake = Math.min(1, flight.shake + 0.2);
    }
  });

  // 信标 驱过
  for (let pi = projectiles.length - 1; pi >= 0; pi--) {
    const p = projectiles[pi];
    p.position.addScaledVector(p.userData.vel, effDt);
    p.userData.life -= dt;
    let consumed = false;
    for (let ai = 0; ai < asteroidGroup.children.length; ai++) {
      const a = asteroidGroup.children[ai];
      if (a.userData.dead) continue;
      _tmpV.copy(a.position).sub(p.position);
      if (_tmpV.lengthSq() < (a.scale.x + 0.8) ** 2) {
        spawnBurst(a.position.clone(), 0xffd17a, 22, a.scale.x * 0.6);
        spawnBurst(a.position.clone(), 0xffe27a, 10, a.scale.x * 0.3);
        a.userData.dead = true; a.visible = false;
        state.asteroidsDestroyed += 1;
        state.combo += 1;
        state.score += 25 + state.combo * 5;
        audio.collect();
        consumed = true;
        break;
      }
    }
    if (consumed || p.userData.life <= 0) {
      projectileGroup.remove(p);
      p.geometry.dispose(); p.material.dispose();
      projectiles.splice(pi, 1);
    }
  }

  // 信标 驱过
  if (state.levelIndex === 2 && targetObj) {
    for (let pi = projectiles.length - 1; pi >= 0; pi--) {
      const p = projectiles[pi];
      _tmpV.copy(targetObj.position).sub(p.position);
      if (_tmpV.lengthSq() < (levelObj.target.scale * 6) ** 2) {
        spawnBurst(targetObj.position.clone(), 0xffd17a, 26, 1.2);
        projectileGroup.remove(p);
        p.geometry.dispose(); p.material.dispose();
        projectiles.splice(pi, 1);
        // 精碳
        state.passCount = Math.min(3, (state.passCount || 0) + 1);
        state.score += 200;
        audio.collect();
        if (state.passCount >= 3) endGame(true);
      }
    }
  }

  // 时间 + 超时
  asteroidGroup.children.forEach(a => {
    if (a.userData.dead) return;
    _tmpV.copy(a.position).sub(player.position);
    const hitDist = a.scale.x + 2.2;
    if (_tmpV.lengthSq() < hitDist * hitDist) {
      if (flight.invuln > 0) return;
      flight.invuln = 0.6;
      const burstPos = a.position.clone();
      spawnBurst(burstPos, 0xff7a59, 32, a.scale.x * 0.6);
      spawnBurst(burstPos, 0xffd14c, 18, a.scale.x * 0.4);
      a.userData.dead = true; a.visible = false;
      state.shield = Math.max(0, state.shield - 10);
      state.combo = 0;
      state.asteroidsHit += 1;
      flight.shake = Math.min(1.2, flight.shake + 0.6);
      flight.hitFlash = 0.5;
      audio.hit();
      updateHUD();
      if (state.shield <= 0) endGame(false);
      return;
    }
    // � 引擎粒子搜尸
    const nearDist = hitDist + 4;
    if (_tmpV.lengthSq() < nearDist * nearDist && !a.userData.nearPulsed) {
      a.userData.nearPulsed = true;
      state.score += 15;
      flight.nearMissPulse = 0.18;
      flight.slowmo = 0.82;
      audio.nearMiss();
    }
  });

  // 信标 + 拥达
  if (state.levelIndex === 2 && targetObj) {
    _tmpV.copy(targetObj.position).sub(player.position);
    const close = _tmpV.lengthSq() < (LEVELS[2].target.scale * 8) ** 2;
    if (close && flight._passCooldown <= 0) {
      flight._passCooldown = 1.2;
      state.passCount = Math.min(3, (state.passCount || 0) + 1);
      state.score += 250;
      spawnBurst(targetObj.position.clone(), 0xffe27a, 28, 1.3);
      audio.collect();
      updateHUD();
      if (state.passCount >= 3) endGame(true);
    }
  }
  flight._passCooldown = (flight._passCooldown || 0) - dt;

  // 拥达 1/2
  if (targetObj && state.levelIndex < 2) {
    _tmpV.copy(targetObj.position).sub(player.position);
    state.distance = Math.round(_tmpV.length());
    if (_tmpV.lengthSq() < 100) endGame(true);
  } else if (targetObj) {
    state.distance = Math.round(targetObj.position.distanceTo(player.position));
  }

  // ?
  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i];
    f.position.addScaledVector(f.userData.vel, effDt);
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
  $('level-eyebrow').textContent = `\u4efb\u52a1 ${String(state.levelIndex + 1).padStart(2, '0')} / ${String(LEVELS.length).padStart(2, '0')}`;
  $('level-name').textContent = lvl.name;
  $('shield-num').textContent = Math.max(0, Math.round(state.shield));
  $('beacon-num').textContent = state.beaconsLeft;
  $('score-num').textContent = state.score;
  $('distance-num').textContent = state.distance > 0 ? `${state.distance} u` : '?';

  const shieldBar = $('shield-bar');
  shieldBar.style.width = Math.max(0, state.shield) + '%';
  shieldBar.classList.toggle('low', state.shield < 35);

  const beaconBar = $('beacon-bar');
  const beaconMax = lvl.beacons > 0 ? lvl.beacons : 3;
  beaconBar.style.width = Math.min(100, (state.beaconsLeft / beaconMax) * 100) + '%';

  // 片子
  if (lvl.id === 'sun') {
    $('level-objective').textContent = `${lvl.objective} \u00b7 \u5df2\u63a0\u8fc7 ${state.passCount || 0} / 3`;
  } else if (lvl.beacons > 0) {
    $('level-objective').textContent = `${lvl.objective} \u00b7 \u4fe1\u6807 ${state.beaconsCollected} / ${lvl.beacons}`;
  } else {
    $('level-objective').textContent = lvl.objective;
  }

  // 
  const flash = $('shield-flash');
  if (flash) flash.style.opacity = flight.hitFlash.toFixed(2);
  const vig = $('shield-vignette');
  if (vig) {
    const danger = Math.max(0, 1 - state.shield / 35);
    vig.style.boxShadow = `inset 0 0 ${220 * danger}px rgba(255,90,60,${(0.55 * danger).toFixed(2)})`;
  }
  // ?
  if (reticleEl) {
    reticleEl.classList.toggle('locked', flight.targetLock > 0.6);
    reticleEl.style.transform = `translate(-50%, -50%) scale(${(1 + flight.targetLock * 0.18).toFixed(2)})`;
  }
}

/* ---------- 全局 ---------- */
async function startLevel(idx) {
  state.levelIndex = idx;
  state.shield = 100;
  state.beaconsLeft = 3;
  state.combo = 0;
  state.beaconsCollected = 0;
  state.asteroidsHit = 0;
  state.asteroidsDestroyed = 0;
  state.distance = 0;
  state.score = 0;
  state.traveled = 0;
  state.passCount = 0;
  state.bestStreak = 0;
  flight.yaw = 0;
  flight.pitch = 0;
  flight.roll = 0;
  flight.speed = 0;
  flight.shake = 0;
  flight.invuln = 0;
  flight.targetLock = 0;
  flight.slowmo = 1;
  flight.boostTrail = 0.3;
  flight.speed = 18;
  flight._passCooldown = 0;
  state.startedAt = performance.now();
  state.elapsedMs = 0;
  const lvl = LEVELS[idx];

  scene.background = new THREE.Color(lvl.sky);
  scene.fog.color = new THREE.Color(lvl.sky);
  scene.fog.density = lvl.fog;
  ambient.intensity = lvl.ambient;
  sunLight.color = new THREE.Color(lvl.sunColor);
  sunLight.intensity = lvl.sunIntensity;
  sunLight.position.set(0, 60, -600);

  planetGroup.clear();
  planetGroup.add(buildPlanetSphere(lvl));

  buildAsteroidField(lvl);
  buildBeacons(lvl);
  await buildPlayer(lvl);
  await buildTarget(lvl);
  buildDecorProps(lvl).catch(() => {});
  if (player && targetObj) state.distance = Math.round(player.position.distanceTo(targetObj.position));

  // ?
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, flight.yaw, 0));
  const eye = new THREE.Vector3(0, 1.4, 1.6).applyMatrix4(m);
  camera.position.copy(player.position).add(eye);
  camera.rotation.set(0, flight.yaw, 0);

  reticleEl?.classList.add('active');
  updateHUD();

  // 片子?
  const hint = $('controls-hint');
  hint.classList.remove('faded');
  setTimeout(() => hint.classList.add('faded'), 4500);
  hint.innerHTML = '<span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> \u79fb\u52a8 / \u6cb9\u95e8</span>' +
    '<span><kbd>Shift</kbd> \u63a8\u8fdb</span>' +
    '<span><kbd>Space</kbd> \u4fe1\u53f7\u5f39</span>' +
    '<span><kbd>F</kbd> \u89c6\u89d2</span>' +
    '<span>\u9f20\u6807 \u7784\u51c6</span>' +
    '<span><kbd>Esc</kbd> \u6682\u505c</span>';
}

async function nextLevel() {
  if (state.levelIndex + 1 >= LEVELS.length) {
    endGame(true);
    return;
  }
  await startLevel(state.levelIndex + 1);
  $('end-screen').setAttribute('hidden', '');
  state.phase = 'playing';
}

/* ---------- 模型加载 ---------- */
function pauseGame() {
  state.phase = 'paused';
  if (document.pointerLockElement) document.exitPointerLock();
  $('pause-screen').removeAttribute('hidden');
}
function resumeGame() {
  state.phase = 'playing';
  // 信标 elapsedMs 部分
  state.startedAt = performance.now() - state.elapsedMs;
  $('pause-screen').setAttribute('hidden', '');
  canvas.requestPointerLock?.();
}
async function startGame() {
  $('title-screen').setAttribute('hidden', '');
  await startLevel(0);
  state.phase = 'playing';
  state.startedAt = performance.now();
  // 片子?
  setTimeout(() => canvas.requestPointerLock?.(), 100);
}
async function endGame(success) {
  state.phase = 'ending';
  reticleEl?.classList.remove('active');
  if (document.pointerLockElement) document.exitPointerLock();
  const lvl = LEVELS[state.levelIndex];
  state.totalScore += state.score;
  const endEyebrow = $('end-eyebrow');
  const endTitle = $('end-title');
  const endSummary = $('end-summary');
  const endStats = $('end-stats');
  endStats.innerHTML = '';

  const isFinal = success && state.levelIndex + 1 >= LEVELS.length;
  endEyebrow.textContent = success ? (isFinal ? 'MISSION COMPLETE' : `\u7b2c ${state.levelIndex + 1} \u5173\u5b8c\u6210`) : 'MISSION FAILED';
  endTitle.textContent = success
    ? (isFinal ? '\u4f60\u5df2\u6210\u4e3a\u5408\u683c\u7684\u6df1\u7a7a\u9886\u822a\u5458' : `\u4e0b\u4e00\u5173\uff1a${LEVELS[state.levelIndex + 1].name}`)
    : '\u62a4\u76fe\u5f52\u96f6';
  endSummary.textContent = success
    ? (isFinal
        ? `\u4e09\u5173\u5168\u90e8\u5b8c\u6210\u3002\u9668\u77f3\u649e\u51fb ${state.asteroidsHit} \u6b21\uff0c\u51fb\u6bc1 ${state.asteroidsDestroyed} \u9897\uff0c\u4fe1\u6807 ${state.beaconsCollected} \u679a\uff0c\u7d2f\u8ba1\u5f97\u5206 ${state.totalScore}\u3002`
        : `${lvl.objective}\u5b8c\u6210\uff0c\u5f97\u5206 ${state.score}\u3002`
      )
    : `${lvl.name} \u4e2d\u62a4\u76fe\u8017\u5c3d\u3002\u518d\u6765\u4e00\u6b21\uff1f`;

  const stats = success
    ? [
        ['\u5f97\u5206', state.score],
        ['\u51fb\u6bc1', state.asteroidsDestroyed],
        ['\u4fe1\u6807', state.beaconsCollected]
      ]
    : [
        ['\u62a4\u76fe', 0],
        ['\u4fe1\u6807', state.beaconsCollected],
        ['\u5f97\u5206', state.score]
      ];
  stats.forEach(([label, value]) => {
    const div = document.createElement('div');
    div.innerHTML = `<b>${value}</b><span>${label}</span>`;
    endStats.appendChild(div);
  });

  const restart = $('restart-mission');
  if (success && !isFinal) {
    restart.textContent = '\u4e0b\u4e00\u5173 \u2192';
    restart.onclick = async () => { audio.click(); await nextLevel(); };
  } else {
    restart.textContent = '\u91cd\u65b0\u5f00\u59cb';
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

/* ---------- 模型加载 ---------- */
let lastT = performance.now();
function tick(t) {
  requestAnimationFrame(tick);

  const dt = Math.min(0.05, (t - lastT) / 1000);
  lastT = t;

  // 时间与超时
  if (state.phase === 'playing') {
    state.elapsedMs = t - state.startedAt;
    const remaining = Math.max(0, LEVELS[state.levelIndex].time - state.elapsedMs / 1000);
    $('level-objective').textContent = LEVELS[state.levelIndex].id === 'sun'
      ? `${LEVELS[state.levelIndex].objective} \u00b7 \u5df2\u63a0\u8fc7 ${state.passCount || 0} / 3 \u00b7 \u5269\u4f59 ${remaining.toFixed(0)}s`
      : `${LEVELS[state.levelIndex].objective} \u00b7 \u4fe1\u6807 ${state.beaconsCollected}/${LEVELS[state.levelIndex].beacons} \u00b7 \u5269\u4f59 ${remaining.toFixed(0)}s`;
    if (remaining <= 0) endGame(false);
  }

  updatePlayer(dt);
  checkCollisions(dt);
  // 引操尾��+
  starfield.rotation.y += dt * 0.005;
  nebulaGroup.children.forEach(n => { n.rotation.y += n.userData.spin || 0; });
  if (targetObj) targetObj.rotation.y += (targetObj.userData.spin || 0);
  // Planet spin + moon orbit
  planetGroup.children.forEach(p => {
    p.traverse(o => {
      if (o.userData && o.userData.spin) o.rotation.y += o.userData.spin * dt;
      if (o.userData && o.userData.orbit) {
        o.userData.orbit.phase += o.userData.orbit.speed * dt;
        o.position.set(
          Math.cos(o.userData.orbit.phase) * o.userData.orbit.radius,
          Math.sin(o.userData.orbit.phase * 0.3) * o.userData.orbit.radius * 0.25,
          Math.sin(o.userData.orbit.phase) * o.userData.orbit.radius
        );
      }
    });
  });
  // 精碳 + 回反 + halo 条向?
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
  // 小行部分: 自转 + 向玩家飞过来 + 超出视野后回收到远端
  asteroidGroup.children.forEach(a => {
    if (a.userData.dead) return;
    const ud = a.userData;
    a.rotation.x += ud.angularVel.x * dt;
    a.rotation.y += ud.angularVel.y * dt;
    a.rotation.z += ud.angularVel.z * dt;
    if (ud.vel) {
      a.position.x += ud.vel.x * dt;
      a.position.y += ud.vel.y * dt;
      a.position.z += ud.vel.z * dt;
      // 回收：陨石从玩家背后走出足够距离后，重新投到远端
      const recycleBehind = (player ? player.position.z : 0) + 60;
      if (a.position.z > recycleBehind) {
        const range = ud.range || 400;
        const fwd = 40 + Math.random() * range;
        a.position.set(ud.lateral, ud.vertical, -fwd);
      }
    }
  });
  updateDustField(dt);
  updateEngineParticles(dt);
  drawRadar();
  audio.thrust();
  // Throttle HUD updates to ~4x/sec to avoid heavy DOM ops
  state._hudTick = (state._hudTick || 0) + dt;
  if (state._hudTick >= 0.25) { state._hudTick = 0; updateHUD(); }
  renderer.render(scene, camera);
}
/* ---------- 鼠标视角 PointerLock ---------- */
const SENS = 0.0022;
canvas.addEventListener('click', () => {
  if (state.phase === 'playing' && !document.pointerLockElement) {
    canvas.requestPointerLock?.();
  }
});
document.addEventListener('pointerlockchange', () => {
  const hint = $('controls-hint');
  if (document.pointerLockElement) {
    hint?.classList.add('faded');
  } else if (state.phase === 'playing') {
    hint?.classList.remove('faded');
  }
});
document.addEventListener('mousemove', (e) => {
  if (state.phase !== 'playing') return;
  if (document.pointerLockElement !== document) return;
  flight.yaw   -= e.movementX * SENS;
  flight.pitch -= e.movementY * SENS;
  const lim = Math.PI / 2 - 0.05;
  if (flight.pitch >  lim) flight.pitch =  lim;
  if (flight.pitch < -lim) flight.pitch = -lim;
});

/* ---------- FX DOM 注入 ---------- */
(function ensureFxDom() {
  if ($('shield-flash')) return;
  const wrap = $('three-canvas-wrap');
  const flash = document.createElement('div');
  flash.id = 'shield-flash';
  flash.style.cssText = 'position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%, rgba(255,180,140,0.55), transparent 60%);opacity:0;transition:opacity .15s ease;z-index:5;mix-blend-mode:screen;';
  wrap.appendChild(flash);
  const vig = document.createElement('div');
  vig.id = 'shield-vignette';
  vig.style.cssText = 'position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 rgba(255,90,60,0);transition:box-shadow .25s ease;z-index:5;';
  wrap.appendChild(vig);
  const radar = document.createElement('canvas');
  radar.id = 'radar';
  radar.width = 160; radar.height = 160;
  radar.style.cssText = 'position:absolute;left:18px;bottom:90px;width:160px;height:160px;border-radius:14px;background:rgba(7,12,26,0.42);border:1px solid rgba(120,180,255,0.22);backdrop-filter:saturate(140%) blur(14px);-webkit-backdrop-filter:saturate(140%) blur(14px);z-index:6;pointer-events:none;';
  wrap.appendChild(radar);
})();

/* ---------- 模型加载 ---------- */
function drawRadar() {
  if (state.phase === 'title') return;
  const radarCanvas = $('radar');
  if (!radarCanvas) return;
  const ctx = radarCanvas.getContext('2d');
  const w = radarCanvas.width, h = radarCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(156,230,255,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(w/2, h/2, w/2 - 6, 0, PI2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w/2, h/2, w/4, 0, PI2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w/2, 6); ctx.lineTo(w/2, h - 6);
  ctx.moveTo(6, h/2); ctx.lineTo(w - 6, h/2);
  ctx.stroke();

  const px = player.position;
  const RANGE = 1200;
  const scale = (w/2 - 8) / RANGE;
  function plot(p, color, size = 3) {
    const dx = (p.x - px.x) * scale;
    const dz = (p.z - px.z) * scale;
    const yaw = -flight.yaw;
    const rx =  dx * Math.cos(yaw) - dz * Math.sin(yaw);
    const ry =  dx * Math.sin(yaw) + dz * Math.cos(yaw);
    const dist2 = rx * rx + ry * ry;
    if (dist2 > (w/2 - 6) * (w/2 - 6)) return;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(w/2 + rx, h/2 + ry, size, 0, PI2);
    ctx.fill();
  }

  beaconGroup.children.forEach(c => {
    if (c.userData?.type !== 'beacon' || c.userData.collected) return;
    plot(c.position, '#9ce6ff', 3.5);
  });
  asteroidGroup.children.forEach(a => {
    if (a.userData.dead) return;
    plot(a.position, 'rgba(255,140,90,0.7)', 1.6);
  });
  if (targetObj) plot(targetObj.position, '#79f7c5', 5);

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(w/2, h/2 - 6);
  ctx.lineTo(w/2 - 5, h/2 + 5);
  ctx.lineTo(w/2 + 5, h/2 + 5);
  ctx.closePath();
  ctx.fill();
}

/* ---------- 全局 ---------- */
async function init() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  scene.add(starfield);
  $('start-mission').addEventListener('click', async () => { audio.init(); await startGame(); });
  $('quit-mission').addEventListener('click', async () => {
    audio.click();
    if (document.pointerLockElement) document.exitPointerLock();
    $('pause-screen').setAttribute('hidden', '');
    $('title-screen').removeAttribute('hidden');
    state.phase = 'title';
    scene.background = new THREE.Color(0x040814);
    camera.position.set(0, 8, 30);
    starfield.rotation.set(0, 0, 0);
  });
  $('resume-mission').addEventListener('click', () => { audio.click(); resumeGame(); });

  requestAnimationFrame(tick);
}

window.__GAME = { startLevel, endGame, state, scene, camera, LEVELS,
  get player() { return player; },
  get flight() { return flight; },
  get asteroidGroup() { return asteroidGroup; },
  get dustField() { return dustField; }
};
init();
