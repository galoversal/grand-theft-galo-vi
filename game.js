/* ==========================================================================
   GRAND THEFT GALO VI — GALOSTAR GAMES
   Motor Principal: Carregamento JSON, Rádio Beagá Vice FM & Jogo Temático de BH
   ========================================================================== */

const FALLBACK_DATA = {
  meta: {
    title: "Grand Theft Galo VI",
    studio: "Galostar Games",
    city: "Belo Horizonte - MG",
    edition: "Edição Especial Beagá 1908"
  },
  coverHotspots: [
    {
      id: "heli-arena",
      x: 16,
      y: 14,
      title: "Sobrevoo na Arena MRV",
      location: "Bairro Califórnia, BH",
      desc: "Helicóptero tático da Galostar monitorando a chegada da Massa alvinegra na Casa do Galo."
    },
    {
      id: "camisa-10",
      x: 50,
      y: 16,
      title: "O Maestro da Massa",
      location: "Lourdes / Savassi, BH",
      desc: "Manto listrado tradicional, corrente de ouro e visão de jogo digna de chefe de Beagá."
    },
    {
      id: "grau-moto",
      x: 85,
      y: 15,
      title: "Rei do Grau na Savassi",
      location: "Av. Cristóvão Colombo, BH",
      desc: "Moto roxa empinando no estilo clássico Vice City pelas avenidas arborizadas de Belo Horizonte."
    },
    {
      id: "paredao-luva-rosa",
      x: 15,
      y: 82,
      title: "Paredão Luva Rosa",
      location: "Porta da Arena MRV, BH",
      desc: "Uniforme amarelo, luvas rosa choque e supercarro com portas tesoura: ninguém passa pela defesa."
    },
    {
      id: "galo-doido",
      x: 50,
      y: 85,
      title: "Galo Doido: O Chefe Final",
      location: "Orla da Pampulha, BH",
      desc: "Bandana alvinegra do CAM no pescoço e disposição infinita para dominar a noite mineira."
    },
    {
      id: "lancha-pampulha",
      x: 84,
      y: 82,
      title: "Fuga na Lagoa da Pampulha",
      location: "Av. Otacílio Negrão de Lima, BH",
      desc: "Lancha esportiva cortando as águas da Pampulha escoltada pelos flamingos rosa de Beagá."
    }
  ],
  characters: [
    {
      id: "galo-doido",
      name: "Galo Doido",
      role: "Mascote & Chefe da Massa",
      turf: "Arena MRV & Praça Sete",
      badge: "LENDÁRIO",
      vehicleName: "Galo Turbo (Corrida)",
      perk: "+100% pontos em Pão de Queijo e Escudo CAM",
      bio: "Com sua bandana do CAM e olhar destemido, o Galo Doido atravessa Beagá de ponta a ponta sem temer blitz.",
      stats: { velocidade: 92, raca: 100, estilo: 95, malandragem: 98 }
    },
    {
      id: "paredao",
      name: "Paredão Luva Rosa",
      role: "Guardião da Meta",
      turf: "Bairro Califórnia / Arena MRV",
      badge: "DEFESA BLINDADA",
      vehicleName: "Supercarro Amarelo V12",
      perk": "Começa com Escudo Luva Rosa ativo",
      bio: "Equipado com luvas rosa choque e um supercarro amarelo conversível, abre caminho no Anel Rodoviário.",
      stats: { velocidade: 96, raca: 94, estilo: 99, malandragem: 88 }
    },
    {
      id: "rei-grau",
      name: "Piloto da Moto Roxa",
      role: "Especialista em Fuga",
      turf: "Savassi & Av. Afonso Pena",
      badge: "VELOCIDADE MÁXIMA",
      vehicleName: "Esportiva Roxa 1000cc",
      perk: "Troca de faixa ultrarrápida no trânsito de BH",
      bio: "Mestre do grau na Savassi, corta a Avenida do Contorno deixando um rastro neon roxo.",
      stats: { velocidade: 99, raca: 90, estilo: 94, malandragem: 96 }
    },
    {
      id: "piloto-heli",
      name: "Águia da Galostar",
      role: "Reconhecimento Aéreo",
      turf: "Serra do Curral & Pampulha",
      badge: "VISÃO PANORÂMICA",
      vehicleName: "Helicóptero Galostar",
      perk: "Nitro da Massa dura 50% mais tempo",
      bio: "Decola do Mirante do Mangabeiras direto para a Arena MRV trazendo a taça sob o pôr do sol.",
      stats: { velocidade: 94, raca: 92, estilo: 97, malandragem: 93 }
    }
  ],
  bhLocations: [
    {
      id: "pampulha",
      name: "Lagoa da Pampulha",
      zone: "Região da Pampulha • 0m – 800m",
      x: 28,
      y: 24,
      landmark: "Igrejinha de São Francisco & Orla",
      description: "Ponto de partida da missão: lanchas rápidas, flamingos rosa voando sobre a lagoa e capivaras atravessando a ciclovia."
    },
    {
      id: "praca-sete",
      name: "Praça Sete (Pirulito)",
      zone: "Hipercentro de BH • 800m – 1.800m",
      x: 52,
      y: 48,
      landmark: "Obelisco da Av. Afonso Pena com Amazonas",
      description: "O coração da festa alvinegra! Quando o Galo ganha, o Pirulito vira o ponto de encontro oficial da Massa."
    },
    {
      id: "savassi",
      name: "Savassi & Contorno",
      zone: "Zona Sul • 1.200m – 2.200m",
      x: 64,
      y: 62,
      landmark: "Praça Diogo de Vasconcelos",
      description: "Bares lotados, pão de queijo quentinho, tropeiro reforçado e motos roxas dando grau sob luzes neon."
    },
    {
      id: "serra-curral",
      name: "Serra do Curral & Anel",
      zone: "Mirante / Anel Rodoviário • 1.800m – 3.000m",
      x: 76,
      y: 78,
      landmark: "Cartão-Postal das Montanhas de Minas",
      description: "Trecho de alta adrenalina contornando as montanhas de Beagá rumo à reta final da partida."
    },
    {
      id: "arena-mrv",
      name: "Arena MRV (Casa do Galo)",
      zone: "Bairro Califórnia • 3.000m+ (Meta Final)",
      x: 22,
      y: 66,
      landmark: "Estádio Oficial do Clube Atlético Mineiro",
      description: "O caldeirão alvinegro! Chegue aos 3.000m para acender os refletores, soltar fogos e ativar o Modo Campeão."
    }
  ],
  radioStations: [
    { id: "beaga-vice", name: "BEAGÁ VICE FM 101.9", genre: "Synthwave Mineiro & Groove 80s", bpm: 114, rootFreq: 110 },
    { id: "arena-rock", name: "RÁDIO ARENA MRV 190.8", genre: "Heavy Metal & Rock de Beagá", bpm: 132, rootFreq: 146.83 },
    { id: "savassi-lounge", name: "SAVASSI SUNSET 98.5", genre: "Chill Vice & Balada na Contorno", bpm: 98, rootFreq: 98.0 }
  ]
};

let appData = FALLBACK_DATA;

async function loadGameData() {
  try {
    const res = await fetch("./game-data.json");
    if (res.ok) {
      appData = await res.json();
    }
  } catch (err) {
    // Fallback silencioso para execução local via file://
    appData = FALLBACK_DATA;
  }
  renderCoverHotspots();
  renderCharacters();
  renderBhMap();
  renderRacerSelector();
  updateRadioUI();
}

/* ================= 1. HOTSPOTS INTERATIVOS DA CAPA ================= */
function renderCoverHotspots() {
  const container = document.getElementById("coverHotspotsLayer");
  const titleEl = document.getElementById("hotspotTitle");
  const descEl = document.getElementById("hotspotDesc");
  const locEl = document.getElementById("hotspotLoc");
  if (!container) return;

  container.innerHTML = "";
  appData.coverHotspots.forEach((spot, index) => {
    const btn = document.createElement("button");
    btn.className = "hotspot-pin" + (index === 0 ? " active" : "");
    btn.style.left = spot.x + "%";
    btn.style.top = spot.y + "%";
    btn.textContent = index + 1;
    btn.title = spot.title;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".hotspot-pin").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      titleEl.textContent = spot.title;
      descEl.textContent = spot.desc;
      locEl.textContent = spot.location;
    });
    container.appendChild(btn);
  });

  if (appData.coverHotspots[0]) {
    titleEl.textContent = appData.coverHotspots[0].title;
    descEl.textContent = appData.coverHotspots[0].desc;
    locEl.textContent = appData.coverHotspots[0].location;
  }
}

/* ================= 2. DOSSIÊ DE PERSONAGENS ================= */
function renderCharacters() {
  const grid = document.getElementById("charactersGrid");
  if (!grid) return;
  grid.innerHTML = "";

  appData.characters.forEach(char => {
    const card = document.createElement("article");
    card.className = "char-card";
    card.innerHTML = `
      <span class="char-badge">${char.badge}</span>
      <h3>${char.name}</h3>
      <div class="char-role">${char.role} • ${char.turf}</div>
      <p class="char-bio">${char.bio}</p>
      <div class="stat-row">
        <div class="stat-label-line"><span>Velocidade</span><span>${char.stats.velocidade}%</span></div>
        <div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${char.stats.velocidade}%"></div></div>
      </div>
      <div class="stat-row">
        <div class="stat-label-line"><span>Raça Alvinegra</span><span>${char.stats.raca}%</span></div>
        <div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${char.stats.raca}%"></div></div>
      </div>
      <div class="stat-row">
        <div class="stat-label-line"><span>Estilo Vice City</span><span>${char.stats.estilo}%</span></div>
        <div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${char.stats.estilo}%"></div></div>
      </div>
      <div class="stat-row">
        <div class="stat-label-line"><span>Malandragem BH</span><span>${char.stats.malandragem}%</span></div>
        <div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${char.stats.malandragem}%"></div></div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ================= 3. EXPLORADOR DO MAPA DE BEAGÁ ================= */
function renderBhMap() {
  const pinsLayer = document.getElementById("bhMapPins");
  const zoneEl = document.getElementById("locZone");
  const nameEl = document.getElementById("locName");
  const landmarkEl = document.getElementById("locLandmark");
  const descEl = document.getElementById("locDesc");
  if (!pinsLayer) return;

  pinsLayer.innerHTML = "";
  appData.bhLocations.forEach((loc, idx) => {
    const btn = document.createElement("button");
    btn.className = "map-pin" + (idx === 0 ? " active" : "");
    btn.style.left = loc.x + "%";
    btn.style.top = loc.y + "%";
    btn.textContent = "📍 " + loc.name;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".map-pin").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      zoneEl.textContent = loc.zone;
      nameEl.textContent = loc.name;
      landmarkEl.textContent = "Ponto de Referência: " + loc.landmark;
      descEl.textContent = loc.description;
    });
    pinsLayer.appendChild(btn);
  });

  const first = appData.bhLocations[0];
  if (first) {
    zoneEl.textContent = first.zone;
    nameEl.textContent = first.name;
    landmarkEl.textContent = "Ponto de Referência: " + first.landmark;
    descEl.textContent = first.description;
  }
}

/* ================= 4. RÁDIO BEAGÁ VICE FM (WEB AUDIO SYNTH) ================= */
let audioCtx = null;
let radioPlaying = false;
let radioInterval = null;
let stationIndex = 0;
let stepCounter = 0;

function updateRadioUI() {
  const station = appData.radioStations[stationIndex % appData.radioStations.length];
  const nameEl = document.getElementById("radioStationName");
  const genreEl = document.getElementById("radioGenre");
  const btnEl = document.getElementById("radioToggleBtn");
  if (nameEl) nameEl.textContent = station.name;
  if (genreEl) genreEl.textContent = station.genre;
  if (btnEl) btnEl.textContent = radioPlaying ? "❚❚" : "▶";
}

function playSynthPulse() {
  if (!audioCtx || !radioPlaying) return;
  const station = appData.radioStations[stationIndex % appData.radioStations.length];
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  const scale = [1, 1.2, 1.33, 1.5, 1.78, 2];
  const note = station.rootFreq * scale[stepCounter % scale.length];
  osc.type = stepCounter % 4 === 0 ? "sawtooth" : "triangle";
  osc.frequency.setValueAtTime(note, now);

  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
  stepCounter++;
}

function toggleRadio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  radioPlaying = !radioPlaying;
  clearInterval(radioInterval);

  if (radioPlaying) {
    const station = appData.radioStations[stationIndex % appData.radioStations.length];
    const stepMs = Math.round((60 / station.bpm / 2) * 1000);
    playSynthPulse();
    radioInterval = setInterval(playSynthPulse, stepMs);
  }
  updateRadioUI();
}

function nextRadioStation() {
  stationIndex = (stationIndex + 1) % appData.radioStations.length;
  updateRadioUI();
  if (radioPlaying) {
    clearInterval(radioInterval);
    const station = appData.radioStations[stationIndex];
    const stepMs = Math.round((60 / station.bpm / 2) * 1000);
    radioInterval = setInterval(playSynthPulse, stepMs);
  }
}

/* ================= 5. MINI-GAME: FUGA EM BEAGÁ — RUMO À ARENA MRV ================= */
const canvas = document.getElementById("bhGameCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let selectedRacerId = "galo-doido";
let gameRunning = false;
let animFrameId = null;

const gameState = {
  lane: 1, // 0, 1, 2
  playerX: 450,
  targetX: 450,
  score: 0,
  highScore: Number(localStorage.getItem("gtg6_bh_highscore") || 0),
  distance: 0, // metros até Arena MRV (meta 3000m)
  speed: 6.2,
  nitro: 60,
  nitroActive: false,
  shieldTimer: 0,
  wantedStars: 1,
  roadOffset: 0,
  items: [],
  obstacles: [],
  particles: [],
  floatingTexts: [],
  spawnTimer: 0,
  arenaCelebrated: false
};

function renderRacerSelector() {
  const container = document.getElementById("racerSelector");
  if (!container) return;
  container.innerHTML = "";

  appData.characters.forEach(char => {
    const btn = document.createElement("button");
    btn.className = "racer-option" + (char.id === selectedRacerId ? " selected" : "");
    btn.innerHTML = `
      <div class="racer-option-title">
        <span>${char.name}</span>
        <span>⚡</span>
      </div>
      <div class="racer-option-sub">${char.vehicleName} — ${char.perk}</div>
    `;
    btn.addEventListener("click", () => {
      selectedRacerId = char.id;
      document.querySelectorAll(".racer-option").forEach(el => el.classList.remove("selected"));
      btn.classList.add("selected");
    });
    container.appendChild(btn);
  });

  const hiEl = document.getElementById("hudHighScore");
  if (hiEl) hiEl.textContent = gameState.highScore;
}

function getLaneX(laneIndex) {
  const lanes = [270, 450, 630];
  return lanes[Math.max(0, Math.min(2, laneIndex))];
}

function getCurrentBhStage(dist) {
  if (dist < 800) return { name: "Lagoa da Pampulha", skyTop: "#240046", skyBot: "#ff5400", accent: "#ff2a85" };
  if (dist < 1800) return { name: "Praça Sete & Savassi", skyTop: "#10002b", skyBot: "#9d4edd", accent: "#f5c518" };
  if (dist < 3000) return { name: "Anel Rodoviário / Serra do Curral", skyTop: "#1a1423", skyBot: "#ff8c00", accent: "#ff8c00" };
  return { name: "ARENA MRV (CASA DO GALO!)", skyTop: "#050507", skyBot: "#2b2d42", accent: "#f5c518" };
}

function addFloatingText(text, x, y, color = "#f5c518") {
  gameState.floatingTexts.push({ text, x, y, color, life: 55 });
}

function spawnParticles(x, y, color, count = 14) {
  for (let i = 0; i < count; i++) {
    gameState.particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 7,
      vy: (Math.random() - 0.5) * 7,
      size: 3 + Math.random() * 4,
      color,
      life: 30 + Math.random() * 20
    });
  }
}

function startGame() {
  if (!canvas || !ctx) return;
  gameState.lane = 1;
  gameState.playerX = getLaneX(1);
  gameState.targetX = getLaneX(1);
  gameState.score = 0;
  gameState.distance = 0;
  gameState.speed = 6.5;
  gameState.nitro = 65;
  gameState.nitroActive = false;
  gameState.shieldTimer = selectedRacerId === "paredao" ? 360 : 0; // Paredão começa com escudo!
  gameState.wantedStars = 1;
  gameState.items = [];
  gameState.obstacles = [];
  gameState.particles = [];
  gameState.floatingTexts = [];
  gameState.spawnTimer = 0;
  gameState.arenaCelebrated = false;

  document.getElementById("gameOverlay").classList.add("hidden");
  gameRunning = true;
  cancelAnimationFrame(animFrameId);
  gameLoop();
}

function moveLane(dir) {
  if (!gameRunning) return;
  gameState.lane = Math.max(0, Math.min(2, gameState.lane + dir));
  gameState.targetX = getLaneX(gameState.lane);
}

function triggerNitro() {
  if (!gameRunning) return;
  if (gameState.nitro >= 25 && !gameState.nitroActive) {
    gameState.nitroActive = true;
    addFloatingText("NITRO DA MASSA! 🔥", gameState.playerX, 370, "#ff2a85");
    spawnParticles(gameState.playerX, 420, "#ff8c00", 20);
  }
}

function spawnEntities() {
  const lane = Math.floor(Math.random() * 3);
  const x = getLaneX(lane);

  if (Math.random() < 0.52) {
    // Coletáveis temáticos de BH
    const roll = Math.random();
    let type = "pao-de-queijo";
    if (roll > 0.84) type = "taca";
    else if (roll > 0.66) type = "escudo-galo";
    else if (roll > 0.42) type = "tropeiro";

    gameState.items.push({ lane, x, y: 145, type });
  } else {
    // Obstáculos temáticos de BH
    const obsTypes = ["buraco-cristiano", "blitz-contorno", "capivara-pampulha", "onibus-move"];
    const type = obsTypes[Math.floor(Math.random() * obsTypes.length)];
    gameState.obstacles.push({ lane, x, y: 145, type });
  }
}

function drawBhBackground(stage) {
  // Céu pôr do sol Vice City / BH
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 175);
  skyGrad.addColorStop(0, stage.skyTop);
  skyGrad.addColorStop(1, stage.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, 175);

  // Sol neon estilo GTA VI
  ctx.save();
  ctx.beginPath();
  ctx.arc(450, 118, 52, 0, Math.PI * 2);
  ctx.fillStyle = "#f5c518";
  ctx.shadowColor = "#ff8c00";
  ctx.shadowBlur = 25;
  ctx.fill();
  ctx.restore();

  // Marcos visuais de Belo Horizonte no horizonte
  ctx.fillStyle = "#090812";
  if (gameState.distance < 800) {
    // Lagoa da Pampulha + Igrejinha de São Francisco
    ctx.fillStyle = "rgba(45, 125, 210, 0.35)";
    ctx.fillRect(0, 138, canvas.width, 37);
    ctx.fillStyle = "#0b0a14";
    // Curvas da Igrejinha da Pampulha
    ctx.beginPath();
    ctx.arc(210, 142, 28, Math.PI, 0);
    ctx.arc(255, 142, 20, Math.PI, 0);
    ctx.fill();
    // Campanário
    ctx.fillRect(285, 102, 7, 40);
    // Mineirão ao fundo
    ctx.beginPath();
    ctx.ellipse(680, 138, 65, 18, 0, Math.PI, 0);
    ctx.fill();
  } else if (gameState.distance < 1800) {
    // Praça Sete (Obelisco Pirulito) & Prédios do Centro / Savassi
    for (let i = 0; i < 14; i++) {
      const bx = i * 68 + 10;
      const bh = 35 + ((i * 23) % 55);
      ctx.fillRect(bx, 150 - bh, 46, bh + 25);
    }
    // Pirulito da Praça Sete no centro
    ctx.fillStyle = "#f5c518";
    ctx.beginPath();
    ctx.moveTo(445, 148);
    ctx.lineTo(450, 72);
    ctx.lineTo(455, 148);
    ctx.closePath();
    ctx.fill();
  } else if (gameState.distance < 3000) {
    // Serra do Curral (Montanhas de Minas)
    ctx.beginPath();
    ctx.moveTo(0, 160);
    ctx.lineTo(140, 92);
    ctx.lineTo(290, 128);
    ctx.lineTo(470, 76);
    ctx.lineTo(660, 118);
    ctx.lineTo(810, 86);
    ctx.lineTo(900, 130);
    ctx.lineTo(900, 175);
    ctx.lineTo(0, 175);
    ctx.closePath();
    ctx.fill();
  } else {
    // Arena MRV iluminada!
    ctx.fillStyle = "#111118";
    ctx.beginPath();
    ctx.ellipse(450, 142, 190, 44, 0, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = "#f5c518";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px 'Chakra Petch', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ARENA MRV • A CASA DO GALO", 450, 126);
  }

  // Gramado / Calçadão lateral
  ctx.fillStyle = "#12101d";
  ctx.fillRect(0, 165, canvas.width, canvas.height - 165);

  // Pista principal de BH
  ctx.fillStyle = "#1d1d29";
  ctx.fillRect(175, 165, 550, canvas.height - 165);

  // Guias laterais neon
  ctx.fillStyle = stage.accent;
  ctx.fillRect(170, 165, 6, canvas.height - 165);
  ctx.fillRect(724, 165, 6, canvas.height - 165);

  // Faixas tracejadas da avenida
  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 4;
  ctx.setLineDash([28, 24]);
  ctx.lineDashOffset = -gameState.roadOffset;
  [360, 540].forEach(lx => {
    ctx.beginPath();
    ctx.moveTo(lx, 165);
    ctx.lineTo(lx, canvas.height);
    ctx.stroke();
  });
  ctx.setLineDash([]);
}

function drawPlayer(x, y) {
  ctx.save();
  ctx.translate(x, y);

  // Escudo ativo
  if (gameState.shieldTimer > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.strokeStyle = "#ff2a85";
    ctx.lineWidth = 4;
    ctx.shadowColor = "#ff2a85";
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  // Chama do Nitro
  if (gameState.nitroActive) {
    ctx.fillStyle = "#ff8c00";
    ctx.beginPath();
    ctx.moveTo(-12, 30);
    ctx.lineTo(0, 58 + Math.random() * 14);
    ctx.lineTo(12, 30);
    ctx.closePath();
    ctx.fill();
  }

  if (selectedRacerId === "paredao") {
    // Supercarro Amarelo (igual da capa)
    ctx.fillStyle = "#f5c518";
    ctx.beginPath();
    ctx.roundRect(-24, -36, 48, 72, 10);
    ctx.fill();
    ctx.fillStyle = "#111";
    ctx.fillRect(-18, -16, 36, 22);
    // Faixa preta CAM
    ctx.fillRect(-5, -36, 10, 72);
  } else if (selectedRacerId === "rei-grau") {
    // Moto Roxa empinando
    ctx.fillStyle = "#9d4edd";
    ctx.beginPath();
    ctx.roundRect(-12, -34, 24, 68, 8);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillRect(-10, -8, 20, 16); // Camisa listrada
  } else if (selectedRacerId === "piloto-heli") {
    // Helicóptero Galostar
    ctx.fillStyle = "#e0e1dd";
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    // Hélice girando
    ctx.strokeStyle = "#f5c518";
    ctx.lineWidth = 3;
    const angle = (Date.now() / 40) % Math.PI;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * -42, Math.sin(angle) * -42);
    ctx.lineTo(Math.cos(angle) * 42, Math.sin(angle) * 42);
    ctx.stroke();
  } else {
    // Galo Doido com Bandana CAM
    ctx.fillStyle = "#111116";
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.stroke();
    // Crista vermelha
    ctx.fillStyle = "#e63946";
    ctx.beginPath();
    ctx.arc(0, -18, 9, 0, Math.PI * 2);
    ctx.fill();
    // Bico dourado
    ctx.fillStyle = "#f5c518";
    ctx.beginPath();
    ctx.moveTo(-7, -6);
    ctx.lineTo(7, -6);
    ctx.lineTo(0, 7);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawItem(item) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.font = "bold 13px 'Chakra Petch', sans-serif";
  ctx.textAlign = "center";

  if (item.type === "pao-de-queijo") {
    ctx.fillStyle = "#f5c518";
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111";
    ctx.fillText("PQ", 0, 4);
  } else if (item.type === "tropeiro") {
    ctx.fillStyle = "#ff8c00";
    ctx.beginPath();
    ctx.roundRect(-18, -14, 36, 28, 8);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText("NITRO", 0, 4);
  } else if (item.type === "escudo-galo") {
    ctx.fillStyle = "#07070b";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-16, -16);
    ctx.lineTo(16, -16);
    ctx.lineTo(16, 4);
    ctx.lineTo(0, 20);
    ctx.lineTo(-16, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f5c518";
    ctx.fillText("CAM", 0, 1);
  } else {
    ctx.fillStyle = "#f5c518";
    ctx.beginPath();
    ctx.arc(0, 0, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#000";
    ctx.fillText("TAÇA", 0, 4);
  }
  ctx.restore();
}

function drawObstacle(obs) {
  ctx.save();
  ctx.translate(obs.x, obs.y);
  ctx.font = "bold 11px 'Chakra Petch', sans-serif";
  ctx.textAlign = "center";

  if (obs.type === "capivara-pampulha") {
    ctx.fillStyle = "#8d5524";
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText("CAPIVARA", 0, 4);
  } else if (obs.type === "blitz-contorno") {
    ctx.fillStyle = "#1d3557";
    ctx.strokeStyle = "#ff2a85";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-24, -18, 48, 36, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fillText("BLITZ BH", 0, 4);
  } else if (obs.type === "onibus-move") {
    ctx.fillStyle = "#2b9348";
    ctx.beginPath();
    ctx.roundRect(-26, -26, 52, 52, 8);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText("MOVE BH", 0, 4);
  } else {
    ctx.fillStyle = "#e63946";
    ctx.beginPath();
    ctx.roundRect(-24, -14, 48, 28, 6);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText("OBRA BH", 0, 4);
  }
  ctx.restore();
}

function endGame() {
  gameRunning = false;
  if (gameState.score > gameState.highScore) {
    gameState.highScore = gameState.score;
    localStorage.setItem("gtg6_bh_highscore", String(gameState.highScore));
  }
  document.getElementById("hudHighScore").textContent = gameState.highScore;

  const overlay = document.getElementById("gameOverlay");
  document.getElementById("overlayTitle").textContent = "MISSÃO INTERROMPIDA EM BEAGÁ!";
  document.getElementById("overlayDesc").textContent =
    `Você percorreu ${Math.floor(gameState.distance)}m pelas ruas de BH e marcou ${gameState.score} pontos! Recorde: ${gameState.highScore} pts.`;
  document.getElementById("startGameBtn").textContent = "JOGAR NOVAMENTE";
  overlay.classList.remove("hidden");
}

function gameLoop() {
  if (!gameRunning) return;

  const currentSpeed = gameState.nitroActive ? gameState.speed * 1.65 : gameState.speed;
  gameState.roadOffset = (gameState.roadOffset + currentSpeed * 1.8) % 52;
  gameState.distance += currentSpeed * 0.32;
  gameState.speed = Math.min(13.5, 6.5 + gameState.distance / 650);

  if (gameState.nitroActive) {
    const drain = selectedRacerId === "piloto-heli" ? 0.32 : 0.52;
    gameState.nitro -= drain;
    if (gameState.nitro <= 0) {
      gameState.nitro = 0;
      gameState.nitroActive = false;
    }
  } else {
    gameState.nitro = Math.min(100, gameState.nitro + 0.06);
  }

  if (gameState.shieldTimer > 0) gameState.shieldTimer--;

  // Suavização lateral (Piloto da Moto Roxa vira ainda mais rápido)
  const lerpFactor = selectedRacerId === "rei-grau" ? 0.28 : 0.19;
  gameState.playerX += (gameState.targetX - gameState.playerX) * lerpFactor;

  // Celebração na Arena MRV aos 3000m
  if (gameState.distance >= 3000 && !gameState.arenaCelebrated) {
    gameState.arenaCelebrated = true;
    gameState.score += 1908;
    addFloatingText("CHEGOU NA ARENA MRV! +1908 PTS 🏆", 450, 240, "#f5c518");
    spawnParticles(450, 220, "#f5c518", 35);
  }

  const stage = getCurrentBhStage(gameState.distance);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBhBackground(stage);

  // Spawn de itens e obstáculos
  gameState.spawnTimer++;
  const spawnRate = Math.max(26, Math.floor(54 - gameState.distance / 140));
  if (gameState.spawnTimer >= spawnRate) {
    gameState.spawnTimer = 0;
    spawnEntities();
  }

  // Atualiza coletáveis
  const playerY = 415;
  for (let i = gameState.items.length - 1; i >= 0; i--) {
    const it = gameState.items[i];
    it.y += currentSpeed;
    drawItem(it);

    if (Math.abs(it.x - gameState.playerX) < 38 && Math.abs(it.y - playerY) < 40) {
      const mult = selectedRacerId === "galo-doido" ? 2 : 1;
      if (it.type === "pao-de-queijo") {
        const pts = 100 * mult;
        gameState.score += pts;
        addFloatingText(`+${pts} PÃO DE QUEIJO!`, it.x, it.y, "#f5c518");
      } else if (it.type === "tropeiro") {
        gameState.score += 250;
        gameState.nitro = Math.min(100, gameState.nitro + 35);
        addFloatingText("+250 TROPEIRO +NITRO!", it.x, it.y, "#ff8c00");
      } else if (it.type === "escudo-galo") {
        const pts = 500 * mult;
        gameState.score += pts;
        gameState.shieldTimer = 360;
        addFloatingText(`+${pts} ESCUDO DO GALO!`, it.x, it.y, "#ffffff");
      } else {
        gameState.score += 1000;
        addFloatingText("+1000 TAÇA DE BEAGÁ!", it.x, it.y, "#f5c518");
      }
      spawnParticles(it.x, it.y, "#f5c518", 12);
      gameState.items.splice(i, 1);
      continue;
    }

    if (it.y > canvas.height + 40) gameState.items.splice(i, 1);
  }

  // Atualiza obstáculos
  for (let i = gameState.obstacles.length - 1; i >= 0; i--) {
    const obs = gameState.obstacles[i];
    obs.y += currentSpeed;
    drawObstacle(obs);

    if (Math.abs(obs.x - gameState.playerX) < 36 && Math.abs(obs.y - playerY) < 38) {
      if (gameState.nitroActive || gameState.shieldTimer > 0) {
        gameState.score += 150;
        addFloatingText("PASSOU POR CIMA! +150", obs.x, obs.y, "#ff2a85");
        spawnParticles(obs.x, obs.y, "#ff2a85", 16);
        gameState.obstacles.splice(i, 1);
        continue;
      } else {
        gameState.wantedStars = Math.min(5, gameState.wantedStars + 1);
        spawnParticles(gameState.playerX, playerY, "#e63946", 24);
        endGame();
        return;
      }
    }

    if (obs.y > canvas.height + 50) {
      gameState.score += 25;
      gameState.obstacles.splice(i, 1);
    }
  }

  drawPlayer(gameState.playerX, playerY);

  // Partículas e textos flutuantes
  for (let i = gameState.particles.length - 1; i >= 0; i--) {
    const p = gameState.particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    if (p.life <= 0) gameState.particles.splice(i, 1);
  }

  for (let i = gameState.floatingTexts.length - 1; i >= 0; i--) {
    const ft = gameState.floatingTexts[i];
    ft.y -= 1.1;
    ft.life--;
    ctx.font = "bold 15px 'Chakra Petch', sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    if (ft.life <= 0) gameState.floatingTexts.splice(i, 1);
  }

  // Atualiza HUD HTML
  document.getElementById("hudScore").textContent = gameState.score;
  document.getElementById("hudDistance").textContent = Math.floor(gameState.distance) + "m";
  document.getElementById("hudRegion").textContent = stage.name;
  document.getElementById("nitroFill").style.width = gameState.nitro + "%";

  animFrameId = requestAnimationFrame(gameLoop);
}

/* ================= EVENT LISTENERS ================= */
document.addEventListener("DOMContentLoaded", () => {
  loadGameData();

  const radioToggle = document.getElementById("radioToggleBtn");
  const radioNext = document.getElementById("radioNextBtn");
  if (radioToggle) radioToggle.addEventListener("click", toggleRadio);
  if (radioNext) radioNext.addEventListener("click", nextRadioStation);

  const startBtn = document.getElementById("startGameBtn");
  if (startBtn) startBtn.addEventListener("click", startGame);

  const btnLeft = document.getElementById("btnLeft");
  const btnRight = document.getElementById("btnRight");
  const btnNitro = document.getElementById("btnNitro");
  if (btnLeft) btnLeft.addEventListener("click", () => moveLane(-1));
  if (btnRight) btnRight.addEventListener("click", () => moveLane(1));
  if (btnNitro) btnNitro.addEventListener("click", triggerNitro);

  document.addEventListener("keydown", e => {
    if (!gameRunning) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      e.preventDefault();
      moveLane(-1);
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      e.preventDefault();
      moveLane(1);
    } else if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      e.preventDefault();
      triggerNitro();
    }
  });
});
