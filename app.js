'use strict';

// The houses' educational descriptions and 3D objects come from the UTS project.
// The VR panorama navigation is deliberately replaced with image-target AR.
const HOUSES = {
  joglo: {
    number: '01', name: 'Rumah Joglo', region: 'Jawa Tengah dan DI Yogyakarta',
    excerpt: 'Ciri khasnya adalah atap bertingkat yang ditopang oleh saka guru.',
    description: 'Rumah Joglo merupakan salah satu bentuk arsitektur tradisional Jawa. Susunan atapnya bertingkat dengan ruang tengah yang ditopang oleh empat tiang utama. Joglo juga dikenal melalui pembagian ruang dan fungsi sosialnya.',
    facts: [
      ['Saka guru', 'Empat tiang utama yang menyangga struktur inti atap.'],
      ['Atap brunjung', 'Bagian atap yang lebih tinggi di tengah membentuk siluet khas Joglo.'],
      ['Pendopo', 'Ruang terbuka yang dapat digunakan untuk menerima tamu dan kegiatan bersama.']
    ],
    yaw: 0, model: null
  },
  gadang: {
    number: '02', name: 'Rumah Gadang', region: 'Sumatera Barat · Minangkabau',
    excerpt: 'Atap gonjong yang meruncing dan bentuk rumah panggung menjadi ciri utamanya.',
    description: 'Rumah Gadang merupakan rumah tradisional masyarakat Minangkabau di Sumatera Barat. Bangunan ini dikenal dengan atap gonjong yang melengkung dan meruncing, serta fasad yang dihiasi motif ukiran.',
    facts: [
      ['Atap gonjong', 'Ujung atap yang melengkung dan meruncing memberi bentuk khas Rumah Gadang.'],
      ['Rumah panggung', 'Lantai utama terangkat dari tanah melalui struktur tiang.'],
      ['Ukiran dinding', 'Ornamen dan motif dekoratif menjadi bagian dari identitas visual Minangkabau.']
    ],
    yaw: 180, model: 'assets/models/rumah_gadang.glb'
  },
  baduy: {
    number: '03', name: 'Rumah Baduy', region: 'Banten · Masyarakat Baduy',
    excerpt: 'Menggunakan bambu, kayu, dan bahan alami dengan struktur rumah panggung.',
    description: 'Rumah tradisional masyarakat Baduy di Banten memanfaatkan bahan alami dan bentuk sederhana yang menyesuaikan kondisi lingkungan. Struktur panggung, dinding bambu, dan atap dari bahan tumbuhan menjadi ciri yang mudah dikenali.',
    facts: [
      ['Atap alami', 'Penutup atap berasal dari material tumbuhan yang disusun untuk melindungi rumah.'],
      ['Bilik bambu', 'Anyaman bambu digunakan pada bagian dinding bangunan.'],
      ['Struktur panggung', 'Lantai terangkat dari tanah dan menyesuaikan kondisi tapak.']
    ],
    yaw: 0, model: 'assets/models/rumah_baduy.glb'
  },
  honai: {
    number: '04', name: 'Rumah Honai', region: 'Papua Pegunungan · Suku Dani',
    excerpt: 'Bangunan bundar dengan atap jerami tebal dan bukaan yang kecil.',
    description: 'Honai merupakan rumah tradisional yang dikenal di wilayah pegunungan Papua, terutama dalam budaya masyarakat Dani. Bentuknya bundar dengan atap jerami tebal serta bukaan terbatas untuk membantu menjaga kehangatan ruang.',
    facts: [
      ['Atap jerami', 'Penutup atap tebal membantu melindungi ruang dari hujan dan udara dingin.'],
      ['Bentuk bundar', 'Denah yang kompak menjadi karakter visual utama rumah Honai.'],
      ['Pintu kecil', 'Bukaan yang terbatas membantu mengurangi masuknya angin dingin.']
    ],
    yaw: 0, model: 'assets/models/rumah_honai_mobile.glb'
  }
};

const houseOrder = ['joglo', 'gadang', 'baduy', 'honai'];
const $ = selector => document.querySelector(selector);
const scene = $('#ar-scene');
const startButton = $('#btn-start');
let started = false;
let starting = false;
let arReady = false;
let activeKey = null;
const loaded = new Set();
const angles = Object.fromEntries(houseOrder.map(key => [key, HOUSES[key].yaw]));
const zoomed = Object.fromEntries(houseOrder.map(key => [key, false]));

function setStatus(message, instruction = message) {
  $('#camera-status').textContent = message;
  $('#scan-instruction-text').textContent = instruction;
}

function setWelcomeError(message) {
  const error = $('#welcome-error');
  error.textContent = message;
  error.hidden = !message;
}

function buildJoglo() {
  const parent = $('#spin-joglo');
  const root = document.createElement('a-entity');
  root.setAttribute('scale', '0.19 0.19 0.19');
  parent.appendChild(root);

  const add = (tag, attributes) => {
    const item = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) item.setAttribute(name, value);
    root.appendChild(item);
  };
  add('a-box', {width:3.2, height:0.18, depth:3, position:'0 0.09 0', color:'#8d6e63'});
  for (const [x,z] of [[-0.65,-0.65],[0.65,-0.65],[-0.65,0.65],[0.65,0.65]]) {
    add('a-cylinder', {'radius':.07, height:1.9, position:`${x} 1.1 ${z}`, color:'#4b2f21'});
  }
  for (const x of [-1.25,0,1.25]) {
    for (const z of [-1.15,1.15]) {
      add('a-cylinder', {radius:.055, height:1.25, position:`${x} .72 ${z}`, color:'#5c3a29'});
    }
  }
  add('a-box', {width:2.65, height:.72, depth:1.7, position:'0 .58 0', color:'#9a745f'});
  add('a-cone', {'radius-bottom':2.35, 'radius-top':.82, height:.62, 'segments-radial':4, rotation:'0 45 0', position:'0 1.56 0', color:'#7e3825'});
  add('a-cone', {'radius-bottom':1.55, 'radius-top':.18, height:.92, 'segments-radial':4, rotation:'0 45 0', position:'0 2.32 0', color:'#6d2b1d'});
  add('a-cone', {'radius-bottom':.09, 'radius-top':0, height:.32, position:'0 2.93 0', color:'#d5b36b'});
  loaded.add('joglo');
}

function loadHouseModel(key) {
  if (loaded.has(key) || key === 'joglo') return;
  const model = $(`#model-${key}`);
  if (model.hasAttribute('gltf-model')) return; // In progress.
  if (activeKey === key) setStatus('Memuat model…', `Memuat model ${HOUSES[key].name}, tunggu sebentar…`);

  model.addEventListener('model-loaded', () => {
    const mesh = model.getObject3D('mesh');
    if (!mesh) return;

    // Compute *local* bounds. The tracked card anchor already carries a large
    // world-scale/pose matrix; using setFromObject(mesh) directly here would
    // include that pose and shrink models by hundreds of times on detection.
    const detachedPreview = mesh.clone(true);
    detachedPreview.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(detachedPreview);
    const size = bounds.getSize(new THREE.Vector3());
    const middle = bounds.getCenter(new THREE.Vector3());
    const maxSize = Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(maxSize) || maxSize <= 0) return;
    const ratio = .8 / maxSize;
    model.object3D.scale.setScalar(ratio);
    model.object3D.position.set(-middle.x * ratio, -bounds.min.y * ratio, -middle.z * ratio);
    loaded.add(key);
    if (activeKey === key) setStatus('Kartu dikenali', `${HOUSES[key].name} tampil dalam AR — geser kartu untuk melihat dari sudut berbeda.`);
    console.info(`AR model ${key} ready; normalized scale ${ratio.toFixed(5)}`);
  }, {once:true});

  model.addEventListener('model-error', () => {
    if (activeKey === key) setStatus('Model gagal dimuat', 'Periksa koneksi/hosting dan coba pindai kartu kembali.');
  }, {once:true});
  model.setAttribute('gltf-model', `url(${HOUSES[key].model})`);
}

function showHouse(key) {
  const house = HOUSES[key];
  if (!house) return;
  activeKey = key;
  $('#active-house').hidden = false;
  $('#house-number').textContent = `KARTU ${house.number}`;
  $('#house-location').textContent = house.region.toUpperCase();
  $('#house-name').textContent = house.name;
  $('#house-excerpt').textContent = house.excerpt;
  setStatus('Kartu dikenali', `${house.name} terdeteksi. Lihat model 3D di atas kartu.`);
  const spin = $(`#spin-${key}`);
  if (spin) {
    spin.object3D.rotation.y = THREE.MathUtils.degToRad(angles[key]);
    spin.object3D.scale.setScalar(zoomed[key] ? 1.45 : 1);
  }
  updateZoomButton();
  loadHouseModel(key);
}

function clearHouse(key) {
  if (activeKey !== key) return;
  activeKey = null;
  $('#active-house').hidden = true;
  setStatus('Mencari kartu', 'Arahkan kamera hingga gambar kartu terlihat penuh dan jelas.');
}

function rotate(direction) {
  if (!activeKey) return;
  angles[activeKey] += direction * 25;
  const spin = $(`#spin-${activeKey}`);
  if (spin) spin.object3D.rotation.y = THREE.MathUtils.degToRad(angles[activeKey]);
}

function updateZoomButton() {
  const isZoomed = activeKey ? zoomed[activeKey] : false;
  $('#zoom-label').textContent = isZoomed ? 'Normal' : 'Zoom';
  $('#btn-zoom').setAttribute('aria-pressed', String(isZoomed));
  $('#btn-zoom').setAttribute('aria-label', isZoomed ? 'Kembalikan ukuran model' : 'Perbesar model rumah');
}

function toggleZoom() {
  if (!activeKey) return;
  zoomed[activeKey] = !zoomed[activeKey];
  const spin = $(`#spin-${activeKey}`);
  if (spin) spin.object3D.scale.setScalar(zoomed[activeKey] ? 1.45 : 1);
  updateZoomButton();
}

function openInfo() {
  if (!activeKey) return;
  const house = HOUSES[activeKey];
  $('#info-title').textContent = house.name;
  $('#info-region').textContent = house.region;
  $('#info-description').textContent = house.description;
  const list = $('#info-facts');
  list.replaceChildren();
  for (const [name, description] of house.facts) {
    const item = document.createElement('div');
    item.className = 'fact';
    const heading = document.createElement('strong');
    heading.textContent = name;
    const copy = document.createElement('p');
    copy.textContent = description;
    item.append(heading, copy);
    list.appendChild(item);
  }
  $('#info-sheet').hidden = false;
  $('#btn-close-info').focus();
}

function hideInfo() { $('#info-sheet').hidden = true; }
function openHelp() { $('#help-sheet').hidden = false; $('#btn-close-help').focus(); }
function hideHelp() { $('#help-sheet').hidden = true; }

async function startCamera() {
  if (started || starting) return;
  setWelcomeError('');
  if (!window.isSecureContext) {
    setWelcomeError('Kamera browser membutuhkan HTTPS atau localhost. Unggah project ke hosting HTTPS atau jalankan melalui localhost untuk mencoba AR.');
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    setWelcomeError('Browser ini tidak menyediakan akses kamera. Coba Chrome Android atau Safari iPhone yang mendukung kamera.');
    return;
  }

  starting = true;
  startButton.disabled = true;
  startButton.textContent = 'Menyiapkan kamera…';
  $('#welcome').hidden = true;
  $('#scanner-ui').hidden = false;
  setStatus('Memulai kamera', 'Izinkan kamera jika browser meminta izin.');

  try {
    if (!scene.hasLoaded) await new Promise(resolve => scene.addEventListener('loaded', resolve, {once: true}));
    const arSystem = scene.systems['mindar-image-system'];
    if (!arSystem) throw new Error('Modul MindAR belum berhasil dimuat.');
    arSystem.start(); // MindAR reports readiness asynchronously via `arReady`.
    started = true;
  } catch (error) {
    onCameraError(error);
  } finally {
    starting = false;
    startButton.disabled = false;
    startButton.textContent = 'Mulai Pindai Kartu →';
  }
}

function stopCamera() {
  const system = scene.systems['mindar-image-system'];
  const stream = system?.video?.srcObject;
  try {
    if (stream && system?.controller) system.stop();
    else {
      if (stream) stream.getTracks().forEach(track => track.stop());
      system?.video?.remove();
    }
  } catch (error) {
    console.warn('Camera cleanup:', error);
    if (stream) stream.getTracks().forEach(track => track.stop());
  }
  started = false;
  starting = false;
  arReady = false;
  activeKey = null;
  $('#active-house').hidden = true;
  $('#scanner-ui').hidden = true;
  $('#welcome').hidden = false;
  hideInfo();
  hideHelp();
  setStatus('Belum memindai');
  startButton.disabled = false;
  startButton.textContent = 'Mulai Pindai Kartu →';
}

function onCameraError(error) {
  console.error('Camera/AR error:', error);
  stopCamera();
  setWelcomeError('Kamera atau pendeteksi AR belum dapat dijalankan. Pastikan izin kamera diberikan, halaman memakai HTTPS/localhost, dan tidak ada aplikasi lain yang menggunakan kamera.');
}

function init() {
  buildJoglo();
  houseOrder.forEach(key => {
    const target = $(`#target-${key}`);
    target.addEventListener('targetFound', () => showHouse(key));
    target.addEventListener('targetLost', () => clearHouse(key));
  });

  scene.addEventListener('arReady', () => {
    arReady = true;
    setStatus('Mencari kartu', 'Arahkan kamera ke salah satu dari 4 kartu rumah adat.');
  });
  scene.addEventListener('arError', event => onCameraError(event.detail));
  startButton.addEventListener('click', startCamera);
  $('#btn-stop').addEventListener('click', stopCamera);
  $('#btn-left').addEventListener('click', () => rotate(-1));
  $('#btn-zoom').addEventListener('click', toggleZoom);
  $('#btn-right').addEventListener('click', () => rotate(1));
  $('#btn-info').addEventListener('click', openInfo);
  $('#btn-close-info').addEventListener('click', hideInfo);
  $('#btn-back-scan').addEventListener('click', hideInfo);
  $('#info-backdrop').addEventListener('click', hideInfo);
  $('#btn-help').addEventListener('click', openHelp);
  $('#btn-close-help').addEventListener('click', hideHelp);
  $('#help-backdrop').addEventListener('click', hideHelp);
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    hideInfo();
    hideHelp();
  });
}

init();
