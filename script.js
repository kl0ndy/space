const fLink = document.createElement('link');
fLink.rel = 'stylesheet';
fLink.href = atob('aHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1PbmVzdDp3Z2h0QDQwMDs1MDA7NjAwOzcwMCZmYW1pbHk9VGVrdHVyOndnaHRANjAwOzcwMCZmYW1pbHk9VW5ib3VuZGVkOndnaHRANzAwOzgwMCZkaXNwbGF5PXN3YXA=');
document.head.appendChild(fLink);

document.querySelectorAll('a[href*="t.me"], .tg-link-btn').forEach(link => {
  link.href = 'https://t.me' + '/kl0ndy';
});

document.querySelectorAll('.btn-holo, .btn-card, .btn-sec').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
    btn.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.setProperty('--mx', '50%');
    btn.style.setProperty('--my', '50%');
  });
});

let currentBasePrice = 349, isCustomSteam = false, currentServiceName = 'KRYONIX Pro (Все игры)';
const modal = document.getElementById('orderModal');

function formatRub(n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; }

const BRAND_SVGS = {
  gpt: { cls: 'logo-gpt', svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.06 6.06 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68v6.72zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z"/></svg>' },
  mj:  { cls: 'logo-mj',  svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20c3-1 6-1 9 0s6 1 9 0"/><path d="M5 17L12 4l4 13H5z"/><path d="M13 7l6 10h-5"/></svg>' },
  sp:  { cls: 'logo-sp',  svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-.99-.12-1.11-.6-.12-.48.12-.99.6-1.11 4.38-1.32 9.78-.66 13.5 1.62.36.18.54.78.21 1.17zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z"/></svg>' },
  st:  { cls: 'logo-st',  svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.98 0C5.68 0 .51 4.86.04 11.04l6.43 2.66a3.54 3.54 0 0 1 2-.62l2.86-4.15v-.06a4.77 4.77 0 1 1 4.77 4.77h-.11l-4.08 2.91c0 .06.01.11.01.17a3.58 3.58 0 0 1-7.11.61L.22 15.42A12 12 0 1 0 11.98 0zm-4.4 18.27l-1.47-.61a2.69 2.69 0 0 0 4.94-.32 2.69 2.69 0 0 0-2.49-3.7c-.27 0-.53.04-.78.12l1.52.63a1.98 1.98 0 1 1-1.72 3.88zm8.52-6.18a3.18 3.18 0 1 0 0-6.36 3.18 3.18 0 0 0 0 6.36zm0-5.56a2.38 2.38 0 1 1 0 4.76 2.38 2.38 0 0 1 0-4.76z"/></svg>' },
  tg:  { cls: 'logo-tg',  svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.96 7.22c.1-.01.32.02.47.14a.5.5 0 0 1 .17.32c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.65-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.18-.18 3.25-2.98 3.31-3.23.01-.03.01-.15-.06-.21-.07-.06-.17-.04-.25-.02-.11.02-1.79 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.87-.44-.75-.24-1.35-.37-1.3-.79.03-.22.32-.44.89-.67 3.5-1.52 5.83-2.53 7-3.02 3.33-1.39 4.03-1.63 4.48-1.64z"/></svg>' },
  yt:  { cls: 'logo-yt',  svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>' },
  bundle: { cls: 'logo-bundle', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>' }
};

function detectBrandKey(serviceName) {
  const low = serviceName.toLowerCase();
  if (low.includes('комплект')) return 'bundle';
  if (low.includes('ultra')) return 'mj';
  if (low.includes('gta')) return 'sp';
  if (low.includes('pro') || low.includes('lite')) return 'st';
  if (low.includes('cs2') || low.includes('valorant')) return 'tg';
  if (low.includes('rust')) return 'yt';
  return 'st';
}

const SELECT_SERVICES = new Array(
  { name: 'KRYONIX Pro (Все игры)', price: 349, isSteam: false, key: 'st', label: 'KRYONIX Pro (Все игры) — 349 ₽' },
  { name: 'KRYONIX Ultra (VIP-настройка)', price: 1490, isSteam: false, key: 'mj', label: 'KRYONIX Ultra (VIP) — 1 490 ₽' },
  { name: 'Профиль CS2 + Valorant', price: 299, isSteam: false, key: 'tg', label: 'Профиль CS2 + Valorant — 299 ₽' },
  { name: 'Профиль Rust (Pro)', price: 299, isSteam: false, key: 'yt', label: 'Профиль Rust (Pro) — 299 ₽' },
  { name: 'Профиль GTA 5 / RP', price: 299, isSteam: false, key: 'sp', label: 'Профиль GTA 5 / RP — 299 ₽' }
);

function buildCustomSelect() {
  const list = document.getElementById('csOptionsList');
  if (!list) return;
  list.innerHTML = SELECT_SERVICES.map((s, idx) => {
    const b = BRAND_SVGS[s.key] || BRAND_SVGS.gpt;
    return '<div class="cs-option" onclick="pickCustomService(' + idx + ')"><span class="mini-logo ' + b.cls + '">' + b.svg + '</span><span>' + s.label + '</span></div>';
  }).join('');
}

function toggleCustomSelect() {
  const wrap = document.getElementById('customServiceDropdown');
  if (wrap) wrap.classList.toggle('open');
}

function pickCustomService(idx) {
  const s = SELECT_SERVICES[idx];
  if (!s) return;
  currentServiceName = s.name;
  currentBasePrice = s.price;
  isCustomSteam = s.isSteam;

  const b = BRAND_SVGS[s.key] || BRAND_SVGS.gpt;
  const disp = document.getElementById('csSelectedDisplay');
  if (disp) disp.innerHTML = '<span class="mini-logo ' + b.cls + '">' + b.svg + '</span><span>' + s.label + '</span>';

  const wrap = document.getElementById('customServiceDropdown');
  if (wrap) wrap.classList.remove('open');

  document.getElementById('steamAmountGroup').style.display = isCustomSteam ? 'block' : 'none';
  if (isCustomSteam) document.getElementById('steamInput').value = 500;
  recalculatePrice();
  renderModalHeader(currentServiceName, true);
}

function renderModalHeader(rawName, isSelectMode) {
  const logosEl = document.getElementById('modalLogos');
  const titleEl = document.getElementById('modalTitle');
  const tagsEl = document.getElementById('modalTags');
  if (!logosEl || !titleEl || !tagsEl) return;

  const cleanText = rawName.replace(/^Комплект\s*\(\d+\s*шт\.\):\s*/i, '');
  const items = cleanText.split(' + ').map(s => s.trim()).filter(Boolean);

  logosEl.innerHTML = items.map(item => {
    const key = detectBrandKey(item);
    return '<div class="brand-logo ' + BRAND_SVGS[key].cls + '">' + BRAND_SVGS[key].svg + '</div>';
  }).join('');

  if (isSelectMode) {
    titleEl.innerText = 'Быстрое оформление';
    tagsEl.innerHTML = '';
  } else if (items.length > 1) {
    const word = (items.length % 10 >= 2 && items.length % 10 <= 4 && (items.length < 10 || items.length > 20)) ? 'подписки' : 'подписок';
    titleEl.innerText = 'Ваш комплект (' + items.length + ' ' + word + ')';
    tagsEl.innerHTML = items.map(i => '<span class="modal-tag">' + i + '</span>').join('');
  } else {
    titleEl.innerText = items[0] || rawName;
    tagsEl.innerHTML = '';
  }
}

function openOrder(name, basePrice, isSteam = false, defaultPromo = '', showSelect = false) {
  if (!modal) return;
  currentServiceName = name; currentBasePrice = basePrice; isCustomSteam = isSteam;
  document.getElementById('orderStep1').style.display = 'block';
  document.getElementById('orderStep2').style.display = 'none';
  const selectGrp = document.getElementById('serviceSelectGroup');
  if (selectGrp) {
    selectGrp.style.display = showSelect ? 'block' : 'none';
    if (showSelect) {
      buildCustomSelect();
      pickCustomService(0);
    }
  }
  document.getElementById('steamAmountGroup').style.display = isCustomSteam ? 'block' : 'none';
  if (isCustomSteam) document.getElementById('steamInput').value = basePrice;
  document.getElementById('promoInput').value = defaultPromo;
  recalculatePrice();
    renderModalHeader(showSelect ? 'KRYONIX Pro (Все игры)' : name, showSelect);
  modal.classList.add('active');
}

function recalculatePrice() {
  const disp = document.getElementById('finalPriceDisplay');
  const msg = document.getElementById('promoMessage');
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  let sum = currentBasePrice, note = '';
  if (isCustomSteam) {
    const val = Math.max(100, Number(document.getElementById('steamInput').value) || 100);
    sum = val + 50 + Math.round(val * 0.06);
    note = ' (на баланс ~' + formatRub(val * 0.93) + ' + сбор 50 ₽ и 6%)';
  }
  if (code === 'START10') {
    const disc = sum * 0.9;
    disp.innerHTML = '<s style="font-size:1rem;color:#94a3b8;margin-right:8px;">' + formatRub(sum) + '</s>' + formatRub(disc);
    msg.className = 'promo-status promo-ok';
    msg.innerText = '✨ Промокод START10: скидка 10%!' + note;
    return formatRub(disc);
  }
  disp.innerText = formatRub(sum);
  msg.className = code ? 'promo-status promo-err' : 'promo-status';
  msg.innerText = (code ? 'Промокод не найден (введите START10)' : '') + note;
  return formatRub(sum);
}

function goToPayment(e) {
  e.preventDefault();
  document.getElementById('payAmountTitle').innerText = recalculatePrice();
  document.getElementById('payServiceName').innerText = currentServiceName;
  document.getElementById('payUserTg').innerText = document.getElementById('tgInput').value;

  const step1 = document.getElementById('orderStep1');
  const step2 = document.getElementById('orderStep2');
  step1.style.display = 'none';
  step2.style.display = 'block';
  step2.classList.remove('animate-pop');
  void step2.offsetWidth;
  step2.classList.add('animate-pop');
}

function closeOrder() { if (modal) modal.classList.remove('active'); }
if (modal) modal.onclick = e => { if (e.target === modal) closeOrder(); };

function filterItems(cat, btn) {
  document.querySelectorAll('.btn-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  let delay = 0;
  document.querySelectorAll('.item').forEach(el => {
    if (cat === 'all' || el.dataset.cat === cat) {
      el.style.display = 'flex';
      el.classList.remove('animate-pop');
      void el.offsetWidth;
      el.style.animationDelay = delay + 'ms';
      el.classList.add('animate-pop');
      delay += 60;
    } else {
      el.style.display = 'none';
    }
  });
}
function initSaturn() {
  const canvas = document.getElementById('saturnCanvas');
  if (!canvas || canvas.dataset.running === '1') return;
  canvas.dataset.running = '1';

  const ctx = canvas.getContext('2d');
  let tilt = 0.44, roll = -0.24, tTilt = 0.44, tRoll = -0.24, pulse = 0;

  const dust = Array.from({ length: 110 }, (_, i) => ({
    a: (i / 110) * Math.PI * 2,
    r: 145 + (i % 7) * 21,
    s: 0.0025 + (i % 5) * 0.001,
    sz: 1.2 + (i % 3) * 0.8,
    c: i % 3 === 0 ? '#00f5d4' : (i % 3 === 1 ? '#38bdf8' : '#f472b6')
  }));

  const updatePointer = (x, y) => {
    tRoll = -0.24 + ((x / window.innerWidth) - 0.5) * 0.75;
    tTilt = 0.44 + ((y / window.innerHeight) - 0.5) * 0.55;
  };
  window.addEventListener('mousemove', e => updatePointer(e.clientX, e.clientY));
  window.addEventListener('touchmove', e => {
    if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  function drawRing(cx, cy, rx, ry, a1, a2, w, c1, c2, c3) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(roll);
    const g = ctx.createLinearGradient(-rx, 0, rx, 0);
    g.addColorStop(0, c1);
    g.addColorStop(0.5, c2);
    g.addColorStop(1, c3);
    ctx.strokeStyle = g;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, a1, a2);
    ctx.stroke();
    ctx.restore();
  }

  function renderRings(cx, cy, ts, front) {
    const a1 = front ? 0 : Math.PI, a2 = front ? Math.PI : Math.PI * 2;
    const k = front ? 1 : 0.48;

    drawRing(cx, cy, 148, Math.max(20, ts * 58), a1, a2, 12, 'rgba(56,189,248,' + (0.1 * k) + ')', 'rgba(0,245,212,' + (0.55 * k) + ')', 'rgba(56,189,248,' + (0.1 * k) + ')');
    drawRing(cx, cy, 194, Math.max(26, ts * 76), a1, a2, 28, 'rgba(129,140,248,' + (0.25 * k) + ')', 'rgba(0,245,212,' + (0.88 * k) + ')', 'rgba(244,114,182,' + (0.25 * k) + ')');
    drawRing(cx, cy, 246, Math.max(33, ts * 96), a1, a2, 16, 'rgba(0,245,212,' + (0.15 * k) + ')', 'rgba(167,139,250,' + (0.75 * k) + ')', 'rgba(244,114,182,' + (0.15 * k) + ')');
    drawRing(cx, cy, 274, Math.max(37, ts * 108), a1, a2, 2.2, 'transparent', 'rgba(253,224,71,' + (0.85 * k) + ')', 'transparent');
  }

  function renderDust(cx, cy, ts, front) {
    dust.forEach(p => {
      if (front) p.a += p.s;
      const sa = Math.sin(p.a);
      if ((front && sa >= 0) || (!front && sa < 0)) {
        const lx = Math.cos(p.a) * p.r;
        const ly = sa * Math.max(20, ts * (p.r * 0.39));
        ctx.fillStyle = p.c;
        ctx.globalAlpha = front ? 0.9 : 0.35;
        ctx.beginPath();
        ctx.arc(cx + lx * Math.cos(roll) - ly * Math.sin(roll), cy + lx * Math.sin(roll) + ly * Math.cos(roll), p.sz, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
  }

  function loop() {
    if (!document.body.contains(canvas)) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2, cy = canvas.height / 2, R = 108;
    pulse += 0.02;
    tilt += (tTilt - tilt) * 0.08;
    roll += (tRoll - roll) * 0.08;
    const ts = Math.abs(Math.sin(tilt));

    const corona = ctx.createRadialGradient(cx, cy, 40, cx, cy, 265);
    corona.addColorStop(0, 'rgba(0, 245, 212, 0.32)');
    corona.addColorStop(0.45, 'rgba(56, 189, 248, 0.16)');
    corona.addColorStop(0.75, 'rgba(139, 92, 246, 0.08)');
    corona.addColorStop(1, 'transparent');
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(cx, cy, 265, 0, Math.PI * 2);
    ctx.fill();

    renderRings(cx, cy, ts, false);
    renderDust(cx, cy, ts, false);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(roll);

    const sphereGrad = ctx.createRadialGradient(-35, -38, 15, 0, 0, R * 1.1);
    sphereGrad.addColorStop(0, '#fef9c3');
    sphereGrad.addColorStop(0.32, '#67e8f9');
    sphereGrad.addColorStop(0.68, '#6366f1');
    sphereGrad.addColorStop(1, '#312e81');

    ctx.fillStyle = sphereGrad;
    ctx.shadowColor = 'rgba(0, 245, 212, 0.6)';
    ctx.shadowBlur = 42;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.clip();
    const bands = new Array('rgba(254,249,195,0.28)', 'rgba(0,245,212,0.32)', 'rgba(103,232,249,0.26)', 'rgba(192,132,252,0.28)');
    bands.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(-R - 10, -58 + i * 34 + Math.sin(pulse + i) * 3, R * 2 + 20, 14);
    });

    const shadow = ctx.createRadialGradient(-30, -30, R * 0.65, 25, 25, R * 1.2);
    shadow.addColorStop(0, 'transparent');
    shadow.addColorStop(0.82, 'rgba(15, 23, 42, 0.25)');
    shadow.addColorStop(1, 'rgba(15, 23, 42, 0.55)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(103, 232, 249, 0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, R - 1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    renderRings(cx, cy, ts, true);
    renderDust(cx, cy, ts, true);

    const sa = pulse * 0.65;
    const lx = Math.cos(sa) * 308, ly = Math.sin(sa) * Math.max(42, ts * 122);
    const sx = cx + lx * Math.cos(roll) - ly * Math.sin(roll);
    const sy = cy + lx * Math.sin(roll) + ly * Math.cos(roll);

    ctx.fillStyle = '#fef08a';
    ctx.shadowColor = '#00f5d4';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    requestAnimationFrame(loop);
  }
  loop();
}
initSaturn();
document.querySelectorAll('.sec .card, .sec-head, .cta, .faq-item').forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const tgModal = document.getElementById('tgConfirmModal');
function closeTgModal() { if (tgModal) tgModal.classList.remove('active'); }
if (tgModal) tgModal.onclick = e => { if (e.target === tgModal) closeTgModal(); };

let bundleFinalSum = 538;
let bundleTitle = 'Комплект (2 шт.): Профиль CS2 + Valorant + Профиль Rust';

function updateBundle() {
  const checkboxes = document.querySelectorAll('#bundleItems input[type="checkbox"]');
  let rawTotal = 0;
  const selectedNames = new Array();

  checkboxes.forEach(cb => {
    const label = cb.closest('.bundle-item');
    if (cb.checked) {
      rawTotal += Number(cb.value);
      selectedNames.push(cb.dataset.name);
      label.classList.add('active-b');
    } else {
      label.classList.remove('active-b');
    }
  });

  const count = selectedNames.length;
  let discountRate = 0;
  if (count === 2) discountRate = 0.10;
  else if (count >= 3) discountRate = 0.15;

  const discountAmount = Math.round(rawTotal * discountRate);
  bundleFinalSum = rawTotal - discountAmount;
  const yearSave = discountAmount * 12;

  const badge = document.getElementById('bundleDiscountBadge');
  const totalDisp = document.getElementById('bundleTotalDisplay');
  const yearDisp = document.getElementById('bundleYearSave');

  if (count === 0) {
    badge.innerText = 'Выберите хотя бы 1 сервис';
    totalDisp.innerText = '0 ₽';
    yearDisp.innerText = 'Скидка появится при выборе от 2 подписок';
    bundleTitle = 'Комплект не выбран';
  } else {
    badge.innerText = discountRate > 0 ? 'Скидка за комплект (' + count + ' шт.): ' + (discountRate * 100) + '%' : 'Добавьте еще 1 сервис для скидки 10%';
    totalDisp.innerHTML = discountRate > 0 ? '<s style="font-size:1.1rem;color:#94a3b8;margin-right:8px;">' + formatRub(rawTotal) + '</s>' + formatRub(bundleFinalSum) : formatRub(bundleFinalSum);
    yearDisp.innerText = discountRate > 0 ? 'Выгода: ' + formatRub(discountAmount) + '/мес. (' + formatRub(yearSave) + ' за год)' : 'При выборе 2 подписок — скидка 10%, от 3 — 15%';
    bundleTitle = 'Комплект (' + count + ' шт.): ' + selectedNames.join(' + ');
  }
}

function orderBundle() {
  if (bundleFinalSum <= 0) {
    alert('Отметьте хотя бы один сервис в калькуляторе!');
    return;
  }
  openOrder(bundleTitle, bundleFinalSum, false);
}
const DEFAULT_ORDERS = new Array(
  { user: '@dmitry_k', item: 'KRYONIX Pro (Все игры)', price: '349 ₽', key: 'st', time: '2 мин назад' },
  { user: '@kate_design', item: 'Комплект (2 шт.): Профиль CS2 + Valorant + Профиль Rust', price: '538 ₽', key: 'bundle', time: '5 мин назад' },
  { user: '@max_gamer', item: 'Профиль Rust (Pro)', price: '299 ₽', key: 'yt', time: '9 мин назад' },
  { user: '@nina_music', item: 'KRYONIX Ultra (VIP-настройка)', price: '1 490 ₽', key: 'mj', time: '14 мин назад' },
  { user: '@artem_tg', item: 'Профиль CS2 + Valorant', price: '299 ₽', key: 'tg', time: '19 мин назад' }
);

let LIVE_ORDERS = JSON.parse(localStorage.getItem('KRYONIX_orders_v3') || 'null') || DEFAULT_ORDERS.slice();
let extraCount = Number(localStorage.getItem('KRYONIX_extra_count') || 0);

function parseOrderDisplay(rawTitle) {
  const match = rawTitle.match(/^Комплект\s*\((\d+)\s*шт\.\):\s*(.+)$/i);
  if (match) {
    const count = Number(match[1]);
    const word = (count % 10 >= 2 && count % 10 <= 4 && (count < 10 || count > 20)) ? 'подписки' : 'подписок';
    const items = match[2].split(' + ').map(s => s.trim()).filter(Boolean);
    return { title: 'Космический комплект (' + count + ' ' + word + ')', items: items };
  }
  return { title: rawTitle, items: new Array() };
}

function updateHistorySection() {
  const todayEl = document.getElementById('ordersTodayCount');
  const totalEl = document.getElementById('ordersTotalCount');
  const listEl = document.getElementById('ordersHistoryList');

  if (todayEl) todayEl.innerText = (14 + extraCount).toLocaleString('ru-RU');
  if (totalEl) totalEl.innerText = (1284 + extraCount).toLocaleString('ru-RU');

  if (listEl) {
    listEl.innerHTML = LIVE_ORDERS.slice(0, 5).map(o => {
      const brand = BRAND_SVGS[o.key] || BRAND_SVGS.gpt;
      const parsed = parseOrderDisplay(o.item);
      const tagsHtml = parsed.items.length
        ? '<div class="h-tags">' + parsed.items.map(i => '<span class="h-tag">' + i + '</span>').join('') + '</div>'
        : '';

            return '<div class="history-row"><div class="h-left"><div class="toast-icon ' + brand.cls + '">' + brand.svg + '</div><div class="h-info"><div class="h-title">' + parsed.title + '</div>' + tagsHtml + '<div class="h-sub" style="margin-top:4px;">Покупатель: <strong>' + o.user + '</strong> • ' + o.time + '</div></div></div><div class="h-right"><div class="h-price">' + (o.price || '349 ₽') + '</div><div class="h-status">Оплачено СБП ✓</div></div></div>';
    }).join('');
  }
}

const toastEl = document.createElement('div');
toastEl.className = 'live-toast';
document.body.appendChild(toastEl);

let toastIdx = 0;
let toastTimer = null;

function renderToast(order) {
  const brand = BRAND_SVGS[order.key] || BRAND_SVGS.gpt;
  const parsed = parseOrderDisplay(order.item);
  toastEl.innerHTML = '<div class="toast-icon ' + brand.cls + '">' + brand.svg + '</div><div class="toast-text"><div><strong>' + order.user + '</strong> оформил(а)</div><div style="font-weight:600;color:#fff;">' + parsed.title + '</div><div class="toast-time"><span class="toast-dot"></span>Оплачено по СБП • ' + order.time + '</div></div>';
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 7000);
}

function showNextToast() {
  if (document.querySelector('.modal.active')) return;
  const order = LIVE_ORDERS[toastIdx % LIVE_ORDERS.length];
  toastIdx++;
  renderToast(order);
}

function generateLicenseKey(serviceName) {
  const tier = serviceName.toLowerCase().includes('ultra') ? 'ULTRA' : 'PRO';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let part1 = '', part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += chars.charAt(Math.floor(Math.random() * chars.length));
    part2 += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return 'KRYONIX-' + tier + '-' + part1 + '-' + part2;
}

function confirmPayment() {
  const userEl = document.getElementById('payUserTg');
  const serviceEl = document.getElementById('payServiceName');
  const priceEl = document.getElementById('payAmountTitle');

  const rawUser = userEl ? userEl.innerText.trim() : '@user';
  const formattedUser = rawUser.startsWith('@') ? rawUser : '@' + rawUser;
  const item = serviceEl ? serviceEl.innerText : 'KRYONIX Pro';
  const price = priceEl ? priceEl.innerText : '349 ₽';
  const licenseKey = generateLicenseKey(item);

  const newOrder = {
    user: formattedUser,
    item: item,
    price: price,
    key: detectBrandKey(item),
    time: 'только что'
  };

  LIVE_ORDERS.unshift(newOrder);
  extraCount++;
  localStorage.setItem('kryonix_orders_v1', JSON.stringify(LIVE_ORDERS.slice(0, 10)));
  localStorage.setItem('kryonix_extra_count', extraCount);

  closeOrder();
  const form = document.getElementById('orderForm');
  if (form) form.reset();

  updateHistorySection();
  prompt('Оплата подтверждена! Скопируйте ваш лицензионный ключ для KRYONIX Optimizer:', licenseKey);
  setTimeout(() => renderToast(newOrder), 600);
}

function changeSteamSum(delta) {
  const inp = document.getElementById('steamInput');
  if (!inp) return;
  const next = Math.min(50000, Math.max(100, (Number(inp.value) || 500) + delta));
  inp.value = next;
  recalculatePrice();
}

function setSteamSum(amount) {
  const inp = document.getElementById('steamInput');
  if (!inp) return;
  inp.value = amount;
  recalculatePrice();
}

let holdDelay = null;
let holdInterval = null;
function stopHold() { clearTimeout(holdDelay); clearInterval(holdInterval); }

function bindSteamHold() {
  document.querySelectorAll('.steam-step-btn').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const delta = Number(btn.dataset.delta) || 1;
    btn.addEventListener('pointerdown', e => {
      e.preventDefault();
      stopHold();
      changeSteamSum(delta);
      holdDelay = setTimeout(() => {
        holdInterval = setInterval(() => changeSteamSum(delta), 40);
      }, 300);
    });
    btn.addEventListener('pointerup', stopHold);
    btn.addEventListener('pointerleave', stopHold);
    btn.addEventListener('pointercancel', stopHold);
  });
}
bindSteamHold();

updateHistorySection();
setTimeout(() => {
  showNextToast();
  setInterval(showNextToast, 18000);
}, 6000);
const NAV_THEMES = new Array(
  { bg: 'linear-gradient(135deg, #00f5d4, #00bbf9)', glow: 'rgba(0, 245, 212, 0.65)', darkText: true },
  { bg: 'linear-gradient(135deg, #3a86ff, #00d4ff)', glow: 'rgba(58, 134, 255, 0.68)', darkText: false },
  { bg: 'linear-gradient(135deg, #00e676, #1de9b6)', glow: 'rgba(0, 230, 118, 0.65)', darkText: true },
  { bg: 'linear-gradient(135deg, #ffbe0b, #fb5607)', glow: 'rgba(255, 190, 11, 0.68)', darkText: true },
  { bg: 'linear-gradient(135deg, #b5179e, #7209b7)', glow: 'rgba(181, 23, 158, 0.68)', darkText: false },
  { bg: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)', glow: 'rgba(255, 77, 109, 0.68)', darkText: false }
);

function moveMtsPill(el, instant = false) {
  const pill = document.getElementById('mtsActivePill');
  const bar = document.getElementById('mtsPillBar');
  if (!pill || !el) return;

  if (instant) pill.style.transition = 'none';

  document.querySelectorAll('.mts-link').forEach(link => {
    link.classList.remove('active');
    link.style.color = '';
  });

  el.classList.add('active');
  const themeIdx = Number(el.dataset.theme) || 0;
  const theme = NAV_THEMES[themeIdx] || NAV_THEMES[0];

  sessionStorage.setItem('KRYONIX_last_tab', themeIdx);

  pill.style.width = el.offsetWidth + 'px';
  pill.style.transform = 'translateX(' + el.offsetLeft + 'px)';
  pill.style.background = theme.bg;
  pill.style.boxShadow = '0 0 24px ' + theme.glow;
  el.style.color = theme.darkText ? '#090b16' : '#ffffff';

  if (bar) bar.style.setProperty('--bar-glow', theme.glow);

  if (instant) {
    void pill.offsetWidth;
    pill.style.transition = '';
  }
}

function initMtsNav() {
  const isFaqPage = window.location.pathname.includes('faq.html');
  const hash = window.location.hash;

  // Убираем якорь из адресной строки после перехода, чтобы при F5 не залипала вкладка
  if (hash && !isFaqPage) {
    window.history.replaceState(null, '', window.location.pathname);
  }

  let targetLink = document.querySelector('.mts-link.active');
  if (!isFaqPage) {
    if (hash === '#fps-calc') targetLink = document.querySelector('.mts-link[data-theme="1"]');
    else if (hash === '#catalog') targetLink = document.querySelector('.mts-link[data-theme="2"]');
    else if (hash === '#bundle-calc') targetLink = document.querySelector('.mts-link[data-theme="3"]');
    else if (hash === '#steps') targetLink = document.querySelector('.mts-link[data-theme="4"]');
  }

  const lastIdx = sessionStorage.getItem('KRYONIX_last_tab');
  const prevLink = lastIdx !== null ? document.querySelector('.mts-link[data-theme="' + lastIdx + '"]') : null;

  if (targetLink && prevLink && prevLink !== targetLink && hash) {
    moveMtsPill(prevLink, true);
    requestAnimationFrame(() => requestAnimationFrame(() => moveMtsPill(targetLink, false)));
  } else if (targetLink) {
    moveMtsPill(targetLink, true);
  }
}


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMtsNav);
} else {
  initMtsNav();
}
window.addEventListener('resize', () => {
  const activeLink = document.querySelector('.mts-link.active');
  if (activeLink) moveMtsPill(activeLink);
});

const SEARCH_PHRASES = new Array('CS2 Pro...', 'Rust FPS...', 'Valorant...', 'GTA 5 RP...', 'KRYONIX Ultra...')
let typingInterval = null;
let phraseIndex = 0;

function startSearchTypewriter() {
  const inp = document.getElementById('mtsSearchInput');
  if (!inp) return;
  clearInterval(typingInterval);

  let charIdx = 0;
  let isDeleting = false;

  typingInterval = setInterval(() => {
    if (inp.value.length > 0) {
      inp.placeholder = '';
      return;
    }
    const currentWord = SEARCH_PHRASES[phraseIndex % SEARCH_PHRASES.length];
    if (!isDeleting) {
      inp.placeholder = currentWord.slice(0, charIdx + 1) + '|';
      charIdx++;
      if (charIdx === currentWord.length) isDeleting = true;
    } else {
      inp.placeholder = currentWord.slice(0, charIdx) + '|';
      charIdx--;
      if (charIdx < 0) {
        isDeleting = false;
        charIdx = 0;
        phraseIndex++;
      }
    }
  }, 115);
}

function openMtsSearch() {
  const overlay = document.getElementById('mtsSearchOverlay');
  const inp = document.getElementById('mtsSearchInput');
  const bar = document.getElementById('mtsPillBar');
  if (!overlay || !inp) return;

  overlay.classList.add('open');
  if (bar) bar.classList.add('search-glow');
  setTimeout(() => inp.focus(), 200);
  startSearchTypewriter();
}

function closeMtsSearch() {
  const overlay = document.getElementById('mtsSearchOverlay');
  const inp = document.getElementById('mtsSearchInput');
  const bar = document.getElementById('mtsPillBar');
  const activeLink = document.querySelector('.mts-link.active');
  if (!overlay || !inp) return;

  overlay.classList.remove('open');
  if (bar) bar.classList.remove('search-glow');
  clearInterval(typingInterval);
  inp.value = '';
  inp.placeholder = '';
  filterCatalogBySearch('');
  if (activeLink) moveMtsPill(activeLink);
}

function filterCatalogBySearch(query) {
  const q = query.trim().toLowerCase();
  const catalogSec = document.getElementById('catalog');
  if (q && catalogSec) {
    catalogSec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  document.querySelectorAll('.item').forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(q) ? 'flex' : 'none';
  });
}

async function navigateSpa(targetUrl, clickedLink) {
  const url = new URL(targetUrl, window.location.href);
  try {
    const res = await fetch(url.pathname);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');

    const newMain = doc.querySelector('main');
    const curMain = document.querySelector('main');
    if (newMain && curMain) {
      curMain.innerHTML = newMain.innerHTML;
      document.title = doc.title;
      window.history.pushState({}, '', url.href);

      document.querySelectorAll('.sec .card, .sec-head, .cta, .faq-item').forEach(el => {
        el.classList.add('reveal', 'visible');
      });
      if (typeof updateHistorySection === 'function') updateHistorySection();
      initSaturn();
      bindSteamHold();

      if (clickedLink) moveMtsPill(clickedLink, false);

      if (url.searchParams.get('steam') === '1') {
        setTimeout(() => openOrder('Пополнение Steam', 500, true), 120);
      } else if (url.hash && document.querySelector(url.hash)) {
        setTimeout(() => {
          document.querySelector(url.hash).scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  } catch (err) {
    window.location.href = url.href;
  }
}

document.addEventListener('click', e => {
  // 1. Открываем окно подтверждения для любых ссылок на Telegram
  const tgLink = e.target.closest('a[href*="t.me"], .tg-link-btn');
  if (tgLink && !tgLink.closest('#tgConfirmModal')) {
    e.preventDefault();
    const m = document.getElementById('tgConfirmModal');
    if (m) m.classList.add('active');
    return;
  }

  // 2. Плавный переход между Главной и FAQ
  const link = e.target.closest('a.mts-link, a.mts-logo-mini, a.tg-link, a.btn-holo');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href || href.startsWith('http') || href.startsWith('javascript')) return;

  const isCurrentlyFaq = window.location.pathname.includes('faq.html');
  if (isCurrentlyFaq && (href === '#top' || href.includes('index.html'))) {
    e.preventDefault();
    const homeTab = document.querySelector('.mts-link[data-theme="0"]');
    navigateSpa(href === '#top' ? 'index.html' : href, link.classList.contains('mts-link') ? link : homeTab);
    return;
  }

  if (!isCurrentlyFaq && href.includes('faq.html')) {
    e.preventDefault();
    navigateSpa(href, link);
  }
});
let selectedFpsGameName = 'CS2';
let baseGameBoost = 0.18;
let pcLevelMult = 1.0;

function selectFpsGame(btn) {
  document.querySelectorAll('#fpsGamePills .btn-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedFpsGameName = btn.innerText.trim();
  baseGameBoost = Number(btn.dataset.boost) || 0.18;
  calcFpsBoost();
}

function selectFpsPc(btn) {
  document.querySelectorAll('#fpsPcPills .btn-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  pcLevelMult = Number(btn.dataset.mult) || 1.0;
  calcFpsBoost();
}

function calcFpsBoost() {
  const slider = document.getElementById('fpsSlider');
  if (!slider) return;
  const before = Number(slider.value);
  const effectiveBoost = Math.min(0.28, Math.max(0.11, baseGameBoost * pcLevelMult));
  const after = Math.round(before * (1 + effectiveBoost));
  const pct = Math.round(effectiveBoost * 100);
  const lowPct = Math.round(pct * 1.45);
  const lagDrop = (effectiveBoost * 18.5).toFixed(1);

  document.getElementById('currentFpsVal').innerText = before + ' FPS';
  document.getElementById('fpsBeforeLabel').innerText = before + ' FPS';
  document.getElementById('fpsAfterLabel').innerText = after + ' FPS';
  document.getElementById('fpsGainBadge').innerText = 'Прогноз для ' + selectedFpsGameName + ': +' + pct + '% FPS';
  document.getElementById('fpsLowGain').innerText = '+' + lowPct + '% плавнее';
  document.getElementById('fpsLagDrop').innerText = '-' + lagDrop + ' мс';

  const maxScale = Math.max(420, after + 30);
  document.getElementById('fpsBarBefore').style.width = Math.min(100, (before / maxScale) * 100) + '%';
  document.getElementById('fpsBarAfter').style.width = Math.min(100, (after / maxScale) * 100) + '%';
}

function buySelectedGameProfile() {
  openOrder('KRYONIX Pro: Профиль ' + selectedFpsGameName, 349, false);
}

function downloadKryonixLite() {
  const link = document.createElement('a');
  link.href = 'KRYONIX_Optimizer_Lite.exe';
  link.download = 'KRYONIX_Optimizer_Lite.exe';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (typeof renderToast === 'function') {
    renderToast({
      user: 'Загрузка запущена',
      item: 'KRYONIX Optimizer Lite v1.0 (.exe)',
      key: 'st',
      time: 'Windows 10 / 11'
    });
  }
}

function updateRefLink() {
  const inp = document.getElementById('refNickInput');
  const out = document.getElementById('refLinkOutput');
  if (!inp || !out) return;
  const raw = inp.value.trim().replace(/^@/, '') || 'player';
  out.innerText = 'Ваша ссылка: https://kryonix-fps.ru' + encodeURIComponent(raw);
}

function copyRefLink() {
  const inp = document.getElementById('refNickInput');
  const raw = (inp ? inp.value.trim().replace(/^@/, '') : '') || 'player';
  const url = 'https://kryonix-fps.ru' + encodeURIComponent(raw);
  navigator.clipboard.writeText(url);
  alert('Партнёрская ссылка скопирована!\n' + url + '\n\nДелитесь ей в TikTok и получайте 20% с каждой оплаты.');
}
// === 1. SPOTLIGHT ПОДСВЕТКА КАРТОЧЕК ОТ КУРСОРА ===
document.addEventListener('mousemove', e => {
  const card = e.target.closest('.card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
  card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
});

// === 2. АВТООПРЕДЕЛЕНИЕ ЖЕЛЕЗА ПК В БРАУЗЕРЕ (CPU CORES + WEBGL GPU) ===
function detectUserHardware() {
  const cores = navigator.hardwareConcurrency || 4;
  let gpuName = 'Интегрированная графика';

  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (gl) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        gpuName = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL).replace(/ANGLE \(|, Direct3D.*|\)/g, '').trim();
      }
    }
  } catch (e) {}

  // Определяем уровень ПК по ядрам и видеокарте
  const lowGpu = /intel|uhd|hd graphics|vega|radeon\(tm\) graphics/i.test(gpuName);
  const highGpu = /rtx 30|rtx 40|rtx 50|rx 6[789]|rx 7[789]/i.test(gpuName);

  const pcButtons = document.querySelectorAll('#fpsPcPills .btn-pill');
  let targetBtn = pcButtons[1]; // Средний по умолчанию
  let tierLabel = 'Средний игровой ПК';

  if (cores <= 4 || lowGpu) {
    targetBtn = pcButtons[0];
    tierLabel = 'Слабый ПК / ноутбук';
  } else if (cores >= 12 && highGpu) {
    targetBtn = pcButtons[2];
    tierLabel = 'Мощный игровой ПК';
  }

  if (targetBtn) selectFpsPc(targetBtn);

  const infoBox = document.getElementById('detectedHwInfo');
  if (infoBox) {
    infoBox.style.display = 'block';
    infoBox.innerText = '✓ Обнаружено: ' + cores + ' потоков CPU • ' + gpuName.slice(0, 38) + ' (' + tierLabel + ')';
  }
}

// === 3. ЖИВОЙ ОСЦИЛЛОГРАФ СТАБИЛЬНОСТИ FRAMETIME (ДО / ПОСЛЕ) ===
(function initFrametimeGraph() {
  const cv = document.getElementById('frametimeCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let tick = 0;

  function draw() {
    if (!document.body.contains(cv)) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    tick += 0.14;

    // Сетка осциллографа
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let y = 16; y < cv.height; y += 18) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke();
    }

    // Линия ДО оптимизации (серая с резкими скачками/фризами)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 0; x <= cv.width; x += 6) {
      const spike = Math.sin(x * 0.09 + tick * 1.6) * 11 + (Math.sin(x * 0.31 + tick * 3.2) > 0.82 ? -18 : 0);
      const y = 38 + spike;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Линия ПОСЛЕ KRYONIX Pro (ровная неоновая бирюзовая волна без провалов)
    ctx.strokeStyle = '#00f5d4';
    ctx.lineWidth = 2.4;
    ctx.shadowColor = 'rgba(0, 245, 212, 0.65)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let x = 0; x <= cv.width; x += 6) {
      const smooth = Math.sin(x * 0.05 + tick) * 2.5;
      const y = 24 + smooth;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
  }
  draw();
})();
