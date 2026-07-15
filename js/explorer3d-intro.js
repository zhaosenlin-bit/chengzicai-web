import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "./vendor/three/GLTFLoader.js";
import { DRACOLoader } from "./vendor/three/DRACOLoader.js";

const canvas = document.getElementById("intro-canvas");
const loaderEl = document.getElementById("intro-loader");
const focusTitle = document.getElementById("intro-focus-title");
const focusText = document.getElementById("intro-focus-text");
const toggleButton = document.getElementById("intro-toggle-ui");
const toggleLabel = toggleButton?.querySelector(".toggle-label");
const cards = [...document.querySelectorAll(".feature-card")];

const MODELS = {
  apollo: {
    title: "阿波罗登月舱",
    text: "登月任务的经典开场模型，适合做先远后近的介绍镜头。",
    file: "../assets/models/apollo_lm.glb",
    targetSize: 3.35,
    scaleBoost: 0.92,
    lift: -0.18,
    cameraDistance: 10.6,
    cameraHeight: 1.45,
    rotation: [0.18, 0.3, 0]
  },
  shuttle: {
    title: "航天飞机",
    text: "适合横向掠镜和侧身飞掠，速度感会更强。",
    file: "../assets/models/Space Shuttle (A).glb",
    targetSize: 3.6,
    scaleBoost: 0.98,
    lift: -0.1,
    cameraDistance: 8.9,
    cameraHeight: 1.2,
    rotation: [0.1, 1.15, 0.08]
  },
  jwst: {
    title: "韦布望远镜",
    text: "适合深空静态展示，金色镜面在边缘光下层次很好。",
    file: "../assets/models/jwst.glb",
    targetSize: 4.2,
    scaleBoost: 0.95,
    lift: -0.05,
    cameraDistance: 9.1,
    cameraHeight: 1.1,
    rotation: [0.18, 0.4, 0]
  },
  voyager: {
    title: "旅行者号",
    text: "远行代表之一，细长天线和设备臂很适合做转场展示。",
    file: "../assets/models/voyager.glb",
    targetSize: 4,
    scaleBoost: 0.94,
    lift: -0.08,
    cameraDistance: 8.2,
    cameraHeight: 1,
    rotation: [0.22, 0.75, -0.08]
  },
  cassini: {
    title: "卡西尼号",
    text: "土星探测任务主角，抛物面天线非常适合轮廓光展示。",
    file: "../assets/models/cassini.glb",
    targetSize: 3.9,
    scaleBoost: 0.96,
    lift: -0.08,
    cameraDistance: 8.6,
    cameraHeight: 1.05,
    rotation: [0.18, 0.7, 0]
  },
  hubble: {
    title: "哈勃望远镜",
    text: "经典轨道望远镜，适合配合星空背景做缓慢转台效果。",
    file: "../assets/models/hubble.glb",
    targetSize: 3.7,
    scaleBoost: 0.95,
    lift: -0.04,
    cameraDistance: 8,
    cameraHeight: 1.05,
    rotation: [0.16, 0.6, 0]
  },
  parker: {
    title: "帕克太阳探针",
    text: "近太阳任务代表，适合放在强主光下呈现热盾牌造型。",
    file: "../assets/models/parker.glb",
    targetSize: 3.4,
    scaleBoost: 1,
    lift: -0.02,
    cameraDistance: 7.6,
    cameraHeight: 0.95,
    rotation: [0.12, 0.5, 0]
  }
};

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
camera.position.set(0, 1.15, 7.8);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.enablePan = true;
controls.enableZoom = true;
controls.autoRotate = false;
controls.minDistance = 4.8;
controls.maxDistance = 12.5;
controls.target.set(0, 0.15, 0);

scene.add(new THREE.AmbientLight(0xffffff, 1.8));

const keyLight = new THREE.DirectionalLight(0xfff1cf, 2.8);
keyLight.position.set(4, 8, 7);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x7fc8ff, 2);
rimLight.position.set(-6, 4, -5);
scene.add(rimLight);

const fillLight = new THREE.PointLight(0x4cb6ff, 12, 40, 2);
fillLight.position.set(0, 1.5, 4);
scene.add(fillLight);

const group = new THREE.Group();
scene.add(group);

const ringMaterial = new THREE.MeshBasicMaterial({
  color: 0x3556a8,
  transparent: true,
  opacity: 0.16,
  side: THREE.DoubleSide
});

for (let index = 0; index < 4; index += 1) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(2.6 + index * 1.25, 2.63 + index * 1.25, 160),
    ringMaterial
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -1.95;
  group.add(ring);
}

const starGeometry = new THREE.BufferGeometry();
const starCount = 2200;
const starData = new Float32Array(starCount * 3);

for (let index = 0; index < starCount; index += 1) {
  starData[index * 3] = (Math.random() - 0.5) * 120;
  starData[index * 3 + 1] = (Math.random() - 0.5) * 60;
  starData[index * 3 + 2] = -20 - Math.random() * 80;
}

starGeometry.setAttribute("position", new THREE.BufferAttribute(starData, 3));
scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 })));

const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("../js/vendor/three/draco/");
dracoLoader.setDecoderConfig({ type: "js" });
loader.setDRACOLoader(dracoLoader);

const cache = new Map();
let currentKey = "apollo";
let currentObject = null;
let currentBaseY = 0;

function resize() {
  const width = canvas.clientWidth || canvas.parentElement.clientWidth;
  const height = canvas.clientHeight || canvas.parentElement.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function setCardState(key) {
  cards.forEach((card) => {
    card.classList.toggle("active", card.dataset.model === key);
  });
}

function applyObject(object, meta) {
  if (currentObject) {
    group.remove(currentObject);
  }

  currentObject = object;
  currentObject.scale.setScalar(1);
  currentObject.rotation.set(0, 0, 0);
  currentObject.position.set(0, 0, 0);

  const rawBox = new THREE.Box3().setFromObject(currentObject);
  const rawSize = rawBox.getSize(new THREE.Vector3());
  const rawCenter = rawBox.getCenter(new THREE.Vector3());
  const maxAxis = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
  const normalizedScale = ((meta.targetSize || 3.8) / maxAxis) * (meta.scaleBoost || 1);

  currentObject.scale.setScalar(normalizedScale);
  currentObject.position.set(
    -rawCenter.x * normalizedScale,
    (-rawCenter.y * normalizedScale) + (meta.lift || 0),
    -rawCenter.z * normalizedScale
  );
  currentBaseY = currentObject.position.y;
  currentObject.rotation.set(...meta.rotation);

  currentObject.traverse((node) => {
    if (!node.isMesh) {
      return;
    }
    node.castShadow = true;
    node.receiveShadow = true;
  });

  group.add(currentObject);
  focusTitle.textContent = meta.title;
  focusText.textContent = meta.text;
  controls.target.set(0, Math.max(0.08, (meta.lift || 0) + 0.75), 0);
  camera.position.set(0, meta.cameraHeight || 1.15, meta.cameraDistance || 8.4);
  controls.update();
}

function hideLoader() {
  loaderEl?.classList.add("hidden");
}

function showLoader() {
  loaderEl?.classList.remove("hidden");
}

function loadModel(key) {
  const meta = MODELS[key];
  if (!meta) {
    return;
  }

  currentKey = key;
  setCardState(key);
  showLoader();

  if (cache.has(key)) {
    applyObject(cache.get(key).clone(true), meta);
    hideLoader();
    return;
  }

  loader.load(
    meta.file,
    (gltf) => {
      cache.set(key, gltf.scene);
      if (currentKey === key) {
        applyObject(gltf.scene.clone(true), meta);
      }
      hideLoader();
    },
    undefined,
    () => {
      hideLoader();
      focusTitle.textContent = meta.title;
      focusText.textContent = "模型加载失败，请稍后刷新页面重试。";
    }
  );
}

function toggleUi() {
  const hidden = document.body.classList.toggle("ui-hidden");
  toggleButton?.setAttribute("aria-pressed", String(hidden));
  if (toggleLabel) {
    toggleLabel.textContent = hidden ? "显示文字" : "隐藏文字";
  }
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    loadModel(card.dataset.model);
  });
});

toggleButton?.addEventListener("click", toggleUi);
window.addEventListener("resize", resize);

resize();
loadModel(currentKey);

function tick(time) {
  const t = time * 0.001;

  if (currentObject) {
    currentObject.rotation.y += 0.0038;
    currentObject.rotation.z += Math.sin(t * 0.7) * 0.0005;
    currentObject.position.y = currentBaseY + Math.sin(t * 1.05) * 0.12;
  }

  group.rotation.y = Math.sin(t * 0.08) * 0.05;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);

setTimeout(hideLoader, 15000);
