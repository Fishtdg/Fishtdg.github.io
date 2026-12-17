/* The disc menu, the loading animation and the pages.
   All text comes from content.js: you normally never need to edit this file. */
{
  const $ = s => document.querySelector(s);
  const L = SITE.labels, DISCS = SITE.discs, N = DISCS.length;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============ LANGUAGE AND SMALL HELPERS ============ */
  let lang = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  try { lang = localStorage.getItem("lang") || lang; } catch {}
  const raw = v => (v && typeof v === "object" ? v[lang] ?? v.en : v) || "";
  const t = v => String(raw(v)).replace(/ ([:;?!])/g, "\u00a0$1").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const each = (list, fn) => (list || []).map(fn).join("");
  const tags = list => list?.length ? `<ul class="tags">${each(list, x => `<li>${t(x)}</li>`)}</ul>` : "";
  const out = (url, text, cls = "") => raw(url) ? `<a class="${cls}" href="${t(url)}" target="_blank" rel="noopener">${t(text)}</a>` : "";
  const colours = d => `--c:${t(d.light)};--d:${t(d.dark)}`;

  /* ============ THE DISCS ============
     Three layers: bare metal (still), printed picture (turns), light (still).
     The picture of each page is img/disc-<page>.webp                        */
  let uid = 0;
  const disc = (d, cls = "", words = L[d.page]) => {
    const id = "d" + uid++, title = t(words).toUpperCase(), n = DISCS.findIndex(x => x.page === d.page) + 1;
    const big = Math.min(23, 440 / (raw(words).length * .95));
    return `<span class="disc"><img src="img/disc-metal.webp" alt=""><svg class="${cls}" viewBox="0 0 400 400" aria-hidden="true">
      <defs><path id="${id}a" d="M33 200a167 167 0 01334 0"/><path id="${id}b" d="M20 200a180 180 0 00360 0"/></defs>
      <image href="img/disc-${t(d.page)}.webp" width="400" height="400"/>
      <g text-anchor="middle" fill="#fff" stroke="#06104a" stroke-linejoin="round" paint-order="stroke" font-family="Michroma, sans-serif">
      <text font-size="${big}" stroke-width="5" letter-spacing="1"><textPath href="#${id}a" startOffset="50%">${title}</textPath></text>
      <text font-size="9" stroke-width="3" letter-spacing="1.500"><textPath href="#${id}b" startOffset="50%">${t(SITE.name).toUpperCase()} &#8226; DISC ${n}/${N} &#8226; EN/FR</textPath></text></g>
      </svg><img src="img/disc-light.webp" alt=""></span>`;
  };

  /* ============ DIAGRAMS (their content is in diagrams.js) ============ */
  const glyph = {
    router: '<circle r="13"/><path d="M-8 0H8M0-8V8M-4-5L0-9 4-5M-4 5L0 9 4 5"/>', switch: '<rect x="-15" y="-9" width="30" height="18" rx="3"/><path d="M-9-2H8L4-6M9 3H-8L-4 7"/>',
    wall: '<path d="M-13-11H13V11H-13zM-13-4H13M-13 4H13M0-11V-4M-6-4V4M6-4V4M0 4V11"/>', cloud: '<path d="M-9 9A7 7 0 01-9-4 9 9 0 018-6 8 8 0 019 9z"/>',
    server: '<path d="M-11-13H11V-5H-11zM-11-4H11V4H-11zM-11 5H11V13H-11zM-7-9H-5M-7 0H-5M-7 9H-5"/>', pc: '<rect x="-14" y="-11" width="28" height="18" rx="2"/><path d="M0 7V12M-7 12H7"/>',
    wifi: '<path d="M-13-4A18 18 0 0113-4M-8 2A11 11 0 018 2"/><circle cy="8" r="2"/>', gear: '<circle r="5"/><path d="M0-13V-8M0 8V13M-13 0H-8M8 0H13M-9-9L-6-6M6 6L9 9M9-9L6-6M-6 6L-9 9"/>',
    eye: '<path d="M-15 0Q0-16 15 0Q0 16-15 0z"/><circle r="4.500"/>', site: '<path d="M-11 13V-12H4V13M4-3H12V13M-14 13H14M-6-6H-1M-6 0H-1M-6 6H-1"/>'
  };
  const diagram = name => {
    const g = DIAGRAMS[name]; if (!g) return "";
    const line = (l, c) => { const [p, q] = l.split(" ").map(k => g.nodes[k]); return `<line class="${c}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; };
    return `<svg class="diagram" viewBox="0 0 ${g.size.join(" ")}" role="img" aria-label="${each(Object.values(g.nodes).filter(n => raw(n[3])), n => t(n[3]) + ", ")}">
      ${each(g.zones, z => `<g class="zone"><rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="12"/><text x="${z[0] + z[2] / 2}" y="${z[1] + (z[5] || 19)}">${t(z[4])}</text></g>`)}
      ${each(g.links, l => line(l, "wire"))}${each(g.links, l => line(l, "data"))}
      ${each(Object.values(g.nodes), ([x, y, pic, label]) => `<g transform="translate(${x} ${y})"><rect class="box" x="-22" y="-20" width="44" height="40" rx="10"/><rect class="shine" x="-20" y="-18" width="40" height="17" rx="8"/><g class="glyph">${glyph[pic] || glyph.server}</g><text y="37">${t(label)}</text></g>`)}</svg>`;
  };
  const icon = name => name ? `<img class="icon" src="img/icon-${t(name)}.webp" alt="">` : "";

  /* ============ THE PAGES ============ */
  const extras = ["education", "certificates", "challenges", "interests"];
  const extraIcons = { education: "degree", certificates: "medal", challenges: "flag", interests: "star" };
  const cv = cls => out(SITE.cv, L.downloadCv, cls);
  const facts = list => `<dl class="facts">${each(list, f => `<div><dt>${t(f.label)}</dt><dd>${t(f.value)}</dd></div>`)}</dl>`;
  const pages = {
    about: () => `<div class="two"><div>${each(SITE.about.text, p => `<p>${t(p)}</p>`)}${raw(SITE.cv) ? `<div class="row" style="margin-top:26px">${cv("btn")}</div>` : ""}</div>
      ${facts(SITE.about.facts)}</div>`,

    experience: () => each(SITE.experience, j => `<article class="job">
      <div class="job-top">${icon("briefcase")}<div><strong>${t(j.company)}</strong><h3>${t(j.title)}</h3><span>${t(j.place)} &#8226; ${t(j.dates)}</span></div></div>
      <ol class="points">${each(j.points, p => `<li><b>${t(p.title)}</b>${t(p.text)}</li>`)}</ol>
      ${j.diagram ? `<figure>${diagram(j.diagram)}<figcaption>${t(j.diagramText)}${tags(j.tags)}</figcaption></figure>` : tags(j.tags)}</article>`),

    projects: () => `<div class="cases">${SITE.projects.map((p, i) => {
      const d = DISCS[(i * 2 + 1) % N];   /* each case borrows the colours of a disc */
      return `<article class="case" style="${colours(d)}"><div class="cover">${DIAGRAMS[p.diagram] ? diagram(p.diagram) : disc(d, "", p.title)}</div>
        <div><div class="case-top">${disc(d, "", " ")}<div><h3>${t(p.title)}</h3><span>${t(p.date)}</span></div></div><p>${t(p.text)}</p>${out(p.link, L.visit)}
        <div class="used"><b>${t(L.toolsUsed)}</b>${tags(p.tags)}</div></div></article>`; }).join("")}</div>`,

    skills: () => `<div class="jump">${SITE.skills.map((s, i) => `<button type="button" data-jump="${i}">${icon(s.icon)}${t(s.title)}</button>`).join("")}</div>` +
      SITE.skills.map((s, i) => `<section class="skill" id="group-${i}"><div class="skill-top">${icon(s.icon)}<div><h3>${t(s.title)}</h3><p>${t(s.text)}</p></div></div>
      <ul>${each(s.items, x => `<li><b>${t(x.name)}</b>${t(x.text)}${raw(x.where) ? `<small>${t(L.usedIn)} ${t(x.where)}</small>` : ""}</li>`)}</ul></section>`).join(""),

    background: () => `<div class="lists">${each(extras.filter(k => SITE[k]?.length), k => `<div>${icon(extraIcons[k])}<h3>${t(L[k])}</h3>
      <ul>${each(SITE[k], x => `<li><b>${t(x.title)}</b>${t(x.detail)}</li>`)}</ul></div>`)}</div>`,

    future: () => `<p class="lead">${t(SITE.future.text)}</p><ol class="steps">${SITE.future.steps.map((s, i) =>
      `<li style="--n:${i}">${icon(s.icon)}<span>${t(s.when)}</span><h3>${t(s.title)}</h3><p>${t(s.text)}</p></li>`).join("")}</ol>`,

    contact: () => `<div class="two"><div><p class="lead" style="margin-bottom:18px">${t(L.contactText)}</p><p class="soft">${t(SITE.intro)}</p>
      <a class="mail" href="mailto:${t(SITE.email)}">${t(SITE.email)}</a>${SITE.phone ? `<p class="lead">${t(SITE.phone)}</p>` : ""}
      <div class="row"><button class="btn" id="copy" type="button">${t(L.copy)}</button>
      ${out(SITE.linkedin, "LinkedIn", "btn alt")}${out(SITE.github, "GitHub", "btn alt")}${cv("btn alt")}</div></div>${facts(SITE.about.facts)}</div>`
  };

  /* what the menu shows about the chosen disc, taken from the sections above */
  const names = (list, n) => each((list || []).slice(0, n), x => `<li>${t(x.title ?? x)}</li>`);
  const preview = {
    about: () => `<p>${t(SITE.about.text[0])}</p><p>${t(SITE.about.text[1] || "")}</p>`,
    experience: () => each(SITE.experience.slice(0, 2), j => `<p><b>${t(j.company)}</b><br>${t(j.title)}<br>${t(j.dates)}</p><ul>${each(j.tags, x => `<li>${t(x)}</li>`)}</ul>`),
    projects: () => `<ul>${names(SITE.projects, 6)}</ul>`,
    skills: () => each(SITE.skills, s => `<p><b>${t(s.title)}</b><br>${s.items.slice(0, 5).map(x => t(x.name)).join(", ")}</p>`),
    background: () => `<p><b>${t(L.certificates)}</b></p><ul>${names(SITE.certificates, 4)}</ul><p><b>${t(L.challenges)}</b></p><ul>${names(SITE.challenges, 4)}</ul>`,
    future: () => each(SITE.future.steps, s => `<p><b>${t(s.when)}</b><br>${t(s.title)}</p>`),
    contact: () => `<p>${t(L.contactText)}</p><p><b>${t(SITE.email)}</b></p>`
  };

  const sheet = (d, h) => `<section class="sheet gutter" style="${colours(d)}"><div class="in">
      <div class="cap"><div class="head"><${h}>${t(L[d.page])}</${h}><p>${t(d.hint)}</p></div><div class="emblem"><img src="img/star.webp" alt="">${disc(d, "turn")}</div>
      <ul class="figures">${each(d.figures, f => `<li><b>${t(f[0])}</b><span>${t(f[1])}</span></li>`)}</ul></div>
      <div class="win"><div class="strip" aria-hidden="true"><b>${t(L[d.page])}</b><i></i></div><div class="screen">${pages[d.page]()}</div></div></div></section>`;

  const drawPage = () => {
    const i = DISCS.findIndex(d => d.page === view), box = $("#page");
    box.className = view === "all" ? "all" : "";
    if (view === "all") {
      box.innerHTML = `<div class="gutter" id="intro"><div class="in"><h1>${t(SITE.name)}</h1><p><b>${t(SITE.role)}. ${t(SITE.status)}.</b></p><p class="soft">${t(SITE.intro)}</p>
        <div class="row" style="margin-top:22px"><a class="btn" href="#menu">${t(L.menu)}</a></div></div></div>` + each(DISCS, d => sheet(d, "h2"));
    } else {
      const a = DISCS[(i + N - 1) % N], b = DISCS[(i + 1) % N];
      box.innerHTML = `<nav id="progress" class="gutter" aria-label="${t(L.menu)}"><b>${t(L.step)} ${i + 1}/${N}</b>${DISCS.map((d, k) => `<a href="#${d.page}" class="${k <= i ? "done" : ""}" style="${colours(DISCS[i])}" aria-label="${t(L[d.page])}"><i></i></a>`).join("")}</nav>` + sheet(DISCS[i], "h1") + `<nav id="pager" class="gutter">
        <a href="#${a.page}">${disc(a)}<span>${t(L[a.page])}</span></a><a class="btn alt" href="#menu">${t(L.eject)}</a>
        <a href="#${b.page}">${disc(b)}<span>${t(L.nextPage)} ${t(L[b.page])}</span></a></nav>`;
    }
    box.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => box.querySelector("#group-" + b.dataset.jump).scrollIntoView({ behavior: calm ? "auto" : "smooth" }));
    const copy = $("#copy");
    if (copy) copy.onclick = async () => {
      try { await navigator.clipboard.writeText(SITE.email); copy.textContent = raw(L.copied); }
      catch { getSelection().selectAllChildren($(".mail")); }
    };
  };

  /* ============ SOUND (off until the visitor turns it on) ============ */
  let audio = null, soundOn = false;
  const note = (freq, length, volume = .05, delay = 0, to = freq) => {
    if (!soundOn) return;
    const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + delay;
    o.type = "sine"; o.frequency.setValueAtTime(freq, at); o.frequency.exponentialRampToValueAtTime(to, at + length);
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(volume, at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + length);
    o.connect(g).connect(audio.destination); o.start(at); o.stop(at + length + .05);
  };
  const sounds = {
    tick: () => note(620, .09, .05),
    load: () => { note(90, 1.7, .09, .3, 420); [262, 330, 392, 523].forEach((f, i) => note(f, 1.3, .04, 1 + i * .12)); },
    eject: () => note(420, .5, .06, 0, 120)
  };
  $("#sound").onclick = () => {
    try { audio = audio || new AudioContext(); audio.resume(); soundOn = !soundOn; } catch { soundOn = false; }
    $("#sound").setAttribute("aria-pressed", soundOn); sounds.tick();
  };

  /* ============ THE DISC MENU ============ */
  const menu = $("#menu"), stage = $("#stage"), sky = $("#sky"), pen = sky.getContext("2d");
  let view = "", pos = calm ? 0 : -2.6, target = 0;   /* pos: where the wheel is, target: where it is going */
  let load = 0, way = 0;                              /* load: 0 = on the wheel, 1 = in the console. way: 1 in, -1 out */
  let els = [], angles = DISCS.map(() => 0), size = 300, well = { y: 0, w: 100 }, W = 1, H = 1, last = 0, running = false;
  const mod = i => ((i % N) + N) % N;
  const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  let glow = rgb(DISCS[0].light), deep = rgb(DISCS[0].dark);

  const caption = () => {
    const d = DISCS[mod(target)];
    document.documentElement.style.cssText = colours(d);
    $("#name").textContent = raw(L[d.page]);
    $("#hint").textContent = raw(d.hint);
    $("#lcd").textContent = raw(L[d.page]).toUpperCase();
    els.forEach((e, i) => e.tabIndex = i === mod(target) ? 0 : -1);
    $("#peek").innerHTML = `<h3>${t(L.preview)}</h3>${preview[d.page]?.() || ""}`;
    document.querySelectorAll("#list button").forEach((b, i) => b.setAttribute("aria-current", i === mod(target)));
  };
  const spinTo = n => { if (load || n === target) return; target = n; sounds.tick(); caption(); };
  const spinToDisc = i => { let k = mod(i - target); if (k > N / 2) k -= N; spinTo(target + k); };

  const measure = () => {
    const r = stage.getBoundingClientRect(), c = $("#console").getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5);
    if (!r.width) return;
    size = Math.min(r.height, r.width * (W < 700 ? .74 : .64), 440);
    stage.style.setProperty("--size", size + "px");
    well = { y: c.top + c.height * .31 - r.top - r.height / 2, w: c.width * .46 };
    W = innerWidth; H = innerHeight; sky.width = W * k; sky.height = H * k; pen.setTransform(k, 0, 0, k, 0, 0);
  };

  /* the background: deep blue light, instrument rings and floating glass cubes */
  const cubes = Array.from({ length: 6 }, (_, i) => ({ x: (i * .381 + .06) % 1, y: (i * .618 + .1) % 1, z: .35 + (i * .27) % .65, r: i * 1.3 }));
  const corners = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
  const drawSky = time => {
    const d = DISCS[mod(target)], a = rgb(d.light), b = rgb(d.dark);
    glow = glow.map((v, i) => v + (a[i] - v) * .05); deep = deep.map((v, i) => v + (b[i] - v) * .05);
    const col = (c, o) => `rgba(${c.map(Math.round)},${o})`, cx = W / 2, cy = H * .42, far = Math.max(W, H);
    const base = pen.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, "#050c34"); base.addColorStop(.5, "#0e2c96"); base.addColorStop(1, "#040a2c");
    pen.fillStyle = base; pen.fillRect(0, 0, W, H);
    const g = pen.createRadialGradient(cx, cy, 0, cx, cy, far * .5);
    g.addColorStop(0, col(glow, .5)); g.addColorStop(.3, col(deep, .6)); g.addColorStop(1, col(deep, 0));
    pen.fillStyle = g; pen.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) {                                   /* rays */
      const w = .018 + .03 * ((i * 5) % 7) / 7, q = i * .349 + time * .025;
      pen.beginPath(); pen.moveTo(cx, cy); pen.lineTo(cx + Math.cos(q - w) * far, cy + Math.sin(q - w) * far); pen.lineTo(cx + Math.cos(q + w) * far, cy + Math.sin(q + w) * far);
      pen.fillStyle = "rgba(190,225,255,.07)"; pen.fill();
    }
    const word = (raw(L[d.page]).toUpperCase() + "  ").repeat(8), tall = Math.max(64, W * .085);   /* giant repeating type */
    pen.font = `${tall}px Michroma, sans-serif`; pen.textBaseline = "middle"; pen.fillStyle = "rgba(200,228,255,.035)";
    for (let i = 0; i < 5; i++) pen.fillText(word, (i % 2 ? -1 : 0) * tall * 4 - ((time * (i % 2 ? -9 : 12)) % (tall * 2)) - tall * 2, H * .12 + i * tall * 1.06);
    for (let i = 0; i < 4; i++) {                                    /* rings */
      const r = size * (.6 + i * .17), q = time * (i % 2 ? -.18 : .13) + i;
      pen.lineWidth = [7, 1.5, 12, 2][i]; pen.setLineDash(i === 2 ? [3, 9] : []);
      [0, 2.2, 4.1].forEach((s, k) => { pen.beginPath(); pen.arc(cx, cy, r, q + s, q + s + 1 + k * .3); pen.strokeStyle = `rgba(215,236,255,${.34 - i * .06})`; pen.stroke(); });
    }
    pen.setLineDash([]);
    cubes.forEach(c => {                                             /* glass cubes */
      const s = (15 + 38 * c.z) * (W < 800 ? .55 : 1), x = (c.x < .5 ? c.x * (W < 800 ? .2 : .5) : 1 - (1 - c.x) * (W < 800 ? .2 : .5)) * W + Math.sin(time * .2 + c.r) * 24, y = ((c.y * (H + 200) - time * 11 * c.z) % (H + 200) + H + 200) % (H + 200) - 100;
      const u = time * .25 + c.r, v = time * .17 + c.r * 2;
      const p = corners.map(([X, Y, Z]) => { const X2 = X * Math.cos(u) + Z * Math.sin(u), Z2 = Z * Math.cos(u) - X * Math.sin(u); return [x + X2 * s, y + (Y * Math.cos(v) - Z2 * Math.sin(v)) * s]; });
      faces.forEach((f, k) => {
        pen.beginPath(); f.forEach(n => pen.lineTo(p[n][0], p[n][1])); pen.closePath();
        pen.fillStyle = `rgba(${k % 2 ? "120,200,255" : "230,245,255"},${.07 + .05 * (k % 3)})`; pen.fill();
        pen.strokeStyle = "rgba(225,242,255,.5)"; pen.lineWidth = 1; pen.stroke();
      });
    });
  };

  const frame = ms => {
    if (view !== "menu") { running = false; return; }
    requestAnimationFrame(frame);
    const dt = Math.min((ms - last) / 1000 || 0, .05); last = ms;
    if (!dragging) pos += (target - pos) * (calm ? 1 : 1 - Math.exp(-dt * 5.5));
    if (way) load += way > 0 ? dt / 2 : -dt / .9;
    if (way > 0 && load >= 1) { load = 1; way = 0; opened(); }
    if (way < 0 && load <= 0) { load = 0; way = 0; }
    menu.classList.toggle("busy", load > 0);
    menu.classList.toggle("reading", way > 0 && load > .42);
    const fall = ease(load / .5), read = ease((load - .45) / .5), front = mod(target), wide = Math.min(size * 1.75, stage.clientWidth * .6);
    els.forEach((el, i) => {
      let off = mod(i - pos); if (off > N / 2) off -= N;
      const a = off / N * 2 * Math.PI, near = (Math.cos(a) + 1) / 2, mine = i === front;
      let x = Math.sin(a) * wide, y = (near - 1) * size * .16, s = .34 + .66 * near ** 1.5, rx = 0;
      if (mine) { y += (well.y - y) * fall; y -= Math.sin(fall * Math.PI) * size * .12; s += (well.w / size - s) * fall; rx = 78 * fall; }
      else { x *= 1 + fall * .9; }
      angles[i] += dt * (calm ? 0 : mine ? 22 + 1100 * read : 5);
      el.style.zIndex = mine && load ? 200 : Math.round(near * 100);
      el.style.opacity = mine ? 1 : 1 - fall;
      el.style.transform = `translate(${x}px,${y}px) scale(${s}) perspective(1000px) rotateX(${rx}deg) rotateY(${-Math.sin(a) * 46}deg)`;
      el.querySelector("svg").style.transform = `rotate(${angles[i]}deg)`;
      el.lastElementChild.style.opacity = (1 - near) * .72;
    });
    $("#bar").setAttribute("width", 6 + 244 * ease((load - .42) / .56));
    $("#lamp").setAttribute("opacity", .35 + .65 * Math.max(fall, .5 + .5 * Math.sin(ms / 700)));
    drawSky(ms / 1000);
  };
  const run = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };

  /* the screen fills with the disc's colour, then the page appears */
  const opened = () => {
    const id = DISCS[mod(target)].page, iris = $("#iris");
    if (calm || !iris.animate) return go(id);
    const c = $("#console").getBoundingClientRect(), at = `${c.left + c.width / 2}px ${c.top + c.height * .33}px`;
    iris.hidden = false;
    iris.animate({ clipPath: [`circle(0 at ${at})`, `circle(150vmax at ${at})`] }, { duration: 480, easing: "ease-in", fill: "forwards" }).onfinish = () => {
      go(id);
      iris.animate({ opacity: [1, 0] }, { duration: 420 }).onfinish = () => { iris.hidden = true; iris.getAnimations().forEach(a => a.cancel()); };
    };
  };
  const insert = () => { if (load) return; pos = calm ? target : pos; sounds.load(); if (calm) return opened(); load = .001; way = 1; };

  /* dragging, wheel, keys, buttons */
  let dragging = false, startX = 0, startPos = 0, moved = 0, speed = 0, lastX = 0, wheel = 0;
  stage.addEventListener("pointerdown", e => { if (load || e.target.closest(".arrow")) return; dragging = true; startX = lastX = e.clientX; startPos = pos; moved = speed = 0; });
  addEventListener("pointermove", e => {
    if (!dragging) return;
    moved = Math.max(moved, Math.abs(e.clientX - startX)); speed = speed * .6 + (e.clientX - lastX) * .4; lastX = e.clientX;
    pos = startPos - (e.clientX - startX) / (size * .85);
    const n = Math.round(pos); if (n !== target && moved > 8) { target = n; sounds.tick(); caption(); }
  });
  const drop = () => { if (!dragging) return; dragging = false; if (moved > 8) spinTo(Math.round(pos - speed * 6 / size)); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  stage.addEventListener("click", e => {
    const b = e.target.closest("#stage > button:not(.arrow)");
    if (!b || moved > 8) return;
    const i = els.indexOf(b); i === mod(target) ? insert() : spinToDisc(i);
  });
  $("#eq").innerHTML = Array.from({ length: 22 }, (_, i) => `<i style="animation-duration:${.5 + (i * 37 % 60) / 70}s;animation-delay:-${i * 53 % 90 / 60}s"></i>`).join("");
  menu.addEventListener("click", () => { if (way > 0 && load > .1) load = 1; });   /* a click skips the loading */
  menu.addEventListener("wheel", e => {
    if (menu.scrollHeight > innerHeight) return;
    e.preventDefault(); wheel += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(wheel) > 70) { spinTo(target + Math.sign(wheel)); wheel = 0; }
  }, { passive: false });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && view !== "menu") return go("menu");
    if (view !== "menu") return;
    if (e.key === "ArrowRight") spinTo(target + 1);
    if (e.key === "ArrowLeft") spinTo(target - 1);
    if (e.key === "Enter" && !e.target.closest("a, button")) insert();
  });
  $("#prev").onclick = () => spinTo(target - 1);
  $("#next").onclick = () => spinTo(target + 1);
  $("#load").onclick = e => { e.stopPropagation(); insert(); };
  new ResizeObserver(measure).observe(menu);
  document.fonts?.ready.then(measure);

  /* ============ MOVING BETWEEN MENU AND PAGES ============ */
  const go = id => { if (location.hash !== "#" + id) location.hash = id; show(id); };
  const show = id => {
    if (id !== "all" && !DISCS.some(d => d.page === id)) id = "menu";
    if (id === view) return;
    const from = view, i = DISCS.findIndex(d => d.page === id);
    view = id;
    if (i >= 0) { target = pos = i; }
    document.body.classList.toggle("menu", id === "menu");
    menu.hidden = sky.hidden = id !== "menu"; $("#page").hidden = id === "menu";
    caption();
    document.querySelectorAll("#links a").forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (id === "menu") {
      way = 0; load = 0;
      if (from && from !== "all" && !calm) { load = 1; way = -1; sounds.eject(); }   /* the disc comes back out */
      measure(); run();
    } else drawPage();
    scrollTo(0, 0);
  };
  addEventListener("hashchange", () => show(location.hash.slice(1)));

  const draw = () => {
    document.documentElement.lang = lang;
    $("#brand").textContent = SITE.name;
    $("#links").innerHTML = each(DISCS, d => `<a href="#${t(d.page)}">${t(L[d.page])}</a>`);
    $("#role").textContent = raw(SITE.role); $("#status").textContent = raw(SITE.status);
    $("#load").textContent = raw(L.load); $("#all").textContent = raw(L.all); $("#controls").textContent = raw(L.controls);
    $("#reading").textContent = raw(L.reading); $("#sound").setAttribute("aria-label", raw(L.sound));
    $("#prev").setAttribute("aria-label", raw(L.previous)); $("#next").setAttribute("aria-label", raw(L.next));
    $("#popup b").textContent = raw(L.profile);
    $("#who").innerHTML = `<h1>${t(SITE.name)}</h1><p class="what">${t(SITE.role)}</p><p>${t(SITE.intro)}</p>${facts(SITE.about.facts)}<a href="mailto:${t(SITE.email)}">${t(SITE.email)}</a>`;
    $("#player b").textContent = raw(L.playlist);
    $("#list").innerHTML = DISCS.map((d, i) => `<li><button type="button">${i + 1}. ${t(L[d.page])}</button></li>`).join("");
    document.querySelectorAll("#list button").forEach((b, i) => b.onclick = () => i === mod(target) ? insert() : spinToDisc(i));
    els.forEach(e => e.remove());
    stage.insertAdjacentHTML("afterbegin", each(DISCS, d => `<button type="button" aria-label="${t(L[d.page])}">${disc(d)}<i></i></button>`));
    els = [...stage.querySelectorAll(":scope > button:not(.arrow)")];
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    caption();
    if (view && view !== "menu") drawPage();
  };
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
    lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch {}
    draw();
  });
  draw();
  show(location.hash.slice(1) || "menu");
}
