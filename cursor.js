/* The custom hand cursor. Its size is the "cursor" line in content.js (0 turns it off).
   The pictures are img/hand-point.png, hand-press.png and hand-grab.png: strips of 20
   small frames (34 x 34) of a hand turning around its fingertip, played one after the other.
   It only appears with a mouse: phones, tablets and pens keep their normal behaviour. */
if (SITE.cursor) {
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hand = document.createElement("div");
  hand.id = "hand"; hand.setAttribute("aria-hidden", "true"); hand.style.setProperty("--hand", SITE.cursor + "px");
  hand.innerHTML = `<i></i><b><u class="point"></u><u class="press"></u><u class="grab"></u></b>`;
  document.body.append(hand);

  let x = 0, y = 0, frame = 0, pace = 1, last = 0, moving = false;
  const place = () => hand.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  const FRAMES = 20, strips = hand.querySelectorAll("u");
  const swing = now => {                                 /* turns all the time */
    if (!root.classList.contains("has-hand")) { moving = false; return; }
    const dt = Math.min((now - last) / 1000, .05); last = now;
    pace += ((hand.classList.contains("over") ? 1.8 : 1) - pace) * .08;      /* livelier over something clickable */
    frame = (frame + dt * 10 * pace) % FRAMES;
    const show = (Math.floor(frame) * 100 / (FRAMES - 1)) + "% 0";
    strips.forEach(u => u.style.backgroundPosition = show);
    requestAnimationFrame(swing);
  };
  const look = target => {
    const el = target instanceof Element ? target : null;
    hand.classList.toggle("over", !!el?.closest("a, button, [role=button]"));
  };
  const hide = () => { root.classList.remove("has-hand"); hand.classList.remove("down", "hold"); };

  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return hide();
    root.classList.add("has-hand");
    x = e.clientX; y = e.clientY; place(); look(e.target);
    if (hand.classList.contains("down") && Math.abs(x - hand.startX) > 8 && hand.onWheel) hand.classList.add("hold");
    if (!moving && !calm) { moving = true; last = performance.now(); requestAnimationFrame(swing); }
  }, { passive: true });
  addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return hide();
    hand.startX = e.clientX; hand.onWheel = !!e.target.closest?.("#stage") && !e.target.closest(".arrow");
    hand.classList.add("down");
  });
  const release = () => hand.classList.remove("down", "hold");
  addEventListener("pointerup", release); addEventListener("pointercancel", release); addEventListener("blur", release);
  const again = () => root.classList.contains("has-hand") && look(document.elementFromPoint(x, y));
  addEventListener("scroll", again, { passive: true });
  addEventListener("hashchange", () => setTimeout(again, 60));       /* the page under the hand has changed */
  document.addEventListener("mouseleave", hide);
}
