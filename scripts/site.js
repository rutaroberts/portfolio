/* Turns content.js into the page. You should rarely need to touch this. */
{
  const C = CONTENT, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const tint = c => `color-mix(in srgb, ${c} 30%, white)`;   // same mix as .band in site.css
  const colors = p => `style="--ground:${esc(p.ground)};--text:${esc(p.text)};--accent:${esc(p.accent)}"`;
  // Giant title, small print under it, product at the bottom
  const poster = (p, tag, left, right) => `
    <${tag} class="fit" aria-label="${esc(p.title)}">${(p.poster || p.title).split(" ").map(w => `<span class="word" aria-hidden="true"><span>${esc(w)}</span></span>`).join(" ")}</${tag}>
    <div class="foot"><div>${left}</div><div>${right}</div></div>
    <div class="device"><img class="lift" src="${esc(p.mockup)}" alt="${esc(p.title)} mockup"></div>`;
  const about = p => `${p.poster ? `<b>${esc(p.title)}</b>` : ""}<p>${esc(p.summary)}</p>`;
  const meta = p => `<ul class="meta">${[p.kind, p.when, ...p.did].map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;

  $("header").innerHTML = `
    <a class="line" href="#top">${esc(C.name)}</a>
    <p class="status"><span>${esc(C.status.text)}</span> <img src="${esc(C.status.logo)}" alt="${esc(C.status.logoAlt)}"></p>
    <nav aria-label="Main"><a class="line" href="#work">Work</a><a class="line" href="#experience">${esc(C.areasTitle)}</a><a class="line" href="#about">About</a><a class="line to-contact" href="#contact">Contact</a></nav>
    <p class="reach"><a class="write" href="#contact">Write to me</a></p>`;
  $("footer").innerHTML = `
    <p>© ${new Date().getFullYear()} ${esc(C.name)}</p>
    <ul>${C.links.map(l => `<li><a class="line" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul>
    <a class="line" href="#top">Back to top</a>`;

  const home = () => `
    <section class="hero" id="top">
      <div class="stage">
        <div class="opening"><h1 aria-label="${esc(C.headline.join(", "))}">${C.headline.map(line => `<span class="row" aria-hidden="true">${line.split(" ").map(w => `<span class="word"><span>${esc(w)}</span></span>`).join(" ")}</span>`).join("")}</h1>
          <div class="pitch"><p>${esc(C.intro)}</p><p class="go"><a class="button" href="#work">See my work</a><a class="button quiet" href="#contact">Contact me</a></p></div>
        </div>
        <canvas aria-hidden="true"></canvas>
        <div class="field">
          ${C.areas.map(a => `<a class="area" href="#${esc(a.id)}" draggable="false" data-color="${esc(a.color)}"><b>${esc(a.name)}</b>${a.note.map(t => `<span>${esc(t)}</span>`).join("")}</a>`).join("")}
          <button class="sound" type="button" aria-pressed="false">Turn sound on</button>
        </div>
        <div class="arrive"><h2>${esc(C.workTitle)}</h2><p>${esc(C.workIntro)}</p></div>
      </div>
      <div id="work"></div>
    </section>
    <section class="work" aria-label="${esc(C.workTitle)}">
      ${C.projects.map(p => `
        <div class="mark" data-slug="${esc(p.slug)}"></div><article class="panel" ${colors(p)}>
          ${poster(p, "h3", about(p), `${meta(p)}<a class="open line" href="#${esc(p.slug)}" aria-label="Read the ${esc(p.title)} case study">Read the case study</a>`)}
        </article>`).join("")}
    </section>
    <section id="experience" aria-label="${esc(C.areasTitle)}">
      <h2>${esc(C.areasTitle)}</h2>
      ${C.areas.map(a => `
        <section class="band" id="${esc(a.id)}" style="--color:${esc(a.color)}">
          <h3>${esc(a.title)}</h3>
          <div class="told">
            <p>${esc(a.text)}</p>
            <ul>${a.facts.map(([what, detail, when, url]) => `<li><b>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(what)}</a>` : esc(what)}</b><span>${esc(detail)}</span>${when ? `<time>${esc(when)}</time>` : ""}</li>`).join("")}</ul>
            ${a.link ? `<a class="button" href="#${esc(a.link.to)}">${esc(a.link.label)}</a>` : ""}
          </div>
          <div class="orb">${a.photo ? `<img src="${esc(a.photo)}" alt="${esc(a.photoAlt)}">` : ""}</div>
        </section>`).join("")}
    </section>
    <section class="about" id="about">
      ${C.photo ? `<img class="photo" src="${esc(C.photo)}" alt="${esc(C.photoAlt)}" loading="lazy">` : ""}
      <div class="bio"><h2>${esc(C.aboutTitle)}</h2>${C.about.map(t => `<p>${esc(t)}</p>`).join("")}</div>
    </section>
    <section class="contact" id="contact">
      <div class="lead"><h2>${esc(C.contactTitle)}</h2><span id="copy-note" role="status">Click to copy</span></div>
      <button class="fit" id="copy-email" type="button" aria-label="Copy ${esc(C.email)}">${esc(C.email)}</button>
      <div class="ways">
        <h3>${esc(C.messageTitle)}</h3>
        <form id="message-form">
          <label for="from-name">Your name<input id="from-name" name="name" autocomplete="name" required></label>
          <label for="from-email">Your email<input id="from-email" name="email" type="email" autocomplete="email" required></label>
          <label for="from-message" class="wide">Message<textarea id="from-message" name="message" rows="5" required></textarea></label>
          <input class="trap" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button class="send" type="submit">Send message</button>
          <p id="form-note" role="status"></p>
        </form>
      </div>
    </section>`;

  const visual = s =>
    s.wide ? `<div class="bleed"><img src="${esc(s.wide)}" alt="${esc(s.alt || "")}" loading="lazy"></div>` :
    s.results ? `<ul class="results">${s.results.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join("")}</ul>` :
    s.specimen ? `<div class="specimen">${s.specimen.map(([font, line]) => `<div style="font-family:'${esc(font)}',var(--font)"><p>${esc(line)}</p><small>${esc(font)}</small></div>`).join("")}</div>` :
    s.palettes ? `<div class="palettes">${["before", "after"].map(k => `<div class="${k}">${s.palettes[k].map((c, i) => `<div style="background:${esc(c)};color:${k === "before" ? "#fff" : "#1f0a12"}">${esc(s.palettes.labels[i])}</div>`).join("")}</div>`).join("")}</div>` :
    s.renames ? `<ul class="renames">${s.renames.map(([a, b]) => `<li><s>${esc(a)}<i></i></s><b>${esc(b)}</b></li>`).join("")}</ul>` :
    s.list ? `<ul class="rows">${s.list.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>` :
    s.image ? `<img src="${esc(s.image)}" alt="${esc(s.alt || "")}">` : "";

  const study = p => {
    const next = C.projects[(C.projects.indexOf(p) + 1) % C.projects.length];
    return `<article class="case">
      <div class="top" ${colors(p)}>
        ${poster(p, "h1", about(p), `${meta(p)}<a class="back line" href="#work">Back to work</a>`)}
      </div>
      <p class="intro">${esc(p.intro)}</p>
      ${p.sections.map(s => `
        <section class="part">${s.title ? `<h2>${esc(s.title)}</h2>` : ""}${s.text ? `<div>${s.text.map(t => `<p>${esc(t)}</p>`).join("")}</div>` : ""}${visual(s)}</section>`).join("")}
      <a class="next" href="#${esc(next.slug)}" ${colors(next)}>${poster(next, "strong", "<b>Next project</b>", "")}</a>
    </article>`;
  };

  // Message form. A half-written message survives a visit to a case study.
  let noteTimer = 0;
  const fields = () => [...document.querySelectorAll("#message-form [id^=from-]")];
  const draft = {
    save() { try { sessionStorage.setItem("message", JSON.stringify(fields().map(f => f.value))); } catch {} },
    load() { try { const v = JSON.parse(sessionStorage.getItem("message")) || []; fields().forEach((f, i) => { f.value = v[i] || ""; }); } catch {} },
    clear() { try { sessionStorage.removeItem("message"); } catch {} },
  };
  document.addEventListener("input", e => { if (e.target.closest("#message-form")) draft.save(); });
  document.addEventListener("submit", async e => {
    if (e.target.id !== "message-form") return;
    e.preventDefault();
    const form = e.target, data = Object.fromEntries(new FormData(form)), note = $("form-note"), send = form.querySelector(".send");
    if (data._gotcha) return;
    if (!C.formEndpoint) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      location.href = `mailto:${C.email}?subject=${encodeURIComponent(`Message from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      note.textContent = `Finish sending in your email app. If it did not open, write to ${C.email}.`;
      return;
    }
    send.disabled = true; note.textContent = "Sending";
    try {
      const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw 0;
      form.reset(); draft.clear();
      note.textContent = "Sent. Thank you, I will write back soon.";
    } catch { note.textContent = `That did not go through. Please try again, or write to ${C.email}.`; }
    send.disabled = false;
  });

  // Sets each .fit line as large as its space allows
  function fit() {
    document.querySelectorAll(".fit").forEach(el => {
      const box = el.parentElement, style = getComputedStyle(box), room = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      el.style.fontSize = "100px";
      const cap = innerWidth > 820 && el.id !== "copy-email" ? innerHeight * .36 : Infinity;
      el.style.fontSize = `${Math.min(cap, room / el.offsetWidth * 100)}px`;
    });
  }
  let width = innerWidth, height = innerHeight;
  addEventListener("resize", () => {
    // Phone toolbars change only the height; ignore those
    if (innerWidth !== width || Math.abs(innerHeight - height) > 120) { width = innerWidth; height = innerHeight; fit(); }
  });
  document.fonts.ready.then(fit);

  // Pages change behind a circle that grows from wherever the visitor clicked.
  let view = null, turn = 0, from = null, point = [innerWidth / 2, innerHeight / 2];
  addEventListener("pointerdown", e => { point = [e.clientX, e.clientY]; }, true);
  addEventListener("keydown", e => {
    const box = e.target.getBoundingClientRect?.();
    point = e.target.matches?.("a") ? [box.left + box.width / 2, box.top + box.height / 2] : [innerWidth / 2, innerHeight / 2];
  }, true);
  history.scrollRestoration = "manual";

  function land(id, p, smooth) {
    // Coming back from a case study returns to that project, not to the top of the list
    const mark = !p && from && id === "work" && document.querySelector(`.mark[data-slug="${from}"]`);
    const el = mark || (!p && id && $(id));
    const behavior = smooth && !calm() ? "smooth" : "instant";
    if (el) el.scrollIntoView({ behavior }); else scrollTo({ top: 0, behavior });
    from = null;
  }
  // Grow a circle over the page, change what is underneath, then fade it away
  async function cover(color, change) {
    const mine = ++turn, wipe = $("wipe"), [x, y] = point;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    wipe.style.cssText = `display:block;opacity:1;background:${color}`;
    await animate(wipe, { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, TUNE.wipe);
    if (mine !== turn) return;
    change();
    await animate(wipe, { opacity: 0 }, { duration: .35 });
    if (mine === turn) wipe.style.display = "none";
  }
  function route() {
    const id = location.hash.slice(1), p = C.projects.find(x => x.slug === id), want = p ? id : "home";
    if (want === view) return land(id, p, true);
    const first = view === null, area = C.areas.find(a => a.id === id);
    const color = p ? p.ground : area ? tint(area.color) : id === "contact" ? "var(--blush)" : id === "work" ? "var(--blush)" : "var(--paper)";
    const change = () => {
      if (view && view !== "home") from = view;
      view = want;
      stopMotion();
      $("main").innerHTML = p ? study(p) : home();
      document.title = p ? `${p.title}, ${C.name}` : C.name;
      if (!first) $("main").focus({ preventScroll: true });
      prepare($("main"));
      fit();
      if (!first || id) land(id, p);
      startMotion($("main"));
      draft.load();
      where();
    };
    if (first || calm()) change(); else cover(color, change);
  }

  // Underline the section the visitor is in
  function where() {
    const line = innerHeight * .45;
    const here = view !== "home" ? "work" : ["contact", "about", "experience", "work"].find(id => $(id)?.getBoundingClientRect().top < line);
    document.querySelectorAll("#header nav a").forEach(a => {
      const on = a.hash === `#${here}`;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  addEventListener("scroll", where, { passive: true });

  document.addEventListener("click", async e => {
    const link = e.target.closest('a[href^="#"]');
    if (link && !link.matches(".skip")) {
      const id = link.hash.slice(1), here = view === "home" && $(id);
      if (link.hash === location.hash) { e.preventDefault(); route(); }
      else if (here) { e.preventDefault(); history.pushState(null, "", link.hash); 
        const area = link.matches(".area") && C.areas.find(a => a.id === id);
        if (area && !calm()) cover(tint(area.color), () => land(id)); else land(id, null, true);
      }
    }
    const mail = e.target.closest("#copy-email");
    if (mail) {
      const note = $("copy-note");
      try { await navigator.clipboard.writeText(C.email); note.textContent = "Copied"; }
      catch { getSelection().selectAllChildren(mail); note.textContent = "Selected, ready to copy"; }
      if (!calm()) animate(note, { y: [10, 0] }, TUNE.hover);
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => { note.textContent = "Click to copy"; }, 2500);
    }
  });
  addEventListener("hashchange", route);
  route();
}
