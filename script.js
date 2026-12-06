const CONFIG = {
  name: "Satwik Bhople",
  roleMain: "Computer Science ", roleSub: "Student",
about: `
I'm a Computer Science student at IIIT Nagpur, passionate about technology, problem-solving, and software development.
I enjoy turning ideas into practical digital experiences through coding and web development.

I'm continuously exploring new technologies, improving my programming skills, and looking forward to building impactful solutions.
`,
  contactText: "Email is the fastest way to reach me.",
  email: "satwikbhople09@gmail.com", place: "Nagpur, India",
  github: "https://github.com/satwikbhople09-collab", linkedin: "https://www.linkedin.com/in/satwik-bhople-144238338/",
  skills: ["HTML", "CSS", "JavaScript", "C", "C++", "Git", "GitHub", "VS Code" , "Data Analysis"],
  services: [
    ["Website development", "Fast, responsive websites built with plain HTML, CSS and JavaScript."],
    ["Frontend UI", "Clean layouts, readable type and small animations that help people use the page."],
    ["Data dashboards", "Charts and summaries that turn a CSV file into something people can read."],
    ["Fixes and cleanup", "Bug fixes, layout repairs and tidying messy code."],
  ],
  projects: [
    { title: "Project", accent: "MERITX", text: "MeritX is a logistics platform designed to reduce empty truck return trips through smart capacity matching. It connects transporters with available loads, improving truck utilization and transportation efficiency.",
      img: "Meritx.p1.jpg", live: "https://meritxweb.netlify.app/", code: "https://github.com/satwikbhople09-collab/First_Web" },
    //{ title: "Data", accent: "dashboard", text: "Upload a CSV and see totals and charts in the browser.",
    //  img: "", live: "#", code: "https://github.com/satwikbhople09-collab/data-dashboard" },
  ],
};
// Put a photo named me.jpg in this folder (plain dark background works best).
// ==================================

document.documentElement.classList.add("js");
const $ = id => document.getElementById(id);
const C = CONFIG;
document.title = C.name + " | Portfolio";
$("brand").textContent = C.name;
$("foot-name").textContent = C.name;
$("year").textContent = new Date().getFullYear();
$("role-main").textContent = C.roleMain;
$("role-sub").textContent = C.roleSub;
$("about-text").textContent = C.about;
$("contact-text").textContent = C.contactText;
$("mail-btn").href = "mailto:" + C.email;

$("links").innerHTML = ["Home", "About", "Service", "Project", "Play", "Contact"]
  .map(n => `<a href="#${n.toLowerCase()}">${n}</a>`).join("");

const dup = C.skills.concat(C.skills);
$("skills").innerHTML = dup.map(s => `<span>${s}</span>`).join("");

$("service-list").innerHTML = C.services.map((s, i) => `
  <li tabindex="0"><div class="row"><b>0${i + 1}</b><span>${s[0]}</span><em>&#8599;</em></div>
  <p class="desc">${s[1]}</p></li>`).join("");
document.querySelectorAll("#service-list li").forEach(li => {
  const t = () => li.classList.toggle("open");
  li.addEventListener("click", t);
  li.addEventListener("keydown", e => { if (e.key === "Enter") t(); });
});

$("project-list").innerHTML = C.projects.map((p, i) => `
  <article class="project">
    <div class="shot">${p.img ? `<img src="${p.img}" alt="${p.title} ${p.accent} screenshot">` : `<span>${p.accent}</span>`}</div>
    <div><small>0${i + 1}</small><h3>${p.title} <i>${p.accent}</i></h3><p>${p.text}</p>
      <a class="pill" href="${p.live}" target="_blank" rel="noopener">Live demo</a>
      <a class="pill ghost" href="${p.code}" target="_blank" rel="noopener">GitHub</a></div>
  </article>`).join("");

$("contact-card").innerHTML = `
  <p><small>Email</small>${C.email}</p><p><small>Based in</small>${C.place}</p>
  <p><small>Elsewhere</small><a href="${C.github}" target="_blank" rel="noopener">GitHub</a> &nbsp;
  <a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn</a></p>`;

// Intro: letters rise, then the screen fades away
$("intro-name").innerHTML = C.name.split(" ")[0].toUpperCase().split("")
  .map((ch, i) => `<span style="animation-delay:${i * 0.1}s">${ch}</span>`).join("");
const INTRO_MS = 1000 + C.name.split(" ")[0].length * 100 + 700;
setTimeout(() => $("intro").classList.add("done"), INTRO_MS);

// Active nav link
const navLinks = [...document.querySelectorAll("#links a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { threshold: 0.5 });
document.querySelectorAll("section").forEach(s => spy.observe(s));

// Drifting stars: three depth layers that flow across the screen all the time
(() => {
  const c = $("dust"), g = c.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let w, h, p = [], t = 0, last = performance.now();
  function size() {
    w = c.width = innerWidth; h = c.height = innerHeight;
    p = Array.from({ length: Math.min(260, Math.round(w / 5)) }, () => {
      const d = Math.random();                                  // 0 = far and slow, 1 = near and fast
      return { x: Math.random() * w, y: Math.random() * h, d, r: .5 + d * 1.6, v: .15 + d * d * 1.1, ph: Math.random() * 6.28 };
    });
  }
  function tick(now) {
    const dt = Math.min(3, (now - last) / 16.7 || 1); last = now; t += .016 * dt;
    g.clearRect(0, 0, w, h);
    for (const s of p) {
      s.x += s.v * dt;
      if (s.x > w + 20) { s.x = -20; s.y = Math.random() * h; }   // leaves on the right, re-enters on the left
      const y = ((s.y - scrollY * s.d * .25) % h + h) % h + Math.sin(t * .8 + s.ph) * 6 * s.d;
      g.globalAlpha = (.25 + .6 * s.d) * (.6 + .4 * Math.sin(t * 2 + s.ph));   // twinkle
      g.fillStyle = s.d > .8 ? "#ffffff" : "#a9bbe0";
      g.fillRect(s.x, y, s.r, s.r);
      if (s.d > .6) { g.globalAlpha *= .35; g.fillRect(s.x - s.v * 6, y, s.v * 6, s.r * .8); }   // short trail on fast stars
    }
    g.globalAlpha = 1;
    if (!still) requestAnimationFrame(tick);
  }
  size(); requestAnimationFrame(tick); addEventListener("resize", size);
})();

// Photo mosaic: me.jpg becomes thousands of squares that fly in, then swirl away from your cursor
(() => {
  const cv = $("face"), g = cv.getContext("2d"), hero = $("home");
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const cols = 130, s = 8, B = 16;      // cols = sharpness (higher = clearer), s = square size
  let cw, ch, n, hx, hy, x, y, vx, vy, k, z, groups, base;
  let mx = -9999, my = -9999, on = false, running = false, started = false, idle = 0, t0 = 0;

  function build(src) {
    const rows = Math.round(cols * src.height / src.width);
    cw = cv.width = cols * s; ch = cv.height = rows * s;
    base = document.createElement("canvas"); base.width = cw; base.height = ch;
    base.getContext("2d").drawImage(src, 0, 0, cw, ch);          // faint real photo under the squares
    const t = document.createElement("canvas"); t.width = cols; t.height = rows;
    const tg = t.getContext("2d"); tg.imageSmoothingQuality = "high"; tg.drawImage(src, 0, 0, cols, rows);
    const d = tg.getImageData(0, 0, cols, rows).data, list = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const p = (j * cols + i) * 4;
      let l = (d[p] * .3 + d[p + 1] * .59 + d[p + 2] * .11) / 255;
      if (l < .06) continue;
      list.push([i * s + s / 2, j * s + s / 2, Math.min(1, (l - .04) * 1.2)]);
    }
    n = list.length;
    hx = new Float32Array(n); hy = new Float32Array(n); x = new Float32Array(n); y = new Float32Array(n);
    vx = new Float32Array(n); vy = new Float32Array(n); k = new Float32Array(n); z = new Float32Array(n);
    groups = Array.from({ length: B }, () => []);
    list.forEach(([a, b, l], i) => {
      hx[i] = a; hy[i] = b; z[i] = s * (.2 + .75 * l); k[i] = .035 + Math.random() * .05;
      x[i] = still ? a : Math.random() * cw; y[i] = still ? b : Math.random() * ch;
      groups[Math.min(B - 1, Math.floor(l * B))].push(i);
    });
  }

  function frame() {
    const now = performance.now(), fp = still ? 1 : Math.min(1, (now - t0) / 3600), m = (1 - fp) * (1 - fp);
    const ramp = .3 + .7 * fp, R = cw * .15, R2 = R * R, mid = cw / 2, midY = ch / 2; let moving = false;
    for (let i = 0; i < n; i++) {
      if (m > .01) {                                               // forming: stars spiral in around the centre
        const rx = x[i] - mid, ry = y[i] - midY, rd = Math.sqrt(rx * rx + ry * ry) || 1;
        vx[i] += -ry / rd * .5 * m; vy[i] += rx / rd * .5 * m;
      }
      const dx = x[i] - mx, dy = y[i] - my, d2 = dx * dx + dy * dy;
      if (d2 < R2) {                                               // swirl + push around the cursor
        const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 1.6;
        vx[i] += (-dy / d * 1.1 + dx / d * .7) * f;
        vy[i] += (dx / d * 1.1 + dy / d * .7) * f;
      }
      vx[i] = (vx[i] + (hx[i] - x[i]) * k[i] * ramp) * .86;        // spring back home
      vy[i] = (vy[i] + (hy[i] - y[i]) * k[i] * ramp) * .86;
      x[i] += vx[i]; y[i] += vy[i];
      if (Math.abs(vx[i]) + Math.abs(vy[i]) > .04) moving = true;
    }
    g.clearRect(0, 0, cw, ch);
    g.globalAlpha = .3 * Math.max(0, Math.min(1, (now - t0 - 1800) / 1800)); g.drawImage(base, 0, 0);
    for (let b = 0; b < B; b++) {
      const L = 25 + (b + .5) / B * 60;
      g.fillStyle = `hsl(215 ${65 - 45 * m}% ${L + (96 - L) * m}%)`;   // white stars first, then blue squares
      g.globalAlpha = 1 - .5 * m * Math.random();                       // twinkle while forming
      for (const i of groups[b]) {
        const ex = hx[i] - x[i], ey = hy[i] - y[i], a = 1 - Math.min(1, Math.sqrt(ex * ex + ey * ey) / (cw * .3));
        const sz = 1.4 + (z[i] - 1.4) * a * a;                          // tiny dots far away, full squares at home
        g.fillRect(x[i] - sz / 2, y[i] - sz / 2, sz, sz);
      }
    }
    g.globalAlpha = 1;
    idle = moving ? 0 : idle + 1;
    if (on && idle < 30) requestAnimationFrame(frame); else running = false;
  }
  function wake() { idle = 0; if (!running && on && started) { running = true; requestAnimationFrame(frame); } }

  hero.addEventListener("pointermove", e => {
    const r = cv.getBoundingClientRect(), sc = Math.min(r.width / cw, r.height / ch);
    mx = (e.clientX - r.left - (r.width - cw * sc) / 2) / sc;
    my = (e.clientY - r.top - (r.height - ch * sc) / 2) / sc;
    if (!still) {                                                  // whole photo drifts slightly with the mouse
      cv.style.setProperty("--px", (-(e.clientX / innerWidth - .5) * 28) + "px");
      cv.style.setProperty("--py", (-(e.clientY / innerHeight - .5) * 16) + "px");
    }
    wake();
  });
  hero.addEventListener("pointerleave", () => {
    mx = my = -9999; cv.style.setProperty("--px", "0px"); cv.style.setProperty("--py", "0px"); wake();
  });
  new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); }).observe(cv);

  function init(src) {
    try {
      build(src);
      setTimeout(() => { started = true; t0 = performance.now(); wake(); }, still ? 0 : Math.max(0, INTRO_MS - 300));
    } catch (e) {}
  }
  const img = new Image();
  img.onload = () => init(img);
  // No me.jpg yet: draw a plain demo silhouette so the hero is not empty
  img.onerror = () => {
    const d = document.createElement("canvas"); d.width = 400; d.height = 500;
    const q = d.getContext("2d");
    const sh = q.createRadialGradient(170, 500, 20, 200, 560, 260);
    sh.addColorStop(0, "#fff"); sh.addColorStop(1, "#222");
    q.fillStyle = sh; q.beginPath(); q.ellipse(200, 540, 190, 170, 0, 0, 7); q.fill();
    q.fillStyle = "#777"; q.fillRect(165, 280, 70, 80);
    const hd = q.createRadialGradient(165, 150, 10, 200, 190, 120);
    hd.addColorStop(0, "#fff"); hd.addColorStop(1, "#333");
    q.fillStyle = hd; q.beginPath(); q.ellipse(200, 190, 85, 105, 0, 0, 7); q.fill();
    init(d);
  };
  img.src = "sPHT.jpg";
})();

// Breakout game with pixel-letter bricks
(() => {
  const c = $("game"), g = c.getContext("2d");
  const F = { H:"10001 10001 11111 10001 10001", E:"11111 10000 11110 10000 11111", L:"10000 10000 10000 10000 11111",
    O:"01110 10001 10001 10001 01110", W:"10001 10001 10101 11011 10001", R:"11110 10001 11110 10010 10001",
    D:"11110 10001 10001 10001 11110" };
  let W, H, cell, bricks, ball, px, on = false, last = 0;
  const reset = () => { ball = { x: W / 2, y: H * .82, vx: cell * .1, vy: -cell * .15 }; };
  function build() {
    W = c.width = Math.min(760, innerWidth - 32); H = c.height = Math.round(W * .7); cell = W / 31; px = W / 2; bricks = [];
    ["HELLO", "WORLD"].forEach((word, wi) => [...word].forEach((ch, li) => F[ch].split(" ").forEach((row, r) =>
      [...row].forEach((v, k) => { if (v === "1") bricks.push({ x: cell * (1 + li * 6 + k), y: cell * (1 + wi * 6 + r), a: 1 }); }))));
    reset();
  }
  function step(dt) {
    const b = ball, r = cell * .3, py = H - cell * 1.6, pw = cell * 5;
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.x < r || b.x > W - r) { b.vx *= -1; b.x = Math.max(r, Math.min(W - r, b.x)); }
    if (b.y < r) b.vy = Math.abs(b.vy);
    if (b.vy > 0 && b.y + r >= py && b.y < py + cell * .6 && Math.abs(b.x - px) < pw / 2 + r) {
      b.vy = -Math.abs(b.vy); b.vx = (b.x - px) / (pw / 2) * cell * .16;
    }
    if (b.y > H + r) reset();
    for (const k of bricks) if (k.a && b.x > k.x - r && b.x < k.x + cell + r && b.y > k.y - r && b.y < k.y + cell + r) { k.a = 0; b.vy *= -1; break; }
    if (!bricks.some(k => k.a)) build();
  }
  function draw() {
    g.clearRect(0, 0, W, H); g.fillStyle = "#ece7d8";
    for (const k of bricks) if (k.a) g.fillRect(k.x + 1, k.y + 1, cell - 2, cell - 2);
    g.beginPath(); g.arc(ball.x, ball.y, cell * .3, 0, 7); g.fill();
    g.beginPath(); g.roundRect(px - cell * 2.5, H - cell * 1.6, cell * 5, cell * .5, cell * .25); g.fill();
  }
  function loop(t) { if (!on) return; const dt = Math.min(3, (t - last) / 16.7 || 1); last = t; step(dt); draw(); requestAnimationFrame(loop); }
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { last = performance.now(); requestAnimationFrame(loop); } }).observe(c);
  c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect();
    px = Math.max(cell * 2.5, Math.min(W - cell * 2.5, (e.clientX - r.left) * W / r.width));
  });
  build(); draw();
})();

// ================= EXTRA LIFE: headline, scroll, cursor, contact background =================
const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
const root = document.documentElement;

// PORTFOLIO headline: letters fly in, glint, and drift with the mouse
const title = $("title");
title.setAttribute("aria-label", "Portfolio");
title.style.setProperty("--t0", (INTRO_MS / 1000 + 1.3) + "s");
title.innerHTML = "PORTFOLIO".split("").map((ch, i) =>
  `<span aria-hidden="true" style="--i:${i};--k:${8 + (i % 4) * 6}">${ch}</span>`).join("");
$("home").addEventListener("pointermove", e => {
  title.style.setProperty("--mx", (e.clientX / innerWidth - .5) * 2);
  title.style.setProperty("--my", (e.clientY / innerHeight - .5) * 2);
});
$("home").addEventListener("pointerleave", () => { title.style.setProperty("--mx", 0); title.style.setProperty("--my", 0); });

// Scroll reveals: things slide, fade and un-blur into place as you reach them
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15, rootMargin: "0px 0px -8% 0px" });
function reveal(sel, cls = "", step = .1, base = 0) {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add("reveal"); if (cls) el.classList.add(cls);
    el.style.setProperty("--d", (base + i * step) + "s"); io.observe(el);
  });
}
const heroDelay = INTRO_MS / 1000 + 2.6;
reveal(".role", "", 0, heroDelay); reveal(".hero .pill", "", 0, heroDelay + .2);
reveal("h2.chrome"); reveal(".glass", "zoom"); reveal(".marquee"); reveal(".lead"); reveal("#mail-btn", "", 0, .2);
reveal("#service-list .row", "left", .12); reveal(".project .shot", "zoom"); reveal(".project > div:not(.shot)", "", 0, .2);
reveal(".hint");

// Scroll progress bar + hero fades as you scroll away
let queued = false;
function onScroll() {
  if (queued) return; queued = true;
  requestAnimationFrame(() => {
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty("--p", max > 0 ? scrollY / max : 0);
    root.style.setProperty("--sp", Math.min(1, scrollY / (innerHeight * .8)));
    queued = false;
  });
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Cursor ring that grows over links and cards
if (!reduced && matchMedia("(hover:hover)").matches) {
  const cur = $("cursor"); let cx = -100, cy = -100, tx = -100, ty = -100;
  addEventListener("pointermove", e => {
    tx = e.clientX; ty = e.clientY;
    cur.classList.toggle("big", !!e.target.closest("a,button,li,.shot,#game"));
  });
  (function follow() { cx += (tx - cx) * .18; cy += (ty - cy) * .18; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(follow); })();
}

// Project images shift slightly as the mouse moves over them
document.querySelectorAll(".shot").forEach(el => {
  const inner = el.firstElementChild;
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    inner.style.transform = `translate(${-px * 26}px,${-py * 26}px) scale(1.1)`;
  });
  el.addEventListener("pointerleave", () => { inner.style.transform = ""; });
});

// Contact background: swirling ink-like streaks that flow across the section
(() => {
  const c = $("flow"), g = c.getContext("2d"), box = $("contact");
  let w, h, ps = [], t = 0, on = false;
  function size() {
    w = c.width = box.clientWidth; h = c.height = box.clientHeight;
    g.fillStyle = "#030406"; g.fillRect(0, 0, w, h);
    ps = Array.from({ length: Math.min(900, Math.round(w * h / 2000)) },
      () => ({ x: Math.random() * w, y: Math.random() * h, l: Math.random() }));
  }
  function step() {
    t += .004; g.fillStyle = "rgba(3,4,6,.06)"; g.fillRect(0, 0, w, h); g.lineWidth = 1.5;
    for (const p of ps) {
      const a = Math.sin(p.x * .006 + t * 3) + Math.cos(p.y * .007 - t * 2) + Math.sin((p.x + p.y) * .003 + t);
      const nx = p.x + Math.cos(a * 2.2) * 2.4, ny = p.y + Math.sin(a * 2.2) * 2.4;
      g.strokeStyle = `rgba(${150 + p.l * 60 | 0},${170 + p.l * 50 | 0},255,.6)`;
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(nx, ny); g.stroke();
      p.x = nx; p.y = ny;
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) { p.x = Math.random() * w; p.y = Math.random() * h; }
    }
  }
  function tick() { if (!on) return; step(); requestAnimationFrame(tick); }
  new ResizeObserver(() => { size(); if (reduced) for (let i = 0; i < 250; i++) step(); }).observe(box);
  new IntersectionObserver(([e]) => { on = e.isIntersecting && !reduced; if (on) tick(); }).observe(box);
})();
