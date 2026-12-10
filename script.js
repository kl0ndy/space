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
});


let currentBasePrice = 499, currentServiceName = 'KRYONIX Pro (Все игры)';
const modal = document.getElementById('orderModal');

function formatRub(n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; }

const BRAND_SVGS = {
  cs2: {
    cls: 'logo-cs2',
    svg: '<img src="cs2.png" alt="CS2" class="custom-game-icon">'
  },
  val: {
    cls: 'logo-val',
    svg: '<img src="valorant.png" alt="Valorant" class="custom-game-icon">'
  },
  rust: {
    cls: 'logo-rust',
    svg: '<img src="rust.png" alt="Rust" class="custom-game-icon">'
  },
  gta: {
    cls: 'logo-gta',
    svg: '<img src="gta5.png" alt="GTA 5" class="custom-game-icon">'
  },
  pro: {
    cls: 'logo-pro',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
  },
  ultra: {
    cls: 'logo-ultra',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>'
  },
  bundle: {
    cls: 'logo-bundle',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
  }
};


function detectBrandKey(serviceName) {
  const low = serviceName.toLowerCase();
  if (low.includes('комплект')) return 'bundle';
  if (low.includes('ultra')) return 'ultra';
  if (low.includes('cs2')) return 'cs2';
  if (low.includes('valorant')) return 'val';
  if (low.includes('rust')) return 'rust';
  if (low.includes('gta')) return 'gta';
  return 'pro';
}
const SELECT_SERVICES = [
  { name: 'KRYONIX Lite (Бесплатно)', price: 0, key: 'lite', label: 'KRYONIX Lite (Бесплатно) — 0 ₽' },
  { name: 'Проверка сборки ПК', price: 299, key: 'pro', label: 'Проверка сборки ПК — 299 ₽' },
  { name: 'KRYONIX Pro — Игровой режим', price: 399, key: 'pro', label: 'KRYONIX Pro — Игровой режим — 399 ₽' },
  { name: 'Идеальная сборка ПК под бюджет', price: 499, key: 'pro', label: 'Идеальная сборка ПК под бюджет — 499 ₽' }
];

function buildCustomSelect() {
  const list = document.getElementById('csOptionsList');
  if (!list) return;
  list.innerHTML = SELECT_SERVICES.map((s, idx) => {
    const b = BRAND_SVGS[s.key] || BRAND_SVGS.pro;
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

  const b = BRAND_SVGS[s.key] || BRAND_SVGS.pro;
  const disp = document.getElementById('csSelectedDisplay');
  if (disp) disp.innerHTML = '<span class="mini-logo ' + b.cls + '">' + b.svg + '</span><span>' + s.label + '</span>';

  const wrap = document.getElementById('customServiceDropdown');
  if (wrap) wrap.classList.remove('open');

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
    const word = (items.length % 10 >= 2 && items.length % 10 <= 4 && (items.length < 10 || items.length > 20)) ? 'модуля' : 'модулей';
    titleEl.innerText = 'Ваш комплект (' + items.length + ' ' + word + ')';
    tagsEl.innerHTML = items.map(i => '<span class="modal-tag">' + i + '</span>').join('');
  } else {
    titleEl.innerText = items[0] || rawName;
    tagsEl.innerHTML = '';
  }
}

function openOrder(name, basePrice, _unused = false, defaultPromo = '', showSelect = false) {
  const s3 = document.getElementById('orderStep3'); if (s3) s3.style.display = 'none';
  if (!modal) return;
  currentServiceName = name; currentBasePrice = basePrice;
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
  document.getElementById('promoInput').value = defaultPromo;
  recalculatePrice();
  renderModalHeader(showSelect ? 'KRYONIX Pro (Все игры)' : name, showSelect);
  modal.classList.add('active');
}

function recalculatePrice() {
  const disp = document.getElementById('finalPriceDisplay');
  const msg = document.getElementById('promoMessage');
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const sum = currentBasePrice;
  if (code === 'START10') {
    const disc = sum * 0.9;
    disp.innerHTML = '<s style="font-size:1rem;color:#94a3b8;margin-right:8px;">' + formatRub(sum) + '</s>' + formatRub(disc);
    msg.className = 'promo-status promo-ok';
    msg.innerText = '✨ Промокод START10: скидка 10%!';
    return formatRub(disc);
  }
  disp.innerText = formatRub(sum);
  msg.className = code ? 'promo-status promo-err' : 'promo-status';
  msg.innerText = code ? 'Промокод не найден (введите START10)' : '';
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
let bundleTitle = 'Комплект (2 шт.): Профиль CS2 + Профиль Valorant';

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
    yearDisp.innerText = discountRate > 0 ? 'Выгода: ' + formatRub(discountAmount) + ' при покупке пакетом' : 'При выборе 2 модулей — скидка 10%, от 3 — 15%';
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

// === ЧЕСТНЫЙ ЖУРНАЛ РЕАЛЬНЫХ ПОКУПОК С ТОЧНОЙ ДАТОЙ И ВРЕМЕНЕМ ===
let LIVE_ORDERS = JSON.parse(localStorage.getItem('kryonix_real_orders_v1') || '[]');

function getFormattedDateTime() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return dd + '.' + mm + '.' + yyyy + ' в ' + hh + ':' + min;
}

function getTodayDateString() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  return dd + '.' + mm + '.' + now.getFullYear();
}

function parseOrderDisplay(rawTitle) {
  const match = rawTitle.match(/^Комплект\s*\((\d+)\s*шт\.\):\s*(.+)$/i);
  if (match) {
    const count = Number(match[1]);
    const word = (count % 10 >= 2 && count % 10 <= 4 && (count < 10 || count > 20)) ? 'профиля' : 'профилей';
    const items = match[2].split(' + ').map(s => s.trim()).filter(Boolean);
    return { title: 'Набор KRYONIX (' + count + ' ' + word + ')', items: items };
  }
  return { title: rawTitle, items: new Array() };
}

function updateHistorySection() {
  const todayEl = document.getElementById('ordersTodayCount');
  const totalEl = document.getElementById('ordersTotalCount');
  const listEl = document.getElementById('ordersHistoryList');

  const todayStr = getTodayDateString();
  const todayOrdersCount = LIVE_ORDERS.filter(o => o.dateOnly === todayStr).length;

  if (todayEl) todayEl.innerText = todayOrdersCount.toLocaleString('ru-RU');
  if (totalEl) totalEl.innerText = LIVE_ORDERS.length.toLocaleString('ru-RU');

  if (listEl) {
    if (LIVE_ORDERS.length === 0) {
      listEl.innerHTML = '<div class="history-row" style="justify-content:center;color:#94a3b8;padding:24px;">Пока нет оформленных активаций — станьте первым покупателем KRYONIX!</div>';
      return;
    }

    listEl.innerHTML = LIVE_ORDERS.slice(0, 5).map(o => {
      const brand = BRAND_SVGS[o.key] || BRAND_SVGS.pro;
      const parsed = parseOrderDisplay(o.item);
      const tagsHtml = parsed.items.length
        ? '<div class="h-tags">' + parsed.items.map(i => '<span class="h-tag">' + i + '</span>').join('') + '</div>'
        : '';

      return '<div class="history-row"><div class="h-left"><div class="toast-icon ' + brand.cls + '">' + brand.svg + '</div><div class="h-info"><div class="h-title">' + parsed.title + '</div>' + tagsHtml + '<div class="h-sub" style="margin-top:4px;">Покупатель: <strong>' + o.user + '</strong> • ' + o.time + '</div></div></div><div class="h-right"><div class="h-price">' + o.price + '</div><div class="h-status">Оплачено СБП ✓</div></div></div>';
    }).join('');
  }
}

const toastEl = document.createElement('div');
toastEl.className = 'live-toast';
document.body.appendChild(toastEl);

let toastIdx = 0;
let toastTimer = null;

function renderToast(order) {
  const brand = BRAND_SVGS[order.key] || BRAND_SVGS.pro;
  const parsed = parseOrderDisplay(order.item);
  const action = order.actionText !== undefined ? order.actionText : ' оформил(а)';
  toastEl.innerHTML = '<div class="toast-icon ' + brand.cls + '">' + brand.svg + '</div><div class="toast-text"><div><strong>' + order.user + '</strong>' + action + '</div><div style="font-weight:600;color:#fff;">' + parsed.title + '</div><div class="toast-time"><span class="toast-dot"></span>' + order.time + '</div></div>';
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 7000);
}

function showNextToast() {
  // Показываем уведомление только если есть реальные заказы
  if (LIVE_ORDERS.length === 0 || document.querySelector('.modal.active')) return;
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

updateHistorySection();
setTimeout(() => {
  showNextToast();
  setInterval(showNextToast, 18000);
}, 6000);
const NAV_THEMES = new Array(
  { bg: 'linear-gradient(135deg, #00f5d4, #00bbf9)', glow: 'rgba(0, 245, 212, 0.65)', darkText: true },
  { bg: 'linear-gradient(135deg, #3a86ff, #00d4ff)', glow: 'rgba(58, 134, 255, 0.68)', darkText: true },
  { bg: 'linear-gradient(135deg, #00e676, #1de9b6)', glow: 'rgba(0, 230, 118, 0.65)', darkText: true },
  { bg: 'linear-gradient(135deg, #ffbe0b, #fb5607)', glow: 'rgba(255, 190, 11, 0.68)', darkText: true },
  { bg: 'linear-gradient(135deg, #b5179e, #7209b7)', glow: 'rgba(181, 23, 158, 0.68)', darkText: true },
  { bg: 'linear-gradient(135deg, #ff4d6d, #ff8fa3)', glow: 'rgba(255, 77, 109, 0.68)', darkText: true }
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

      if (clickedLink) moveMtsPill(clickedLink, false);

      if (url.hash && document.querySelector(url.hash)) {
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
let currentCpuId = 'r5-5600';
let currentGpuId = 'rtx-3060';

function initHardwareSelects() {
  const cpuSel = document.getElementById('calcCpuSelect');
  const gpuSel = document.getElementById('calcGpuSelect');
  if (!cpuSel || !gpuSel || typeof CPU_DATABASE === 'undefined') return;

  cpuSel.innerHTML = CPU_DATABASE.map(c => '<option value="' + c.id + '">' + c.name + '</option>').join('');
  gpuSel.innerHTML = GPU_DATABASE.map(g => '<option value="' + g.id + '">' + g.name + '</option>').join('');

  cpuSel.value = currentCpuId;
  gpuSel.value = currentGpuId;
}

function onHardwareChange() {
  currentCpuId = document.getElementById('calcCpuSelect').value;
  currentGpuId = document.getElementById('calcGpuSelect').value;
  calcFpsBoost();
}

function calculateHardwareFps(gameId, cpuId, gpuId) {
  const cpu = CPU_DATABASE.find(c => c.id === cpuId) || CPU_DATABASE[0];
  const gpu = GPU_DATABASE.find(g => g.id === gpuId) || GPU_DATABASE[0];
  const cfg = GAME_BENCH_CONFIG[gameId] || GAME_BENCH_CONFIG.cs2;

  const cpuRaw = cpu.scores[gameId];
  const gpuRaw = gpu.scores[gameId];

  const baseFps = cpuRaw * cfg.cpuWeight + gpuRaw * cfg.gpuWeight;
  const ratio = Math.min(cpuRaw, gpuRaw) / Math.max(cpuRaw, gpuRaw);
  const bottleneckPct = (1 - ratio) * 100;

  const effectiveFps = Math.round(baseFps * (0.75 + 0.25 * ratio));
  const low1Pct = Math.round(effectiveFps * (0.6 + 0.3 * ratio));
  const inputLag = Math.round(20 + 20 * (1 - ratio) + (bottleneckPct > 30 ? 10 : 0));

  return { cpu, gpu, cpuRaw, gpuRaw, baseFps, effectiveFps, bottleneckPct, low1Pct, inputLag, ratio };
}

function updateBottleneckPanel(hw) {
  const panel = document.getElementById('bottleneckPanel');
  const title = document.getElementById('bnTitle');
  const badge = document.getElementById('bnBadge');
  const dot = document.getElementById('bnDot');
  const desc = document.getElementById('bnDesc');
  const fill = document.getElementById('bnBarFill');
  if (!panel) return;

  const pct = Math.round(hw.bottleneckPct);
  const balanced = pct <= 10;
  const caution = pct > 10 && pct <= 25;

  panel.className = 'bottleneck-panel';
  fill.style.width = Math.max(0, 100 - pct) + '%';

  if (balanced) {
    panel.classList.add('bn-balanced');
    title.innerText = 'Сбалансированная сборка';
    badge.innerText = pct + '% Bottleneck';
    dot.style.background = '#00f5d4';
    dot.style.boxShadow = '0 0 10px #00f5d4';
    desc.innerText = 'Процессор и видеокарта отлично сбалансированы. Потери кадров из-за упора в железо отсутствуют.';
    fill.style.background = '#00f5d4';
    fill.style.boxShadow = '0 0 12px #00f5d4';
  } else if (caution) {
    panel.classList.add('bn-caution');
    title.innerText = 'Незначительный перекос';
    badge.innerText = pct + '% Bottleneck';
    dot.style.background = '#ffd6a5';
    dot.style.boxShadow = '0 0 10px #ffd6a5';
    desc.innerText = 'Одна из комплектующих légèrement ограничивает другую. Потери кадров минимальны.'.replace('légerment', 'немного');
    fill.style.background = '#ffd6a5';
    fill.style.boxShadow = '0 0 12px #ffd6a5';
  } else {
    panel.classList.add('bn-critical');
    const weaker = hw.cpuRaw < hw.gpuRaw ? 'процессор' : 'видеокарта';
    title.innerText = 'Узкое место: ' + weaker;
    badge.innerText = pct + '% Bottleneck';
    dot.style.background = '#ffadad';
    dot.style.boxShadow = '0 0 10px #ffadad';
    desc.innerText = weaker.charAt(0).toUpperCase() + weaker.slice(1) + ' значительно слабее второй детали связки — часть кадров теряется из-за дисбаланса.';
    fill.style.background = '#ffadad';
    fill.style.boxShadow = '0 0 12px #ffadad';
  }
}

function updateRecommendedSettings(gameId, hw) {
  const container = document.getElementById('recommendedSettings');
  if (!container) return;

  const fps = hw.effectiveFps;
  document.getElementById('rsResolution').innerText = '1920×1080';

  if (fps >= 200) {
    document.getElementById('rsTexture').innerText = 'Высокое';
    document.getElementById('rsShadows').innerText = 'Среднее';
    document.getElementById('rsAA').innerText = 'Мерц. сглаживание';
    document.getElementById('rsDrawDistance').innerText = 'Высокая';
    document.getElementById('rsVSync').innerText = 'Выкл';
  } else if (fps >= 100) {
    document.getElementById('rsTexture').innerText = 'Среднее';
    document.getElementById('rsShadows').innerText = 'Низкое';
    document.getElementById('rsAA').innerText = 'Выкл';
    document.getElementById('rsDrawDistance').innerText = 'Средняя';
    document.getElementById('rsVSync').innerText = 'Выкл';
  } else {
    document.getElementById('rsTexture').innerText = 'Низкое';
    document.getElementById('rsShadows').innerText = 'Низкое';
    document.getElementById('rsAA').innerText = 'Выкл';
    document.getElementById('rsDrawDistance').innerText = 'Низкая';
    document.getElementById('rsVSync').innerText = 'Выкл';
  }

  if (gameId === 'cs2') {
    document.getElementById('rsAA').innerText = 'Выкл (8x MSAA опц.)';
  } else if (gameId === 'valorant') {
    document.getElementById('rsTexture').innerText = 'Низкое';
    document.getElementById('rsShadows').innerText = 'Выкл';
  }

  document.getElementById('rsNote').innerText =
    'Настройки подобраны под ' + hw.cpu.shortName + ' + ' + hw.gpu.shortName +
    ' для комфортного FPS в ' + (GAME_BENCH_CONFIG[gameId] || GAME_BENCH_CONFIG.cs2).title;
}

function findClosestCpu(cores) {
  if (cores <= 4) return CPU_DATABASE.find(c => c.id === 'i3-12100f') || CPU_DATABASE[0];
  if (cores <= 8) return CPU_DATABASE.find(c => c.id === 'r5-5600') || CPU_DATABASE[0];
  if (cores <= 12) return CPU_DATABASE.find(c => c.id === 'i5-12400f') || CPU_DATABASE[0];
  return CPU_DATABASE.find(c => c.id === 'r5-7500f') || CPU_DATABASE[0];
}

function findClosestGpu(gpuName) {
  const low = gpuName.toLowerCase();
  if (/1650|gtx\s*1650/i.test(low)) return GPU_DATABASE.find(g => g.id === 'gtx-1650');
  if (/rx\.?\s*580|580/i.test(low)) return GPU_DATABASE.find(g => g.id === 'rx-580');
  if (/1660|super/i.test(low)) return GPU_DATABASE.find(g => g.id === 'gtx-1660s');
  if (/rx\.?\s*6600|6600/i.test(low)) return GPU_DATABASE.find(g => g.id === 'rx-6600');
  if (/3060/i.test(low)) return GPU_DATABASE.find(g => g.id === 'rtx-3060');
  if (/4060/i.test(low)) return GPU_DATABASE.find(g => g.id === 'rtx-4060');
  if (/4070/i.test(low)) return GPU_DATABASE.find(g => g.id === 'rtx-4070');
  return GPU_DATABASE[4];
}

function openComponentPrices() {
  const cpu = CPU_DATABASE.find(c => c.id === currentCpuId);
  const gpu = GPU_DATABASE.find(g => g.id === currentGpuId);
  if (!cpu || !gpu) return;

  document.getElementById('priceCpuName').innerText = cpu.name;
  document.getElementById('priceGpuName').innerText = gpu.name;
  document.getElementById('priceCpuLink').href = cpu.refUrl;
  document.getElementById('priceGpuLink').href = gpu.refUrl;

  const modal = document.getElementById('pricesModal');
  if (modal) modal.classList.add('active');
}

function closePricesModal() {
  const modal = document.getElementById('pricesModal');
  if (modal) modal.classList.remove('active');
}

const pricesModalEl = document.getElementById('pricesModal');
if (pricesModalEl) pricesModalEl.onclick = e => { if (e.target === pricesModalEl) closePricesModal(); };

function calcFpsBoost() {
  const slider = document.getElementById('fpsSlider');
  if (!slider) return;
  const before = Number(slider.value);

  const gameBtn = document.querySelector('#fpsGamePills .calc-tab.active');
  const gameId = gameBtn ? gameBtn.dataset.game : 'cs2';
  const boost = Number(gameBtn.dataset.boost) || 0.18;

  const effectiveBoost = Math.min(0.28, Math.max(0.11, boost * pcLevelMult));
  const after = Math.round(before * (1 + effectiveBoost));
  const pct = Math.round(effectiveBoost * 100);
  const lowPct = Math.round(pct * 1.45);
  const lagDrop = (effectiveBoost * 18.5).toFixed(1);

  const hw = calculateHardwareFps(gameId, currentCpuId, currentGpuId);

  document.getElementById('currentFpsVal').innerText = before + ' FPS';
  document.getElementById('fpsBeforeLabel').innerText = before + ' FPS';
  document.getElementById('fpsAfterLabel').innerText = after + ' FPS';
  document.getElementById('fpsGainBadge').innerText =
    'Железо: ~' + hw.effectiveFps + ' FPS • ' + selectedFpsGameName + ': +' + pct + '% после оптимизации';
  document.getElementById('fpsLowGain').innerText = '+' + lowPct + '% плавнее';
  document.getElementById('fpsLagDrop').innerText = hw.inputLag + ' мс отклика';

  const maxScale = Math.max(420, after + 30, hw.effectiveFps + 30);
  document.getElementById('fpsBarBefore').style.width = Math.min(100, (before / maxScale) * 100) + '%';
  document.getElementById('fpsBarAfter').style.width = Math.min(100, (after / maxScale) * 100) + '%';

  updateBottleneckPanel(hw);
  updateRecommendedSettings(gameId, hw);
}

function buySelectedGameProfile() {
  openOrder('KRYONIX Pro: Профиль ' + selectedFpsGameName, 299, false);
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
      actionText: '',
      item: 'KRYONIX Optimizer Lite v1.0 (.exe)',
      key: 'pro',
      time: 'Windows 10 / 11'
    });
  }
}

function updateRefLink() {
  const inp = document.getElementById('refNickInput');
  const out = document.getElementById('refLinkOutput');
  if (!inp || !out) return;
  const raw = inp.value.trim().replace(/^@/, '') || 'player';
  out.innerText = 'Ваша ссылка: https://kryonix-fps.ru/?ref=' + encodeURIComponent(raw);
}

function copyRefLink() {
  const inp = document.getElementById('refNickInput');
  const raw = (inp ? inp.value.trim().replace(/^@/, '') : '') || 'player';
  const url = 'https://kryonix-fps.ru/?ref=' + encodeURIComponent(raw);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).catch(() => {});
  }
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

function moveCalcPill(pillId, targetBtn, gradientCss, glowCss) {
  const pill = document.getElementById(pillId);
  if (!pill || !targetBtn) return;
  pill.style.width = targetBtn.offsetWidth + 'px';
  pill.style.transform = 'translateX(' + targetBtn.offsetLeft + 'px)';
  if (gradientCss) pill.style.background = gradientCss;
  if (glowCss) pill.style.boxShadow = '0 0 22px ' + glowCss;
}

const GAME_PILL_STYLES = {
  cs2: { bg: 'linear-gradient(135deg, #f59e0b, #2563eb)', glow: 'rgba(245, 158, 11, 0.55)' },
  valorant: { bg: 'linear-gradient(135deg, #ff4655, #b91c1c)', glow: 'rgba(255, 70, 85, 0.55)' },
  rust: { bg: 'linear-gradient(135deg, #ea580c, #9a3412)', glow: 'rgba(234, 88, 12, 0.55)' },
  gta5: { bg: 'linear-gradient(135deg, #10b981, #047857)', glow: 'rgba(16, 185, 129, 0.55)' }
};

function selectFpsGame(btn) {
  document.querySelectorAll('#fpsGamePills .calc-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedFpsGameName = btn.innerText.trim();
  baseGameBoost = Number(btn.dataset.boost) || 0.18;

  const st = GAME_PILL_STYLES[btn.dataset.game] || GAME_PILL_STYLES.cs2;
  moveCalcPill('fpsGameSlider', btn, st.bg, st.glow);
  calcFpsBoost();
}

function selectFpsPc(btn) {
  document.querySelectorAll('#fpsPcPills .calc-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  pcLevelMult = Number(btn.dataset.mult) || 1.0;

  moveCalcPill('fpsPcSlider', btn, 'linear-gradient(135deg, #00f5d4, #38bdf8)', 'rgba(0, 245, 212, 0.55)');
  calcFpsBoost();
}

function detectUserHardware() {
  const cores = navigator.hardwareConcurrency || 4;
  let gpuName = 'Интегрированная графика';

  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (gl) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        gpuName = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)
          .replace(/ANGLE \(|, Direct3D.*|\(0x[0-9a-fA-F]+|\)/g, '')
          .replace(/,\s*/g, ' ')
          .trim();
      }
    }
  } catch (e) {}

  const lowGpu = /intel|uhd|hd graphics|vega|radeon\(tm\) graphics/i.test(gpuName);
  const highGpu = /rtx 30|rtx 40|rtx 50|rx 6[789]|rx 7[789]/i.test(gpuName);

  const pcButtons = document.querySelectorAll('#fpsPcPills .calc-tab');
  let targetBtn = pcButtons[1];
  let tierLabel = 'Средний игровой ПК';

  if (cores <= 4 || lowGpu) {
    targetBtn = pcButtons[0];
    tierLabel = 'Слабый ПК / ноутбук';
  } else if (cores >= 12 && highGpu) {
    targetBtn = pcButtons[2];
    tierLabel = 'Мощный игровой ПК';
  }

  if (targetBtn) selectFpsPc(targetBtn);

  // Подбор ближайшего железа из базы
  const closestCpu = findClosestCpu(cores);
  const closestGpu = findClosestGpu(gpuName);
  document.getElementById('calcCpuSelect').value = closestCpu.id;
  document.getElementById('calcGpuSelect').value = closestGpu.id;
  currentCpuId = closestCpu.id;
  currentGpuId = closestGpu.id;

  calcFpsBoost();

  const card = document.getElementById('hwScanResultCard');
  if (card) {
    card.style.display = 'flex';
    document.getElementById('hwCpuVal').innerText = closestCpu.shortName;
    document.getElementById('hwGpuVal').innerText = closestGpu.shortName;
    document.getElementById('hwTierVal').innerText = tierLabel;
  }
}

window.addEventListener('load', () => {
  initHardwareSelects();
  const gBtn = document.querySelector('#fpsGamePills .calc-tab.active');
  const pBtn = document.querySelector('#fpsPcPills .calc-tab.active');
  if (gBtn) selectFpsGame(gBtn);
  if (pBtn) selectFpsPc(pBtn);
  calcFpsBoost();
});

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
// === ЧИНИМ ОПЛАТУ И ДОБАВЛЯЕМ КОПИРОВАНИЕ КЛЮЧА ВНУТРИ ОКНА ===
function copyIssuedKey() {
  const keyEl = document.getElementById('issuedKeyDisplay');
  if (!keyEl) return;
  const keyText = keyEl.innerText.trim();
  navigator.clipboard.writeText(keyText);
  alert('Лицензионный ключ скопирован:\n' + keyText + '\n\nВставьте его в программу KRYONIX Optimizer.');
}

function confirmPayment() {
  const userEl = document.getElementById('payUserTg');
  const serviceEl = document.getElementById('payServiceName');
  const priceEl = document.getElementById('payAmountTitle');

  const rawUser = userEl ? userEl.innerText.trim() : '@user';
  const formattedUser = rawUser.startsWith('@') ? rawUser : '@' + rawUser;
  const item = serviceEl ? serviceEl.innerText : 'KRYONIX Pro';
  const price = priceEl ? priceEl.innerText : '499 ₽';
  const licenseKey = generateLicenseKey(item);

  const newOrder = {
    user: formattedUser,
    item: item,
    price: price,
    key: detectBrandKey(item),
    time: getFormattedDateTime(),
    dateOnly: getTodayDateString()
  };

  LIVE_ORDERS.unshift(newOrder);
  localStorage.setItem('kryonix_real_orders_v1', JSON.stringify(LIVE_ORDERS.slice(0, 20)));

  const form = document.getElementById('orderForm');
  if (form) form.reset();

  updateHistorySection();

  const step2 = document.getElementById('orderStep2');
  const step3 = document.getElementById('orderStep3');
  const keyDisp = document.getElementById('issuedKeyDisplay');

  if (step2 && step3 && keyDisp) {
    step2.style.display = 'none';
    step3.style.display = 'block';
    keyDisp.innerText = licenseKey;
  } else {
    closeOrder();
    prompt('Оплата подтверждена! Скопируйте ваш ключ:', licenseKey);
  }

  setTimeout(() => renderToast(newOrder), 500);
}