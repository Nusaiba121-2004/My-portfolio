(() => {
  "use strict";
  const D = PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Icons (inline SVG, no external requests) ---------- */
  const P = {
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5.1 5.1 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5.1 5.1 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.7-4 3-9 3s-9-1.3-9-3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    up: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.2 13.9 7 23 12 20 17 23 15.8 13.9"/>',
    down: '<polyline points="6 9 12 15 18 9"/>'
  };
  const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

  const toastEl = $("#toast"); let toastT;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 3500); };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Static bindings ---------- */
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = D[el.dataset.bind] || ""));
  document.querySelectorAll("[data-icon]").forEach((el) => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
  $("#navToggle").innerHTML = icon("menu");
  $("#toTop").innerHTML = icon("up");
  $(".scroll-hint").innerHTML = icon("down");
  $("#copyright").textContent = `© ${new Date().getFullYear()} ${D.name}. All rights reserved.`;

  // Profile photo with initials fallback
  const words = D.name.split(" ");
  const initials = words[0][0] + words[words.length - 1][0];
  document.querySelectorAll("[data-photo]").forEach((box) => {
    const img = new Image(); img.alt = `Profile photo of ${D.name}`;
    img.onload = () => { box.textContent = ""; box.appendChild(img); };
    box.innerHTML = `<span class="photo__ph" role="img" aria-label="Profile photo placeholder">${esc(initials)}</span>`;
    img.src = D.photo;
  });

  /* ---------- Navigation ---------- */
  $("#navLinks").innerHTML = D.nav.map(([id, l]) => `<li><a href="#${id}" data-nav="${id}">${l}</a></li>`).join("");
  const navToggle = $("#navToggle"), navLinks = $("#navLinks");
  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.innerHTML = icon(open ? "x" : "menu");
  };
  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- About ---------- */
  $("#aboutText").innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#infoCards").innerHTML = D.infoCards.map((c) => `<div class="card card--info reveal">${icon(c.icon)}<small>${esc(c.label)}</small><strong>${esc(c.value)}</strong></div>`).join("");

  /* ---------- Education ---------- */
  $("#timeline").innerHTML = D.education.map((e) => `
    <li class="timeline__item reveal"><span class="timeline__dot">${icon("cap")}</span>
      <div class="card"><h3>${esc(e.institution)}</h3>
        <ul>${e.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        <p class="badge">${esc(e.status)}</p>
        ${e.period ? `<p class="muted">${esc(e.period)}</p>` : ""}
        ${e.coursework ? `<p class="muted">Coursework: ${e.coursework.map(esc).join(", ")}</p>` : ""}
        ${e.highlights ? `<ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      </div></li>`).join("");

  const D = PORTFOLIO;  
  /* ---------- Academic Performance ---------- */
  $("#academicGrid").innerHTML = D.academicPerformance.map((a) => `
    <div class="card card--info reveal">
      ${icon("award")}
      <small>${esc(a.semester)}</small>
      <strong>GPA: ${esc(a.gpa)}</strong>
    </div>
  `).join("");

  /* ---------- Skills ---------- */
  $("#skillNote").textContent = D.skillNote;
  const lvl = { "Beginner": 1, "Basic Knowledge": 2 };
  $("#skillGroups").innerHTML = D.skills.map((g) => `
    <article class="card reveal"><h3>${icon(g.icon)} ${esc(g.group)}</h3>
      <ul class="skills">${g.items.map((s) => `
        <li><span class="skills__name">${esc(s.name)}</span>
          <span class="skills__lvl"><i class="meter" data-n="${lvl[s.level] || 1}" role="img" aria-label="${esc(s.level)}"></i><em>${esc(s.level)}</em>${s.learning ? '<b class="tag">Currently Learning</b>' : ""}</span></li>`).join("")}
      </ul></article>`).join("");

  /* ---------- Projects ---------- */
  const art = (p) => `<div class="proj__art" style="--h:${p.hue}">${icon(p.icon)}</div>`;
  $("#projectGrid").innerHTML = D.projects.map((p, i) => `
    <article class="card proj reveal">${art(p)}
      <div class="proj__body"><span class="muted">Project ${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
        <button class="btn btn--outline btn--sm" data-project="${i}" aria-haspopup="dialog">View Details</button></div>
    </article>`).join("");

  const dlg = $("#projectDialog");
  const list = (a) => `<ul class="checks">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  function openProject(i, trigger) {
    const p = D.projects[i];
    const shots = p.screenshots && p.screenshots.length
      ? p.screenshots.map((s) => `<img src="${esc(s)}" alt="${esc(p.title)} screenshot" loading="lazy">`).join("")
      : [1, 2].map((n) => `<div class="shot">Screenshot ${n} placeholder<small>Add images in data.js</small></div>`).join("");
    dlg.innerHTML = `
      <div class="dlg__head"><h3 id="dlgTitle">${esc(p.title)}</h3><button class="dlg__close" aria-label="Close details">${icon("x")}</button></div>
      <div class="dlg__body">
        ${art(p)}
        <h4>Project Overview</h4><p>${esc(p.overview)}</p>
        <h4>Main Objectives</h4>${list(p.objectives)}
        <h4>Key Features</h4>${list(p.features)}
        <h4>Technologies Used</h4>
        ${p.technologies.length ? `<p class="chips">${p.technologies.map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : '<p class="muted">Technologies will be added soon.</p>'}
        ${p.contribution ? `<h4>My Contribution</h4><p>${esc(p.contribution)}</p>` : ""}
        <h4>Screenshots</h4><div class="shots">${shots}</div>
        <p>${p.github ? `<a class="btn btn--primary btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon("github")} View on GitHub</a>` : `<span class="btn btn--disabled btn--sm" aria-disabled="true">${icon("github")} GitHub link coming soon</span>`}</p>
      </div>`;
    dlg.showModal();
    dlg.querySelector(".dlg__close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("close", () => trigger && trigger.focus(), { once: true });
  }
  $("#projectGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-project]"); if (b) openProject(+b.dataset.project, b); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- Learning, Activities, Languages ---------- */
  $("#learningGrid").innerHTML = D.learning.map((l) => `<div class="card card--row reveal">${icon(l.icon)}<span>${esc(l.text)}</span></div>`).join("");
  $("#activityGrid").innerHTML = D.activities.length
    ? D.activities.map((a) => `<article class="card reveal"><h3>${esc(a.title)}</h3><p class="muted">${esc(a.role || "")} ${a.period ? "· " + esc(a.period) : ""}</p><p>${esc(a.description || "")}</p></article>`).join("")
    : `<div class="card card--empty reveal">${icon("award")}<p>I am at the start of my journey. Internships, volunteering, competitions and other activities will be added here as I take part in them.</p></div>`;
  $("#langGrid").innerHTML = D.languages.map((l) => `<div class="card card--lang reveal">${icon("globe")}<strong>${esc(l)}</strong></div>`).join("");

  /* ---------- Contact links ---------- */
  const links = [
    { k: "email", label: "Email", icon: "mail", val: D.contact.email, href: D.contact.email && "mailto:" + D.contact.email, ph: "your.email@example.com (add in data.js)" },
    { k: "linkedin", label: "LinkedIn", icon: "linkedin", val: D.contact.linkedin, href: D.contact.linkedin, ph: "LinkedIn profile (add in data.js)" },
    { k: "github", label: "GitHub", icon: "github", val: D.contact.github, href: D.contact.github, ph: "GitHub profile (add in data.js)" }
  ];
  const ext = (l) => (l.k === "email" ? "" : ' target="_blank" rel="noopener noreferrer"');
  $("#contactList").innerHTML = links.map((l) => l.href
    ? `<li><a class="contact__item" href="${esc(l.href)}"${ext(l)}>${icon(l.icon)}<span><small>${l.label}</small>${esc(l.val)}</span></a></li>`
    : `<li><span class="contact__item is-off" aria-disabled="true">${icon(l.icon)}<span><small>${l.label}</small>${l.ph}</span></span></li>`).join("");
  $("#footerLinks").innerHTML = D.nav.slice(0, 7).map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join("");
  $("#footerSocials").innerHTML = links.map((l) => l.href
    ? `<li><a href="${esc(l.href)}"${ext(l)} aria-label="${l.label}">${icon(l.icon)}</a></li>`
    : `<li><span class="is-off" role="img" aria-label="${l.label} (link not added yet)" title="${l.label}: add link in data.js">${icon(l.icon)}</span></li>`).join("");

  /* ---------- CV button ---------- */
  const cvBtn = $("#cvBtn");
  cvBtn.href = D.cvFile;
  cvBtn.setAttribute("download", "Nusaiba.pdf");

  /* ---------- Typed intro ---------- */
  const typed = $("#typed");
  if (still) typed.textContent = D.typedRoles.join(" · ");
  else {
    let r = 0, c = 0, del = false;
    (function tick() {
      const w = D.typedRoles[r]; c += del ? -1 : 1; typed.textContent = w.slice(0, c);
      let t = del ? 35 : 70;
      if (!del && c === w.length) { del = true; t = 1600; }
      else if (del && c === 0) { del = false; r = (r + 1) % D.typedRoles.length; t = 350; }
      setTimeout(tick, t);
    })();
  }

  /* ---------- Scroll effects ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
  const toTop = $("#toTop"), nav = $("#nav");
  addEventListener("scroll", () => { toTop.classList.toggle("show", scrollY > 600); nav.classList.toggle("scrolled", scrollY > 20); }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }));

  /* ---------- Contact form ---------- */
  const form = $("#contactForm"), status = $("#formStatus"), sendBtn = $("#sendBtn");
  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter your name (at least 2 characters)." : ""),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid email address."),
    subject: (v) => (v.trim().length < 3 ? "Please enter a subject (at least 3 characters)." : ""),
    message: (v) => (v.trim().length < 10 ? "Your message should be at least 10 characters." : "")
  };
  const check = (f) => {
    const el = form.elements[f], msg = rules[f](el.value);
    $("#e" + f[0].toUpperCase() + f.slice(1)).textContent = msg;
    el.setAttribute("aria-invalid", !!msg);
    return !msg;
  };
  Object.keys(rules).forEach((f) => form.elements[f].addEventListener("blur", () => check(f)));
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); status.className = "status"; status.textContent = "";
    const ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { status.classList.add("bad"); status.textContent = "Please fix the highlighted fields."; form.querySelector('[aria-invalid="true"]').focus(); return; }
    if (form.elements._gotcha.value) return; // bot trap
    if (!D.formEndpoint) { status.classList.add("bad"); status.textContent = "The contact form is not connected yet, so your message was NOT sent. Please use the email link instead."; return; }
    sendBtn.disabled = true; sendBtn.textContent = "Sending…";
    try {
      const res = await fetch(D.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!res.ok) throw new Error(res.status);
      status.classList.add("good"); status.textContent = "Thank you! Your message has been sent."; form.reset();
    } catch { status.classList.add("bad"); status.textContent = "Sorry, the message could not be sent. Please try again or use email."; }
    finally { sendBtn.disabled = false; sendBtn.textContent = "Send Message"; }
  });
})();
