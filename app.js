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
  /* Pictures: the smaller .avif next to each .webp is used first; if it is missing or the browser
     cannot show it, the .webp is used instead (see the "error" listener below). */
  let avif = true, misses = 0;                                         /* browsers that cannot show .avif soon stop asking for it */
  const probe = new Image(); probe.onerror = () => { avif = false; }; probe.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKG1kYXQSAAoIGAAGiAhoNCAyEh7Hh4VZ3///4sAAAJA1jjx+rQ==";
  const pic = path => avif ? path.replace(/\.webp$/, ".avif") : path;
  const fallback = el => {
    const a = el.getAttribute("src") ? "src" : "href", v = el.getAttribute(a) || ""; if (!v.endsWith(".avif")) return false;
    if (++misses > 3) avif = false;
    el.setAttribute(a, v.slice(0, -5) + ".webp"); return true;
  };
  addEventListener("error", e => { const el = e.target; if (el instanceof HTMLImageElement || el instanceof SVGImageElement) fallback(el); }, true);
  const tags = list => list?.length ? `<ul class="tags">${each(list, x => `<li>${t(x)}</li>`)}</ul>` : "";
  const out = (url, text, cls = "") => raw(url) ? `<a class="${cls}" href="${t(url)}" target="_blank" rel="noopener">${t(text)}</a>` : "";
  const colours = d => `--c:${t(d.light)};--d:${t(d.dark)}`;

  /* ============ THE DISCS ============
     Two layers: the printed picture (turns) and, above it, metal and light (still).
     The picture of each page is img/disc-<page>.webp (and .avif). Tiny discs use img/mini-<page>.webp */
  let uid = 0;
  const mini = d => `<span class="disc"><img src="${pic(`img/mini-${t(d.page)}.webp`)}" alt="" decoding="async"></span>`;
  const disc = (d, cls = "", words = L[d.page]) => {
    const id = "d" + uid++, title = t(words).toUpperCase(), n = DISCS.findIndex(x => x.page === d.page) + 1;
    const big = Math.min(23, 440 / (raw(words).length * .95));
    return `<span class="disc"><svg class="${cls}" viewBox="0 0 400 400" aria-hidden="true">
      <defs><path id="${id}a" d="M33 200a167 167 0 01334 0"/><path id="${id}b" d="M20 200a180 180 0 00360 0"/></defs>
      <image href="${pic(`img/disc-${t(d.page)}.webp`)}" width="400" height="400"/>
      <g text-anchor="middle" fill="#fff" stroke="#06104a" stroke-linejoin="round" paint-order="stroke" font-family="Michroma, sans-serif">
      <text font-size="${big}" stroke-width="5" letter-spacing="1"><textPath href="#${id}a" startOffset="50%">${title}</textPath></text>
      <text font-size="9" stroke-width="3" letter-spacing="1.500"><textPath href="#${id}b" startOffset="50%">${t(SITE.name).toUpperCase()} &#8226; ${n ? `DISC ${n}/${N}` : "BONUS DISC"} &#8226; EN/FR</textPath></text></g>
      </svg><img src="${pic("img/disc-top.webp")}" alt="" decoding="async"></span>`;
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
  const icon = name => name ? `<img class="icon" src="${pic(`img/icon-${t(name)}.webp`)}" alt="" decoding="async">` : "";

  /* ============ THE PAGES ============ */
  const extras = ["education", "certificates", "challenges", "interests"];
  /* the gallery button: a USB stick plugs into its side when it is clicked */
  const usbButton = () => `<span class="usb"><button class="btn see" type="button" aria-haspopup="dialog">${t(L.seePhotos)}<i></i></button>
    <svg viewBox="0 0 84 30" aria-hidden="true"><defs><linearGradient id="usbA" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#b9cbe6"/><stop offset=".55" stop-color="#7f97c0"/><stop offset="1" stop-color="#e8f1ff"/></linearGradient><linearGradient id="usbB" x2="0" y2="1"><stop stop-color="#7fa6ff"/><stop offset=".48" stop-color="#1f4be0"/><stop offset=".52" stop-color="#0a23a8"/><stop offset="1" stop-color="#2c63ff"/></linearGradient></defs>
    <rect x="1" y="7" width="24" height="16" rx="1.500" fill="url(#usbA)" stroke="#4a6296"/><path d="M7 11h5v3H7zM7 16h5v3H7z" fill="#06104a"/><rect x="22" y="2" width="60" height="26" rx="8" fill="url(#usbB)" stroke="#fff" stroke-width="2"/>
    <path d="M42 11h4l2-3h7l2 3h4v11H42z" fill="#fff"/><circle cx="51.500" cy="16" r="3.600" fill="#0a23a8"/><circle class="led" cx="72" cy="15" r="3.500"/></svg></span>`;
  const extraIcons = { education: "degree", certificates: "medal", challenges: "flag", interests: "star" };
  const cv = cls => out(SITE.cv, L.downloadCv, cls);
  const facts = list => `<dl class="facts">${each(list, f => `<div><dt>${t(f.label)}</dt><dd>${t(f.value)}</dd></div>`)}</dl>`;
  const pages = {
    about: () => `<div class="two"><div>${each(SITE.about.text, p => `<p>${t(p)}</p>`)}${raw(SITE.cv) ? `<div class="row" style="margin-top:26px">${cv("btn")}</div>` : ""}</div>
      ${facts(SITE.about.facts)}</div>
      ${SITE.about.softSkills?.length ? `<section class="soft-skills"><h2>${t(L.softSkills)}</h2><ul>${each(SITE.about.softSkills, s => `<li>${icon(s.icon)}<h3>${t(s.title)}</h3><p>${t(s.text)}</p>${raw(s.example) ? `<small>${t(L.example)} ${t(s.example)}</small>` : ""}</li>`)}</ul></section>` : ""}`,

    experience: () => each(SITE.experience, j => `<article class="job">
      <div class="job-top">${icon("briefcase")}<div><strong>${t(j.company)}</strong><h3>${t(j.title)}</h3><span>${t(j.place)} &#8226; ${t(j.dates)}</span></div></div>
      <ol class="points">${each(j.points, p => `<li><b>${t(p.title)}</b>${t(p.text)}</li>`)}</ol>
      ${j.diagram ? `<figure>${diagram(j.diagram)}<figcaption>${t(j.diagramText)}${tags(j.tags)}</figcaption></figure>` : tags(j.tags)}</article>`),

    projects: () => `<div class="cases">${SITE.projects.map((p, i) => {
      const d = DISCS[(i * 2 + 1) % N];   /* each case borrows the colours of a disc */
      return `<article class="case" style="${colours(d)}"><div class="cover">${DIAGRAMS[p.diagram] ? diagram(p.diagram) : disc(d, "", p.title)}</div>
        <div><div class="case-top">${mini(d)}<div><h3>${t(p.title)}</h3><span>${t(p.date)}</span></div></div><p>${t(p.text)}</p>${out(p.link, L.visit)}
        <div class="used"><b>${t(L.toolsUsed)}</b>${tags(p.tags)}</div></div></article>`; }).join("")}</div>`,

    skills: () => `<div class="jump">${SITE.skills.map((s, i) => `<button type="button" data-jump="${i}">${icon(s.icon)}${t(s.title)}</button>`).join("")}</div>` +
      SITE.skills.map((s, i) => `<section class="skill" id="group-${i}"><div class="skill-top">${icon(s.icon)}<div><h3>${t(s.title)}</h3><p>${t(s.text)}</p></div></div>
      <ul>${each(s.items, x => `<li><b>${t(x.name)}</b>${t(x.text)}${raw(x.where) ? `<small>${t(L.usedIn)} ${t(x.where)}</small>` : ""}</li>`)}</ul></section>`).join(""),

    background: () => `<div class="lists">${each(extras.filter(k => SITE[k]?.length), k => `<div>${icon(extraIcons[k])}<h3>${t(L[k])}</h3>
      <ul>${each(SITE[k], x => `<li><b>${t(x.title)}</b>${t(x.detail)}${x.gallery && SITE.photos?.length ? usbButton() : ""}</li>`)}</ul></div>`)}</div>`,

    photos: () => `<ul class="wall">${SITE.photos.map((p, i) => `<li><button type="button" data-photo="${i}"><img src="${pic(`photos/small/${t(p.file)}`)}" alt="${t(p.alt)}" loading="lazy" decoding="async"></button></li>`).join("")}</ul>`,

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
      <div class="cap"><div class="head"><${h}>${t(L[d.page])}</${h}><p>${t(d.hint)}</p></div><div class="emblem"><img src="${pic("img/star.webp")}" alt="" decoding="async">${disc(d, "turn")}</div>
      <ul class="figures">${each(d.figures, f => `<li><b>${t(f[0])}</b><span>${t(f[1])}</span></li>`)}</ul></div>
      <div class="win"><div class="strip" aria-hidden="true"><b>${t(L[d.page])}</b><i></i></div><div class="screen">${pages[d.page]()}</div></div></div></section>`;

  /* drawings that are off the screen stop moving until they come back */
  const watcher = window.IntersectionObserver && new IntersectionObserver(l => l.forEach(e => e.target.classList.toggle("asleep", !e.isIntersecting)), { rootMargin: "80px" });
  /* ============ PHOTO GALLERY ============ */
  /* fills every row from edge to edge without cropping: tries all the ways to cut the list into rows and keeps the most even one */
  const layWall = () => {
    const wall = $(".wall"); if (!wall) return;
    const W = wall.clientWidth - 1 /* not affected by the opening animation */, gap = W < 600 ? 10 : 16, edge = W < 600 ? 14 : 20, goal = W < 600 ? 210 : 310, r = SITE.photos.map(p => p.size[0] / p.size[1]), n = r.length;
    const high = (a, b) => (W - gap * (b - a - 1) - edge * (b - a)) / r.slice(a, b).reduce((x, y) => x + y, 0);
    const best = [0], cut = [0];
    for (let b = 1; b <= n; b++) { best[b] = Infinity; for (let a = Math.max(0, b - 8); a < b; a++) { const h = high(a, b), c = h > 60 ? best[a] + Math.log(h / goal) ** 2 : Infinity; if (c < best[b]) { best[b] = c; cut[b] = a; } } }
    wall.style.gap = gap + "px";
    for (let b = n; b > 0; b = cut[b]) for (let i = cut[b]; i < b; i++) { const h = high(cut[b], b), e = wall.children[i].style; e.width = Math.floor((r[i] * h + edge) * 100) / 100 - .02 + "px"; e.height = h + edge + "px"; }
  };
  const wallWatch = new ResizeObserver(layWall);

  const openPhoto = start => {
    const box = document.createElement("div"), all = SITE.photos, back = document.activeElement; let at = start;
    const arrow = (id, name, d) => `<button class="arrow" id="${id}" type="button" aria-label="${t(name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></button>`;
    box.id = "viewer"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", raw(L.photos));
    box.innerHTML = `<div class="reel">${each(all, p => `<figure><img alt="${t(p.alt)}" decoding="async" style="--r:${p.size[0] / p.size[1]};--w:${p.size[0]}px;background-image:url(${pic(`photos/small/${t(p.file)}`)})"></figure>`)}</div>
      ${arrow("before", L.previousPhoto, "M15 4l-8 8 8 8")}${arrow("after", L.nextPhoto, "M9 4l8 8-8 8")}<b aria-live="polite"></b>${arrow("shut", L.close, "M5 5l14 14M19 5L5 19")}`;
    document.body.append(box); document.documentElement.classList.add("viewing");
    const reel = box.firstElementChild, shots = [...box.querySelectorAll("img")];
    const note = () => {
      [at, at + 1, at - 1].forEach(i => { const im = shots[i]; if (im && !im.getAttribute("src")) im.src = pic(`photos/large/${all[i].file}`); });   /* this one, then its neighbours */
      box.querySelector("b").textContent = `${at + 1} / ${all.length}`;
    };
    const turn = (n, smooth = true) => { at = (n + all.length) % all.length; note(); reel.scrollTo({ left: at * reel.clientWidth, behavior: smooth && !calm ? "smooth" : "instant" }); aim = at; };
    let aim = start;
    reel.addEventListener("scroll", () => { const n = Math.round(reel.scrollLeft / reel.clientWidth); if (n === aim) aim = -1; if (aim < 0 && n !== at) { at = n; note(); } }, { passive: true });
    const size = new ResizeObserver(() => reel.scrollTo({ left: at * reel.clientWidth, behavior: "instant" })); size.observe(reel);
    const shut = () => { size.disconnect(); removeEventListener("keydown", keys, true); removeEventListener("hashchange", shut); box.remove(); document.documentElement.classList.remove("viewing"); back?.focus?.({ preventScroll: true }); };
    const keys = e => {
      const go = { ArrowRight: () => turn(at + 1), ArrowLeft: () => turn(at - 1), Escape: shut }[e.key];
      if (go) { e.preventDefault(); e.stopPropagation(); go(); }
      if (e.key === "Tab") { const b = [...box.querySelectorAll("button")], i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); }
    };
    addEventListener("keydown", keys, true); addEventListener("hashchange", shut);
    box.querySelector("#before").onclick = () => turn(at - 1); box.querySelector("#after").onclick = () => turn(at + 1); box.querySelector("#shut").onclick = shut;
    reel.addEventListener("click", e => { if (e.target.tagName !== "IMG") shut(); });
    turn(start, false); box.querySelector("#after").focus({ preventScroll: true });
  };

  /* ---- the pop-up that holds the wall; the page underneath never moves ---- */
  let album = null;
  const openAlbum = from => {
    if (album) return;
    const bg = DISCS.find(d => d.page === "background") || DISCS[0], back = from?.querySelector("button"), box = document.createElement("div");
    box.id = "album"; box.style.cssText = colours(bg);
    box.innerHTML = `<div class="win" role="dialog" aria-modal="true" aria-label="${t(L.photos)}"><div class="strip"><b>${t(L.photos)}</b><i aria-hidden="true"></i></div>
      <button class="arrow" id="unplug" type="button" aria-label="${t(L.close)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
      <div class="screen"><div class="album-top"><p>${t(L.photosHint)}</p>${disc({ ...bg, page: "photos" }, "turn")}</div>${pages.photos()}</div></div>`;
    document.body.append(box); document.documentElement.classList.add("albumed");
    const win = box.firstElementChild, keys = e => {
      if ($("#viewer")) return;                                      /* a large photo is open: it handles the keys */
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); leaveAlbum(); }
      if (e.key === "Tab") { const b = [...box.querySelectorAll("button")], i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1) + b.length) % b.length].focus(); }
    };
    layWall(); wallWatch.observe(box.querySelector(".wall")); addEventListener("keydown", keys, true);
    box.querySelectorAll("[data-photo]").forEach(b => b.onclick = () => openPhoto(+b.dataset.photo));
    box.querySelector("#unplug").onclick = leaveAlbum; box.onclick = e => { if (e.target === box) leaveAlbum(); };
    if (!calm && from) {                                             /* grows out of the button */
      const r = from.getBoundingClientRect(), w = win.getBoundingClientRect();
      win.style.transformOrigin = `${r.left + r.width / 2 - w.left}px ${r.top + r.height / 2 - w.top}px`;
      win.animate({ transform: ["scale(.06)", "none"], opacity: [.3, 1] }, { duration: 300, easing: "cubic-bezier(.2,.8,.3,1)" });
    }
    if (!calm) box.animate({ opacity: [0, 1] }, { duration: 160 });
    box.querySelector("#unplug").focus({ preventScroll: true });
    album = { shut: () => {
      album = null; wallWatch.disconnect(); removeEventListener("keydown", keys, true); document.documentElement.classList.remove("albumed");
      const end = () => { box.remove(); unplug(); back?.focus({ preventScroll: true }); };
      if (calm) return end();
      box.style.pointerEvents = "none"; win.animate({ transform: ["none", "scale(.06)"], opacity: [1, 0] }, { duration: 220, easing: "ease-in", fill: "forwards" });
      box.animate({ opacity: [1, 0] }, { duration: 230, fill: "forwards" }).onfinish = end;
    } };
  };
  /* closing = the browser's Back, so the Back button works too */
  let plugged = null;
  const leaveAlbum = () => { if (plugged?.pushed) history.back(); else { history.replaceState(null, "", "#" + view); show(view); } };
  const IN = "translateX(0)", OUT = "translateX(58px)";
  const plug = holder => {
    if (plugged) return;
    plugged = { holder, pushed: true };
    const open = () => { location.hash = "photos"; };
    if (calm) { holder.classList.add("plugged", "on"); return open(); }
    holder.classList.add("plugged"); sounds.plug();
    holder.querySelector("svg").animate([{ transform: OUT, opacity: 0 }, { transform: OUT, opacity: 1, offset: .3, easing: "cubic-bezier(.5,0,.9,.6)" }, { transform: IN, offset: .82 }, { transform: "translateX(3px)", offset: .9 }, { transform: IN }], { duration: 620 }).onfinish = () => {
      holder.classList.add("on");                                    /* the light comes on */
      holder.querySelector("button").animate({ transform: ["translateX(-3px)", "none"] }, { duration: 130 });
      setTimeout(open, 330);
    };
  };
  const unplug = () => {
    const h = plugged?.holder; plugged = null; if (!h?.isConnected) return;
    h.classList.remove("on"); if (calm) return h.classList.remove("plugged");
    sounds.unplug(); h.querySelector("svg").animate([{ transform: IN, opacity: 1 }, { transform: OUT, opacity: 1, offset: .65 }, { transform: OUT, opacity: 0 }], { duration: 420, easing: "ease-in-out" }).onfinish = () => h.classList.remove("plugged");
  };

  const drawPage = () => {
    const i = DISCS.findIndex(d => d.page === view), box = $("#page");
    box.className = view === "all" ? "all" : "";
    if (view === "all") {
      box.innerHTML = `<div class="gutter" id="intro"><div class="in"><h1>${t(SITE.name)}</h1><p><b>${t(SITE.role)}. ${t(SITE.status)}.</b></p><p class="soft">${t(SITE.intro)}</p>
        <div class="row" style="margin-top:22px"><a class="btn" href="#menu">${t(L.menu)}</a></div></div></div>` + each(DISCS, d => sheet(d, "h2"));
    } else {
      const a = DISCS[(i + N - 1) % N], b = DISCS[(i + 1) % N];
      box.innerHTML = `<nav id="progress" class="gutter" aria-label="${t(L.menu)}"><b>${t(L.step)} ${i + 1}/${N}</b>${DISCS.map((d, k) => `<a href="#${d.page}" class="${k <= i ? "done" : ""}" style="${colours(DISCS[i])}" aria-label="${t(L[d.page])}"><i></i></a>`).join("")}</nav>` + sheet(DISCS[i], "h1") + `<nav id="pager" class="gutter">
        <a href="#${a.page}">${mini(a)}<span>${t(L[a.page])}</span></a><a class="btn alt" href="#menu">${t(L.eject)}</a>
        <a href="#${b.page}">${mini(b)}<span>${t(L.nextPage)} ${t(L[b.page])}</span></a></nav>`;
    }
    box.querySelectorAll(".usb").forEach(h => h.firstElementChild.onclick = () => plug(h));
    watcher?.disconnect(); box.querySelectorAll(".diagram, .emblem").forEach(e => watcher?.observe(e));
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
    plug: () => { note(180, .07, .09, .5); note(523, .16, .05, .62); note(784, .24, .05, .76); },
    unplug: () => { note(784, .16, .05); note(523, .24, .05, .13); },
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

  /* ---- speed: the background adapts to the computer ----
     tier 0: every frame. tier 1: every other frame. tier 2: every third frame, slightly lower resolution.
     Everybody starts at 1. Fast computers move up, slow ones move down; the discs always get every frame. */
  let sheets = {};                                                   /* disc pictures already resized for this screen */
  let tier = 1, locked = false, count = 0, slow = 0, seen = 0, oldTier = 1;
  const judge = gap => {
    seen++; if (gap > 24) slow++;
    if (seen < 90) return;
    const share = slow / seen; seen = slow = 0;
    if (share > .25 && tier < 2) { tier++; locked = true; } else if (share < .03 && tier === 1 && !locked) tier = 0;
    if ((tier === 2) !== (oldTier === 2)) resizeSky();
    oldTier = tier;
  };

  /* the background canvas covers only what is visible between the two side panels */
  const back = $("#glow"), wash = back.getContext("2d"), bar = $("#bar"), lamp = $("#lamp"), eq = $("#eq"), eqPen = eq.getContext("2d");
  let skyX = 0, skyW = 1, stageW = 1, barW = 1, dirty = true, word = null, wordKey = "", rim = null, stripe = null, stripeKey = "";
  const resizeSky = () => {
    const k = Math.min(devicePixelRatio || 1, 1.5) * (tier === 2 ? .75 : 1);
    sky.width = Math.round(skyW * k); sky.height = Math.round(H * k); pen.setTransform(k, 0, 0, k, -skyX * k, 0); wordKey = "";
  };
  const measure = () => {
    const r = stage.getBoundingClientRect(), c = $("#console").getBoundingClientRect(), p = $("#popup").getBoundingClientRect(), q = $("#player").getBoundingClientRect();
    if (!r.width) return;
    size = Math.min(r.height, r.width * (innerWidth < 700 ? .74 : .64), 440); size = Math.floor(size / 2) * 2;
    stage.style.setProperty("--size", size + "px");
    well = { y: c.top + c.height * .31 - r.top - r.height / 2, w: c.width * .46 };
    W = innerWidth; H = innerHeight; stageW = stage.clientWidth;
    skyX = p.width ? Math.floor(p.right - 24) : 0; skyW = p.width ? Math.ceil(q.left + 24) - skyX : W;
    sky.style.left = skyX + "px"; sky.style.width = skyW + "px";
    back.width = Math.ceil(W / 8); back.height = Math.ceil(H / 8); dirty = true;
    sheets = {};
    const e = eq.getBoundingClientRect(); eq.width = Math.max(1, Math.round(e.width)); eq.height = 26;
    resizeSky();
  };

  const rgba = (c, o) => `rgba(${c.map(Math.round)},${o})`;
  /* soft light in the colour of the disc: redrawn only while the colour is changing */
  const drawGlow = () => {
    const d = DISCS[mod(target)], a = rgb(d.light), b = rgb(d.dark);
    if (!dirty && a.every((v, i) => Math.abs(v - glow[i]) < .6) && b.every((v, i) => Math.abs(v - deep[i]) < .6)) return;
    dirty = false;
    const step = 1 - Math.pow(.95, [1, 2, 3][tier]);
    glow = glow.map((v, i) => v + (a[i] - v) * step); deep = deep.map((v, i) => v + (b[i] - v) * step);
    const w = back.width, h = back.height, base = wash.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, "#050c34"); base.addColorStop(.5, "#0e2c96"); base.addColorStop(1, "#040a2c");
    wash.fillStyle = base; wash.fillRect(0, 0, w, h);
    const g = wash.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, Math.max(w, h) * .5);
    g.addColorStop(0, rgba(glow, .5)); g.addColorStop(.3, rgba(deep, .6)); g.addColorStop(1, rgba(deep, 0));
    wash.fillStyle = g; wash.fillRect(0, 0, w, h);
  };

  /* rays, giant type, instrument rings and floating glass cubes */
  const cubes = Array.from({ length: 6 }, (_, i) => ({ x: (i * .381 + .06) % 1, y: (i * .618 + .1) % 1, z: .35 + (i * .27) % .65, r: i * 1.3 }));
  const corners = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
  const faceInk = faces.map((f, k) => `rgba(${k % 2 ? "120,200,255" : "230,245,255"},${.07 + .05 * (k % 3)})`);
  const ringInk = [0, 1, 2, 3].map(i => `rgba(215,236,255,${.34 - i * .06})`), ringW = [7, 1.5, 12, 2], solid = [], dash = [3, 9];
  /* the giant word is painted once, then only slid sideways */
  const makeWord = tall => {
    const text = raw(L[DISCS[mod(target)].page]).toUpperCase() + "  ", key = text + tall + sky.width; if (key === wordKey) return;
    wordKey = key; const k = sky.height / H, c = document.createElement("canvas"), p = c.getContext("2d"), font = `${tall}px Michroma, sans-serif`;
    p.font = font; const one = p.measureText(text).width;
    c.width = Math.ceil(one * k); c.height = Math.ceil(tall * 1.3 * k); p.setTransform(k, 0, 0, k, 0, 0);
    p.font = font; p.textBaseline = "middle"; p.fillStyle = "rgba(200,228,255,.035)"; p.fillText(text, 0, tall * .65);
    word = { c, one, h: tall * 1.3 };
  };
  const drawSky = time => {
    const cx = W / 2, cy = H * .42, far = Math.max(W, H), small = W < 800, endX = skyX + skyW;
    pen.clearRect(skyX, 0, skyW, H);
    pen.beginPath();
    for (let i = 0; i < 18; i++) {                                   /* rays */
      const w = .018 + .03 * ((i * 5) % 7) / 7, q = i * .349 + time * .025;
      pen.moveTo(cx, cy); pen.lineTo(cx + Math.cos(q - w) * far, cy + Math.sin(q - w) * far); pen.lineTo(cx + Math.cos(q + w) * far, cy + Math.sin(q + w) * far); pen.closePath();
    }
    pen.fillStyle = "rgba(190,225,255,.07)"; pen.fill();
    const tall = Math.max(64, W * .085); makeWord(tall);
    for (let i = 0; i < 5; i++) {
      let x = (i % 2 ? -1 : 0) * tall * 4 - ((time * (i % 2 ? -9 : 12)) % word.one) - word.one; const y = H * .12 + i * tall * 1.06 - word.h / 2;
      while (x + word.one < skyX) x += word.one;
      for (; x < endX; x += word.one) pen.drawImage(word.c, x, y, word.one, word.h);
    }
    for (let i = 0; i < 4; i++) {                                    /* rings */
      const r = size * (.6 + i * .17), q = time * (i % 2 ? -.18 : .13) + i;
      pen.lineWidth = ringW[i]; pen.strokeStyle = ringInk[i]; pen.setLineDash(i === 2 ? dash : solid);
      for (let k = 0; k < 3; k++) { const s = [0, 2.2, 4.1][k]; pen.beginPath(); pen.arc(cx, cy, r, q + s, q + s + 1 + k * .3); pen.stroke(); }
    }
    pen.setLineDash(solid); pen.lineWidth = 1; pen.strokeStyle = "rgba(225,242,255,.5)";
    for (const c of cubes) {                                         /* glass cubes */
      const s = (15 + 38 * c.z) * (small ? .55 : 1), e = small ? .2 : .5, x = (c.x < .5 ? c.x * e : 1 - (1 - c.x) * e) * W + Math.sin(time * .2 + c.r) * 24;
      if (x + s * 2 < skyX || x - s * 2 > endX) continue;            /* hidden behind a panel */
      const y = ((c.y * (H + 200) - time * 11 * c.z) % (H + 200) + H + 200) % (H + 200) - 100;
      const u = time * .25 + c.r, v = time * .17 + c.r * 2, cu = Math.cos(u), su = Math.sin(u), cv = Math.cos(v), sv = Math.sin(v);
      const p = corners.map(([X, Y, Z]) => [x + (X * cu + Z * su) * s, y + (Y * cv - (Z * cu - X * su) * sv) * s]);
      faces.forEach((f, k) => {
        pen.beginPath(); for (const n of f) pen.lineTo(p[n][0], p[n][1]); pen.closePath();
        pen.fillStyle = faceInk[k]; pen.fill(); pen.stroke();
      });
    }
  };

  /* the little equaliser */
  const bars = Array.from({ length: 22 }, (_, i) => ({ t: .5 + (i * 37 % 60) / 70, o: i * 53 % 90 / 60 }));
  const drawEq = time => {
    if (eq.width < 2) return;
    const d = DISCS[mod(target)], h = 22, w = (eq.width - 20 - 42) / 22;
    if (stripeKey !== d.light) { stripeKey = d.light; stripe = document.createElement("canvas"); stripe.width = 1; stripe.height = h; const p = stripe.getContext("2d"); p.fillStyle = d.light; for (let y = 1; y < h; y += 4) p.fillRect(0, y, 1, 3); }
    eqPen.clearRect(0, 0, eq.width, 26);
    bars.forEach((b, i) => { const c = ((time + b.o) / b.t) % 2, s = .12 + .78 * ease(c > 1 ? 2 - c : c); eqPen.drawImage(stripe, 10 + i * (w + 2), 4 + h * (1 - s), w, h * s); });
  };

  /* ---- the discs of the wheel ----
     Each one is a single canvas: picture + title (turning), then metal and light, then shade.
     The front disc is repainted as it turns; the others only when they have visibly moved. */
  const load1 = (src, first, done) => {
    const im = new Image(); im.decoding = "async"; im.fetchPriority = first ? "high" : "low";
    im.onload = () => { sheets = {}; done?.(); }; im.onerror = () => fallback(im) || done?.(); im.src = pic(src); return im;
  };
  /* The disc shown first and the metal on top are fetched alone, so they appear as soon as possible;
     the other discs follow right after. */
  const front = Math.max(0, DISCS.findIndex(d => d.page === location.hash.slice(1))), photos = {};
  let waiting = 2;
  const rest = () => { waiting = 0; DISCS.forEach(d => photos[d.page] ||= load1(`img/disc-${d.page}.webp`)); };
  const firstDone = () => --waiting === 0 && rest();
  const metal = load1("img/disc-top.webp", true, firstDone);
  photos[DISCS[front].page] = load1(`img/disc-${DISCS[front].page}.webp`, true, firstDone);
  setTimeout(() => waiting && rest(), 2500);                            /* never wait longer than this */
  const ready = im => im?.complete && im.naturalWidth;
  const blank = px => { const c = document.createElement("canvas"); c.width = c.height = px; return c; };
  const sheetFor = (key, px, paint) => {
    const k = key + px; if (sheets[k]) return sheets[k];
    const c = blank(px), p = c.getContext("2d"); p.imageSmoothingQuality = "high"; p.scale(px / 400, px / 400); paint(p); return sheets[k] = c;
  };
  const arcText = (p, text, font, gap, radius, under, outline) => {   /* letters along a circle */
    p.font = `${font}px Michroma, sans-serif`; p.textAlign = "center"; p.lineJoin = "round"; p.lineWidth = outline; p.strokeStyle = "#06104a"; p.fillStyle = "#fff";
    const wide = [...text].map(ch => p.measureText(ch).width + gap), total = wide.reduce((a, b) => a + b, 0);
    for (const pass of ["strokeText", "fillText"]) {
      let at = -total / 2;
      [...text].forEach((ch, i) => { const q = (at + (wide[i] - gap) / 2) / radius; at += wide[i]; p.save(); p.translate(200, 200); p.rotate(under ? -q : q); p[pass](ch, 0, under ? radius : -radius); p.restore(); });
    }
  };
  const printed = (d, i, px) => sheetFor(d.page + lang, px, p => {
    p.drawImage(photos[d.page], 0, 0, 400, 400);
    const title = raw(L[d.page]);
    arcText(p, title.toUpperCase(), Math.min(23, 440 / (title.length * .95)), 1, 167, false, 5);
    arcText(p, `${SITE.name.toUpperCase()} \u2022 DISC ${i + 1}/${N} \u2022 EN/FR`, 9, 1.5, 180, true, 3);
  });
  const paintDisc = (el, i, s, shade, mine) => {
    if (!ready(photos[DISCS[i].page]) || !ready(metal)) return;
    const full = Math.round(size * Math.min(devicePixelRatio || 1, 2)), px = s > (el._px === full ? .56 : .64) ? full : Math.round(full / 2);
    const old = el._px === px && el._sheets === sheets;
    if (old && Math.abs(shade - el._dark) < .012 && Math.abs(angles[i] - el._turn) < (mine ? .02 : .45)) return;
    const c = el._art, p = el._pen;
    if (!old) { if (c.width !== px) c.width = c.height = px; el._px = px; el._sheets = sheets; }
    el._dark = shade; el._turn = angles[i];
    const h = px / 2, q = angles[i] * Math.PI / 180, co = Math.cos(q), si = Math.sin(q);
    p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, px, px);
    p.setTransform(co, si, -si, co, h, h); p.drawImage(printed(DISCS[i], i, px), -h, -h);
    p.setTransform(1, 0, 0, 1, 0, 0); p.drawImage(sheetFor("metal", px, p => p.drawImage(metal, 0, 0, 400, 400)), 0, 0);
    if (shade > .004) { p.globalAlpha = shade; p.fillStyle = "#050b34"; p.beginPath(); p.arc(h, h, h, 0, 6.2832); p.moveTo(h + px * .0438, h); p.arc(h, h, px * .0438, 0, 6.2832); p.fill("evenodd"); p.globalAlpha = 1; }
  };

  /* writes a style only when it has really changed */
  const put = (el, name, value) => { const k = "_" + name; if (el[k] !== value) { el[k] = value; el.style[name] = value; } };
  const frame = ms => {
    if (view !== "menu") { running = false; return; }
    requestAnimationFrame(frame);
    const gap = ms - last, dt = Math.min(gap / 1000 || 0, .05); last = ms;
    if (gap < 400) judge(gap);
    if (!dragging) pos += (target - pos) * (calm ? 1 : 1 - Math.exp(-dt * 5.5));
    if (!dragging && Math.abs(target - pos) < .0004) pos = target;
    if (way) load += way > 0 ? dt / 2 : -dt / .9;
    if (way > 0 && load >= 1) { load = 1; way = 0; opened(); }
    if (way < 0 && load <= 0) { load = 0; way = 0; }
    const busy = load > 0, reading = way > 0 && load > .42;
    if (busy !== menu._busy) menu.classList.toggle("busy", menu._busy = busy);
    if (reading !== menu._reading) menu.classList.toggle("reading", menu._reading = reading);
    const fall = ease(load / .5), read = ease((load - .45) / .5), front = mod(target), wide = Math.min(size * 1.75, stageW * .6);
    els.forEach((el, i) => {
      let off = mod(i - pos); if (off > N / 2) off -= N;
      const a = off / N * 2 * Math.PI, near = (Math.cos(a) + 1) / 2, mine = i === front;
      let x = Math.sin(a) * wide, y = (near - 1) * size * .16, s = .34 + .66 * near ** 1.5, rx = 0;
      if (mine) { y += (well.y - y) * fall; y -= Math.sin(fall * Math.PI) * size * .12; s += (well.w / size - s) * fall; rx = 78 * fall; }
      else { x *= 1 + fall * .9; }
      angles[i] += dt * (calm ? 0 : mine ? 22 + 1100 * read : 5);
      put(el, "zIndex", mine && load ? 200 : Math.round(near * 100));
      put(el, "opacity", mine ? 1 : +(1 - fall).toFixed(3));
      const flat = mine && !fall && Math.abs(a) < .0005;                  /* at rest: no 3D needed, the sharpest and cheapest case */
      put(el, "visibility", Math.abs(x) - size * s * .5 > stageW / 2 + 30 || (!mine && fall > .995) ? "hidden" : "visible");   /* completely behind a panel */
      put(el, "transform", flat ? "none" : `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)}) perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${(-Math.sin(a) * 46).toFixed(2)}deg)`);
      if (el._visibility === "visible") paintDisc(el, i, s, (1 - near) * .72, mine);
    });
    put(bar, "transform", `scaleX(${(.024 + .976 * ease((load - .42) / .56)).toFixed(3)})`);
    if (count++ % (tier + 1) === 0) {
      put(lamp, "opacity", +(.35 + .65 * Math.max(fall, .5 + .5 * Math.sin(ms / 700))).toFixed(2));
      drawGlow(); drawSky(ms / 1000); drawEq(ms / 1000);
    }
  };
  const run = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };

  /* the screen fills with the disc's colour, then the page appears */
  const opened = () => {
    const id = DISCS[mod(target)].page, iris = $("#iris");
    if (calm || !iris.animate) return go(id);
    const c = $("#console").getBoundingClientRect(), x = c.left + c.width / 2, y = c.top + c.height * .33;
    const far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * 1.04;     /* a disc of light that grows over the screen */
    iris.style.cssText = `left:${x}px;top:${y}px`; iris.hidden = false;
    const grow = iris.animate({ transform: ["scale(0)", `scale(${far / 200})`] }, { duration: 480, easing: "ease-in", fill: "forwards" });
    grow.onfinish = () => {
      go(id);
      requestAnimationFrame(() => iris.animate({ opacity: [1, 0] }, { duration: 420 }).onfinish = () => { iris.hidden = true; grow.cancel(); });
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
  document.fonts?.ready.then(() => { wordKey = ""; sheets = {}; measure(); });
  document.fonts?.load("20px Michroma").then(() => { wordKey = ""; sheets = {}; }, () => {});

  /* ============ MOVING BETWEEN MENU AND PAGES ============ */
  const go = id => { if (location.hash !== "#" + id) location.hash = id; show(id); };
  const show = id => {
    if (id === "photos" && SITE.photos?.length) {                      /* the pop-up, over the page that has its button */
      if (view !== "background" && view !== "all") show("background");
      if (!plugged) { const h = $(".usb"); h?.classList.add("plugged", "on"); plugged = { holder: h, pushed: false }; }
      return openAlbum(plugged.holder);
    }
    album?.shut();
    if (id !== "all" && !DISCS.some(d => d.page === id)) id = "menu";
    if (id === view) return;
    const from = view, i = DISCS.findIndex(d => d.page === id);
    view = id;
    if (i >= 0) { target = pos = i; }
    document.body.classList.toggle("menu", id === "menu");
    menu.hidden = sky.hidden = back.hidden = id !== "menu"; $("#page").hidden = id === "menu";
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
    $("#brand").innerHTML = `<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M8 2L2 8l6 6"/></svg><img src="${pic(`img/mini-${t(DISCS[0].page)}.webp`)}" alt=""><span>${t(SITE.name)}</span>`;
    $("#brand").title = raw(L.menu); $("#brand").setAttribute("aria-label", `${SITE.name}, ${raw(L.menu)}`);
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
    stage.insertAdjacentHTML("afterbegin", each(DISCS, d => `<button type="button" aria-label="${t(L[d.page])}"><canvas></canvas></button>`));
    els = [...stage.querySelectorAll(":scope > button:not(.arrow)")];
    els.forEach(e => { e._art = e.firstElementChild; e._pen = e._art.getContext("2d"); });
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

  /* Once the page is ready and the browser is idle, the small pictures of the other pages are
     fetched quietly, so opening a disc is instant. Skipped when the visitor asks to save data. */
  const warm = () => {
    const names = new Set(Object.values(extraIcons).concat("briefcase")), walk = v => v && typeof v === "object" && Object.entries(v).forEach(([k, x]) => k === "icon" && typeof x === "string" ? names.add(x) : walk(x));
    walk(SITE);
    const list = ["img/star.webp", ...DISCS.map(d => `img/mini-${d.page}.webp`), ...[...names].map(n => `img/icon-${n}.webp`)];
    list.forEach(src => { const im = new Image(); im.fetchPriority = "low"; im.onerror = () => fallback(im); im.src = pic(src); });
  };
  const later = () => (self.requestIdleCallback || setTimeout)(warm, { timeout: 3000 });
  if (!navigator.connection?.saveData) document.readyState === "complete" ? later() : addEventListener("load", later, { once: true });

  /* Repeat visits: sw.js keeps pictures and fonts on the device (only on a real web address). */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}), { once: true });
}
