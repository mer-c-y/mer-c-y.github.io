/* ==========================================================
   Mercy Beryl Anyango Julius: Portfolio
   script.js: menu, gallery, animations, CV and certificate buttons
   ========================================================== */

/* ---------------------- SETTINGS ----------------------
   These are the only three lines you will ever need to change.
   Keep the quotation marks. */

const PERSONAL_EMAIL = "";      // Example: "yourname@gmail.com"
const CV_UPDATED = "";          // Example: "January 2027"
const HIDE_EMPTY_SLOTS = false; // Change false to true to hide photo placeholders

/* ------------------ GALLERY PHOTO LIST ------------------
   f = file name in images/gallery, c = filter group,
   t = caption (edit it so it matches your real photo),
   h = what belongs in this empty slot. */

const GALLERY = [
  { f: "portrait-working.jpg", c: "Portraits", t: "Mercy at work.", h: "Photo to come: you doing real work, such as writing, recording or at your laptop." },
  { f: "portrait-setting.jpg", c: "Portraits", t: "Mercy in a place that matters to her story.", h: "Photo to come: a wider shot of you on campus, on a farm or in another meaningful place." },
  { f: "academic-campus.jpg", c: "Academic", t: "On the Egerton University campus.", h: "Photo to come: you at Egerton University with something recognisable behind you." },
  { f: "academic-activity-01.jpg", c: "Academic", t: "An academic activity at Egerton University.", h: "Photo to come: a real class, presentation or academic event." },
  { f: "academic-study.jpg", c: "Academic", t: "Reading and writing.", h: "Photo to come: a candid shot of you reading or writing." },
  { f: "trees-ngongongeri-01.jpg", c: "Environment", t: "Tree planting at Ngongongeri Farm, Njoro.", h: "Photo to come: you planting a tree at Ngongongeri Farm." },
  { f: "trees-ngongongeri-02.jpg", c: "Environment", t: "The group at Ngongongeri Farm, Njoro.", h: "Photo to come: the group, only if everyone agrees to be shown." },
  { f: "trees-runyu-01.jpg", c: "Environment", t: "Tree planting at Runyu Primary School.", h: "Photo to come: the planting itself. Avoid children's faces unless you have permission." },
  { f: "trees-runyu-02.jpg", c: "Environment", t: "The planted area at Runyu Primary School.", h: "Photo to come: a wide shot of the planted area or seedlings." },
  { f: "trees-seedling.jpg", c: "Environment", t: "A seedling ready for planting.", h: "Photo to come: a seedling in hands or soil." },
  { f: "climatelens-site-phone.jpg", c: "ClimateLensAfrica", t: "Screenshot: the ClimateLensAfrica website on a phone.", h: "Screenshot to come: the ClimateLensAfrica homepage on your phone." },
  { f: "climatelens-site-feature.jpg", c: "ClimateLensAfrica", t: "Screenshot: a section of the ClimateLensAfrica website.", h: "Screenshot to come: the weather or farming section of your website." },
  { f: "climatelens-youtube.jpg", c: "ClimateLensAfrica", t: "Screenshot: the ClimateLensAfrica YouTube channel.", h: "Screenshot to come: your YouTube channel page." },
  { f: "climatelens-video-still.jpg", c: "ClimateLensAfrica", t: "A still from a ClimateLensAfrica video.", h: "Still to come: one frame from a video you made. Say if it is AI-generated." },
  { f: "ai-film-frame-01.jpg", c: "AI and Film", t: "AI-generated visual: a frame from one of my films.", h: "Photo to come: a frame from your AI film, captioned as AI-generated." },
  { f: "ai-behind-scenes.jpg", c: "AI and Film", t: "Behind the scenes: writing and editing.", h: "Photo to come: you writing a script or editing, showing the human work." },
  { f: "ai-film-frame-02.jpg", c: "AI and Film", t: "AI-generated visual: another frame.", h: "Photo to come: another AI-generated frame, clearly labelled." },
  { f: "creative-spoken-word.jpg", c: "Creative", t: "Performing spoken word.", h: "Photo to come: you performing, or a still from a performance video." },
  { f: "creative-voiceover.jpg", c: "Creative", t: "Recording a voice-over.", h: "Photo to come: you at a microphone or recording setup." },
  { f: "creative-art-01.jpg", c: "Creative", t: "Visual art, piece one.", h: "Photo to come: your artwork, flat and straight on, in daylight, with no glare." },
  { f: "creative-art-02.jpg", c: "Creative", t: "Visual art, piece two.", h: "Photo to come: a second artwork, photographed the same way." },
  { f: "community-awareness.jpg", c: "Community", t: "A youth or environmental awareness activity.", h: "Photo to come: an awareness activity you took part in." },
  { f: "community-agro-park.jpg", c: "Community", t: "At the Egerton Agro-Science Park.", h: "Photo to come: your visit to the Egerton Agro-Science Park." },
  { f: "community-goodwall.jpg", c: "Community", t: "A Goodwall activity.", h: "Photo to come: a Goodwall activity or meeting, if you have one." },
  { f: "speaking-01.jpg", c: "Leadership", t: "Speaking at an event.", h: "Photo to come: you speaking, hosting or presenting, with an audience if possible." },
  { f: "leadership-01.jpg", c: "Leadership", t: "Leading a group activity.", h: "Photo to come: you leading or organising a group activity." },
  { f: "leadership-ambassador.jpg", c: "Leadership", t: "A Success Ambassador activity with Interwave Solutions.", h: "Photo to come: a real Success Ambassador event or activity." },
  { f: "leadership-facilitating.jpg", c: "Leadership", t: "Facilitating an Interwave Solutions course session.", h: "Photo to come: you facilitating a Master of Business in the Streets or Counselling in the Streets session." }
];

/* ---------------- Everything below runs the site ---------------- */

(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));

  /* ---------- Menu ---------- */
  const header = $(".site-header");
  const menuBtn = $("#menu-btn");
  const nav = $("#site-nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  $$(".nav-link").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* Hide the top bar when scrolling down, show it when scrolling up */
  let lastY = 0;
  window.addEventListener("scroll", function () {
    const y = window.scrollY;
    if (!nav.classList.contains("is-open")) header.classList.toggle("hide", y > lastY && y > 200);
    lastY = y;
  }, { passive: true });

  /* ---------- Highlight the current section in the menu ---------- */
  const links = $$(".nav-link");
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          const on = l.getAttribute("href") === "#" + en.target.id;
          l.classList.toggle("active", on);
          if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (l) {
      const sec = $(l.getAttribute("href"));
      if (sec) navObs.observe(sec);
    });
  }

  /* ---------- Gentle fade-in as sections appear ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (r) { revObs.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }

  /* ---------- Photos: show the real photo if it exists, otherwise a labelled space ---------- */
  function loadImage(src, ok, fail) {
    const im = new Image();
    im.onload = function () { ok(); };
    im.onerror = function () { fail(); };
    im.src = src;
  }

  function fillPhoto(box, done) {
    const src = box.dataset.src;
    const ph = document.createElement("span");
    ph.className = "ph";
    ph.textContent = box.dataset.hint || "Photo to come";
    box.appendChild(ph);
    loadImage(src, function () {
      const img = document.createElement("img");
      img.src = src;
      img.alt = box.dataset.alt || "";
      img.loading = "lazy";
      img.decoding = "async";
      box.textContent = "";
      box.appendChild(img);
      box.classList.add("has-img");
      if (done) done(true);
    }, function () {
      if (HIDE_EMPTY_SLOTS) box.hidden = true;
      if (done) done(false);
    });
  }

  $$(".photo[data-src]").forEach(function (box) { fillPhoto(box); });

  /* ---------- Photo viewer (lightbox) ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lb-img");
  const lbCap = $("#lb-cap");
  const lbClose = $("#lb-close");
  const lbPrev = $("#lb-prev");
  const lbNext = $("#lb-next");
  let lbList = [];
  let lbIdx = 0;
  let lastFocus = null;

  function showLB() {
    const it = lbList[lbIdx];
    lbImg.src = it.src;
    lbImg.alt = it.alt || "";
    lbCap.textContent = it.cap || "";
    const many = lbList.length > 1;
    lbPrev.hidden = !many;
    lbNext.hidden = !many;
  }
  function openLB(list, i) {
    lbList = list; lbIdx = i;
    lastFocus = document.activeElement;
    showLB();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLB() {
    lb.hidden = true;
    lbImg.src = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function stepLB(d) {
    lbIdx = (lbIdx + d + lbList.length) % lbList.length;
    showLB();
  }
  lbClose.addEventListener("click", closeLB);
  lbPrev.addEventListener("click", function () { stepLB(-1); });
  lbNext.addEventListener("click", function () { stepLB(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!lb.hidden) { closeLB(); }
      else if (nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
      return;
    }
    if (lb.hidden) return;
    if (e.key === "ArrowLeft" && lbList.length > 1) stepLB(-1);
    if (e.key === "ArrowRight" && lbList.length > 1) stepLB(1);
    if (e.key === "Tab") {
      const f = [lbClose, lbPrev, lbNext].filter(function (b) { return !b.hidden; });
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null || lbList.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) stepLB(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });

  /* ---------- Gallery ---------- */
  const filtersBox = $("#gallery-filters");
  const grid = $("#gallery-grid");
  const items = [];

  if (filtersBox && grid) {
    const cats = ["All"];
    GALLERY.forEach(function (g) { if (cats.indexOf(g.c) < 0) cats.push(g.c); });

    function applyFilter(cat) {
      $$(".filter", filtersBox).forEach(function (b) {
        const on = b.dataset.cat === cat;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      items.forEach(function (it) {
        it.li.hidden = (cat !== "All" && it.c !== cat) || (HIDE_EMPTY_SLOTS && it.loaded === false);
      });
      grid.dataset.filter = cat;
    }

    cats.forEach(function (c) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter";
      b.dataset.cat = c;
      b.textContent = c;
      b.addEventListener("click", function () { applyFilter(c); });
      filtersBox.appendChild(b);
    });

    GALLERY.forEach(function (g) {
      const src = "images/gallery/" + g.f;
      const li = document.createElement("li");
      li.className = "g-item";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "g-btn";
      btn.tabIndex = -1;
      btn.setAttribute("aria-disabled", "true");
      const box = document.createElement("div");
      box.className = "photo";
      box.dataset.src = src;
      box.dataset.alt = g.t;
      box.dataset.hint = g.h;
      const cap = document.createElement("span");
      cap.className = "g-cap";
      cap.textContent = g.t;
      btn.appendChild(box);
      btn.appendChild(cap);
      li.appendChild(btn);
      grid.appendChild(li);

      const it = { li: li, c: g.c, t: g.t, src: src, loaded: null };
      items.push(it);

      btn.addEventListener("click", function () {
        if (!it.loaded) return;
        const list = items.filter(function (x) { return x.loaded && !x.li.hidden; });
        openLB(list.map(function (x) { return { src: x.src, alt: x.t, cap: x.t }; }), list.indexOf(it));
      });

      fillPhoto(box, function (ok) {
        it.loaded = ok;
        if (ok) { btn.removeAttribute("tabindex"); btn.removeAttribute("aria-disabled"); }
        applyFilter(grid.dataset.filter || "All");
      });
    });

    applyFilter("All");
  }

  /* ---------- Certificates: buttons appear only when the image or link exists ---------- */
  $$(".cert[data-img]").forEach(function (li) {
    const src = li.dataset.img;
    const verify = (li.dataset.verify || "").trim();
    const actions = $(".cert-actions", li);
    const title = $("strong", li).textContent;

    function addVerify() {
      if (/^https?:\/\//.test(verify)) {
        const a = document.createElement("a");
        a.className = "btn btn-ghost btn-sm";
        a.href = verify;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "Verify";
        a.setAttribute("aria-label", "Verify " + title + " (opens in a new tab)");
        actions.appendChild(a);
      }
    }

    loadImage(src, function () {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost btn-sm";
      b.textContent = "View certificate";
      b.setAttribute("aria-label", "View certificate: " + title);
      b.addEventListener("click", function () {
        openLB([{ src: src, alt: "Certificate: " + title, cap: title }], 0);
      });
      actions.appendChild(b);
      addVerify();
    }, addVerify);
  });

  /* ---------- CV: the download buttons appear once the PDF exists ---------- */
  const cv = $("#cv-panel");
  if (cv && window.fetch && location.protocol.indexOf("http") === 0) {
    fetch(cv.dataset.cv, { method: "HEAD" }).then(function (r) {
      if (!r.ok) return;
      const len = parseInt(r.headers.get("content-length"), 10);
      let size = "";
      if (len) size = ", " + (len > 1048576 ? (len / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(len / 1024)) + " KB");
      $("#cv-download").textContent = "Download CV (PDF" + size + ")";
      $("#cv-links").hidden = false;
      $("#cv-soon").hidden = true;
      if (CV_UPDATED) $("#cv-updated").textContent = "Updated " + CV_UPDATED;
    }).catch(function () {});
  }

  /* ---------- Personal email ---------- */
  const mail = $("#personal-email");
  const soon = $("#email-soon");
  if (PERSONAL_EMAIL && mail) {
    mail.href = "mailto:" + PERSONAL_EMAIL;
    mail.textContent = PERSONAL_EMAIL;
    mail.hidden = false;
    if (soon) soon.hidden = true;
  }

  /* ---------- Footer year ---------- */
  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
