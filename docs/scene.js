// Two canvas scenes, no libraries: the tracked 3D brackets, and the 3D skill map.
import { PACKS, SKILLS } from "./data.js";
const MONO = '"JetBrains Mono", ui-monospace, monospace', INK = "#f6f2ec", Y = "#FACC15", BG = "#0a0706", TAU = Math.PI * 2;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function corners(c, x, y, w, h, k) {
  c.beginPath();
  for (const [a, b, i, j] of [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1], [x, y + h, 1, -1]]) { c.moveTo(a, b + k * j); c.lineTo(a, b); c.lineTo(a + k * i, b); }
  c.stroke();
}
// Shared canvas plumbing: size, visibility, drag to turn, frame loop.
function stage(canvas, cam, draw, onTap, onHover) {
  const c = canvas.getContext("2d"); let W = 0, H = 0, last = performance.now(), t = 0, seen = true, drag = null;
  const paint = now => { const dt = Math.min((now - last) / 1000, .05); last = now; t += dt; if (!drag && !still) cam.yaw += cam.spin * dt; if (W) draw(c, W, H, t, dt); };
  new ResizeObserver(() => { const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); paint(performance.now()); }).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(canvas);
  const at = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener("pointerdown", e => { const p = at(e); drag = { p, o: p }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", e => { const p = at(e); if (drag) { cam.yaw += (p[0] - drag.p[0]) * .007; if (e.pointerType === "mouse") cam.pitch = Math.max(-.9, Math.min(.9, cam.pitch + (p[1] - drag.p[1]) * .005)); drag.p = p; } else onHover?.(p); if (still) paint(performance.now()); });
  canvas.addEventListener("pointerup", e => { const p = at(e); if (drag && Math.hypot(p[0] - drag.o[0], p[1] - drag.o[1]) < 6) onTap?.(p); drag = null; if (still) paint(performance.now()); });
  canvas.addEventListener("pointercancel", () => { drag = null; }); canvas.addEventListener("pointerleave", () => onHover?.(null));
  if (!still) { const loop = n => { if (seen) paint(n); else last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  return () => paint(performance.now());
}
const turn = (cam, [x, y, z]) => { const a = Math.cos(cam.yaw), b = Math.sin(cam.yaw), p = Math.cos(cam.pitch), q = Math.sin(cam.pitch), X = x * a - z * b, Z = x * b + z * a; return [X, y * p - Z * q, y * q + Z * p]; };

export function mountBrackets(canvas) {
  const cam = { yaw: -.45, pitch: .16, spin: .16 }, R = 12, N = 34;
  // A bracket is a tapered tube swept along an arc.
  const tube = side => Array.from({ length: N + 1 }, (_, i) => {
    const u = i / N * 2 - 1, a = u * 1.02, cx = side * (.35 + Math.cos(a) * .92), cy = Math.sin(a) * 1.3, r = .035 + .15 * Math.pow(Math.cos(u * 1.5), .8);
    return Array.from({ length: R }, (_, k) => { const f = k / R * TAU; return [cx + Math.cos(f) * r * Math.cos(a) * side, cy + Math.cos(f) * r * Math.sin(a), Math.sin(f) * r]; });
  });
  const tubes = [tube(-1), tube(1)];
  const motes = SKILLS.map((s, i) => ({ s, r: .16 + rnd() * .58, y: (rnd() * 2 - 1) * .92, a: rnd() * TAU, v: (.12 + rnd() * .25) * (i % 2 ? 1 : -1), trail: [] }));
  let mouse = null;
  return stage(canvas, cam, (c, W, H, t) => {
    const S = Math.min(W * .305, H * .325), ox = W / 2, oy = H / 2;
    const P = v => { const [x, y, z] = turn(cam, v), p = 4 / (4 + z); return [ox + x * S * p, oy + y * S * p, z, p]; };
    c.clearRect(0, 0, W, H); c.lineWidth = 1; c.font = `11px ${MONO}`; c.textBaseline = "alphabetic";
    // floor rings
    c.strokeStyle = INK;
    for (let k = 1; k < 7; k++) { const r = (k * .36 + t * .06 % .36); c.globalAlpha = Math.max(0, .17 * (1 - r / 2.6)); c.beginPath(); for (let i = 0; i <= 60; i++) { const q = P([Math.cos(i / 60 * TAU) * r, 1.42, Math.sin(i / 60 * TAU) * r]); c.lineTo(q[0], q[1]); } c.stroke(); }
    // brackets
    c.strokeStyle = Y;
    for (const tb of tubes) {
      const q = tb.map(ring => ring.map(P));
      for (let i = 0; i <= N; i++) { const z = q[i].reduce((a, b) => a + b[2], 0) / R; c.globalAlpha = Math.max(.14, .62 - z * .34); c.beginPath(); q[i].forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.stroke(); }
      for (let k = 0; k < R; k++) { c.globalAlpha = Math.max(.1, .7 - q[N / 2][k][2] * .7); c.beginPath(); q.forEach(r => c.lineTo(r[k][0], r[k][1])); c.stroke(); }
    }
    // skills
    const pts = motes.map((m, i) => { const a = m.a + t * m.v, p = P([Math.cos(a) * m.r, m.y + Math.sin(t * .6 + i) * .05, Math.sin(a) * m.r]); m.trail.push([p[0], p[1]]); if (m.trail.length > 26) m.trail.shift(); return { x: p[0], y: p[1], z: p[2], m, i }; });
    c.strokeStyle = c.fillStyle = INK;
    for (const p of pts) { c.globalAlpha = .28; c.beginPath(); p.m.trail.forEach(q => c.lineTo(q[0], q[1])); c.stroke(); c.globalAlpha = Math.max(.35, .85 - p.z * .4); c.beginPath(); c.arc(p.x, p.y, 2.4, 0, TAU); c.fill(); }
    c.globalAlpha = .13;
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < S * .3) { c.beginPath(); c.moveTo(pts[i].x, pts[i].y); c.lineTo(pts[j].x, pts[j].y); c.stroke(); }
    // tracked labels: a rotating few, skipping any that would touch
    const placed = [], n = W < 500 ? 4 : 6, off = Math.floor(t / 2.4) * 5;
    const label = (p, col) => {
      const w = c.measureText(p.m.s.name).width; let x = p.x + 15; if (x + w > W - 8) x = p.x - 15 - w; const box = [x - 4, p.y - 14, w + 8, 20];
      if (x < 4 || placed.some(b => box[0] < b[0] + b[2] && b[0] < box[0] + box[2] && box[1] < b[1] + b[3] + 3 && b[1] < box[1] + box[3] + 3)) return false;
      placed.push(box); c.strokeStyle = col; c.globalAlpha = .95; corners(c, p.x - 9, p.y - 9, 18, 18, 5);
      c.globalAlpha = .82; c.fillStyle = BG; c.fillRect(...box); c.globalAlpha = 1; c.fillStyle = col; c.fillText(p.m.s.name, x, p.y + 1); return true;
    };
    if (mouse) { const b = pts.reduce((a, p) => { const d = Math.hypot(p.x - mouse[0], p.y - mouse[1]); return d < a[0] ? [d, p] : a; }, [90, null])[1]; if (b) label(b, Y); }
    for (let k = 0, got = 0; k < pts.length && got < n; k++) if (label(pts[(k * 7 + off) % pts.length], INK)) got++;
    // frame
    c.strokeStyle = c.fillStyle = INK; c.globalAlpha = .5; corners(c, 1, 1, W - 2, H - 2, 16); c.globalAlpha = .65;
    c.fillText(`${SKILLS.length} skills tracked`, 16, 26); c.textAlign = "right"; c.fillText("drag to turn", W - 16, H - 16); c.textAlign = "left"; c.globalAlpha = 1;
  }, null, p => { mouse = p; });
}

export function mountMap(box, onSelect) {
  const canvas = document.createElement("canvas"); canvas.setAttribute("aria-label", "3D map of the 30 skills and how they link. The full list is below."); box.append(canvas);
  const cam = { yaw: .4, pitch: .22, spin: .1 }, nodes = [], by = {}, links = [];
  const add = (id, o) => nodes.push(by[id] = { id, v: [0, 0, 0], p: [0, 0, 0].map(() => (rnd() - .5) * 500), deg: 0, ...o });
  PACKS.forEach(p => add("pack:" + p.id, { hub: true, label: p.label }));
  SKILLS.forEach(s => add(s.name, { s, label: s.name }));
  const join = (a, b, soft) => { if (!links.some(l => (l.a === a && l.b === b) || (l.a === b && l.b === a))) { links.push({ a, b, soft }); a.deg++; b.deg++; } };
  SKILLS.forEach(s => { join(by[s.name], by["pack:" + s.pack], true); s.links.forEach(l => join(by[s.name], by[l], l === "creator-profile")); });
  for (let it = 0; it < 420; it++) { // settle once, up front
    const al = 1 - it / 420;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) { const a = nodes[i], b = nodes[j], d = a.p.map((x, k) => b.p[k] - x), r = Math.hypot(...d) || 1, f = 5200 / (r * r) * al; for (let k = 0; k < 3; k++) { a.v[k] -= d[k] / r * f; b.v[k] += d[k] / r * f; } }
    for (const { a, b, soft } of links) { const d = a.p.map((x, k) => b.p[k] - x), r = Math.hypot(...d) || 1, f = (r - (soft ? 150 : 120)) / r * .018 * al; for (let k = 0; k < 3; k++) { a.v[k] += d[k] * f; b.v[k] -= d[k] * f; } }
    for (const n of nodes) for (let k = 0; k < 3; k++) { n.v[k] = (n.v[k] - n.p[k] * (n.deg < 4 ? .016 : .006) * al) * .8; n.p[k] += n.v[k]; }
  }
  const rad = Math.max(...nodes.map(n => Math.hypot(...n.p)));
  let sel = null, hov = null;
  const near = n => new Set(links.flatMap(l => l.a === n ? [l.b] : l.b === n ? [l.a] : []));
  const pick = p => nodes.reduce((a, n) => { const d = Math.hypot(n.x - p[0], n.y - p[1]); return d < a[0] ? [d, n] : a; }, [22, null])[1];
  const redraw = stage(canvas, cam, (c, W, H) => {
    const wide = W > 900, S = Math.min(W * (wide ? .36 : .47), H * .47) / rad, ox = W / 2 + (wide ? W * .07 : 0), oy = H / 2;
    for (const n of nodes) { const [x, y, z] = turn(cam, n.p), p = 1000 / (1000 + z); n.x = ox + x * S * p; n.y = oy + y * S * p; n.z = z / rad; }
    c.clearRect(0, 0, W, H); c.lineWidth = 1;
    const f = sel || hov, nb = f && near(f), lit = n => !f || n === f || nb.has(n), depth = n => Math.max(.35, .85 - n.z * .45);
    for (const l of links) { const on = f && (l.a === f || l.b === f); c.strokeStyle = on ? Y : INK; c.globalAlpha = on ? .9 : f ? .05 : l.soft ? .13 : .34; c.beginPath(); c.moveTo(l.a.x, l.a.y); c.lineTo(l.b.x, l.b.y); c.stroke(); }
    const placed = [], order = [...nodes].sort((a, b) => (b === f) - (a === f) || !!b.hub - !!a.hub || a.z - b.z);
    for (const n of [...nodes].sort((a, b) => b.z - a.z)) {
      c.globalAlpha = lit(n) ? depth(n) : .14; const r = n.hub ? 6.5 : 3 + Math.min(n.deg, 12) * .28;
      if (n.hub) { c.fillStyle = Y; c.fillRect(n.x - r, n.y - r, r * 2, r * 2); c.strokeStyle = Y; corners(c, n.x - r - 6, n.y - r - 6, r * 2 + 12, r * 2 + 12, 5); }
      else { c.beginPath(); c.arc(n.x, n.y, r, 0, TAU); c.fillStyle = n === f ? Y : INK; c.fill(); }
    }
    for (const n of order) { // labels never overlap; the nearest win
      if (f && !lit(n)) continue; c.font = `${n.hub ? "500 14px" : "400 12px"} ${MONO}`; const w = c.measureText(n.label).width; let x = n.x + 16; if (x + w > W - 6) x = n.x - 16 - w;
      const b = [x - 2, n.y - 9, w + 4, 18]; if (x < 4 || placed.some(q => b[0] < q[0] + q[2] && q[0] < b[0] + b[2] && b[1] < q[1] + q[3] && q[1] < b[1] + b[3])) continue;
      placed.push(b); c.globalAlpha = n.hub || f ? 1 : depth(n); c.fillStyle = n.hub || n === f ? Y : INK; c.textBaseline = "middle"; c.fillText(n.label, x, n.y);
    }
    if (sel) { c.strokeStyle = Y; c.globalAlpha = 1; c.lineWidth = 1.5; corners(c, sel.x - 15, sel.y - 15, 30, 30, 8); }
    c.globalAlpha = .6; c.fillStyle = INK; c.font = `400 11px ${MONO}`; c.textBaseline = "alphabetic"; c.fillText(`${SKILLS.length} skills, ${links.length} links`, 16, H - 16); c.globalAlpha = 1;
  }, p => { sel = pick(p); onSelect(sel); redraw(); }, p => { hov = p && pick(p); canvas.style.cursor = hov ? "pointer" : "grab"; if (still) redraw(); });
  return { select(id) { sel = by[id] || null; onSelect(sel); redraw(); }, cam };
}
