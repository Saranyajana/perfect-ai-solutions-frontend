/* ==========================================================================
   PERFECT AI SOLUTIONS — cinematic page intros
   --------------------------------------------------------------------------
   One shared engine, one scene per page. Load it once in <head>:
       <script src="intro.js"></script>

   • Logo        : images/perfect-ai-solutions-logo.png, shown untouched on a
                   light plate (the artwork has a white background and black
                   "SOLUTIONS" text, so it is never recoloured, cropped or
                   redrawn).
   • Scene       : chosen from the page file name — see SCENES below.
   • Behaviour   : plays once per page per browser session, ~3.6 s, skippable
                   (click, tap, Esc, Enter, Space or the Skip button), never
                   delays page scripts/content, and degrades to a short fade
                   when the visitor prefers reduced motion.
   • Test hooks  : ?intro=1  replays it even if already shown
                   ?nointro  disables it for that visit
                   ?introT=1.8  freezes the scene at 1.8 s (design review)
   ========================================================================== */
(() => {
  "use strict";

  const LOGO = "images/perfect-ai-solutions-logo.png";
  const LOGO_ALT = "PERFECT AI SOLUTIONS — Innovate • Automate • Grow";

  /* page file name -> scene id + accent */
  const SCENES = {
    index: ["lattice", "#5b8def"],
    about: ["constellation", "#ffb86b"],
    services: ["orbit", "#8fb4ff"],
    "web-development": ["panes", "#5b8def"],
    "software-development": ["code", "#f2b04a"],
    "ai-automation": ["neural", "#7fd8ff"],
    "digital-marketing": ["growth", "#ffb066"],
    "ui-ux-design": ["pen", "#ff7aa8"],
    civil: ["blueprint", "#f2b04a"],
    portfolio: ["gallery", "#e8c27a"],
    "project-details": ["spotlight", "#8fb4ff"],
  };

  const params = new URLSearchParams(location.search);
  if (params.has("nointro")) return;

  const key =
    (location.pathname.split("/").pop() || "index")
      .replace(/\.html?$/i, "")
      .toLowerCase() || "index";
  // Show the branded intro only on the actual website entry page.
  // Internal pages must open directly without replaying the logo animation.
  if (key !== "index") return;
  const entry = SCENES[key];
  if (!entry) return;
  const [sceneId, accent] = entry;

  const frozenT = params.has("introT") ? parseFloat(params.get("introT")) : null;
  const storeKey = "pas-intro:" + key;
  try {
    if (!params.has("intro") && frozenT === null && sessionStorage.getItem(storeKey)) return;
    sessionStorage.setItem(storeKey, "1");
  } catch (e) {
    /* storage blocked: just play it */
  }

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOTAL = reduce ? 1.1 : 3.7; // seconds until removal
  const FADE_AT = reduce ? 0.6 : 3.05; // seconds when fade-out starts

  /* ------------------------------ styles --------------------------------- */
  const css = `
  .pas-intro{position:fixed;inset:0;z-index:2147483000;overflow:hidden;display:grid;place-items:center;
    background:#040813;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
    transition:opacity .6s ease,visibility .6s;--acc:#5b8def;--d:1.05s}
  .pas-intro.pas-out{opacity:0;visibility:hidden}
  .pas-intro canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
  .pas-stage{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:20px;pointer-events:none}
  .pas-plate{position:relative;width:min(80vw,640px);padding:clamp(12px,2.4vw,24px) clamp(14px,2.8vw,30px);
    background:#fbfdff;border-radius:clamp(14px,2.2vw,24px);overflow:hidden;
    box-shadow:0 0 0 1px rgba(255,255,255,.55),0 24px 70px rgba(0,0,0,.55),0 0 90px -10px var(--acc);
    opacity:0;animation-duration:1s;animation-timing-function:cubic-bezier(.16,1,.3,1);animation-delay:var(--d);animation-fill-mode:forwards}
  .pas-plate img{display:block;width:100%;height:auto}
  .pas-plate::after{content:"";position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(105deg,transparent 35%,rgba(91,141,239,.28) 50%,transparent 65%);
    transform:translateX(-120%);animation:pas-sweep 1.1s ease calc(var(--d) + .75s) forwards}
  .pas-rule{display:block;height:2px;width:min(52vw,320px);background:linear-gradient(90deg,transparent,var(--acc),transparent);
    transform:scaleX(0);animation:pas-rule .9s ease calc(var(--d) + .7s) forwards}
  .pas-skip{position:absolute;z-index:3;right:clamp(14px,3vw,32px);top:clamp(14px,3vw,28px);
    appearance:none;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:#dbe7ff;
    font:600 12px/1 inherit;letter-spacing:.14em;text-transform:uppercase;padding:10px 16px;border-radius:999px;cursor:pointer;
    backdrop-filter:blur(6px);opacity:0;animation:pas-fadein .4s ease .6s forwards}
  .pas-skip:hover,.pas-skip:focus-visible{background:rgba(255,255,255,.18);outline:none;border-color:#fff}
  /* logo reveal styles — one per scene family */
  .pas-r-iris .pas-plate{animation-name:pas-iris}
  .pas-r-wipe .pas-plate{animation-name:pas-wipe}
  .pas-r-wipev .pas-plate{animation-name:pas-wipev}
  .pas-r-rise .pas-plate{animation-name:pas-rise}
  .pas-r-zoom .pas-plate{animation-name:pas-zoom}
  .pas-r-split .pas-plate{animation-name:pas-split}
  @keyframes pas-iris{from{opacity:1;clip-path:circle(0% at 50% 50%)}to{opacity:1;clip-path:circle(75% at 50% 50%)}}
  @keyframes pas-wipe{from{opacity:1;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(0 0 0 0)}}
  @keyframes pas-wipev{from{opacity:1;clip-path:inset(0 0 100% 0)}to{opacity:1;clip-path:inset(0 0 0 0)}}
  @keyframes pas-split{from{opacity:1;clip-path:inset(0 50% 0 50%)}to{opacity:1;clip-path:inset(0 0 0 0)}}
  @keyframes pas-rise{from{opacity:0;transform:translateY(28px) scale(.97);filter:blur(10px)}to{opacity:1;transform:none;filter:blur(0)}}
  @keyframes pas-zoom{from{opacity:0;transform:scale(.82);filter:blur(12px)}to{opacity:1;transform:none;filter:blur(0)}}
  @keyframes pas-sweep{to{transform:translateX(120%)}}
  @keyframes pas-rule{to{transform:scaleX(1)}}
  @keyframes pas-fadein{to{opacity:1}}
  .pas-frozen .pas-rule{animation:none;transform:scaleX(var(--rule,0))}
  .pas-frozen .pas-plate::after,.pas-frozen .pas-skip{animation:none}
  @media (prefers-reduced-motion:reduce){
    .pas-plate{animation:pas-fadein .35s ease .05s forwards!important}
    .pas-plate::after,.pas-rule{display:none}
  }`;

  /* ------------------------------ helpers -------------------------------- */
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => 1 - Math.pow(1 - clamp01(x), 3);
  const eio = (x) => { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const seg = (t, a, b) => clamp01((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const rrect = (g, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (g, x, y, r, col, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ln = (g, x1, y1, x2, y2, col, w, a) => { g.strokeStyle = rgba(col, a); g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  const dot = (g, x, y, r, col, a) => { g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const backdrop = (g, W, H, c1, c2, gl, glA, gx = 0.5, gy = 0.5) => {
    const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, c1); lg.addColorStop(1, c2); g.fillStyle = lg; g.fillRect(0, 0, W, H);
    glow(g, W * gx, H * gy, Math.max(W, H) * 0.62, gl, glA);
  };
  const vignette = (g, W, H) => { const v = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(2,4,12,.6)"); g.fillStyle = v; g.fillRect(0, 0, W, H); };
  const twinkle = (g, W, H, t, n, seed) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, ph = r() * 6; dot(g, x, y, 0.5 + r() * 1.2, "#e3edff", 0.25 + 0.35 * Math.sin(t * 2 + ph) ** 2); } };

  /* ------------------------------- scenes -------------------------------- */
  // Each scene: draw(g, t, W, H, u) — t in seconds, u = responsive unit scale.
  const SC = {};
  const REVEAL = { lattice: ["iris", 1.15], panes: ["wipe", 1.2], code: ["rise", 1.45], neural: ["zoom", 1.35], growth: ["rise", 1.5], pen: ["wipe", 1.35], blueprint: ["wipev", 1.35], gallery: ["split", 1.2], orbit: ["iris", 1.35], constellation: ["rise", 1.3], spotlight: ["zoom", 0.9] };

  /* HOME — the logo's woven lattice draws itself outward */
  SC.lattice = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0a1a44", "#040813", "#2f66e0", 0.38);
    twinkle(g, W, H, t, 70, 3);
    const cx = W / 2, cy = H / 2;
    for (let i = 0; i < 3; i++) { g.strokeStyle = rgba("#8fb4ff", 0.2 - i * 0.05); g.lineWidth = 1.3; g.beginPath(); g.arc(cx, cy, (250 + i * 100) * u * ease(seg(t, 0.1 + i * 0.15, 1.3 + i * 0.15)), 0, 7); g.stroke(); }
    const arms = (rot, scale, alpha, delay) => {
      for (let k = 0; k < 4; k++) {
        g.save(); g.translate(cx, cy); g.rotate(rot + k * Math.PI / 2 + (1 - ease(seg(t, 0, 2))) * 0.5); g.scale(scale * u, scale * u); g.lineCap = "round";
        for (let i = 0; i < 5; i++) {
          const p = ease(seg(t, delay + i * 0.07 + k * 0.04, delay + 0.9 + i * 0.07 + k * 0.04));
          const off = -170 + i * 58, start = 150 + (i % 2) * 26, len = (200 + (2 - Math.abs(2 - i)) * 90) * p;
          if (p <= 0) continue;
          const gr = g.createLinearGradient(off, -start - len, off, -start); gr.addColorStop(0, rgba("#8fb4ff", 0)); gr.addColorStop(0.4, rgba("#5b8def", alpha)); gr.addColorStop(1, rgba(i % 2 ? "#2f66e0" : "#e3edff", alpha));
          g.strokeStyle = gr; g.lineWidth = i % 2 ? 15 : 9; g.beginPath(); g.moveTo(off, -start); g.lineTo(off, -start - len); g.stroke();
        }
        g.restore();
      }
    };
    arms(0, 0.78, 0.85, 0.1);
    arms(Math.PI / 4, 0.98, 0.35, 0.45);
    g.save(); g.translate(cx, cy); g.rotate(Math.PI / 4); const s = ease(seg(t, 0.5, 1.3)); rrect(g, -90 * u * s, -90 * u * s, 180 * u * s, 180 * u * s, 22 * u); g.fillStyle = rgba("#2f66e0", 0.25); g.fill(); g.strokeStyle = rgba("#e3edff", 0.7); g.lineWidth = 2.5; g.stroke(); g.restore();
    glow(g, cx, cy, 300 * u, "#e3edff", 0.16 * ease(seg(t, 0.8, 1.8)));
    vignette(g, W, H);
  };

  /* WEB DEVELOPMENT — glass browser panes assemble */
  SC.panes = (g, t, W, H, u) => {
    backdrop(g, W, H, "#071a3e", "#040813", "#2f66e0", 0.36);
    // perspective floor
    g.save(); g.beginPath(); g.rect(0, H * 0.72, W, H * 0.28); g.clip();
    for (let i = -20; i <= 20; i++) ln(g, W / 2 + i * W * 0.1, H, W / 2 + i * W * 0.012, H * 0.72, "#8fb4ff", 1, 0.12);
    for (let j = 1; j <= 8; j++) { const y = H * 0.72 + H * 0.28 * (j / 8) ** 2; ln(g, 0, y, W, y, "#8fb4ff", 1, 0.1 * (j / 8)); }
    g.restore();
    const specs = [[-300, -200, 440, 280, -0.07, 0.05, -1, -0.5], [270, -180, 400, 260, 0.06, 0.2, 1, -0.7], [-270, 190, 380, 240, 0.05, 0.35, -1, 0.6], [300, 200, 420, 270, -0.05, 0.5, 1, 0.7]];
    specs.forEach(([x, y, w, h, rot, d, fx, fy], i) => {
      const p = ease(seg(t, d, d + 0.95)); if (p <= 0) return;
      const px = lerp(fx * W * 0.8, x * u, p), py = lerp(fy * H * 0.8, y * u, p);
      g.save(); g.translate(W / 2 + px, H / 2 + py); g.rotate(rot * p); g.scale(u * 0.82, u * 0.82); g.globalAlpha = p;
      rrect(g, -w / 2, -h / 2, w, h, 16); const gr = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, rgba("#8fb4ff", 0.28)); gr.addColorStop(1, rgba("#2f66e0", 0.12)); g.fillStyle = gr; g.fill(); g.strokeStyle = rgba("#8fb4ff", 0.6); g.lineWidth = 1.8; g.stroke();
      ["#e3edff", "#8fb4ff", "#2f66e0"].forEach((c, k) => dot(g, -w / 2 + 24 + k * 18, -h / 2 + 24, 5, c, 0.85));
      g.fillStyle = rgba("#e3edff", 0.14); rrect(g, -w / 2 + 100, -h / 2 + 14, w - 130, 20, 10); g.fill();
      g.fillStyle = rgba("#8fb4ff", 0.55); rrect(g, -w / 2 + 28, -h / 2 + 64, w * 0.4, 16, 6); g.fill();
      g.fillStyle = rgba("#e3edff", 0.2); for (let k = 0; k < 3; k++) { rrect(g, -w / 2 + 28, -h / 2 + 96 + k * 20, w * (0.58 - k * 0.1), 8, 4); g.fill(); }
      g.fillStyle = rgba("#2f66e0", 0.85); rrect(g, -w / 2 + 28, h / 2 - 90, 100, 32, 16); g.fill();
      for (let k = 0; k < 3; k++) { g.fillStyle = rgba("#8fb4ff", 0.25); rrect(g, -w / 2 + 28 + k * ((w - 60) / 3), h / 2 - 46, (w - 60) / 3 - 8, 30, 8); g.fill(); }
      g.restore();
    });
    // scan beam
    const sx = lerp(-W * 0.1, W * 1.1, eio(seg(t, 1.0, 2.1)));
    const bg = g.createLinearGradient(sx - 120, 0, sx + 20, 0); bg.addColorStop(0, "rgba(143,180,255,0)"); bg.addColorStop(1, "rgba(227,237,255,.28)"); g.fillStyle = bg; g.fillRect(sx - 120, 0, 140, H); ln(g, sx + 20, 0, sx + 20, H, "#e3edff", 1.5, 0.5);
    vignette(g, W, H);
  };

  /* SOFTWARE — code streams, then the build completes */
  SC.code = (g, t, W, H, u) => {
    backdrop(g, W, H, "#08122a", "#030610", "#2347b8", 0.32, 0.5, 0.4);
    const colW = 44 * u, n = Math.ceil(W / colW), cols = ["#8fb4ff", "#e3edff", "#f2b04a", "#5b8def", "#8ee0c0"];
    const fade = 1 - 0.78 * ease(seg(t, 1.35, 2.3));
    for (let c = 0; c < n; c++) {
      const r = rng(c * 13 + 5), sp = (40 + r() * 90) * u, x = c * colW + colW / 2, hOff = r() * 600;
      const dist = Math.abs(x - W / 2) / (W / 2);
      for (let k = 0; k < 14; k++) {
        const len = (14 + r() * 40) * u, gap = 26 * u;
        let y = ((k * gap * 1.7 + t * sp * (1 - 0.8 * seg(t, 1.5, 2.4)) + hOff) % (H + 200)) - 100;
        const a = (0.15 + r() * 0.45) * fade * (0.55 + dist * 0.6);
        g.fillStyle = rgba(cols[(c + k) % cols.length], Math.min(0.9, a)); rrect(g, x - len / 2, y, len, 6 * u + 1, 3); g.fill();
      }
    }
    // build bar
    const bw = Math.min(W * 0.62, 640), bx = (W - bw) / 2, by = H * 0.5 + 150 * u + 70;
    const p = eio(seg(t, 0.9, 2.2)), a = ease(seg(t, 2.1, 2.5));
    if (t > 0.8) {
      g.globalAlpha = 1 - ease(seg(t, 2.4, 2.9)) * 0.7;
      ln(g, bx, by, bx + bw, by, "#8fb4ff", 3, 0.2); ln(g, bx, by, bx + bw * p, by, "#f2b04a", 4, 0.95); glow(g, bx + bw * p, by, 46, "#f2b04a", 0.6);
      g.globalAlpha = 1;
    }
    if (a > 0) { // success ring
      g.strokeStyle = rgba("#f2b04a", 0.8 * (1 - a)); g.lineWidth = 2; g.beginPath(); g.arc(bx + bw, by, 14 + a * 80, 0, 7); g.stroke();
    }
    vignette(g, W, H);
  };

  /* AI AUTOMATION — network connects and pulses into the core */
  SC.neural = (g, t, W, H, u) => {
    backdrop(g, W, H, "#06142f", "#030610", "#1f55d6", 0.36);
    twinkle(g, W, H, t, 80, 11);
    const L = [3, 5, 6, 5, 3], pts = [], r = rng(8);
    L.forEach((n, li) => { const arr = []; const x = W * (0.1 + li * 0.2); for (let i = 0; i < n; i++) arr.push([x + (r() - 0.5) * 30 * u, H / 2 + (i - (n - 1) / 2) * 96 * u + (r() - 0.5) * 22]); pts.push(arr); });
    let idx = 0;
    for (let l = 0; l < pts.length - 1; l++) for (const a of pts[l]) for (const b of pts[l + 1]) { idx++; if (rng(idx * 7)() < 0.7) { const p = ease(seg(t, 0.2 + l * 0.18, 1.1 + l * 0.18)); if (p > 0) ln(g, a[0], a[1], lerp(a[0], b[0], p), lerp(a[1], b[1], p), "#8fb4ff", 1.1, 0.2); } }
    pts.forEach((arr, li) => arr.forEach(([x, y], i) => { const p = ease(seg(t, 0.1 + li * 0.15 + i * 0.03, 0.7 + li * 0.15)); if (p <= 0) return; dot(g, x, y, 12 * u * p, "#5b8def", 0.3); dot(g, x, y, 5.5 * u * p + 1, "#e3edff", 0.95); }));
    // pulses travel L -> R along paths
    for (let k = 0; k < 6; k++) {
      const ph = seg(t, 0.8 + k * 0.1, 1.9 + k * 0.05); if (ph <= 0 || ph >= 1) continue;
      const f = ph * (L.length - 1), li = Math.min(L.length - 2, Math.floor(f)), q = f - li;
      const a = pts[li][(k * 2) % L[li]], b = pts[li + 1][(k * 3) % L[li + 1]];
      const x = lerp(a[0], b[0], q), y = lerp(a[1], b[1], q); glow(g, x, y, 34 * u, "#9fe4ff", 0.9); dot(g, x, y, 3.5, "#fff", 1);
    }
    const ring = ease(seg(t, 1.2, 2.0)); g.strokeStyle = rgba("#9fe4ff", 0.5 * (1 - ring)); g.lineWidth = 2; g.beginPath(); g.arc(W / 2, H / 2, ring * Math.max(W, H) * 0.5, 0, 7); g.stroke();
    glow(g, W / 2, H / 2, 260 * u, "#bfe8ff", 0.3 * ease(seg(t, 0.9, 1.6)));
    vignette(g, W, H);
  };

  /* DIGITAL MARKETING — growth bars climb, trend line shoots up */
  SC.growth = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0a1740", "#040813", "#2a58d4", 0.34, 0.5, 0.55);
    glow(g, W * 0.82, H * 0.22, 380 * u, "#ff8a5b", 0.18);
    const n = 9, base = H * 0.5 + 250 * u, bw = Math.min(70 * u, W / 16), gap = (Math.min(W * 0.86, 1100) - n * bw) / (n - 1), x0 = (W - (n * bw + (n - 1) * gap)) / 2;
    const heights = [70, 120, 100, 190, 230, 210, 320, 410, 500].map((h) => h * u * 0.8), tops = [];
    ln(g, x0 - 20, base, W - x0 + 20, base, "#8fb4ff", 1.5, 0.35);
    heights.forEach((h, i) => {
      const p = ease(seg(t, 0.15 + i * 0.1, 0.9 + i * 0.1)), x = x0 + i * (bw + gap), hh = h * p;
      const gr = g.createLinearGradient(0, base - hh, 0, base); gr.addColorStop(0, rgba(i > 5 ? "#ffb066" : "#8fb4ff", 0.95)); gr.addColorStop(1, rgba("#2f66e0", 0.3));
      g.fillStyle = gr; rrect(g, x, base - hh, bw, hh, 8 * u); g.fill();
      g.fillStyle = rgba("#2f66e0", 0.1); g.fillRect(x, base + 4, bw, hh * 0.22); // reflection hint
      tops.push([x + bw / 2, base - h - 30 * u - i * 6 * u]);
    });
    const p = eio(seg(t, 0.7, 1.9)), total = tops.length - 1, f = p * total;
    g.save(); g.strokeStyle = rgba("#ffd29a", 0.95); g.lineWidth = 4 * u + 1; g.lineJoin = "round"; g.shadowColor = "#ff9a54"; g.shadowBlur = 22; g.beginPath(); g.moveTo(...tops[0]);
    let last = tops[0];
    for (let i = 1; i <= total; i++) { const q = clamp01(f - (i - 1)); if (q <= 0) break; last = [lerp(tops[i - 1][0], tops[i][0], q), lerp(tops[i - 1][1], tops[i][1], q)]; g.lineTo(...last); }
    g.stroke(); g.restore();
    if (p > 0) { dot(g, last[0], last[1], 7, "#fff", 1); glow(g, last[0], last[1], 60 * u, "#ffb066", 0.6); }
    const ring = seg(t, 1.9, 2.6); if (ring > 0 && ring < 1) { g.strokeStyle = rgba("#ffb066", 0.6 * (1 - ring)); g.lineWidth = 2; g.beginPath(); g.arc(tops[total][0], tops[total][1], 20 + ring * 140, 0, 7); g.stroke(); }
    vignette(g, W, H);
  };

  /* UI/UX — a pen-tool curve is drawn with handles and swatches */
  SC.pen = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0b1238", "#050813", "#3a4fd6", 0.3);
    glow(g, W * 0.75, H * 0.8, 420 * u, "#ff6b9d", 0.14);
    for (let x = 0; x < W; x += 44) for (let y = 0; y < H; y += 44) dot(g, x, y, 1.2, "#8fb4ff", 0.11);
    const P = [[W * 0.1, H * 0.72], [W * 0.3, H * 0.2], [W * 0.62, H * 0.95], [W * 0.9, H * 0.3]];
    const p = eio(seg(t, 0.15, 1.8)), N = 90; g.save(); g.strokeStyle = rgba("#ff9ec0", 0.95); g.lineWidth = 4 * u + 1; g.lineCap = "round"; g.shadowColor = "#ff6b9d"; g.shadowBlur = 20; g.beginPath();
    const B = (s) => { const m = 1 - s; return [m * m * m * P[0][0] + 3 * m * m * s * P[1][0] + 3 * m * s * s * P[2][0] + s * s * s * P[3][0], m * m * m * P[0][1] + 3 * m * m * s * P[1][1] + 3 * m * s * s * P[2][1] + s * s * s * P[3][1]]; };
    for (let i = 0; i <= N * p; i++) { const [x, y] = B(i / N); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
    const hp = ease(seg(t, 0.5, 1.4));
    [[0, 1], [3, 2]].forEach(([a, b]) => { if (hp <= 0) return; ln(g, P[a][0], P[a][1], lerp(P[a][0], P[b][0], hp), lerp(P[a][1], P[b][1], hp), "#8fb4ff", 1.2, 0.7); dot(g, lerp(P[a][0], P[b][0], hp), lerp(P[a][1], P[b][1], hp), 5.5, "#e3edff", 0.95); });
    [P[0], P[3]].forEach(([x, y], i) => { const s = ease(seg(t, 0.2 + i * 0.9, 0.6 + i * 0.9)); if (s <= 0) return; g.fillStyle = rgba("#e3edff", 0.2); g.strokeStyle = "#fff"; g.lineWidth = 2; g.fillRect(x - 9 * s, y - 9 * s, 18 * s, 18 * s); g.strokeRect(x - 9 * s, y - 9 * s, 18 * s, 18 * s); });
    if (p > 0 && p < 1) { const [x, y] = B(p); g.save(); g.translate(x, y); g.fillStyle = "#fff"; g.shadowColor = "#ff6b9d"; g.shadowBlur = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 26); g.lineTo(7, 20); g.lineTo(13, 32); g.lineTo(18, 30); g.lineTo(12, 18); g.lineTo(21, 17); g.closePath(); g.fill(); g.restore(); }
    ["#2f66e0", "#8fb4ff", "#ff6b9d", "#ffd29a", "#e3edff"].forEach((c, i) => { const s = ease(seg(t, 1.5 + i * 0.1, 2.0 + i * 0.1)); if (s <= 0) return; g.save(); g.shadowColor = c; g.shadowBlur = 18; dot(g, W / 2 + (i - 2) * 56 * u, H * 0.5 + 170 * u + 50, 20 * u * s, c, 0.95); g.restore(); });
    vignette(g, W, H);
  };

  /* CIVIL & INTERIOR — a blueprint traces itself */
  SC.blueprint = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0a1c3b", "#040a16", "#2f66e0", 0.28);
    const gp = ease(seg(t, 0, 0.9));
    for (let x = 0; x < W; x += 48) ln(g, x, 0, x, H * gp, "#8fb4ff", 1, x % 240 === 0 ? 0.14 : 0.06);
    for (let y = 0; y < H; y += 48) ln(g, 0, y, W * gp, y, "#8fb4ff", 1, y % 240 === 0 ? 0.14 : 0.06);
    const segs = [], push = (a, b, c) => segs.push([a, b, c]);
    const k = 0.5;
    const iso = (x, y, w, d, h, col) => { // x,y = front-bottom corner
      const T = [[x, y - h], [x + w, y - h + w * k], [x + w - d, y - h + w * k + d * k], [x - d, y - h + d * k]];
      push([x, y], [x, y - h], col); push([x + w, y + w * k], [x + w, y - h + w * k], col); push([x - d, y + d * k], [x - d, y - h + d * k], col); push([x, y], [x + w, y + w * k], col); push([x, y], [x - d, y + d * k], col);
      for (let i = 0; i < 4; i++) push(T[i], T[(i + 1) % 4], col);
      for (let f = 1; f < h / 50; f++) { push([x, y - h + f * 50], [x + w, y - h + w * k + f * 50], col); push([x, y - h + f * 50], [x - d, y - h + d * k + f * 50], col); }
    };
    const s = Math.min(u * 0.85, W / 1450), cx = W / 2, cy = H / 2 + 200 * s;
    iso(cx - 380 * s, cy, 170 * s, 120 * s, 280 * s, "#e3edff"); iso(cx - 80 * s, cy + 40 * s, 180 * s, 130 * s, 420 * s, "#e3edff"); iso(cx + 250 * s, cy, 170 * s, 120 * s, 320 * s, "#e3edff"); iso(cx + 520 * s, cy + 40 * s, 100 * s, 80 * s, 220 * s, "#f2b04a");
    // crane
    const cxx = cx + 660 * s; push([cxx, cy + 40 * s], [cxx, cy - 520 * s], "#f2b04a"); push([cxx + 26 * s, cy + 40 * s], [cxx + 26 * s, cy - 520 * s], "#f2b04a"); push([cxx + 26 * s, cy - 520 * s], [cxx - 380 * s, cy - 500 * s], "#f2b04a"); push([cxx - 200 * s, cy - 508 * s], [cxx - 200 * s, cy - 380 * s], "#f2b04a");
    // dimension line
    push([cx - 380 * s, cy - 330 * s], [cx - 80 * s, cy - 180 * s], "#f2b04a");
    const N = segs.length, prog = ease(seg(t, 0.3, 2.1)) * N;
    g.save(); g.lineCap = "round"; g.lineWidth = 1.8;
    segs.forEach(([a, b, c], i) => { const q = clamp01(prog - i); if (q <= 0) return; g.strokeStyle = rgba(c, 0.82); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(lerp(a[0], b[0], q), lerp(a[1], b[1], q)); g.stroke(); });
    g.restore();
    vignette(g, W, H);
  };

  /* PORTFOLIO — gallery frames glide in under spotlights */
  SC.gallery = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0a1534", "#030610", "#1a3d9a", 0.3, 0.5, 0.85);
    const hz = H * 0.72, gold = "#e8c27a";
    const lg = g.createLinearGradient(0, hz, 0, H); lg.addColorStop(0, "#0a1a42"); lg.addColorStop(1, "#030610"); g.fillStyle = lg; g.fillRect(0, hz, W, H - hz); ln(g, 0, hz, W, hz, "#8fb4ff", 1.5, 0.4);
    const xs = Math.min(u, W / 1300), fr = [[-570, 210, 330, "#2f66e0", "#8fb4ff", 0.1], [-330, 250, 410, "#e8c27a", "#2f66e0", 0.2], [330, 250, 410, "#8fb4ff", "#0c1d4a", 0.3], [570, 210, 330, "#e8c27a", "#8fb4ff", 0.4]];
    fr.forEach(([x, w, h, c1, c2, d], i) => {
      const p = ease(seg(t, d, d + 0.9)), fx = W / 2 + x * xs, ww = w * u * 0.85, hh = h * u * 0.85, y = lerp(-hh, hz - hh - 60 * u, p);
      // spotlight
      g.save(); g.globalCompositeOperation = "lighter"; const cg = g.createLinearGradient(0, 0, 0, hz); cg.addColorStop(0, "rgba(255,255,255,.12)"); cg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = cg; g.globalAlpha = p; g.beginPath(); g.moveTo(fx - 8, 0); g.lineTo(fx + 8, 0); g.lineTo(fx + ww * 0.7, hz); g.lineTo(fx - ww * 0.7, hz); g.fill(); g.restore();
      g.save(); g.globalAlpha = p; rrect(g, fx - ww / 2 - 9, y - 9, ww + 18, hh + 18, 6); g.fillStyle = "rgba(6,12,30,.92)"; g.fill(); g.strokeStyle = rgba(gold, 0.8); g.lineWidth = 2; g.stroke();
      const ag = g.createLinearGradient(fx - ww / 2, y, fx + ww / 2, y + hh); ag.addColorStop(0, c1); ag.addColorStop(1, c2); rrect(g, fx - ww / 2, y, ww, hh, 3); g.fillStyle = ag; g.fill(); g.clip();
      const r = rng(i * 17 + 5); for (let k = 0; k < 4; k++) { g.fillStyle = rgba(k % 2 ? "#ffffff" : "#040813", 0.14 + r() * 0.12); g.beginPath(); g.arc(fx - ww / 2 + r() * ww, y + r() * hh, (30 + r() * 80) * u, 0, 7); g.fill(); }
      g.restore();
      const rg = g.createLinearGradient(0, hz, 0, hz + 160 * u); rg.addColorStop(0, rgba(c1, 0.22 * p)); rg.addColorStop(1, rgba(c1, 0)); g.fillStyle = rg; g.fillRect(fx - ww / 2, hz + 6, ww, 160 * u);
    });
    vignette(g, W, H);
  };

  /* SERVICES — six service nodes orbit in and lock onto the hub */
  SC.orbit = (g, t, W, H, u) => {
    backdrop(g, W, H, "#08173d", "#030610", "#2b5fdc", 0.36);
    twinkle(g, W, H, t, 60, 5);
    const cx = W / 2, cy = H / 2, RX = Math.min(W * 0.4, 520), RY = Math.min(H * 0.38, 300) + (W < 600 ? 80 : 0);
    for (let i = 0; i < 4; i++) { g.strokeStyle = rgba("#8fb4ff", 0.22 - i * 0.04); g.lineWidth = 1.4; g.beginPath(); g.ellipse(cx, cy, (RX + 40 + i * 60) * ease(seg(t, 0.05 + i * 0.12, 1.1 + i * 0.12)), (RY + 30 + i * 50) * ease(seg(t, 0.05 + i * 0.12, 1.1 + i * 0.12)), 0, 0, 7); g.stroke(); }
    g.save(); g.setLineDash([3, 14]); g.strokeStyle = rgba("#e3edff", 0.45); g.lineWidth = 2; g.beginPath(); g.ellipse(cx, cy, RX * ease(seg(t, 0.1, 1)), RY * ease(seg(t, 0.1, 1)), 0, 0, 7); g.stroke(); g.restore();
    const n = 6;
    for (let i = 0; i < n; i++) {
      const p = ease(seg(t, 0.3 + i * 0.1, 1.5 + i * 0.1)), a0 = i / n * Math.PI * 2 - Math.PI / 2, a = a0 + (1 - p) * 1.6, rad = lerp(1.6, 1, p);
      const x = cx + Math.cos(a) * RX * rad, y = cy + Math.sin(a) * RY * rad, s = 40 * u + 6;
      if (p <= 0) continue;
      ln(g, cx, cy, x, y, "#8fb4ff", 1.2, 0.3 * p); glow(g, x, y, 80 * u, "#5b8def", 0.35 * p);
      g.save(); g.globalAlpha = p; rrect(g, x - s, y - s, s * 2, s * 2, 18 * u); g.fillStyle = "rgba(12,26,70,.85)"; g.fill(); g.strokeStyle = rgba("#e3edff", 0.7); g.lineWidth = 1.8; g.stroke();
      g.strokeStyle = rgba("#e3edff", 0.95); g.lineWidth = 2.4; g.lineCap = "round"; g.beginPath(); // simple glyph per node
      if (i === 0) { g.moveTo(x - 6 * u - 8, y - 8); g.lineTo(x - 16 * u - 8, y); g.lineTo(x - 6 * u - 8, y + 8); g.moveTo(x + 6 * u + 8, y - 8); g.lineTo(x + 16 * u + 8, y); g.lineTo(x + 6 * u + 8, y + 8); }
      else if (i === 1) { g.arc(x, y, 12 * u + 2, 0, 7); g.moveTo(x - 20 * u - 4, y); g.lineTo(x - 12 * u - 2, y); g.moveTo(x + 12 * u + 2, y); g.lineTo(x + 20 * u + 4, y); }
      else if (i === 2) { [-12, -4, 4, 12].forEach((o, j) => { g.moveTo(x + o * u, y + 10 * u); g.lineTo(x + o * u, y - (2 + j * 5) * u); }); }
      else if (i === 3) { g.rect(x - 16 * u, y - 11 * u, 32 * u, 22 * u); g.moveTo(x - 16 * u, y - 3 * u); g.lineTo(x + 16 * u, y - 3 * u); }
      else if (i === 4) { g.arc(x, y, 14 * u + 1, 0, 7); g.moveTo(x - 14 * u - 1, y); g.lineTo(x + 14 * u + 1, y); g.moveTo(x, y - 14 * u - 1); g.lineTo(x, y + 14 * u + 1); }
      else { g.moveTo(x - 15 * u, y + 12 * u); g.lineTo(x - 15 * u, y - 3 * u); g.lineTo(x, y - 13 * u); g.lineTo(x + 15 * u, y - 3 * u); g.lineTo(x + 15 * u, y + 12 * u); g.closePath(); }
      g.stroke(); g.restore();
    }
    const pr = seg(t, 1.4, 2.2); if (pr > 0 && pr < 1) { g.strokeStyle = rgba("#8fb4ff", 0.5 * (1 - pr)); g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 60 + pr * Math.max(W, H) * 0.45, 0, 7); g.stroke(); }
    vignette(g, W, H);
  };

  /* ABOUT — people connect into a constellation as the sun rises */
  SC.constellation = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0a1740", "#040813", "#2f66e0", 0.3, 0.5, 0.35);
    const rise = ease(seg(t, 0, 2.2)); glow(g, W / 2, H + 60 - rise * 140, Math.max(W, H) * 0.7, "#f0a53a", 0.32 * rise); glow(g, W / 2, H, Math.max(W, H) * 0.5, "#ff8a5b", 0.2 * rise);
    twinkle(g, W, H, t, 90, 4);
    const r = rng(21), pts = []; for (let i = 0; i < 44; i++) pts.push([W * 0.06 + r() * W * 0.88, H * 0.08 + r() * H * 0.74]);
    const reach = 210 * Math.max(u, 0.6);
    pts.forEach(([x, y], i) => { const p = ease(seg(t, 0.1 + (i / pts.length) * 1.0, 0.6 + (i / pts.length) * 1.0)); if (p <= 0) return; const big = i % 7 === 0; dot(g, x, y, (big ? 18 : 10) * p, big ? "#ffd29a" : "#8fb4ff", 0.22); dot(g, x, y, (big ? 6 : 3.4) * p, big ? "#fff1d8" : "#e3edff", 0.95); });
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]); if (d < reach) { const p = ease(seg(t, 0.6 + (i / pts.length) * 1.0, 1.4 + (i / pts.length) * 1.0)); if (p > 0) ln(g, pts[i][0], pts[i][1], lerp(pts[i][0], pts[j][0], p), lerp(pts[i][1], pts[j][1], p), "#8fb4ff", 1.1, 0.4 * (1 - d / reach) + 0.05); } }
    g.save(); g.fillStyle = "rgba(5,10,28,.85)"; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 20) g.lineTo(x, H * 0.9 - Math.sin(x / 260) * 26 - Math.sin(x / 90) * 8); g.lineTo(W, H); g.fill(); g.restore();
    vignette(g, W, H);
  };

  /* PROJECT DETAILS — a studio spotlight opens on a clean stage */
  SC.spotlight = (g, t, W, H, u) => {
    backdrop(g, W, H, "#0b1a40", "#030610", "#2f66e0", 0.22, 0.5, 0.3);
    const p = ease(seg(t, 0, 1.2));
    g.save(); g.globalCompositeOperation = "lighter"; const cg = g.createLinearGradient(0, 0, 0, H * 0.85); cg.addColorStop(0, "rgba(255,255,255," + 0.2 * p + ")"); cg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = cg; g.beginPath(); g.moveTo(W / 2 - 24, 0); g.lineTo(W / 2 + 24, 0); g.lineTo(W / 2 + 560 * p * u + 40, H * 0.85); g.lineTo(W / 2 - 560 * p * u - 40, H * 0.85); g.fill(); g.restore();
    glow(g, W / 2, H * 0.82, 700 * u, "#5b8def", 0.25 * p);
    g.save(); g.translate(W / 2, H * 0.78); g.scale(1, 0.16); [[420, 0.5, 0], [560, 0.3, 0.15], [740, 0.16, 0.3]].forEach(([r, a, d]) => { g.strokeStyle = rgba("#8fb4ff", a); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r * u * ease(seg(t, 0.1 + d, 1.1 + d)), 0, 7); g.stroke(); }); g.restore();
    twinkle(g, W, H, t, 70, 9);
    vignette(g, W, H);
  };

  /* ------------------------------- engine -------------------------------- */
  const draw = SC[sceneId];
  const [revealMode, revealDelay] = REVEAL[sceneId];
  const style = document.createElement("style");
  style.id = "pas-intro-css";
  style.textContent = css;

  const root = document.createElement("div");
  root.className = "pas-intro pas-r-" + revealMode;
  root.id = "pasIntro";
  root.style.setProperty("--acc", accent);
  root.style.setProperty("--d", reduce ? "0.05s" : revealDelay + "s");
  root.innerHTML =
    '<canvas></canvas>' +
    '<div class="pas-stage"><div class="pas-plate"><img src="' + LOGO + '" alt="' + LOGO_ALT + '" width="1536" height="592" decoding="async"></div><i class="pas-rule"></i></div>' +
    '<button class="pas-skip" type="button" aria-label="Skip intro animation">Skip</button>';

  const host = document.documentElement;
  (document.head || host).appendChild(style);
  host.appendChild(root);

  const canvas = root.querySelector("canvas");
  const g = canvas.getContext("2d");
  let W = 0, H = 0, u = 1, raf = 0, done = false;
  const t0 = performance.now();

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    u = Math.max(0.45, Math.min(W / 1100, H / 760, 1.25));
    if (frozenT !== null || reduce) paint(frozenT !== null ? frozenT : 2.6);
  }
  function paint(t) { g.clearRect(0, 0, W, H); try { draw(g, t, W, H, u); } catch (e) { /* never let a scene error block the page */ } }

  function finish() {
    if (done) return; done = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", size);
    document.removeEventListener("keydown", onKey, true);
    root.classList.add("pas-out");
    setTimeout(() => { root.remove(); style.remove(); }, 650);
  }
  function onKey(e) { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); finish(); } }

  function frame(now) {
    if (done) return;
    const t = (now - t0) / 1000;
    paint(t);
    if (t >= FADE_AT) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }

  size();
  window.addEventListener("resize", size);
  root.addEventListener("click", finish);
  document.addEventListener("keydown", onKey, true);
  if (frozenT !== null) {
    /* design-review mode: hold the frame, leave the overlay up */
    root.classList.add("pas-frozen");
    root.style.setProperty("--rule", String(ease(seg(frozenT, revealDelay + 0.7, revealDelay + 1.6))));
    const pl = root.querySelector(".pas-plate");
    pl.style.animationDelay = -(frozenT - revealDelay) + "s";
    pl.style.animationPlayState = "paused";
    return;
  }
  if (reduce) { paint(2.6); setTimeout(finish, FADE_AT * 1000); }
  else raf = requestAnimationFrame(frame);
  /* hard failsafe: the overlay can never outlive this */
  setTimeout(finish, TOTAL * 1000 + 1500);
})();
