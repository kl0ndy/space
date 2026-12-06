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

let currentBasePrice = 2290, isCustomSteam = false, currentServiceName = 'ChatGPT Plus (1 мес.)';
const modal = document.getElementById('orderModal');

function formatRub(n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; }

function openOrder(name, basePrice, isSteam = false, defaultPromo = '', showSelect = false) {
  if (!modal) return;
  currentServiceName = name; currentBasePrice = basePrice; isCustomSteam = isSteam;
  document.getElementById('orderStep1').style.display = 'block';
  document.getElementById('orderStep2').style.display = 'none';
  const selectGrp = document.getElementById('serviceSelectGroup');
  if (selectGrp) {
    selectGrp.style.display = showSelect ? 'block' : 'none';
    if (showSelect) {
      document.getElementById('serviceSelect').selectedIndex = 0;
      currentServiceName = 'ChatGPT Plus (1 мес.)'; currentBasePrice = 2290; isCustomSteam = false;
    }
  }
  document.getElementById('modalTitle').innerText = showSelect ? 'Быстрое оформление' : name;
  document.getElementById('steamAmountGroup').style.display = isCustomSteam ? 'block' : 'none';
  if (isCustomSteam) document.getElementById('steamInput').value = basePrice;
  document.getElementById('promoInput').value = defaultPromo;
  recalculatePrice();
  modal.classList.add('active');
}

function changeServiceFromSelect() {
  const p = document.getElementById('serviceSelect').value.split('|');
  currentServiceName = p[0]; currentBasePrice = Number(p[1]); isCustomSteam = p[2] === '1';
  document.getElementById('steamAmountGroup').style.display = isCustomSteam ? 'block' : 'none';
  if (isCustomSteam) document.getElementById('steamInput').value = 500;
  recalculatePrice();
}

function recalculatePrice() {
  const disp = document.getElementById('finalPriceDisplay');
  const msg = document.getElementById('promoMessage');
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  let sum = currentBasePrice, note = '';
  if (isCustomSteam) {
    const val = Math.max(100, Number(document.getElementById('steamInput').value) || 100);
    sum = val + Math.round(val * 0.06);
    note = ` (на баланс ${formatRub(val)} + комиссия 6%)`;
  }
  if (code === 'START10') {
    const disc = sum * 0.9;
    disp.innerHTML = `<s style="font-size:1rem;color:#94a3b8;margin-right:8px;">${formatRub(sum)}</s>${formatRub(disc)}`;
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
  document.getElementById('orderStep1').style.display = 'none';
  document.getElementById('orderStep2').style.display = 'block';
}

function confirmPayment() {
  closeOrder();
  alert('Спасибо! Оплата по СБП зафиксирована. Оператор активирует подписку за 5–15 минут.');
  document.getElementById('orderForm').reset();
}

function closeOrder() { if (modal) modal.classList.remove('active'); }
if (modal) modal.onclick = e => { if (e.target === modal) closeOrder(); };

function filterItems(cat, btn) {
  document.querySelectorAll('.btn-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.item').forEach(el => {
    el.style.display = (cat === 'all' || el.dataset.cat === cat) ? 'flex' : 'none';
  });
}

const canvas = document.getElementById('saturnCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let tilt = 0.42, roll = -0.22, tTilt = 0.42, tRoll = -0.22, pulse = 0;
  const dots = Array.from({ length: 65 }, (_, i) => ({
    a: (i / 65) * Math.PI * 2, r: 155 + (i % 5) * 24, s: 0.004 + (i % 4) * 0.0015,
    sz: 1.6 + (i % 3) * 0.7, c: i % 2 === 0 ? '#80ffdb' : '#ffc6ff'
  }));

  window.addEventListener('mousemove', e => {
    tRoll = -0.22 + ((e.clientX / window.innerWidth) - 0.5) * 0.7;
    tTilt = 0.42 + ((e.clientY / window.innerHeight) - 0.5) * 0.5;
  });

  function ring(cx, cy, rx, ry, a1, a2, w, c1, c2, c3) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(roll);
    const g = ctx.createLinearGradient(-rx, 0, rx, 0);
    g.addColorStop(0, c1); g.addColorStop(0.5, c2); g.addColorStop(1, c3);
    ctx.strokeStyle = g; ctx.lineWidth = w;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, a1, a2); ctx.stroke(); ctx.restore();
  }

  function ringsHalf(cx, cy, ts, front) {
    const a1 = front ? 0 : Math.PI, a2 = front ? Math.PI : Math.PI * 2, k = front ? 1 : 0.6;
    ring(cx, cy, 150, Math.max(20, ts * 58), a1, a2, 14, `rgba(189,178,255,${0.15*k})`, `rgba(128,255,219,${0.45*k})`, `rgba(255,198,255,${0.15*k})`);
    ring(cx, cy, 195, Math.max(26, ts * 76), a1, a2, 28, `rgba(160,196,255,${0.3*k})`, `rgba(128,255,219,${0.82*k})`, `rgba(255,173,173,${0.35*k})`);
    ring(cx, cy, 248, Math.max(33, ts * 96), a1, a2, 18, `rgba(128,255,219,${0.22*k})`, `rgba(189,178,255,${0.72*k})`, `rgba(255,198,255,${0.22*k})`);
    ring(cx, cy, 278, Math.max(37, ts * 108), a1, a2, 2.5, 'rgba(128,255,219,0.1)', `rgba(255,214,165,${0.7*k})`, 'rgba(255,214,165,0.1)');
  }

  function drawDots(cx, cy, ts, front) {
    dots.forEach(p => {
      if (front) p.a += p.s;
      const sa = Math.sin(p.a);
      if ((front && sa >= 0) || (!front && sa < 0)) {
        const lx = Math.cos(p.a) * p.r, ly = sa * Math.max(20, ts * (p.r * 0.39));
        ctx.fillStyle = p.c; ctx.globalAlpha = front ? 0.85 : 0.45;
        ctx.beginPath(); ctx.arc(cx + lx * Math.cos(roll) - ly * Math.sin(roll), cy + lx * Math.sin(roll) + ly * Math.cos(roll), p.sz, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2, cy = canvas.height / 2, R = 108;
    pulse += 0.022; tilt += (tTilt - tilt) * 0.08; roll += (tRoll - roll) * 0.08;
    const ts = Math.abs(Math.sin(tilt));

    const aura = ctx.createRadialGradient(cx, cy, 45, cx, cy, 250);
    aura.addColorStop(0, 'rgba(189,178,255,0.32)'); aura.addColorStop(0.55, 'rgba(128,255,219,0.12)'); aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(cx, cy, 250, 0, Math.PI * 2); ctx.fill();

    ringsHalf(cx, cy, ts, false); drawDots(cx, cy, ts, false);

    ctx.save(); ctx.translate(cx, cy); ctx.rotate(roll);
    const sg = ctx.createRadialGradient(-38, -40, 15, 0, 0, R * 1.12);
    sg.addColorStop(0, '#ffd6a5'); sg.addColorStop(0.32, '#bdb2ff'); sg.addColorStop(0.68, '#7b2cbf'); sg.addColorStop(1, '#161230');
    ctx.fillStyle = sg; ctx.shadowColor = 'rgba(189,178,255,0.45)'; ctx.shadowBlur = 35;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;

    ctx.clip();
    ['rgba(255,214,165,0.22)', 'rgba(128,255,219,0.2)', 'rgba(255,173,173,0.22)', 'rgba(160,196,255,0.22)', 'rgba(255,198,255,0.2)'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(-R - 10, -64 + i * 32 + Math.sin(pulse + i) * 2.5, R * 2 + 20, 14);
    });
    const sh = ctx.createRadialGradient(-25, -25, R * 0.55, 18, 18, R * 1.15);
    sh.addColorStop(0, 'transparent'); sh.addColorStop(0.75, 'rgba(9,11,22,0.42)'); sh.addColorStop(1, 'rgba(9,11,22,0.9)');
    ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ringsHalf(cx, cy, ts, true); drawDots(cx, cy, ts, true);

    const sa = pulse * 0.65, lx = Math.cos(sa) * 310, ly = Math.sin(sa) * Math.max(42, ts * 124);
    const sx = cx + lx * Math.cos(roll) - ly * Math.sin(roll), sy = cy + lx * Math.sin(roll) + ly * Math.cos(roll);
    ctx.fillStyle = '#ffd6a5'; ctx.shadowColor = '#ffd6a5'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
    requestAnimationFrame(render);
  }
  render();
}
