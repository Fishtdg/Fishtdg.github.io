/* The custom hand cursor. Its size is the "cursor" line in content.js (0 turns it off).
   The pictures are img/hand-point.webp, hand-press.webp and hand-grab.webp: strips of 20
   small frames (34 x 34) of a hand turning around its fingertip, played one after the other.
   It only appears with a mouse: phones, tablets and pens keep their normal behaviour.

   HOW IT STAYS SMOOTH: the hand is given to the computer as a real mouse cursor, so it
   follows the mouse instantly even when the page is busy. Browsers refuse large cursors
   that stick out of the window, so near the edges the page draws the same hand itself.
   It also does so in Safari, and when index.html is opened by double-clicking the file. */
if (SITE.cursor) {
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FRAMES = 20, CELL = 34, S = SITE.cursor, SIZE = CELL * S;
  const HOT = { point: [12 * S, S], over: [12 * S, S], press: [12 * S, S], grab: [8 * S, 14 * S] };   /* the exact click point */
  const agent = navigator.userAgent; let native = /Chrome|Firefox/.test(agent) && !/Mobile|Android/.test(agent) && SIZE + 24 <= 128;

  /* ---- every frame, ready to use: point, over (with the blue corners), press, grab ---- */
  const art = {}, strips = {};
  const corner = (p, x, y, half) => {                                /* four pixel corners around the fingertip */
    p.fillStyle = "#35b4ff";
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const cx = x + a * half, cy = y + b * half;
      p.fillRect(a < 0 ? cx : cx - 9, b < 0 ? cy : cy - 3, 9, 3); p.fillRect(a < 0 ? cx : cx - 3, b < 0 ? cy : cy - 9, 3, 9);
    }
  };
  const bake = () => {
    const dense = devicePixelRatio > 1 ? 2 : 1;
    for (const kind of ["point", "over", "press", "grab"]) {
      const ring = kind === "over" || kind === "press", [hx, hy] = HOT[kind], left = ring ? Math.max(0, 24 - hx) : 0, top = ring ? Math.max(0, 24 - hy) : 0;
      const x = hx + left, y = hy + top, strip = strips[kind === "over" ? "point" : kind];
      art[kind] = Array.from({ length: FRAMES }, (_, i) => {
        const c = document.createElement("canvas"), p = c.getContext("2d");
        c.width = (SIZE + left) * dense; c.height = (SIZE + top) * dense; p.scale(dense, dense); p.imageSmoothingEnabled = false;
        const step = Math.floor(i * 8 / FRAMES), half = kind === "press" ? 18 : 24 - 3 * (step < 4 ? step : 7 - step);
        if (ring) corner(p, x, y, half);
        p.drawImage(strip, i * CELL, 0, CELL, CELL, left, top, SIZE, SIZE);
        let url = ""; const keep = new Image();                           /* kept decoded, so swapping never flickers */
        if (native) try { url = c.toDataURL(); keep.src = url; } catch { native = false; }
        return { c, x, y, keep, css: `${dense > 1 ? `image-set(url(${url}) 2x)` : `url(${url})`} ${x} ${y}, auto` };
      });
    }
  };

  /* how far the hand reaches around the click point, plus a little margin */
  let reach = { l: 0, r: 0, t: 0, b: 0 };
  const nearEdge = () => !native || x < reach.l || y < reach.t || x > innerWidth - reach.r || y > innerHeight - reach.b;

  /* ---- the copy drawn by the page, for the edges and for Safari ---- */
  const hand = document.createElement("canvas"), ink = hand.getContext("2d");
  hand.id = "hand"; hand.setAttribute("aria-hidden", "true"); hand.width = hand.height = 1;

  let x = 0, y = 0, kind = "point", frame = 0, pace = 1, last = 0, timer = 0, here = null, over = false, down = false, hold = false, startX = 0, wheel = false, drawn = null, own = false, ready = false;
  const now = () => art[kind][Math.floor(frame)];
  const place = () => { const a = now(); hand.style.transform = `translate(${Math.round(x) - a.x}px,${Math.round(y) - a.y}px)`; };
  const paint = () => {
    const a = now(); if (drawn === a) return; drawn = a;
    if (hand.width !== a.c.width || hand.height !== a.c.height) { hand.width = a.c.width; hand.height = a.c.height; } else ink.clearRect(0, 0, hand.width, hand.height);
    hand.style.width = a.c.width / (devicePixelRatio > 1 ? 2 : 1) + "px"; ink.drawImage(a.c, 0, 0);
  };
  const wear = el => {                                               /* only the element under the mouse is touched */
    if (here && here !== el) here.style.removeProperty("cursor");
    here = el; if (el?.style) el.style.setProperty("cursor", own ? "none" : now().css, "important");
  };
  const refresh = () => {
    if (!ready || !here) return;
    kind = hold ? "grab" : down ? "press" : over ? "over" : "point";
    own = nearEdge();
    hand.hidden = !own; if (own) { paint(); place(); }
    wear(here);
  };
  const tick = () => {                                               /* the hand turns ten times a second, faster over a button */
    const t = performance.now(), dt = Math.min((t - last) / 1000, .25); last = t;
    if (document.hidden || !here) { clearInterval(timer); timer = 0; return; }
    if (here.isConnected === false) look(document.elementFromPoint(x, y));
    pace += ((over ? 1.8 : 1) - pace) * .4;
    const before = Math.floor(frame); frame = (frame + dt * 10 * pace) % FRAMES;
    if (Math.floor(frame) !== before) refresh();
  };
  const wake = () => { if (!timer && !calm) { last = performance.now(); timer = setInterval(tick, 50); } };
  const look = target => {
    const el = target instanceof Element ? target : root; if (el === here) return false;
    over = !!el.closest("a, button, [role=button]");
    if (here) here.style.removeProperty("cursor"); here = el; return true;
  };
  const hide = () => { if (here) here.style.removeProperty("cursor"); here = null; hand.hidden = true; down = hold = false; };

  let wasOwn = null;
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || !ready) return hide();
    x = e.clientX; y = e.clientY; if (x >= root.clientWidth) return hide();   /* over the scrollbar */
    const fresh = look(e.target), grabbed = hold; if (down && wheel && Math.abs(x - startX) > 8) hold = true;
    const mustOwn = nearEdge();
    if (fresh || hold !== grabbed || mustOwn !== wasOwn) { wasOwn = mustOwn; refresh(); wake(); } else if (own) place();
  }, { passive: true });
  addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return hide();
    startX = e.clientX; wheel = !!e.target.closest?.("#stage") && !e.target.closest(".arrow"); down = true; refresh();
  });
  const release = () => { if (down || hold) { down = hold = false; refresh(); } };
  addEventListener("pointerup", release); addEventListener("pointercancel", release); addEventListener("blur", release);
  const again = () => { if (here && look(document.elementFromPoint(x, y))) refresh(); };
  let queued = false;
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; again(); }); } }, { passive: true });
  addEventListener("hashchange", () => setTimeout(again, 60));       /* the page under the hand has changed */
  document.addEventListener("visibilitychange", () => { if (!document.hidden && here) wake(); });
  document.addEventListener("mouseleave", hide);

  /* fetched and prepared only once the page has finished loading, and never on touch-only devices */
  const start = () => Promise.all(["point", "press", "grab"].map(n => { const im = strips[n] = new Image(); im.src = `img/hand-${n}.webp`; return im.decode(); })).then(() => {
    bake();
    const dense = devicePixelRatio > 1 ? 2 : 1, all = Object.values(art).map(a => a[0]), most = f => Math.max(...all.map(f)) + 12;
    reach = { l: most(a => a.x), t: most(a => a.y), r: most(a => a.c.width / dense - a.x), b: most(a => a.c.height / dense - a.y) };
    hand.hidden = true; document.body.append(hand); ready = true;
    /* what the browser shows for the instant before the script reacts */
    const rule = document.createElement("style"), first = native ? art.point[0].css : "none";
    rule.textContent = `@media (hover: hover) and (pointer: fine) { *, *::before, *::after { cursor: ${first} !important; } }`;
    document.head.append(rule);
  }, () => {});                                                      /* pictures missing or blocked: the normal cursor stays */
  const idle = () => (self.requestIdleCallback || setTimeout)(start, { timeout: 1500 });
  if (matchMedia("(any-pointer: fine)").matches) document.readyState === "complete" ? idle() : addEventListener("load", idle, { once: true });
}
