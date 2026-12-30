/* ALL ANIMATION, built on Motion (https://motion.dev/docs).
   Start with the numbers in TUNE. */
const { animate, scroll, inView, hover, stagger, springValue } = Motion;

const TUNE = {
  level: { stiffness: 120, damping: 20 },   // how fast a circle reacts
  lean: { stiffness: 70, damping: 11 },     // how it leans toward the cursor
  leanBy: .16,      // how far it leans, relative to its size
  ripple: .055,     // how much its edge ripples at full volume
  headline: { type: "spring", stiffness: 170, damping: 24 },
  headlineGap: .045,
  hover: { type: "spring", stiffness: 220, damping: 16 },
  wipe: { duration: .6, ease: [.7, 0, .2, 1] },          // circle between pages
  arrive: { stiffness: 90, damping: 12 },                // circles popping in on load
};

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const all = (sel, root = document) => [...root.querySelectorAll(sel)];

let cleanups = [];
const keep = stop => { if (typeof stop === "function") cleanups.push(stop); };
function stopMotion() { cleanups.forEach(f => f()); cleanups = []; }

// Tie an animation to an element's path through the screen.
const scrub = (el, frames, target, offset, options = {}) =>
  keep(scroll(animate(el, frames, { ease: "linear", ...options }), { target, offset }));

// Panels are sticky, so progress is measured on the .mark just before each one.
// 64px is the header height.
const ARRIVE = ["start end", "start 64px"];

// Runs before the page scrolls to its place, because it changes the page height.
function prepare(root) {
  const hero = root.querySelector(".hero");
  if (hero && !calm()) {
    // Only pin the opening when all of it fits on the screen
    const room = parseFloat(getComputedStyle(hero.firstElementChild).paddingTop) + parseFloat(getComputedStyle(hero.firstElementChild).paddingBottom);
    if (hero.querySelector(".opening").offsetHeight + hero.querySelector(".field").offsetHeight + room <= innerHeight + 1) hero.classList.add("pin");
  }
  if (hero && !hero.classList.contains("pin")) hero.querySelector(".arrive").append(hero.querySelector("#work"));
  if (!calm()) all(".about h2, .ways h3, .arrive h2, .band h3, #experience > h2", root).forEach(h => {
    h.innerHTML = h.innerHTML.split(" ").map(w => `<span class="word"><span>${w}</span></span>`).join(" ");
  });
}

const rise = (words, delay = 0) => animate(words, { y: ["115%", "0%"], fontStretch: ["75%", "100%"] }, { ...TUNE.headline, delay: stagger(TUNE.headlineGap, { startDelay: delay }) });

function startMotion(root) {
  const field = root.querySelector(".field");
  if (field) startField(field);
  if (calm()) return;

  const words = all("h1 .word > span", root);
  if (words.length) rise(words);
  all(".about h2, .ways h3, .band h3, #experience > h2", root).forEach(h => keep(inView(h, () => { rise(all(".word > span", h)); }, { amount: .6 })));

  // Projects: the title rises, the product slides up in front of it
  all(".panel", root).forEach(panel => {
    keep(inView(panel, () => { rise(all(".fit .word > span", panel), .1); }, { amount: .3 }));
    scrub(panel.querySelector(".device"), { y: ["45%", "0%"] }, panel.previousElementSibling, ARRIVE);
    const lift = panel.querySelector(".lift");
    keep(hover(panel, () => {
      animate(lift, { scale: 1.03 }, TUNE.hover);
      return () => animate(lift, { scale: 1 }, TUNE.hover);
    }));
  });
  all(".case .top .device", root).forEach(d => animate(d, { y: ["30%", "0%"] }, { duration: 1.1, ease: [.2, .8, .2, 1] }));
  all(".case .next", root).forEach(n => scrub(n.querySelector(".device"), { y: ["45%", "0%"] }, n, ["start end", "end end"]));

  // Case study: old names get struck out, new ones push in
  all(".renames", root).forEach(list => keep(inView(list, () => {
    all("li", list).forEach((li, i) => {
      animate(li.querySelector("s i"), { scaleX: [0, 1] }, { duration: .5, delay: .25 + i * .16, ease: [.2, .8, .2, 1] });
      animate(li.querySelector("b"), { x: [48, 0], fontStretch: ["75%", "100%"] }, { type: "spring", stiffness: 160, damping: 18, delay: .35 + i * .16 });
    });
  }, { amount: .3 })));
  all(".palettes", root).forEach(p => scrub(p.querySelector(".after"), { clipPath: ["inset(0% 0% 0% 100%)", "inset(0% 0% 0% 0%)"] }, p, ["start 0.75", "end 0.8"]));

  all(".bleed", root).forEach(w => scrub(w.firstElementChild, { y: ["0%", "-9%"] }, w, ["start end", "end start"]));
  all(".results b", root).forEach(b => {
    const [, number, unit] = b.textContent.match(/^(\d+)(.*)$/) || [];
    if (!number) return;
    keep(inView(b, () => {
      const run = animate(0, +number, { duration: 1.3, ease: [.2, .8, .2, 1], onUpdate: v => { b.textContent = Math.round(v) + unit; } });
      keep(() => run.stop());
    }, { amount: .6 }));
  });

  all(".about .photo", root).forEach(p => scrub(p, { scale: [.82, 1] }, p, ["start end", "center center"]));
  // The opening's circles return, one in each experience card
  all(".orb", root).forEach(orb => {
    scrub(orb, { scale: [.35, 1] }, orb.parentElement, ["start end", "start 0.25"]);
  });
}

const clamp = v => Math.max(0, Math.min(1, v)), smooth = v => (v = clamp(v)) * v * (3 - 2 * v), mix = (a, b, t) => a + (b - a) * t;

function startField(field) {
  const stage = field.parentElement, hero = stage.parentElement, title = stage.querySelector(".opening"), arrive = stage.querySelector(".arrive");
  const pinned = hero.classList.contains("pin"), fill = getComputedStyle(document.documentElement).getPropertyValue("--blush");
  let trip = 0, full = 0, top = 0;   // trip: how far the visitor has scrolled through the opening, 0 to 1
  const canvas = stage.querySelector("canvas"), ink = canvas.getContext("2d"), still = calm();
  const areas = all(".area", field).map(el => ({ el, color: el.dataset.color, x: 0, y: 0, r: 1, goal: 0,
    level: springValue(0, TUNE.level), dx: springValue(0, TUNE.lean), dy: springValue(0, TUNE.lean), pop: springValue(still ? 1 : 0, TUNE.arrive) }));
  let width = 0, height = 0, up = .5, audio = null, theremin = null, soundOn = false, frame = 0, visible = false;
  const timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, ms));

  // One row on wide screens, two by two on phones
  function layout() {
    width = field.clientWidth; height = field.clientHeight;
    const cols = width < 760 ? Math.ceil(areas.length / 2) : areas.length, rows = Math.ceil(areas.length / cols), step = 1.78;
    const pad = parseFloat(getComputedStyle(field).paddingLeft), foot = 52;
    const r = Math.min((width - pad * 2) / (2 + (cols - 1) * step), (height - foot) / (2 + (rows - 1) * step) * .97);
    const gap = cols > 1 ? Math.min(r * 1.98, (width - pad * 2 - r * 2) / (cols - 1)) : 0, left = (width - gap * (cols - 1)) / 2;
    areas.forEach((a, i) => {
      a.r = r; a.x = left + (i % cols) * gap; a.y = (height - foot - r * 2 - (rows - 1) * r * step) / 2 + r + Math.floor(i / cols) * r * step;
      a.el.style.cssText = `left:${a.x - r}px;top:${a.y - r}px;width:${r * 2}px;height:${r * 2}px`;
    });
    const sharp = Math.min(devicePixelRatio || 1, 2);
    full = stage.clientHeight; top = field.offsetTop;
    canvas.width = width * sharp; canvas.height = full * sharp;
    ink.setTransform(sharp, 0, 0, sharp, 0, 0);
    draw(0);
  }

  function draw(t) {
    // First the circles gather into one, then that one grows until it is the page.
    const gather = smooth(trip / .42), grow = smooth((trip - .4) / .4) ** 2, cover = Math.hypot(width, full) / 2 * 1.08;
    const midX = width / 2, midY = (full + 64) / 2;
    ink.clearRect(0, 0, width, full);
    const blob = (x, y, size, level, i, color) => {
      ink.beginPath();
      for (let k = 0; k <= 120; k++) {
        const angle = k / 120 * Math.PI * 2;
        const wave = still ? 0 : .006 * Math.sin(3 * angle + t * .9 + i * 2) + TUNE.ripple * level * (.6 * Math.sin((7 + i) * angle + t * 9) + .4 * Math.sin((4 + i) * angle - t * 6));
        ink.lineTo(x + Math.cos(angle) * size * (1 + wave), y + Math.sin(angle) * size * (1 + wave));
      }
      ink.fillStyle = color; ink.fill();
    };
    ink.globalCompositeOperation = "multiply";
    if (grow < 1) areas.forEach((a, i) => {
      const level = a.level.get() * (1 - gather), dx = a.dx.get() * (1 - gather), dy = a.dy.get() * (1 - gather);
      const size = a.r * (.97 + level * .05) * Math.max(0, a.pop.get());
      blob(mix(a.x + dx, midX, gather), mix(top + a.y + dy, midY, gather), mix(size, cover, grow), level, i, a.color);
      a.el.style.translate = `${mix(dx, midX - a.x, gather)}px ${mix(dy, midY - top - a.y, gather)}px`;
    });
    ink.globalCompositeOperation = "source-over";
    if (trip > .3) {
      ink.globalAlpha = smooth((trip - .3) / .2);
      blob(midX, midY, mix(areas[0].r, cover, grow), 0, 0, fill);
      ink.globalAlpha = 1;
    }
  }
  function travel(p) {
    trip = p;
    const gone = 1 - smooth(p / .16), here = smooth((p - .68) / .2);
    areas.forEach(a => { a.el.style.opacity = gone; a.el.style.visibility = gone ? "" : "hidden"; });
    button.style.opacity = gone; button.style.visibility = gone ? "" : "hidden";
    title.style.transform = `translateY(${-smooth(p / .6) * 22}vh)`;
    title.style.visibility = p > .82 ? "hidden" : "";
    arrive.style.opacity = here; arrive.style.transform = `translateY(${(1 - here) * 60}px)`;
    if (p > .12 && areas.some(a => a.goal)) hush();
  }
  const tick = now => { draw(now / 1000); frame = visible ? requestAnimationFrame(tick) : 0; };

  function apply() {
    areas.forEach(a => { if (!still) a.level.set(a.goal); });
    if (soundOn) theremin.play(areas.map(a => a.goal), up);
  }
  function hush() { areas.forEach(a => { a.goal = 0; a.dx.set(0); a.dy.set(0); }); apply(); }
  function reach(x, y) {
    if (trip > .12) return;
    up = 1 - y / height;
    areas.forEach(a => {
      const far = Math.hypot(x - a.x, y - a.y) / a.r;
      a.goal = Math.max(0, Math.min(1, 1 - (far - .3) / 1.9)) ** 1.7;
      if (still) return;
      const pull = a.goal * TUNE.leanBy;
      a.dx.set((x - a.x) * pull); a.dy.set((y - a.y) * pull);
    });
    apply();
  }
  // A single swell, for keyboards and the opening
  function swell(i, size = 1, ms = 900) {
    areas[i].goal = size; apply();
    later(() => { areas[i].goal = 0; apply(); }, ms);
  }
  const roll = () => areas.forEach((_, i) => later(() => { up = .3 + i * .2; swell(i, .8, 1500); }, i * 260));

  const at = e => { areas.forEach(a => a.pop.set(1)); const box = field.getBoundingClientRect(); timers.splice(0).forEach(clearTimeout); reach(e.clientX - box.left, e.clientY - box.top); };
  field.addEventListener("pointermove", at);
  field.addEventListener("pointerdown", at);
  field.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") hush(); });
  field.addEventListener("pointercancel", hush);
  field.addEventListener("pointerleave", hush);
  areas.forEach((a, i) => a.el.addEventListener("focus", () => { if (a.el.matches(":focus-visible")) { up = .6; swell(i); } }));

  const button = field.querySelector(".sound");
  button.addEventListener("click", () => {
    try {
      if (!audio) { audio = new AudioContext(); theremin = createTheremin(audio, areas.length); }
      if (soundOn) hush();
      soundOn = !soundOn;
      audio.resume().catch(() => {});
      button.textContent = soundOn ? "Turn sound off" : "Turn sound on";
      button.setAttribute("aria-pressed", soundOn);
      if (soundOn) { hush(); roll(); }
    } catch { button.hidden = true; }
  });
  const away = () => { if (document.hidden) hush(); };
  document.addEventListener("visibilitychange", away);

  const sizes = new ResizeObserver(layout);
  sizes.observe(stage);
  layout();
  if (pinned) keep(scroll(travel, { target: hero, offset: ["start start", "end end"] }));
  if (!still) {
    areas.forEach((a, i) => later(() => a.pop.set(1), 150 + i * 110));
    all("b,span", field).forEach(el => animate(el, { opacity: [0, 1] }, { duration: .5, delay: .55 }));
    keep(inView(stage, () => {
      visible = true; if (!frame) frame = requestAnimationFrame(tick);
      return () => { visible = false; hush(); };
    }));
    later(roll, 1100);
  }
  keep(() => { visible = false; cancelAnimationFrame(frame); timers.forEach(clearTimeout); sizes.disconnect(); document.removeEventListener("visibilitychange", away); audio?.close(); });
}
