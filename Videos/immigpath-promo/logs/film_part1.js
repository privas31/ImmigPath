// EXAMPLE SCENES removed. The ImmigPath scenes (card.md). World units: 1 = the short side, (0,0) the centre, y down.
// Shared drawing kit for this film: the gold hairline (the signature), raised navy surfaces, left-aligned UI type.
const GOLD = '#F0D080', NAVY = '#0D1B2E', PANEL = '#122040', PANEL2 = '#18294d', INK = '#F8F6F0', INK2 = '#AEB8CC', INK3 = '#6E7A93';
const GREEN = '#3FB98A', AMBER = '#F2A541', RED = '#E5484D';
function stage(g, S, t, glowX = -0.15, glowY = -0.35, warm = 0) {
  // the dark stage: radial lift upper centre, one cool glow off-centre, the hairline grid, a 52 % vignette
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, S.H); bg.addColorStop(0, '#10223b'); bg.addColorStop(1, '#060D18');
  g.fillStyle = bg; g.fillRect(0, 0, S.W, S.H);
  const cx = S.W / 2 + glowX * S.u, cy = S.H / 2 + glowY * S.u;
  const r = g.createRadialGradient(cx, cy, 0, cx, cy, S.u * 1.1);
  r.addColorStop(0, warm ? `rgba(240,208,128,${0.10 * warm})` : 'rgba(120,150,210,0.10)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, S.W, S.H);
  g.restore();
}
function grid(g, S, cam, z = 0.8, alpha = 1) {
  plane(g, S, cam, z, (g) => {
    const m = 0.0444;                               // a 48 px module at 1080
    for (let i = -40; i <= 40; i++) {
      const a = (i % 4 ? 0.03 : 0.06) * alpha;
      g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 0.0012;
      g.beginPath(); g.moveTo(i * m, -2); g.lineTo(i * m, 2); g.stroke();
      g.beginPath(); g.moveTo(-2, i * m); g.lineTo(2, i * m); g.stroke();
    }
  });
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function glowLine(g, S, color = GOLD, w = 0.004, glow = 1) {
  // the signature gold hairline: a soft glow pass under a crisp core
  g.save(); g.shadowColor = color; g.shadowBlur = 18 * glow * S.u / 1080; g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  g.stroke(); g.shadowBlur = 0; g.stroke(); g.restore();
}
function surface(g, S, x, y, w, h, r, fill = PANEL, alpha = 1) {
  g.save(); g.globalAlpha = alpha;
  g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 30 * S.u / 1080; g.shadowOffsetY = 10 * S.u / 1080;
  rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 0.0012; g.stroke();
  g.beginPath(); g.moveTo(x + r, y + 0.001); g.lineTo(x + w - r, y + 0.001); g.strokeStyle = 'rgba(255,255,255,0.10)'; g.stroke();
  g.restore();
}
function ui(g, str, x, y, size, color, o = {}) {
  // left-aligned (or o.align) UI type in world units; y = the baseline
  g.save(); g.scale(0.01, 0.01); g.globalAlpha = o.alpha ?? 1; g.fillStyle = color;
  g.textAlign = o.align || 'left'; g.textBaseline = 'alphabetic';
  setType(g, TYPE, o.role || 'text', size * 100, { short: 200, weight: o.weight ?? 500, ...(o.track != null ? { track: o.track } : {}) });
  g.fillText(str, x * 100, y * 100); g.restore();
}
function check(g, x, y, s, color) { g.beginPath(); g.moveTo(x - s, y); g.lineTo(x - s * 0.3, y + s * 0.65); g.lineTo(x + s, y - s * 0.7); g.strokeStyle = color; g.lineWidth = s * 0.32; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }

// The desk phone, drawn as one gold hairline object with a few dim fills. (x, y) = the centre of its base;
// lift = the handset jumping off the cradle on a ring (0..1); lit = how hard its line glows.
function deskPhone(g, S, x, y, sc, lift, lit = 1, t = 0) {
  g.save(); g.translate(x, y); g.scale(sc, sc);
  // body: a wedge with bevelled corners
  g.beginPath(); g.moveTo(-0.24, 0.1); g.lineTo(0.24, 0.1); g.quadraticCurveTo(0.27, 0.1, 0.26, 0.07);
  g.lineTo(0.2, -0.1); g.quadraticCurveTo(0.19, -0.13, 0.16, -0.13); g.lineTo(-0.16, -0.13); g.quadraticCurveTo(-0.19, -0.13, -0.2, -0.1);
  g.lineTo(-0.26, 0.07); g.quadraticCurveTo(-0.27, 0.1, -0.24, 0.1); g.closePath();
  g.fillStyle = 'rgba(18,32,64,0.85)'; g.fill(); glowLine(g, S, GOLD, 0.005, lit);
  // keypad: 4 x 3 bevelled keys, the one under the cursor of the ring lights up
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const kx = -0.075 + c * 0.05, ky = -0.07 + r * 0.04;
    rr(g, kx - 0.018, ky - 0.012, 0.036, 0.024, 0.006); g.strokeStyle = `rgba(240,208,128,${0.35 + 0.25 * lit})`; g.lineWidth = 0.0025; g.stroke();
  }
  // speaker grille and a small status light that blinks red while it rings
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0.11, -0.07 + i * 0.022); g.lineTo(0.17, -0.07 + i * 0.022); g.strokeStyle = 'rgba(240,208,128,0.35)'; g.lineWidth = 0.003; g.stroke(); }
  dot(g, S, -0.17, -0.07, 0.009, lit > 0.6 && Math.sin(t * 18) > 0 ? RED : '#3a2630');
  // cradle hooks
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.16, -0.13); g.lineTo(s * 0.15, -0.17); g.strokeStyle = GOLD; g.lineWidth = 0.004; g.stroke(); }
  // handset: lifts and tilts on the ring, the cord stretches with it
  const hy = -0.19 - 0.05 * lift, rot = 0.10 * lift * Math.sin(t * 40);
  g.save(); g.translate(0, hy); g.rotate(rot);
  g.beginPath(); g.moveTo(-0.22, 0.02); g.quadraticCurveTo(-0.24, -0.05, -0.17, -0.05); g.lineTo(0.17, -0.05); g.quadraticCurveTo(0.24, -0.05, 0.22, 0.02);
  g.quadraticCurveTo(0.21, 0.045, 0.17, 0.04); g.lineTo(0.12, 0.015); g.lineTo(-0.12, 0.015); g.lineTo(-0.17, 0.04); g.quadraticCurveTo(-0.21, 0.045, -0.22, 0.02); g.closePath();
  g.fillStyle = 'rgba(24,41,77,0.95)'; g.fill(); glowLine(g, S, GOLD, 0.005, lit);
  g.restore();
  // coiled cord from the left of the body to the handset
  g.beginPath();
  const x0 = -0.25, y0 = 0.05, x1 = -0.2, y1 = hy + 0.02;
  for (let i = 0; i <= 60; i++) { const k = i / 60, cx = lerp(x0, x1 - 0.08, k) - 0.06 * Math.sin(Math.PI * k), cy = lerp(y0, y1, k);
    const px = cx + 0.012 * Math.cos(k * 40), py = cy + 0.012 * Math.sin(k * 40); i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.strokeStyle = 'rgba(240,208,128,0.55)'; g.lineWidth = 0.0025; g.stroke();
  g.restore();
}
// rings: the phone's double ring, two bursts a second like an office line (t0 = start); returns 0..1 how hard it rings now
function ringAt(t, until = 30) {
  if (t >= until) return 0;
  const p = (t % 1.0); return p < 0.36 ? (p < 0.16 || p > 0.2 ? 1 : 0.2) : 0;
}
function callBubble(g, S, str, x, y, k, side = 1) {
  // a client's question, popping in with an overshoot (k 0..1 = its entrance); red dot = the problem colour
  if (k <= 0) return;
  const s = MOTION.back(clamp(k), 1.3);
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); g.scale(0.01, 0.01); setType(g, TYPE, 'text', 3.4, { short: 200, weight: 500 }); const w = g.measureText(str).width / 100; g.restore();
  const bw = w + 0.09, bh = 0.07;
  surface(g, S, -bw / 2, -bh / 2, bw, bh, 0.035, PANEL2, clamp(k * 3));
  g.beginPath(); g.moveTo(side * (bw / 2 - 0.05), bh / 2); g.lineTo(side * (bw / 2 - 0.02), bh / 2 + 0.025); g.lineTo(side * (bw / 2 - 0.085), bh / 2); g.fillStyle = PANEL2; g.fill();
  dot(g, S, -bw / 2 + 0.035, 0, 0.011, RED);
  ui(g, str, -bw / 2 + 0.06, 0.012, 0.034, INK, { weight: 500, alpha: clamp(k * 3) });
  g.restore();
}

function phoneRings(g, k, t, S) {
  // dolly in, 4 s, ease-out, toward the phone (fastest on frame 0); the phone leads, the bubbles answer its rings
  const cam = CAM.base(); CAM.dolly(cam, EASE.out(k), 1.25, 0.95);
  stage(g, S, t, -0.2, -0.3);
  grid(g, S, cam, 0.9);
  const ring = ringAt(t);
  const shake = ring * 0.006 * Math.sin(t * 95);
  // far plane: faint ring waves leaving the phone on every burst
  plane(g, S, cam, 0.3, (g) => {
    for (let i = 0; i < 4; i++) {
      const age = (t - Math.floor(t) + i) / 4, r = 0.25 + age * 0.55;
      g.beginPath(); g.arc(0, 0.14, r, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = `rgba(240,208,128,${0.25 * (1 - age)})`; g.lineWidth = 0.003; g.stroke();
    }
  });
  plane(g, S, cam, 0, (g) => { deskPhone(g, S, shake, 0.2, 1.15, ring, 0.8 + 0.4 * ring, t); });
  // near plane: the questions, one per ring, alternating sides
  const Q = [['¿Ya llegó mi permiso?', -0.13, -0.27, 0.0, 1], ['¿Cuándo es mi cita?', 0.14, -0.12, 0.55, -1], ['¿Cómo va mi caso?', -0.15, 0.48, 1.1, 1],
             ['¿Ya pagué todo?', 0.16, 0.36, 1.7, -1], ['¿Me llegó carta?', -0.12, -0.42, 2.3, 1], ['¿Y mi biometría?', 0.15, 0.6, 2.9, -1]];
  plane(g, S, cam, -0.12, (g) => { for (const [s, x, y, at, side] of Q) callBubble(g, S, s, x, y, MOTION.at(t, at, 0.3), side); });
  // the counter: a mono label and a giant number climbing 31 -> 47, ticking on every ring
  const n = Math.min(47, 31 + Math.floor(t * 4.2));
  plane(g, S, cam, -0.05, (g) => {
    ui(g, 'LLAMADAS HOY', 0, -0.62, 0.026, INK3, { role: 'mono', align: 'center', track: 0.18 });
    text(g, S, String(n), 0, -0.53, 0.12, INK, 1, -0.045, { role: 'display', weight: 700 });
  });
}

// The client's phone: the same case, seen from her side, at 11:04 pm. (x, y) centre, scroll 0..1.
function clientPhone(g, S, x, y, sc, scroll, t, k) {
  g.save(); g.translate(x, y); g.scale(sc, sc);
  const W2 = 0.27, H2 = 0.56;
  // the device: a thin bezel, gold edge light catching its left side
  surface(g, S, -W2, -H2, W2 * 2, H2 * 2, 0.07, '#0a1426');
  rr(g, -W2, -H2, W2 * 2, H2 * 2, 0.07); glowLine(g, S, GOLD, 0.004, 0.7);
  rr(g, -W2 + 0.018, -H2 + 0.018, W2 * 2 - 0.036, H2 * 2 - 0.036, 0.055); g.fillStyle = '#0f1d36'; g.fill();
  g.save(); rr(g, -W2 + 0.018, -H2 + 0.018, W2 * 2 - 0.036, H2 * 2 - 0.036, 0.055); g.clip();
  // status bar: the time is the point (after hours)
  ui(g, '11:04 p. m.', -W2 + 0.05, -H2 + 0.065, 0.024, INK, { weight: 600 });
  rr(g, W2 - 0.1, -H2 + 0.047, 0.05, 0.022, 0.006); g.strokeStyle = INK2; g.lineWidth = 0.002; g.stroke(); g.fillStyle = INK2; g.fillRect(W2 - 0.097, -H2 + 0.05, 0.03, 0.016);
  const sy = -scroll * 0.22;                    // the content scrolls under the thumb
  g.translate(0, sy);
  // portal header
  ui(g, 'ImmigPath', -W2 + 0.05, -H2 + 0.16, 0.03, GOLD, { weight: 700 });
  ui(g, 'Portal del cliente', -W2 + 0.05, -H2 + 0.2, 0.022, INK3, { weight: 500 });
  ui(g, 'Hola, María', -W2 + 0.05, -H2 + 0.29, 0.042, INK, { weight: 700 });
  // the status card, gold edge = the product's accent
  const cy = -H2 + 0.33;
  surface(g, S, -W2 + 0.04, cy, W2 * 2 - 0.08, 0.17, 0.03, PANEL2);
  rr(g, -W2 + 0.04, cy, W2 * 2 - 0.08, 0.17, 0.03); glowLine(g, S, GOLD, 0.0025, 0.5 + 0.3 * MOTION.at(t, 16.4, 0.6));
  ui(g, 'TU CASO', -W2 + 0.07, cy + 0.045, 0.018, INK3, { role: 'mono', track: 0.16 });
  ui(g, 'En proceso', -W2 + 0.07, cy + 0.095, 0.04, INK, { weight: 700 });
  ui(g, 'Asilo · USCIS', -W2 + 0.07, cy + 0.135, 0.022, INK2);
  // the timeline: done, next, the clock
  const rows = [['Recibo de USCIS', 'Recibido', GREEN, 1], ['Biometría', '12 de diciembre', AMBER, 0], ['Permiso de trabajo', 'Día 152 de 180', GOLD, 2]];
  rows.forEach(([a, b, c, kind], i) => {
    const ry = cy + 0.24 + i * 0.12, e = MOTION.at(t, 16.3 + i * 0.25, 0.35);
    g.save(); g.globalAlpha = e; g.translate(0.03 * (1 - e), 0);
    dot(g, S, -W2 + 0.075, ry, 0.016, c, 0.25); dot(g, S, -W2 + 0.075, ry, 0.007, c);
    if (i < rows.length - 1) { g.beginPath(); g.moveTo(-W2 + 0.075, ry + 0.022); g.lineTo(-W2 + 0.075, ry + 0.1); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 0.002; g.stroke(); }
    ui(g, a, -W2 + 0.11, ry - 0.004, 0.028, INK, { weight: 600 });
    ui(g, b, -W2 + 0.11, ry + 0.032, 0.022, c === GOLD ? GOLD : INK2, { weight: 500 });
    if (kind === 1) check(g, W2 - 0.08, ry, 0.014, GREEN);
    if (kind === 2) { const bw = W2 * 2 - 0.19, p = 152 / 180 * MOTION.at(t, 17.0, 1.2);
      rr(g, -W2 + 0.11, ry + 0.05, bw, 0.012, 0.006); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fill();
      rr(g, -W2 + 0.11, ry + 0.05, bw * p, 0.012, 0.006); g.fillStyle = GOLD; g.fill(); }
    g.restore();
  });
  // a last row that only the scroll reveals
  ui(g, 'Próximo paso: te avisamos por WhatsApp', -W2 + 0.05, cy + 0.66, 0.02, INK3);
  g.restore(); g.restore();
}
function thumb(g, S, x, y, sc, a) {
  // a soft silhouette of a thumb from the lower right: the only body in the film
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(sc, sc); g.rotate(-0.5);
  const gr = g.createLinearGradient(0, -0.1, 0, 0.3); gr.addColorStop(0, 'rgba(10,18,34,0.0)'); gr.addColorStop(0.15, 'rgba(10,18,34,0.92)'); gr.addColorStop(1, 'rgba(6,12,24,1)');
  g.beginPath(); g.ellipse(0, 0.12, 0.075, 0.2, 0, 0, TAU); g.fillStyle = gr; g.fill();
  g.beginPath(); g.ellipse(0, -0.04, 0.05, 0.05, 0, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = 'rgba(240,208,128,0.18)'; g.lineWidth = 0.003; g.stroke();
  g.restore();
}

function portalAtNight(g, k, t, S) {
  // push in, 6 s, slow ease-in-out, onto the status card; the thumb scrolls the case up (it leads, the rows answer)
  const cam = CAM.base(); CAM.pushTo(cam, EASE.inOut(k), 0.0, -0.05, 1.05, 0.88);
  stage(g, S, t, 0.25, -0.45, 0.6);
  grid(g, S, cam, 0.9, 0.6);
  // far plane: the office desk phone, small, dim and still: the problem, out of focus behind her evening
  plane(g, S, cam, 0.7, (g) => { g.globalAlpha = 0.35; deskPhone(g, S, 0.42, -0.55, 0.55, 0, 0.25, t); g.globalAlpha = 1; });
  const sc = MOTION.at(t, 17.2, 2.6);
  plane(g, S, cam, 0, (g) => { clientPhone(g, S, 0, 0.0, 1.18, EASE.inOut(sc), t, k); });
  const ty = lerp(0.62, 0.40, EASE.inOut(sc)) + 0.02 * Math.sin(Math.PI * EASE.inOut(sc));
  plane(g, S, cam, -0.15, (g) => { thumb(g, S, 0.27, ty, 1.2, clamp((t - 16.6) * 2)); });
}
