let gameStarted = true;
const world = document.getElementById("world");
const statusElement = document.getElementById("status");

const worldWidth = 1400;
const worldHeight = 900;
const PLAYER_SIZE = 30;
const PLAYER_HALF = PLAYER_SIZE / 2;
const speed = 4;

const walls = [
  // =========================
  // BATAS GEDUNG
  // =========================
  [60, 40, 1180, 30], // dinding atas
  [60, 40, 30, 760], // dinding kiri
  [1210, 40, 30, 670], // dinding kanan
  [60, 770, 1180, 30], // dinding bawah
  // =========================
  // KORIDOR UTAMA
  // =========================
  [540, 210, 30, 100],
  [720, 210, 30, 100],
  [540, 380, 30, 90],
  [720, 380, 30, 90],
  // sekat koridor
  [570, 280, 150, 30],
  [570, 380, 150, 30],
  // =========================
  // RUANG ARSIP
  // =========================
  [150, 140, 270, 30],
  [150, 140, 30, 220],
  [390, 140, 30, 220],
  [150, 330, 70, 30],
  [280, 330, 140, 30],
  // =========================
  // RUANG ADMINISTRASI
  // =========================
  // [510, 120, 270, 30],
  // [510, 120, 30, 140],
  // [750, 120, 30, 140],
  // [510, 230, 90, 30],
  // [660, 230, 120, 30],
  // =========================
  // RUANG PEJABAT
  // =========================
  [870, 150, 270, 30],
  [870, 150, 30, 240],
  [1110, 150, 30, 240],
  [870, 360, 90, 30],
  [1020, 360, 120, 30],
  // =========================
  // DAPUR & ISTIRAHAT
  // =========================
  [150, 470, 320, 30],
  [150, 470, 30, 220],
  [440, 470, 30, 220],
  [150, 660, 110, 30],
  [320, 660, 150, 30],
  // =========================
  // RUANG PENYIMPANAN
  // =========================
  [520, 520, 260, 30],
  [520, 520, 30, 180],
  [750, 520, 30, 180],
  [520, 670, 80, 30],
  [660, 670, 120, 30],
  // =========================
  // RUANG RAPAT RAHASIA
  // =========================
  [880, 500, 280, 30],
  [880, 500, 30, 210],
  [1130, 500, 30, 210],
  [880, 680, 100, 30],
  [1040, 680, 120, 30],
  // =========================
];

const roomLabels = [
  { x: 240, y: 190, text: "Ruang Arsip" },
  { x: 965, y: 210, text: "Kantor Pejabat" },

  { x: 220, y: 540, text: "Dapur" },
  { x: 585, y: 575, text: "Ruang Server" },
  { x: 945, y: 575, text: "Ruang Rapat" },

  { x: 585, y: 335, text: "Koridor Utama" },
];

const doors = [
  // ruang kiri atas
  { x: 220, y: 330, width: 60, height: 30 },

  // ruang kanan atas
  { x: 960, y: 360, width: 60, height: 30 },

  // dapur bawah kiri
  { x: 260, y: 660, width: 60, height: 30 },

  // ruang bawah tengah
  { x: 600, y: 670, width: 60, height: 30 },

  // ruang rapat / KPK
  { x: 980, y: 680, width: 60, height: 30 },
];

const lights = [
  // koridor tengah
  { x: 640, y: 340 },

  // ruang kiri atas
  { x: 260, y: 240 },

  // ruang tengah atas
  { x: 640, y: 180 },

  // ruang kanan atas
  { x: 1010, y: 240 },

  // dapur bawah kiri
  { x: 260, y: 580 },

  // ruang bawah tengah
  { x: 650, y: 610 },

  // ruang rapat
  { x: 1010, y: 620 },

  // toilet
  { x: 1040, y: 460 },

  // tambahan ambience
  { x: 500, y: 340 },
  { x: 820, y: 500 },
];

const evidenceItems = [
  {
    x: 180,
    y: 220,
    type: "nota",
    label: "Nota Anggaran Rahasia",
    valid: true,
    collected: false,
  },
  {
    x: 520,
    y: 180,
    type: "buku",
    label: "Buku Laporan Fiktif",
    valid: true,
    collected: false,
  },
  {
    x: 740,
    y: 450,
    type: "foto",
    label: "Foto Suap Uang",
    valid: true,
    collected: false,
  },
  {
    x: 1080,
    y: 260,
    type: "usb",
    label: "USB Data Transaksi",
    valid: true,
    collected: false,
  },
  {
    x: 280,
    y: 560,
    type: "koran",
    label: "Koran Bukti Pengusutan",
    valid: true,
    collected: false,
  },
  {
    x: 380,
    y: 210,
    type: "nota",
    label: "Nota Kopi Karyawan",
    valid: false,
    collected: false,
  },
  {
    x: 860,
    y: 330,
    type: "foto",
    label: "Foto Kantor Biasa",
    valid: false,
    collected: false,
  },
  {
    x: 1120,
    y: 520,
    type: "usb",
    label: "USB Musik Pribadi",
    valid: false,
    collected: false,
  },
];

const evidenceSpawnPoints = [
  { x: 180, y: 220 },
  { x: 520, y: 180 },
  { x: 740, y: 450 },
  { x: 1080, y: 260 },
  { x: 280, y: 560 },
  { x: 380, y: 210 },
  { x: 860, y: 330 },
  { x: 1120, y: 520 },

  // tambahan titik random
  { x: 230, y: 280 },
  { x: 320, y: 610 },
  { x: 610, y: 600 },
  { x: 1010, y: 620 },
  { x: 920, y: 240 },
  { x: 670, y: 240 },
  { x: 250, y: 520 },
];

function shuffleEvidencePositions() {
  const shuffled = [...evidenceSpawnPoints].sort(() => Math.random() - 0.5);

  evidenceItems.forEach((item, index) => {
    item.x = shuffled[index].x;
    item.y = shuffled[index].y;
  });
}

const requiredEvidenceCount = evidenceItems.filter((item) => item.valid).length;

const enemies = [
  {
    x: 640,
    y: 140,
    type: "guard",
    label: "Penjaga",
    icon: "👮",
    speed: 1.1,
    range: 180,
    el: null,
  },
  {
    x: 1040,
    y: 340,
    type: "boss",
    label: "Pejabat Korup",
    icon: "🧑‍💼",
    speed: 0.9,
    range: 220,
    el: null,
  },
  {
    x: 980,
    y: 620,
    type: "thug",
    label: "Preman",
    icon: "👤",
    speed: 1.3,
    range: 170,
    el: null,
  },
];
const kpkZone = { x: 1260, y: 720, width: 120, height: 120 };
let playerWorldX = 640;
let playerWorldY = 340;
let collectedEvidence = 0;
let gameOver = false;
let gameWin = false;
let playerDirection = "front";
let playerStep = 1;
let playerStepFrame = 0;
const stepFrameThreshold = 10;
const keys = {};
let enemyAlertActive = false;
let gamePaused = false;
let playerHealth = 100;
const maxHealth = 100;
let ignoredEvidenceCooldown = null;
let ignoredEvidenceTime = 0;

let lastDamageTime = 0;
const damageCooldown = 1000;

let shownEnemyPopup = null;
let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

function playTone(frequency, duration = 0.12, type = "sine", volume = 0.12) {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

function playSound(name) {
  switch (name) {
    case "alert":
      playTone(260, 0.08, "square", 0.12);
      setTimeout(() => playTone(320, 0.08, "square", 0.1), 90);
      break;
    case "collect":
      playTone(760, 0.12, "triangle", 0.16);
      setTimeout(() => playTone(980, 0.08, "triangle", 0.12), 110);
      break;
    case "win":
      playTone(660, 0.14, "triangle", 0.14);
      setTimeout(() => playTone(880, 0.12, "triangle", 0.12), 140);
      break;
    case "fail":
      playTone(220, 0.16, "sawtooth", 0.14);
      setTimeout(() => playTone(140, 0.12, "sawtooth", 0.1), 150);
      break;
    case "found":
      playTone(520, 0.1, "triangle", 0.1);
      break;
    default:
      break;
  }
}

const storyScreen = document.getElementById("story-screen");

const storyText = document.getElementById("story-text");

const storyNextBtn = document.getElementById("story-next-btn");

const storyPages = [
  "Kamu adalah seorang detektif investigasi rahasia yang menyusup ke dalam gedung milik pejabat korup.",

  "Terdapat berbagai dokumen, foto, dan data transaksi tersembunyi di dalam gedung ini.",

  "Namun tidak semua bukti benar. Beberapa hanyalah barang biasa untuk mengecoh penyelidikan.",

  "Kumpulkan bukti yang tepat, hindari penjaga dan preman, lalu bawa bukti tersebut ke zona KPK.",

  "Jika tertangkap atau membawa bukti palsu, misimu bisa gagal.",
];

let storyIndex = 0;

const mainMenu = document.getElementById("main-menu");
const startBtn = document.getElementById("start-btn");
const quitBtn = document.getElementById("quit-btn");

const storyAvatar = document.getElementById("story-avatar");

const storySkipBtn = document.getElementById("story-skip-btn");

let avatarFrame = 1;

setInterval(() => {
  avatarFrame = avatarFrame === 1 ? 2 : 1;

  storyAvatar.src = `images/avatar/detektif-front-${avatarFrame}.png`;
}, 500);

function startGameAfterStory() {
  storyScreen.classList.add("hidden");

  gameStarted = true;

  startMusic();
}

startBtn.addEventListener("click", () => {
  mainMenu.style.display = "none";

  storyScreen.classList.remove("hidden");

  storyIndex = 0;

  storyText.textContent = storyPages[storyIndex];
});

storyNextBtn.addEventListener("click", () => {
  storyIndex++;

  if (storyIndex >= storyPages.length) {
    startGameAfterStory();
    return;
  }

  storyText.textContent = storyPages[storyIndex];
});

storySkipBtn.addEventListener("click", () => {
  startGameAfterStory();
});

quitBtn.addEventListener("click", () => {
  window.close();

  alert("Tutup tab untuk keluar dari game.");
});

function createMap() {
  const floor = document.getElementById("floor");
  floor.style.background =
    "radial-gradient(circle at center, rgba(255,255,255,0.04), transparent 30%), linear-gradient(180deg, #10151c 0%, #081117 100%)";

  walls.forEach(([x, y, width, height]) => {
    const wall = document.createElement("div");
    wall.className = "wall";
    wall.style.left = `${x}px`;
    wall.style.top = `${y}px`;
    wall.style.width = `${width}px`;
    wall.style.height = `${height}px`;
    world.appendChild(wall);
  });

  const kpk = document.createElement("div");
  kpk.className = "kpk-zone";
  kpk.style.left = `${kpkZone.x}px`;
  kpk.style.top = `${kpkZone.y}px`;
  kpk.style.width = `${kpkZone.width}px`;
  kpk.style.height = `${kpkZone.height}px`;
  world.appendChild(kpk);

  doors.forEach(({ x, y, width, height }) => {
    const door = document.createElement("div");
    door.className = "door";
    door.style.left = `${x}px`;
    door.style.top = `${y}px`;
    door.style.width = `${width}px`;
    door.style.height = `${height}px`;
    world.appendChild(door);
  });

  evidenceItems.forEach((item) => {
    const itemEl = document.createElement("div");
    itemEl.className = `item ${item.type}`;
    if (!item.valid) {
      itemEl.classList.add("false-evidence");
    }
    itemEl.style.left = `${item.x}px`;
    itemEl.style.top = `${item.y}px`;
    const iconMap = {
      nota: "📄",
      buku: "📖",
      foto: "📷",
      usb: "💾",
      koran: "📰",
    };
    itemEl.textContent = iconMap[item.type] || item.type[0].toUpperCase();
    itemEl.title = item.label;
    item.el = itemEl;
    world.appendChild(itemEl);
  });

  enemies.forEach((enemy) => {
    const enemyEl = document.createElement("div");
    enemyEl.className = `enemy ${enemy.type}`;
    enemyEl.style.left = `${enemy.x}px`;
    enemyEl.style.top = `${enemy.y}px`;
    enemyEl.title = enemy.label;
    enemyEl.textContent = enemy.icon;
    enemy.el = enemyEl;
    world.appendChild(enemyEl);
  });

  lights.forEach(({ x, y }) => {
    const glow = document.createElement("div");
    glow.className = "light";
    glow.style.left = `${x}px`;
    glow.style.top = `${y}px`;
    world.appendChild(glow);
  });

  roomLabels.forEach((room) => {
    const label = document.createElement("div");

    label.className = "room-label";
    label.textContent = room.text;

    label.style.left = `${room.x}px`;
    label.style.top = `${room.y}px`;

    world.appendChild(label);
  });
}

const playerSprite = document.getElementById("player-sprite");
let activeEvidenceItem = null;
let evidencePanel = null;
let evidenceTitle = null;
let evidenceDescription = null;
let evidenceCountText = null;

// inventory system

const inventory = [];
const maxInventory = 5;
const inventoryList = document.getElementById("inventory-list");
const inventoryCount = document.getElementById("inventory-count");

function updateInventoryUI() {
  inventoryList.innerHTML = "";

  inventoryCount.textContent = `${inventory.length} / ${maxInventory}`;

  inventory.forEach((item) => {
    const wrapper = document.createElement("div");

    wrapper.className = "inventory-item";

    wrapper.addEventListener("click", () => {
      showInventoryPopup(item);
    });

    const iconMap = {
      nota: "📄",
      buku: "📖",
      foto: "📷",
      usb: "💾",
      koran: "📰",
    };

    wrapper.innerHTML = `
      <div style="font-size:28px;">
        ${iconMap[item.type] || "📦"}
      </div>

      <div class="inventory-item-title">
        ${item.label}
      </div>

      <div class="inventory-item-actions">
        <button class="inventory-remove">
          ✕
        </button>
      </div>
    `;

    wrapper
      .querySelector(".inventory-remove")
      .addEventListener("click", (e) => {
        e.stopPropagation();

        dropEvidence(item);
      });

    inventoryList.appendChild(wrapper);
  });
}

function dropEvidence(item) {
  const index = inventory.indexOf(item);

  if (index !== -1) {
    inventory.splice(index, 1);
  }

  item.collected = false;

  item.x = playerWorldX + 20;
  item.y = playerWorldY + 20;

  if (item.el) {
    item.el.style.left = `${item.x}px`;

    item.el.style.top = `${item.y}px`;

    item.el.style.opacity = "1";

    item.el.style.transform = "scale(1)";
  }

  // cooldown setelah dibuang
  ignoredEvidenceCooldown = item;
  ignoredEvidenceTime = Date.now();

  updateInventoryUI();
}

const inventoryFullPopup = document.getElementById("inventory-full-popup");

function showInventoryFullPopup() {
  inventoryFullPopup.classList.remove("hidden");

  setTimeout(() => {
    inventoryFullPopup.classList.add("hidden");
  }, 1800);
}

function updatePlayerSprite() {
  if (!playerSprite) return;
  playerSprite.className = `player-sprite ${playerDirection} step-${playerStep}`;
}

function showEvidencePanel(item) {
  if (!evidencePanel) return;

  activeEvidenceItem = item;

  const descriptions = {
    "Nota Anggaran Rahasia":
      "Dokumen pengeluaran dana proyek bernilai miliaran rupiah dengan beberapa angka yang tampak dimodifikasi secara manual.",

    "Buku Laporan Fiktif":
      "Laporan keuangan internal berisi data transaksi perusahaan dan catatan pengeluaran yang tidak sinkron.",

    "Foto Suap Uang":
      "Foto pertemuan tertutup antara beberapa orang penting di ruang rapat kantor pada malam hari.",

    "USB Data Transaksi":
      "USB yang berisi file transfer rekening, dokumen proyek, dan arsip komunikasi digital.",

    "Koran Bukti Pengusutan":
      "Arsip berita investigasi lama mengenai dugaan penyalahgunaan anggaran proyek pemerintah.",

    "Nota Kopi Karyawan":
      "Nota pembayaran dari salah satu ruangan kantor dengan beberapa catatan tulisan tangan di bagian bawah.",

    "Foto Kantor Biasa":
      "Foto dokumentasi aktivitas kantor yang diambil dari sudut ruang administrasi.",

    "USB Musik Pribadi":
      "USB kecil berisi beberapa folder file dan arsip digital milik pegawai kantor.",
  };

  evidenceTitle.textContent = item.label;

  evidenceDescription.textContent =
    descriptions[item.label] || "Tidak ada deskripsi.";

  evidencePanel.classList.remove("hidden");

  gamePaused = true;

  playSound("found");
}

function hideEvidencePanel() {
  if (!evidencePanel) return;

  activeEvidenceItem = null;

  evidencePanel.classList.add("hidden");

  gamePaused = false;
}

function handleEvidenceDecision() {
  if (!activeEvidenceItem) return;

  if (inventory.length >= maxInventory) {
    showInventoryFullPopup();

    return;
  }

  activeEvidenceItem.collected = true;

  inventory.push(activeEvidenceItem);

  if (activeEvidenceItem.el) {
    activeEvidenceItem.el.classList.add("collected");

    activeEvidenceItem.el.style.opacity = "0.2";

    activeEvidenceItem.el.style.transform = "scale(0.7)";
  }

  playSound("collect");

  updateInventoryUI();

  hideEvidencePanel();
}

function updateInput() {
  evidencePanel = document.getElementById("evidence-panel");
  evidenceTitle = document.getElementById("evidence-title");
  evidenceDescription = document.getElementById("evidence-description");

  document.getElementById("evidence-accept").addEventListener("click", () => {
    handleEvidenceDecision();
  });

  document.getElementById("evidence-ignore").addEventListener("click", () => {
    ignoredEvidenceCooldown = activeEvidenceItem;
    ignoredEvidenceTime = Date.now();

    hideEvidencePanel();
  });

  window.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
  });

  window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
  });
}

function collides(x, y) {
  const left = x - PLAYER_HALF;
  const right = x + PLAYER_HALF;
  const top = y - PLAYER_HALF;
  const bottom = y + PLAYER_HALF;

  for (const [wx, wy, ww, wh] of walls) {
    const wallLeft = wx;
    const wallRight = wx + ww;
    const wallTop = wy;
    const wallBottom = wy + wh;

    if (
      left < wallRight &&
      right > wallLeft &&
      top < wallBottom &&
      bottom > wallTop
    ) {
      return true;
    }
  }
  return false;
}

// pop up inventory

const inventoryPopup = document.getElementById("inventory-popup");

const inventoryPopupIcon = document.getElementById("inventory-popup-icon");

const inventoryPopupTitle = document.getElementById("inventory-popup-title");

const inventoryPopupDesc = document.getElementById("inventory-popup-desc");

const inventoryPopupClose = document.getElementById("inventory-popup-close");

inventoryPopupClose.addEventListener("click", () => {
  inventoryPopup.classList.add("hidden");

  gamePaused = false;
});

function showInventoryPopup(item) {
  const iconMap = {
    nota: "📄",
    buku: "📖",
    foto: "📷",
    usb: "💾",
    koran: "📰",
  };

  const descriptions = {
    "Nota Anggaran Rahasia":
      "Dokumen pengeluaran dana proyek bernilai miliaran rupiah dengan angka yang dimanipulasi.",

    "Buku Laporan Fiktif":
      "Laporan keuangan internal yang berisi transaksi palsu dan data tidak sinkron.",

    "Foto Suap Uang":
      "Foto transaksi suap yang dilakukan secara diam-diam di ruang rapat.",

    "USB Data Transaksi":
      "USB berisi arsip transfer rekening dan komunikasi rahasia.",

    "Koran Bukti Pengusutan":
      "Arsip berita lama mengenai penyelidikan korupsi proyek pemerintah.",

    "Nota Kopi Karyawan": "Hanya nota pembelian biasa milik pegawai kantor.",

    "Foto Kantor Biasa": "Foto aktivitas kantor biasa tanpa indikasi korupsi.",

    "USB Musik Pribadi": "USB berisi file musik dan dokumen pribadi pegawai.",
  };

  inventoryPopupIcon.textContent = iconMap[item.type] || "📦";

  inventoryPopupTitle.textContent = item.label;

  inventoryPopupDesc.textContent =
    descriptions[item.label] || "Tidak ada deskripsi.";

  inventoryPopup.classList.remove("hidden");

  gamePaused = true;
}

function movePlayer(dx, dy) {
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
  const stepX = dx / steps;
  const stepY = dy / steps;

  for (let i = 0; i < steps; i++) {
    const nextX = playerWorldX + stepX;
    if (!collides(nextX, playerWorldY)) {
      playerWorldX = nextX;
    }

    const nextY = playerWorldY + stepY;
    if (!collides(playerWorldX, nextY)) {
      playerWorldY = nextY;
    }
  }
}

function distance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

function overlaps(a, b, size = 26) {
  return distance(a.x, a.y, b.x, b.y) < size;
}

function checkEvidenceInteraction() {
  if (activeEvidenceItem) {
    const dist = distance(
      playerWorldX,
      playerWorldY,
      activeEvidenceItem.x,
      activeEvidenceItem.y,
    );

    if (dist > 38) {
      hideEvidencePanel();
    }

    return;
  }

  for (const item of evidenceItems) {
    if (item.collected) {
      continue;
    }

    // cooldown setelah diabaikan
    if (
      ignoredEvidenceCooldown === item &&
      Date.now() - ignoredEvidenceTime < 4000
    ) {
      continue;
    }

    const dist = distance(playerWorldX, playerWorldY, item.x, item.y);

    if (dist < 34) {
      showEvidencePanel(item);
      return;
    }
  }
}

function moveEnemy(enemy) {
  const dx = playerWorldX - enemy.x;
  const dy = playerWorldY - enemy.y;
  const length = Math.hypot(dx, dy) || 1;
  const stepX = (dx / length) * enemy.speed;
  const stepY = (dy / length) * enemy.speed;

  const nextX = enemy.x + stepX;
  if (!collides(nextX, enemy.y)) {
    enemy.x = nextX;
  }

  const nextY = enemy.y + stepY;
  if (!collides(enemy.x, nextY)) {
    enemy.y = nextY;
  }
}

function updateEnemies() {
  let anyAlert = false;
  for (const enemy of enemies) {
    const dist = distance(enemy.x, enemy.y, playerWorldX, playerWorldY);
    if (dist < enemy.range) {
      moveEnemy(enemy);
      enemy.el.classList.add("alert");
      anyAlert = true;
    } else {
      enemy.el.classList.remove("alert");
    }
    enemy.el.style.left = `${enemy.x}px`;
    enemy.el.style.top = `${enemy.y}px`;

    if (overlaps(enemy, { x: playerWorldX, y: playerWorldY }, 26)) {
      damagePlayer(20, enemy);

      statusElement.textContent = `${enemy.label} menyerangmu!`;
    }
  }
  if (anyAlert && !enemyAlertActive) {
    playSound("alert");
  }
  enemyAlertActive = anyAlert;
  document.body.classList.toggle("alert-mode", anyAlert);
}

function checkKPKZone() {
  const insideExit =
    playerWorldX > kpkZone.x &&
    playerWorldX < kpkZone.x + kpkZone.width &&
    playerWorldY > kpkZone.y &&
    playerWorldY < kpkZone.y + kpkZone.height;

  if (!insideExit) return;

  const validEvidence = inventory.filter((item) => item.valid).length;

  const invalidEvidence = inventory.filter((item) => !item.valid).length;

  if (invalidEvidence > 0) {
    gamePaused = true;

    showResultScreen(
      "BUKTI DITOLAK",
      "KPK menemukan beberapa bukti yang tidak relevan.",
      false,
    );

    setTimeout(() => {
      resultScreen.classList.add("hidden");

      gamePaused = false;
    }, 2500);

    return;
  }

  if (validEvidence >= requiredEvidenceCount) {
    triggerGameWin();
  } else {
    statusElement.textContent = `Masih kurang ${requiredEvidenceCount - validEvidence} bukti sah.`;
  }
}

function update() {
  if (gamePaused) {
    return;
  }

  if (!gameStarted) return;

  if (gameOver || gameWin) {
    updateStatus();
    return;
  }

  let moveX = 0;
  let moveY = 0;

  if (keys["w"] || keys["arrowup"]) moveY -= 1;
  if (keys["s"] || keys["arrowdown"]) moveY += 1;
  if (keys["a"] || keys["arrowleft"]) moveX -= 1;
  if (keys["d"] || keys["arrowright"]) moveX += 1;

  if (moveX !== 0 || moveY !== 0) {
    const length = Math.hypot(moveX, moveY);
    moveX = (moveX / length) * speed;
    moveY = (moveY / length) * speed;
  }

  movePlayer(moveX, moveY);

  const walking = moveX !== 0 || moveY !== 0;
  if (walking) {
    if (Math.abs(moveX) > Math.abs(moveY)) {
      playerDirection = moveX < 0 ? "left" : "right";
    } else {
      playerDirection = moveY < 0 ? "back" : "front";
    }
    playerStepFrame += 1;
    if (playerStepFrame >= stepFrameThreshold) {
      playerStepFrame = 0;
      playerStep = playerStep === 1 ? 2 : 1;
    }
  } else {
    playerStep = 1;
    playerStepFrame = 0;
  }
  updatePlayerSprite();

  checkEvidenceInteraction();
  updateEnemies();
  checkKPKZone();

  const cameraX = window.innerWidth / 2 - playerWorldX;
  const cameraY = window.innerHeight / 2 - playerWorldY;
  world.style.transform = `translate(${cameraX}px, ${cameraY}px)`;
  updateStatus();
}

function updateStatus() {
  const validEvidence = inventory.filter((item) => item.valid).length;

  statusElement.textContent = `Bukti Dibawa: ${inventory.length}/${maxInventory} `;
}

function loop() {
  update();
  requestAnimationFrame(loop);
}

const bgm = document.getElementById("bgm");

function startMusic() {
  bgm.volume = 0.35;
  bgm.play().catch(() => {});
}

// =========================
// UI ELEMENTS
// =========================

const healthFill = document.getElementById("health-fill");

const healthText = document.getElementById("health-text");

const enemyPopup = document.getElementById("enemy-popup");

const enemyPopupName = document.getElementById("enemy-popup-name");

const enemyPopupDesc = document.getElementById("enemy-popup-desc");

const resultScreen = document.getElementById("result-screen");

const resultTitle = document.getElementById("result-title");

const resultDescription = document.getElementById("result-description");

const backMenuBtn = document.getElementById("back-menu-btn");

// =========================
// HEALTH FUNCTIONS
// =========================

function updateHealthUI() {
  const percent = (playerHealth / maxHealth) * 100;

  healthFill.style.width = `${percent}%`;

  healthText.textContent = `${playerHealth} / ${maxHealth}`;

  if (percent > 60) {
    healthFill.style.background = "linear-gradient(90deg,#52d67f,#2fa75c)";
  } else if (percent > 30) {
    healthFill.style.background = "linear-gradient(90deg,#f4c14c,#c8921d)";
  } else {
    healthFill.style.background = "linear-gradient(90deg,#ff6767,#c53030)";
  }
}

function damagePlayer(amount, enemy) {
  const now = Date.now();

  if (now - lastDamageTime < damageCooldown) {
    return;
  }

  lastDamageTime = now;

  playerHealth -= amount;

  if (playerHealth < 0) {
    playerHealth = 0;
  }

  updateHealthUI();

  playSound("fail");

  showEnemyPopup(enemy);

  if (playerHealth <= 0) {
    triggerGameOver();
  }
}

function showEnemyPopup(enemy) {
  if (shownEnemyPopup === enemy.label) {
    return;
  }

  shownEnemyPopup = enemy.label;

  enemyPopupName.textContent = enemy.label;

  enemyPopupDesc.textContent = `${enemy.label} menyerangmu!`;

  enemyPopup.classList.remove("hidden");

  setTimeout(() => {
    enemyPopup.classList.add("hidden");

    shownEnemyPopup = null;
  }, 2000);
}

// =========================
// GAME RESULT
// =========================

function showResultScreen(title, description, permanent = false) {
  resultScreen.classList.remove("hidden");

  resultTitle.textContent = title;

  resultDescription.textContent = description;

  backMenuBtn.classList.remove("hidden");

  if (permanent) {
    backMenuBtn.textContent = "Kembali ke Menu";
  } else {
    backMenuBtn.textContent = "Cari Bukti Lain";
  }
}

function triggerGameOver() {
  if (gameOver) return;

  gameOver = true;

  showResultScreen("MISSION FAILED", "Kamu kehabisan darah.", true);
}

function triggerGameWin() {
  if (gameWin) return;

  gameWin = true;

  gamePaused = true;

  playSound("win");

  showResultScreen(
    "MISSION COMPLETE",
    "Semua bukti berhasil dikirim ke KPK.",
    true,
  );

  launchConfetti();
}
// =========================
// RESET GAME
// =========================

function resetGame() {
  location.reload();
}

backMenuBtn.addEventListener("click", () => {
  // jika kalah / menang permanen
  if (gameOver || gameWin) {
    resetGame();
    return;
  }

  // tutup popup
  resultScreen.classList.add("hidden");

  // lanjut game
  gamePaused = false;

  // dorong player keluar sedikit dari area KPK
  playerWorldX = kpkZone.x - 80;
  playerWorldY = kpkZone.y - 40;
});

const restartBtn = document.getElementById("restart-btn");
const quitGameBtn = document.getElementById("quit-game-btn");

function launchConfetti() {
  if (typeof confetti !== "function") {
    return;
  }

  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
    });

    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

quitGameBtn.addEventListener("click", () => {
  window.close();

  alert("Tutup tab untuk keluar dari game.");
});

window.addEventListener(
  "click",
  () => {
    startMusic();
  },
  { once: true },
);

window.addEventListener("DOMContentLoaded", () => {
  shuffleEvidencePositions();
  createMap();
  updateInput();
  updateHealthUI();
  loop();
});
