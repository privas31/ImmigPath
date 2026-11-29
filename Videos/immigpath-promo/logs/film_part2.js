
// A client card: the product's unit. (x, y) top-left, w x h; who = [name, case, status, colour]; k = its build 0..1
const CLIENTS = [['María López', 'Asilo · I-589', 'En proceso', GOLD], ['José Ramírez', 'Permiso · I-765', 'Aprobado', GREEN], ['Ana Torres', 'Residencia · I-485', 'Cita 12 dic', AMBER],
  ['Luis Herrera', 'Corte · EOIR', 'Audiencia', RED], ['Rosa Méndez', 'Petición · I-130', 'Recibido', GREEN], ['Carlos Díaz', 'Asilo · I-589', 'Día 152', GOLD],
  ['Elena Cruz', 'FOIA', 'En trámite', AMBER], ['Pedro Núñez', 'Permiso · I-765', 'Renovar', AMBER], ['Sofía Reyes', 'Ciudadanía · N-400', 'Entrevista', GREEN],
  ['Diego Vargas', 'Asilo · I-589', 'En proceso', GOLD], ['Lucía Ortiz', 'Residencia · I-485', 'Aprobado', GREEN], ['Miguel Ruiz', 'Corte · EOIR', 'Moción', RED]];
function clientCard(g, S, x, y, w, h, who, k, lit = 0.5) {
  if (k <= 0) return;
  const [name, kind, status, col] = who, e = MOTION.back(clamp(k), 1.3);
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(lerp(0.85, 1, e), lerp(0.85, 1, e)); g.translate(-w / 2, -h / 2);
  surface(g, S, 0, 0, w, h, 0.02, PANEL, clamp(k * 2));
  // the gold hairline draws itself around the card (the signature)
  g.save(); rr(g, 0, 0, w, h, 0.02); g.setLineDash([2 * (w + h) * clamp(k * 1.4), 9]); glowLine(g, S, GOLD, 0.002, lit); g.restore();
  g.globalAlpha = clamp(k * 2 - 0.5);
  dot(g, S, 0.04, 0.045, 0.02, PANEL2); ui(g, name.split(' ').map((s) => s[0]).join(''), 0.04, 0.052, 0.018, INK2, { weight: 700, align: 'center' });
  ui(g, name, 0.075, 0.042, 0.021, INK, { weight: 600 });
  ui(g, kind, 0.075, 0.068, 0.015, INK3, { weight: 500 });
  rr(g, 0.025, h - 0.042, 0.11, 0.026, 0.013); g.fillStyle = col + '33'; g.fill();
  dot(g, S, 0.04, h - 0.029, 0.005, col); ui(g, status, 0.05, h - 0.023, 0.014, col, { weight: 600 });
  g.restore();
}
const GX = 3, GW = 0.27, GH = 0.15, GAP = 0.025;
const cardPos = (i) => [-(GX * GW + (GX - 1) * GAP) / 2 + (i % GX) * (GW + GAP), -0.42 + Math.floor(i / GX) * (GH + GAP)];

function cardsForm(g, k, t, S) {
  // match cut from the last bubble, then a pull back, 6 s, ease-in-out, from one card to the grid (the film's big move)
  const cam = CAM.base(); CAM.dolly(cam, EASE.inOut(MOTION.at(t, CUES.cards + 1.2, 4.2)), 0.42, 1.08); CAM.matchFrom(cam, EASE.out(clamp(k * 4)), -0.12, 0.2);
  const t0 = CUES.cards;
  stage(g, S, t, 0, -0.2);
  grid(g, S, cam, 0.9);
  // the counter keeps falling as cards appear
  const n = Math.max(12, 47 - Math.floor((t - t0) * 3.2));
  plane(g, S, cam, -0.25, (g) => {
    g.globalAlpha = clamp((t - t0 - 1.5) * 2);
    ui(g, 'LLAMADAS HOY', 0, -0.66, 0.022, INK3, { role: 'mono', align: 'center', track: 0.18 });
    text(g, S, String(n), 0, -0.59, 0.07, INK, 1, -0.04, { role: 'display', weight: 700 }); g.globalAlpha = 1;
  });
  plane(g, S, cam, 0, (g) => {
    // the first question bubble folds into the first card, then the rest arrive one by one, staggered from the centre
    const fold = clamp((t - t0) / 0.6);
    if (fold < 1) { g.globalAlpha = 1 - fold; callBubble(g, S, '¿Cómo va mi caso?', 0.0, -0.33, 1, 1); g.globalAlpha = 1; }
    CLIENTS.forEach((who, i) => {
      const [x, y] = cardPos(i), order = [4, 1, 3, 5, 7, 0, 2, 6, 8, 10, 9, 11][i];
      clientCard(g, S, x, y, GW, GH, who, MOTION.at(t, t0 + (i === 4 ? 0.2 : 1.2 + order * 0.28), 0.45), 0.5);
    });
  });
}

function clockRing(g, S, x, y, r, days, t) {
  // the asylum clock: 180 days around a gold ring, the EAD mark at the top, colour alerts as ticks
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = r * 0.12; g.stroke();
  const a0 = -Math.PI / 2, a1 = a0 + TAU * days / 180;
  g.beginPath(); g.arc(x, y, r, a0, a1); g.lineCap = 'round'; g.lineWidth = r * 0.12; g.strokeStyle = GOLD; g.save(); g.shadowColor = GOLD; g.shadowBlur = 16 * S.u / 1080; g.stroke(); g.restore();
  for (const [d, c] of [[30, GREEN], [90, GREEN], [150, AMBER], [175, RED]]) {
    const a = a0 + TAU * d / 180; dot(g, S, x + Math.cos(a) * r * 1.22, y + Math.sin(a) * r * 1.22, r * 0.05, c, days >= d ? 1 : 0.3);
  }
  text(g, S, String(Math.round(days)), x, y - r * 0.12, r * 0.55, INK, 1, -0.04, { role: 'display', weight: 700 });
  ui(g, 'DÍAS DE 180', x, y + r * 0.38, r * 0.13, INK3, { role: 'mono', align: 'center', track: 0.16 });
}
function gridAlerts(g, k, t, S) {
  // truck right to left, 6 s, slow ease-in-out, along the grid; one card opens forward into the asylum clock (it leads)
  const t0 = CUES.grid, open = MOTION.at(t, t0 + 1.0, 0.7);
  const cam = CAM.base(); CAM.truck(cam, EASE.inOut(k), 0.08, -0.06); CAM.dolly(cam, EASE.inOut(open), 1.1, 0.95);
  stage(g, S, t, 0.2, -0.1);
  grid(g, S, cam, 0.9);
  plane(g, S, cam, 0.25, (g) => {
    g.globalAlpha = lerp(1, 0.35, open);
    CLIENTS.forEach((who, i) => { const [x, y] = cardPos(i); clientCard(g, S, x, y + 0.06, GW, GH, who, 1, 0.35); });
    // the alert chips pulse in their colours, one wave across the grid
    CLIENTS.forEach((who, i) => { const [x, y] = cardPos(i), p = Math.max(0, Math.sin((t - t0) * 3 - i * 0.5));
      dot(g, S, x + GW - 0.03, y + 0.06 + 0.03, 0.008 + 0.006 * p, who[3], 0.5 + 0.5 * p); });
    g.globalAlpha = 1;
  });
  // the open card: María's case, with the clock and her dated steps
  plane(g, S, cam, -0.05, (g) => {
    if (open <= 0) return;
    const e = MOTION.back(open, 1.2), w = 0.78, h = 0.72;
    g.save(); g.translate(0, 0.05); g.scale(lerp(0.35, 1, e), lerp(0.2, 1, e)); g.globalAlpha = clamp(open * 2);
    surface(g, S, -w / 2, -h / 2, w, h, 0.035, PANEL2); rr(g, -w / 2, -h / 2, w, h, 0.035); glowLine(g, S, GOLD, 0.003, 0.8);
    ui(g, 'María López', -w / 2 + 0.05, -h / 2 + 0.08, 0.036, INK, { weight: 700 });
    ui(g, 'Asilo · I-589 · USCIS', -w / 2 + 0.05, -h / 2 + 0.12, 0.022, INK3);
    const days = lerp(118, 152, EASE.out(MOTION.at(t, t0 + 1.5, 3.2)));
    clockRing(g, S, 0, -0.04, 0.15, days, t);
    const rows = [['Recibo USCIS', 'Recibido', GREEN], ['Biometría', '12 dic', AMBER], ['Fecha límite EAD', 'en 28 días', RED]];
    rows.forEach(([a, b, c], i) => { const ry = 0.2 + i * 0.045, e2 = MOTION.at(t, t0 + 2.4 + i * 0.35, 0.3);
      g.globalAlpha = e2; dot(g, S, -w / 2 + 0.065, ry - 0.008, 0.009, c); ui(g, a, -w / 2 + 0.09, ry, 0.022, INK, { weight: 600 }); ui(g, b, w / 2 - 0.05, ry, 0.022, c, { weight: 600, align: 'right' }); });
    g.restore();
  });
  // the counter, small now, still falling
  const n = Math.max(12, 30 - Math.floor((t - t0) * 3));
  plane(g, S, cam, -0.2, (g) => { ui(g, `LLAMADAS HOY  ${n}`, 0, -0.64, 0.024, INK3, { role: 'mono', align: 'center', track: 0.14 }); });
}

function phoneRests(g, k, t, S) {
  // locked-off, wide: the phone small in a big dark frame; half a ring, then nothing. The camera does not move.
  const cam = CAM.base(); cam.dist = 1.6;
  const t0 = CUES.silence, half = t - t0 < 0.22 ? 1 : 0;
  const settle = MOTION.spring(Math.max(0, t - t0 - 0.22), 0.5, 3);
  stage(g, S, t, 0, 0.1, 0.35 * clamp((t - t0 - 0.8)));
  grid(g, S, cam, 0.9, 0.5);
  plane(g, S, cam, 0, (g) => {
    const lift = half ? 0.8 : 0.8 * (1 - settle);
    deskPhone(g, S, 0, 0.18, 0.8, Math.max(0, lift), half ? 1.3 : lerp(1.0, 0.55, clamp((t - t0) / 2)), t0 + 0.05);
  });
  // the counter lands on 0 and holds
  plane(g, S, cam, -0.3, (g) => {
    const n = t - t0 < 0.6 ? 12 - Math.floor((t - t0) / 0.6 * 12) : 0;
    ui(g, 'LLAMADAS HOY', 0, -0.42, 0.034, INK3, { role: 'mono', align: 'center', track: 0.18 });
    text(g, S, String(n), 0, -0.3, 0.16, n === 0 ? GOLD : INK, 1, -0.045, { role: 'display', weight: 700 });
  });
}

function logoDraws(g, k, t, S) {
  // crane up, 4 s, slow ease-out; the gold line that drew the phone unspools into the wordmark (the signature, changed)
  const t0 = CUES.logo, cam = CAM.base(); CAM.crane(cam, EASE.out(k), -0.04, 0.0);
  stage(g, S, t, 0, -0.1, 1);
  grid(g, S, cam, 0.9, 0.4);
  plane(g, S, cam, 0, (g) => {
    const draw = EASE.inOut(MOTION.at(t, t0, 1.2));
    // the line: from the phone's last position into an underline beneath the wordmark
    g.beginPath(); g.moveTo(lerp(-0.3, -0.3, draw), 0.18); g.lineTo(lerp(-0.3, 0.3, draw), lerp(0.18, -0.02, draw)); glowLine(g, S, GOLD, 0.004, 1);
    text(g, S, 'ImmigPath', 0, -0.1, 0.13, INK, 1, -0.035, { role: 'display', weight: 700, reveal: MOTION.at(t, t0 + 0.35, 0.9), spread: 0.5 });
    ui(g, 'Tu oficina, organizada.', 0, 0.075, 0.042, GOLD, { weight: 600, align: 'center', alpha: MOTION.at(t, t0 + 0.9, 0.5) });
    // the call to action: a button-shaped pill, then the address
    const c = MOTION.at(t, t0 + 1.5, 0.4), bw = 0.56, bh = 0.085;
    g.save(); g.globalAlpha = c; g.translate(0, 0.25 + 0.03 * (1 - c));
    rr(g, -bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = GOLD; g.fill();
    ui(g, 'Prueba 15 días gratis', 0, 0.013, 0.036, NAVY, { weight: 700, align: 'center' });
    g.restore();
    ui(g, 'immigpath.com', 0, 0.37, 0.034, INK2, { weight: 600, align: 'center', alpha: MOTION.at(t, t0 + 1.9, 0.4) });
  });
}
