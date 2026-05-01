/* ============================================
   BIRTHDAY // 정민영
   ============================================ */

/* ── 생일자 정보 설정 (여기만 수정하세요) ───────── */
const birthdayPerson = {
  nickname: '멤의 황금막내',
  name:     '정민영',
  age:      27,              // 십의 자리 → 큰 초, 일의 자리 → 작은 초
  birthday: new Date(2026, 4, 1), // month는 0-indexed (4 = 5월)
};
/* ────────────────────────────────────────────── */

/* 나이로 초 개수 계산 (27 → 큰 초 2 + 작은 초 7 = 9개) */
const _age        = birthdayPerson.age || 1;
const totalCandles = Math.floor(_age / 10) + (_age % 10) || 1;

const CONFIG = {
  name:     birthdayPerson.name,
  birthday: birthdayPerson.birthday,

  /* image 필드: 파일 경로 또는 URL. 비워두면 이미지 없이 표시됩니다 */
  messages: [
    { id: 1, from: '민지', text: '지수야 생일 축하해!\n올해도 같이 웃고 떠들자.\n네가 내 친구라서 다행이야.', image: '' },
    { id: 2, from: '하은', text: '이제 한 살 더 먹었네.\n어른이 되어가는 거 축하해 ㅋㅋ\n생일 축하!', image: '' },
    { id: 3, from: '태양', text: '생일 축하!\n올해는 꼭 같이 여행 가자.\n이건 진심임.', image: '' },
    { id: 4, from: '소연', text: '오늘 하루 생일자 업무 바쁘겠다 ㅋㅋㅋ\n그래도 힘내. 축하해!', image: '' },
    { id: 5, from: '준혁', text: '생일 축하해~\n케이크 다 먹으면 연락해.\n소화 잘 시켜.', image: '' },
    { id: 6, from: '다영', text: '축하받느라 힘들지?\n그래도 오늘만큼은 실컷 받아.\n생일 축하!', image: '' },
    { id: 7, from: '은서', text: '지수야 생일 축하해.\n네가 있어서 내 인생이 더 재밌어.\n고마워.', image: '' },
  ],

  fortunes: {
    money: {
      name: '돈 ₩',
      text: '올해는 예상치 못한 곳에서\n금전운이 찾아온다.\n쓸수록 돌아오는 해 — 다만 과소비는 주의.'
    },
    mic: {
      name: '마이크 ♩',
      text: '올해는 당신의 목소리가\n중심이 되는 해.\n말하라, 노래하라, 주목받아라.'
    },
    pen: {
      name: '연필 ✎',
      text: '기록하는 자가 기억된다.\n올해는 쓰고, 그리고, 남겨라.\n창작의 해.'
    },
    camera: {
      name: '카메라 ◎',
      text: '보는 눈이 생기는 해.\n좋은 순간을 포착하면\n좋은 것들이 따라온다.'
    },
    heart: {
      name: '하트 ♡',
      text: '사랑이 찾아오거나, 깊어지거나.\n올해는 마음을 열어두는 것이\n정답이다.'
    },
    crown: {
      name: '왕관 ✦',
      text: '이미 알고 있었겠지만,\n올해의 주인공은 당신이다.\n어디서든 중심에 있게 될 것.'
    },
  },

  toppings: {
    cherry:     { sym: '●', color: '#e84d6a' },
    strawberry: { sym: '◆', color: '#ff8fa3' },
    candle:     { sym: '|', color: '#f5c842' },
    star:       { sym: '★', color: '#3ecfb0' },
    heart:      { sym: '♡', color: '#e84d6a' },
    sparkle:    { sym: '✦', color: '#3ecfb0' },
  },
};

/* ============================================
   STATE
   ============================================ */
const state = {
  candlesBlown: false,
  openedMessages: new Set(),
  toppingCount: 0,
  doljabiChosen: false,
};

/* ============================================
   COUNTDOWN
   ============================================ */
function updateCountdown() {
  const now = new Date();
  const bday = CONFIG.birthday;
  const end = new Date(
    bday.getFullYear(),
    bday.getMonth(),
    bday.getDate() + 1,
    0, 0, 0
  );

  const diff = end - now;
  const el = document.getElementById('countdown');

  if (diff <= 0) {
    if (el) el.textContent = '00:00:00';
    showPostBirthday();
    return;
  }

  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  if (el) {
    el.textContent =
      pad(h) + ':' + pad(m) + ':' + pad(s);
  }
}

function pad(n) { return String(n).padStart(2, '0'); }

/* ============================================
   INTRO — CANDLES
   ============================================ */
let candlesExtinguished = 0;

function generateCandles() {
  const overlay = document.getElementById('candles-overlay');
  if (!overlay) return;

  const largeCount = Math.floor(_age / 10);
  const smallCount = _age % 10;

  /* Interleave large (tens) and small (ones) candles */
  const pattern = [];
  let l = largeCount, s = smallCount;
  while (l > 0 || s > 0) {
    if (l > 0) { pattern.push('large'); l--; }
    if (s > 0) { pattern.push('small'); s--; }
  }

  pattern.forEach((size, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'candle-wrap ' + size;
    wrap.innerHTML =
      `<div class="c-flame" id="c-flame-${i}"></div>` +
      `<div class="c-stick"></div>`;
    overlay.appendChild(wrap);
  });
}

function blowCandle(i) {
  const flame = document.getElementById('c-flame-' + i);
  if (!flame || flame.classList.contains('out')) return;
  flame.classList.add('out');

  const wrap = flame.parentElement;
  if (wrap) {
    const smoke = document.createElement('div');
    smoke.className = 'c-smoke';
    wrap.insertBefore(smoke, flame);
    setTimeout(() => smoke.remove(), 1200);
  }

  candlesExtinguished++;
  if (candlesExtinguished >= totalCandles) {
    setTimeout(enterMain, 900);
  }
}

function blowAllCandles() {
  if (state.candlesBlown) return;
  state.candlesBlown = true;

  for (let i = 0; i < totalCandles; i++) {
    setTimeout(() => blowCandle(i), i * 130);
  }
}

function enterMain() {
  const intro = document.getElementById('screen-intro');
  const main  = document.getElementById('screen-main');

  intro.classList.add('fade-out');

  setTimeout(() => {
    intro.classList.remove('active', 'fade-out');
    main.classList.add('active');
    initBalls();
  }, 700);
}

/* ============================================
   BLOW DETECTION (Mic)
   ============================================ */

/* Tuning constants — 약 2.0초 지속 필요, RMS + 주파수 이중 체크 */
const RMS_THRESHOLD   = 0.07;  // RMS 진폭 임계값 (0~1). 박수·말소리: ~0.03~0.06, 부는 소리: ~0.10~0.4
const FREQ_THRESHOLD  = 46;    // 저주파 평균 에너지 임계값 (0~255)
const POWER_UP_RATE   = 0.85;  // %/frame — ~2.0s 지속 시 100% 도달 (0.85 × 118프레임 ≈ 100)
const POWER_DOWN_RATE = 2.8;   // %/frame — 멈추면 약 0.6s 만에 전체 감소 (과도한 패널티 완화)

const blowMic = {
  stream:   null,
  ctx:      null,
  analyser: null,
  rafId:    null,
  power:    0,     // 0–100
  freqBuf:  null,  // 재사용 버퍼 (매 프레임 할당 방지)
  timeBuf:  null,
  active:   false,
};

function setMicStatus(text, cls = '') {
  const el = document.getElementById('mic-status');
  if (!el) return;
  el.textContent = text;
  el.className = 'mic-status' + (cls ? ' ' + cls : '');
}

function setBlowUI(power, isBlowing) {
  const fill = document.getElementById('blow-fill');
  const pct  = document.getElementById('blow-pct');
  if (fill) fill.style.width = power + '%';
  if (pct)  pct.textContent  = Math.round(power) + '%';

  /* Flame wobble when actually blowing */
  const cakeScene = document.querySelector('.cake-scene');
  if (cakeScene) {
    cakeScene.classList.toggle('blow-active', isBlowing);
  }

  /* Status message */
  if      (power >= 70) setMicStatus('조금만 더 불면 입장 가능', 'is-close');
  else if (power >= 20) setMicStatus('더 세게… 아직 부족합니다.', 'is-blow');
  else                  setMicStatus('준비됐나요? 불어보세요.', 'is-ready');
}

function blowLoop() {
  if (!blowMic.analyser || state.candlesBlown) return;

  /* — 주파수 에너지 (저주파 35% 구간 가중 평균) — */
  blowMic.analyser.getByteFrequencyData(blowMic.freqBuf);
  const binCount   = blowMic.freqBuf.length;
  const lowMidEnd  = Math.floor(binCount * 0.35);
  let freqSum = 0;
  for (let i = 0; i < lowMidEnd; i++) freqSum += blowMic.freqBuf[i];
  const freqEnergy = freqSum / lowMidEnd;

  /* — RMS 진폭 (시간 도메인 데이터 기반) — */
  blowMic.analyser.getByteTimeDomainData(blowMic.timeBuf);
  let sumSq = 0;
  for (let i = 0; i < blowMic.timeBuf.length; i++) {
    const v = (blowMic.timeBuf[i] - 128) / 128;
    sumSq += v * v;
  }
  const rms = Math.sqrt(sumSq / blowMic.timeBuf.length);

  /* — 둘 다 임계값 초과해야 '바람'으로 인정 — */
  const isBlowing = rms >= RMS_THRESHOLD && freqEnergy >= FREQ_THRESHOLD;

  if (isBlowing) {
    blowMic.power = Math.min(100, blowMic.power + POWER_UP_RATE);
  } else {
    blowMic.power = Math.max(0, blowMic.power - POWER_DOWN_RATE);
  }

  setBlowUI(blowMic.power, isBlowing);

  if (blowMic.power >= 100) {
    onBlowSuccess();
    return;
  }

  blowMic.rafId = requestAnimationFrame(blowLoop);
}

function onBlowSuccess() {
  /* Stop mic */
  if (blowMic.stream)  blowMic.stream.getTracks().forEach(t => t.stop());
  if (blowMic.ctx)     blowMic.ctx.close();
  blowMic.active = false;

  /* Remove flame wobble */
  const cakeScene = document.querySelector('.cake-scene');
  if (cakeScene) cakeScene.classList.remove('blow-active');

  setMicStatus('촛불 제거 완료. 축하 업무를 시작합니다.', 'is-done');

  /* Update gauge to 100% */
  const fill = document.getElementById('blow-fill');
  const pct  = document.getElementById('blow-pct');
  if (fill) fill.style.width = '100%';
  if (pct)  pct.textContent  = '100%';

  setTimeout(blowAllCandles, 300);
}

async function startMicDetection() {
  const micBtn = document.getElementById('mic-btn');
  if (micBtn) micBtn.style.display = 'none';

  setMicStatus('마이크 권한을 요청하는 중...', 'is-ready');

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    blowMic.stream = stream;

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    blowMic.ctx = ctx;

    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;              // 더 세밀한 주파수 분해능
    analyser.smoothingTimeConstant = 0.5; // 순간 스파이크 평탄화
    src.connect(analyser);
    blowMic.analyser = analyser;
    blowMic.freqBuf  = new Uint8Array(analyser.frequencyBinCount);
    blowMic.timeBuf  = new Uint8Array(analyser.fftSize);
    blowMic.active   = true;

    /* Show gauge */
    const gaugeWrap = document.getElementById('blow-gauge-wrap');
    if (gaugeWrap) gaugeWrap.style.display = 'block';

    setMicStatus('준비됐나요? 불어보세요.', 'is-ready');
    blowMic.rafId = requestAnimationFrame(blowLoop);

  } catch {
    /* Mic permission denied or unavailable — show fallback */
    setMicStatus('마이크 사용 불가. 아래 버튼을 3초간 누르세요.');

    const fallbackWrap = document.getElementById('fallback-wrap');
    if (fallbackWrap) fallbackWrap.style.display = 'flex';

    setupFallbackButton();
  }
}

/* Fallback: requires 3-second continuous press */
function setupFallbackButton() {
  const btn = document.getElementById('fallback-btn');
  if (!btn) return;

  const HOLD_MS = 3000;
  let holdStart = null;
  let tickId    = null;

  function startHold(e) {
    e.preventDefault();
    holdStart = Date.now();
    btn.classList.add('holding');

    tickId = setInterval(() => {
      const elapsed = Date.now() - holdStart;
      const pct = Math.min(100, Math.round((elapsed / HOLD_MS) * 100));
      btn.textContent = `누르는 중... ${pct}%`;

      if (elapsed >= HOLD_MS) {
        clearInterval(tickId);
        btn.textContent = '입장 중...';
        blowAllCandles();
      }
    }, 80);
  }

  function cancelHold() {
    if (tickId) clearInterval(tickId);
    tickId = null;
    holdStart = null;
    btn.classList.remove('holding');
    btn.textContent = '마이크가 안 돼요';
  }

  btn.addEventListener('mousedown',  startHold);
  btn.addEventListener('touchstart', startHold, { passive: false });
  btn.addEventListener('mouseup',    cancelHold);
  btn.addEventListener('mouseleave', cancelHold);
  btn.addEventListener('touchend',   cancelHold);
  btn.addEventListener('touchcancel', cancelHold);
}

/* ============================================
   BOUNCING BALLS
   ============================================ */
const balls = [];
let mouseX = -9999, mouseY = -9999;
let fieldEl = null;
let rafId = null;

const BALL_R = 52; // 볼 반지름 (px)

/* 볼 엘리먼트 생성 — 이름, 미리보기, 이미지(선택) */
function makeBallEl(msg) {
  const el = document.createElement('div');
  el.className = 'msg-ball';
  el.id = 'ball-' + msg.id;

  /* 이미지 썸네일 (있을 때만) */
  const imgHtml = msg.image
    ? `<img class="ball-img-thumb" src="${msg.image}"
         alt="" onerror="this.style.display='none'">`
    : '';

  /* 미리보기 텍스트: 줄바꿈 제거 후 10자 */
  const flat    = msg.text.replace(/\n/g, ' ').trim();
  const preview = flat.length > 10 ? flat.slice(0, 10) + '…' : flat;

  el.innerHTML = `
    <div class="ball-inner">
      ${imgHtml}
      <div class="ball-author">${msg.from}</div>
      <div class="ball-preview">${preview}</div>
    </div>`;

  el.addEventListener('click', () => openMessage(msg.id));
  return el;
}

/* 겹침 없는 초기 위치 탐색 */
function findSpot(placed, W, H, R) {
  for (let i = 0; i < 80; i++) {
    const x = R + Math.random() * (W - R * 2);
    const y = R + Math.random() * (H - R * 2);
    const ok = placed.every(b => {
      const dx = b.x - x, dy = b.y - y;
      return Math.sqrt(dx * dx + dy * dy) >= R * 2.2;
    });
    if (ok) return { x, y };
  }
  /* fallback: 그냥 랜덤 */
  return {
    x: R + Math.random() * Math.max(0, W - R * 2),
    y: R + Math.random() * Math.max(0, H - R * 2),
  };
}

function initBalls() {
  fieldEl = document.getElementById('message-field');
  if (!fieldEl) return;

  requestAnimationFrame(() => {
    const { width: W, height: H } = fieldEl.getBoundingClientRect();
    const R = BALL_R;

    CONFIG.messages.forEach((msg) => {
      const el = makeBallEl(msg);
      fieldEl.appendChild(el);

      const { x, y } = findSpot(balls, W, H, R);
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 0.7;

      balls.push({ id: msg.id, el, x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: R,
      });
    });

    /* Mouse / touch tracking */
    fieldEl.addEventListener('mousemove', (e) => {
      const rect = fieldEl.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });
    fieldEl.addEventListener('mouseleave', () => { mouseX = -9999; mouseY = -9999; });

    fieldEl.addEventListener('touchmove', (e) => {
      const rect = fieldEl.getBoundingClientRect();
      mouseX = e.touches[0].clientX - rect.left;
      mouseY = e.touches[0].clientY - rect.top;
    }, { passive: true });
    fieldEl.addEventListener('touchend', () => { mouseX = -9999; mouseY = -9999; });

    animateBalls();
  });
}

function animateBalls() {
  if (!fieldEl) return;
  const { width: W, height: H } = fieldEl.getBoundingClientRect();
  const REPEL_R = 110;
  const MAX_SPD = 3.5;
  const MIN_SPD = 0.25;

  for (const b of balls) {
    /* Repulsion from cursor */
    const dx = b.x - mouseX;
    const dy = b.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < REPEL_R && dist > 1) {
      const force = ((REPEL_R - dist) / REPEL_R) * 2.2;
      b.vx += (dx / dist) * force;
      b.vy += (dy / dist) * force;
    }

    /* Speed cap */
    let spd = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    if (spd > MAX_SPD) {
      b.vx = (b.vx / spd) * MAX_SPD;
      b.vy = (b.vy / spd) * MAX_SPD;
    }

    /* Friction */
    b.vx *= 0.991;
    b.vy *= 0.991;

    /* Minimum drift */
    spd = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    if (spd < MIN_SPD) {
      if (spd < 0.001) { b.vx = MIN_SPD; b.vy = 0; }
      else { b.vx = (b.vx / spd) * MIN_SPD; b.vy = (b.vy / spd) * MIN_SPD; }
    }

    /* Move */
    b.x += b.vx;
    b.y += b.vy;

    /* Wall bounce */
    if (b.x - b.r < 0)  { b.x = b.r;     b.vx =  Math.abs(b.vx); }
    if (b.x + b.r > W)  { b.x = W - b.r; b.vx = -Math.abs(b.vx); }
    if (b.y - b.r < 0)  { b.y = b.r;     b.vy =  Math.abs(b.vy); }
    if (b.y + b.r > H)  { b.y = H - b.r; b.vy = -Math.abs(b.vy); }

    b.el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`;
  }

  rafId = requestAnimationFrame(animateBalls);
}

/* ============================================
   MESSAGES
   ============================================ */
function openMessage(id) {
  if (state.openedMessages.has(id)) return;

  const msg = CONFIG.messages.find(m => m.id === id);
  if (!msg) return;

  document.getElementById('modal-from').textContent = 'FROM. ' + msg.from;
  document.getElementById('modal-body').textContent  = msg.text;

  /* 이미지 영역 */
  const imgWrap = document.getElementById('modal-img-wrap');
  if (imgWrap) {
    if (msg.image) {
      imgWrap.innerHTML =
        `<img class="modal-img" src="${msg.image}"
           alt="" onerror="this.parentElement.style.display='none'">`;
      imgWrap.style.display = 'flex';
    } else {
      imgWrap.innerHTML = '';
      imgWrap.style.display = 'none';
    }
  }

  const modal = document.getElementById('msg-modal');
  modal.classList.remove('hidden');

  function done() {
    modal.classList.add('hidden');
    markMessageRead(id);
    cleanup();
  }

  function cleanup() {
    document.getElementById('modal-done').removeEventListener('click', done);
    document.getElementById('modal-bg').removeEventListener('click', done);
  }

  document.getElementById('modal-done').addEventListener('click', done);
  document.getElementById('modal-bg').addEventListener('click', done);
}

function markMessageRead(id) {
  state.openedMessages.add(id);

  const ball = balls.find(b => b.id === id);
  if (ball) ball.el.classList.add('opened');

  const total  = CONFIG.messages.length;
  const done   = state.openedMessages.size;
  const pct    = Math.round((done / total) * 100);
  const remain = total - done;

  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-pct').textContent  = pct + '%';
  document.getElementById('unread-count').textContent  = remain;

  const badge = document.getElementById('msg-badge');
  badge.textContent = remain;
  if (remain === 0) badge.classList.add('gone');
}

/* ============================================
   CAKE
   ============================================ */
let toppingCount = 0;
const MAX_TOPPINGS = 20;

function addTopping(type) {
  if (toppingCount >= MAX_TOPPINGS) {
    setCakeStatus('더 이상 물리적으로 불가능합니다', true);
    return;
  }

  const info   = CONFIG.toppings[type];
  const canvas = document.getElementById('cake-canvas');
  const layer  = document.getElementById('cake-toppings');
  const cw = canvas.offsetWidth;
  const ch = canvas.offsetHeight;

  const el = document.createElement('div');
  el.className = 'topping-sym';
  el.textContent = info.sym;
  el.style.color  = info.color;
  el.style.left   = (6 + Math.random() * (cw - 24)) + 'px';
  el.style.top    = (6 + Math.random() * (ch - 40)) + 'px';
  layer.appendChild(el);

  toppingCount++;
  document.getElementById('topping-count-display').textContent =
    toppingCount + ' / ' + MAX_TOPPINGS;

  if      (toppingCount >= MAX_TOPPINGS) setCakeStatus('케이크 과부하 — 구조 붕괴 직전', true);
  else if (toppingCount >= 15)           setCakeStatus('이건 케이크인가 지뢰인가', true);
  else if (toppingCount >= 10)           setCakeStatus('조금 많은 것 같은데요', true);
  else if (toppingCount >= 5)            setCakeStatus('보기 좋습니다');
  else                                   setCakeStatus(toppingCount + '개 추가됨');
}

function setCakeStatus(text, warn = false) {
  const el = document.getElementById('cake-status');
  el.textContent = text;
  el.style.color = warn ? 'var(--pink)' : 'var(--mint)';
}

/* ============================================
   DOLJABI
   ============================================ */
function chooseDoljabi(itemKey) {
  if (state.doljabiChosen) return;
  state.doljabiChosen = true;

  const fortune = CONFIG.fortunes[itemKey];
  if (!fortune) return;

  document.querySelectorAll('.dol-item').forEach(el => {
    if (el.dataset.item === itemKey) {
      el.classList.add('chosen');
    } else {
      el.classList.add('dimmed');
    }
  });

  document.getElementById('fortune-label').textContent = '선택 // ' + fortune.name;
  document.getElementById('fortune-body').textContent  = fortune.text;
  document.getElementById('fortune-reveal').classList.remove('hidden');
}

/* ============================================
   POST-BIRTHDAY STATE
   ============================================ */
function showPostBirthday() {
  if (document.getElementById('post-birthday')) return;

  const overlay = document.createElement('div');
  overlay.id = 'post-birthday';
  overlay.innerHTML = `
    <div class="pb-title">생일 업무가<br>종료되었습니다.</div>
    <div class="pb-line"></div>
    <div class="pb-sub">
      수고하셨습니다, 오늘의 주인공.<br>
      ${CONFIG.name} // BIRTHDAY PROTOCOL CLOSED<br>
      —<br>
      이제 쉬어도 됩니다.
    </div>
  `;
  document.body.appendChild(overlay);

  setTimeout(dropConfetti, 1200);
}

function dropConfetti() {
  const colors = [
    'var(--pink)', 'var(--mint)', 'var(--yellow)',
    '#b06ab3', '#74b3ce'
  ];

  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-dot';
      el.style.left     = (Math.random() * 100) + 'vw';
      el.style.top      = '-8px';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.animationDuration  = (2.5 + Math.random() * 3) + 's';
      el.style.animationDelay     = (Math.random() * 1.5) + 's';

      const pb = document.getElementById('post-birthday');
      if (pb) pb.appendChild(el);

      setTimeout(() => el.remove(), 6000);
    }, i * 80);
  }
}

/* ============================================
   TABS
   ============================================ */
function switchTab(name) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === name);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === 'tab-' + name);
  });
}

/* ============================================
   INIT
   ============================================ */
function init() {
  /* 생일자 정보 DOM 채우기 */
  const subjectEl  = document.getElementById('intro-subject-name');
  const nicknameEl = document.getElementById('intro-nickname');
  const nameEl     = document.getElementById('intro-name');
  if (subjectEl)  subjectEl.textContent  = birthdayPerson.name;
  if (nicknameEl) nicknameEl.textContent = birthdayPerson.nickname;
  if (nameEl)     nameEl.textContent     = birthdayPerson.name;

  /* 나이에 맞는 초 생성 */
  generateCandles();

  /* Current date in intro */
  const now = new Date();
  const dateEl = document.getElementById('current-date');
  if (dateEl) {
    dateEl.textContent =
      now.getFullYear() + '.' +
      pad(now.getMonth() + 1) + '.' +
      pad(now.getDate());
  }

  /* Check post-birthday */
  const bday = CONFIG.birthday;
  const bdayEnd = new Date(bday.getFullYear(), bday.getMonth(), bday.getDate() + 1);
  if (now >= bdayEnd) {
    /* Skip intro, go straight to post state */
    document.getElementById('screen-intro').classList.remove('active');
    showPostBirthday();
    return;
  }

  /* Countdown ticker */
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* Mic start button */
  document.getElementById('mic-btn').addEventListener('click', startMicDetection);

  /* Tab navigation */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  /* Cake toppings */
  document.querySelectorAll('.top-btn').forEach(btn => {
    btn.addEventListener('click', () => addTopping(btn.dataset.topping));
  });

  /* Doljabi items */
  document.querySelectorAll('.dol-item').forEach(item => {
    item.addEventListener('click', () => chooseDoljabi(item.dataset.item));
  });

  /* Fortune close */
  document.getElementById('fortune-close').addEventListener('click', () => {
    document.getElementById('fortune-reveal').classList.add('hidden');
  });
}

document.addEventListener('DOMContentLoaded', init);
