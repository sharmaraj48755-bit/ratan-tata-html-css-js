/**
 * Entrepreneur Portfolio — Clean Vanilla JavaScript Controller
 * Renders all content dynamically from window.DEFAULT_ENTREPRENEUR_PROFILE
 * (or a custom JSON profile saved in localStorage), handles scroll animations,
 * animated metric counters, case study filtering & modal, quote switcher,
 * validated contact form, and reusable schema editing.
 */
(function () {
  "use strict";

  const PROFILE_STORAGE_KEY = "entrepreneur-portfolio-vanilla-profile";
  const INQUIRIES_STORAGE_KEY = "entrepreneur-portfolio-vanilla-inquiries";

  let state = loadInitialProfile();
  let activeCategory = "All";
  let activeQuoteIdx = 0;
  let activeStudyId = null;

  // Escape HTML safely when inserting dynamic text
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadInitialProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.identity && Array.isArray(parsed.caseStudies)) {
          return { profile: parsed, isCustom: true };
        }
      }
    } catch {
      // Fallback to default profile
    }
    return { profile: window.DEFAULT_ENTREPRENEUR_PROFILE, isCustom: false };
  }

  function isValidProfile(candidate) {
    return (
      candidate &&
      typeof candidate === "object" &&
      candidate.identity &&
      Array.isArray(candidate.metrics) &&
      Array.isArray(candidate.pillars) &&
      Array.isArray(candidate.caseStudies) &&
      Array.isArray(candidate.timeline) &&
      candidate.philanthropy &&
      candidate.contact
    );
  }

  // Fallback plate markup if an image is missing or fails to load
  function createFallbackHtml(label, indexText, metaText) {
    return (
      '<div class="case-fallback">' +
      '<div class="meta-line mono"><span>' +
      escapeHtml(indexText || "Archival Plate") +
      "</span><span>" +
      escapeHtml(metaText || "") +
      "</span></div>" +
      '<div><div class="case-fallback-rule"></div>' +
      '<p class="case-fallback-title">' +
      escapeHtml(label) +
      "</p></div></div>"
    );
  }

  function bindImageFallback(imgEl, label, indexText, metaText) {
    if (!imgEl) return;
    imgEl.addEventListener("error", function () {
      const parent = imgEl.parentElement;
      if (parent) {
        parent.innerHTML = createFallbackHtml(label, indexText, metaText);
      }
    });
  }

  // Top Scroll Progress Bar
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;
    let rafId = 0;

    function update() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = "scaleX(" + ratio + ")";
      rafId = 0;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!rafId) rafId = window.requestAnimationFrame(update);
      },
      { passive: true }
    );
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  // IntersectionObserver Scroll Reveal Animations
  let revealObserver = null;
  function initReveals() {
    const elements = document.querySelectorAll(".reveal");
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.getAttribute("data-delay") || 0);
            setTimeout(() => entry.target.classList.add("is-visible"), delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // Exponential Ease-Out Metric Counter
  function animateMetricCounters() {
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    document.querySelectorAll(".metric-value[data-value]").forEach((el) => {
      const raw = el.getAttribute("data-value") || "";
      const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
      if (!match) return;

      const prefix = match[1];
      const numericStr = match[2];
      const suffix = match[3];
      const target = parseFloat(numericStr);
      const decimals = numericStr.includes(".") ? numericStr.split(".")[1].length : 0;
      const startTime = performance.now();
      const duration = 1100;

      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = target * eased;
        const formatted =
          decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
        el.textContent = prefix + formatted + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = raw;
        }
      }

      requestAnimationFrame(tick);
    });
  }

  // Render Entire Portfolio from state.profile
  function renderPortfolio() {
    const p = state.profile;
    document.title = p.identity.displayName + " — Entrepreneur Portfolio";

    // Header & Hero
    document.getElementById("brand-name").textContent = p.identity.displayName;
    document.getElementById("hero-meta").innerHTML =
      '<span class="meta-accent">' +
      escapeHtml(p.identity.roleTitle) +
      '</span><span aria-hidden="true">·</span><span>' +
      escapeHtml(p.identity.organization) +
      '</span><span aria-hidden="true">·</span><span>' +
      escapeHtml(p.identity.location) +
      "</span>";
    document.getElementById("hero-headline").textContent = p.identity.headline;
    document.getElementById("hero-summary").textContent = p.identity.summary;
    document.getElementById("hero-primary-cta").innerHTML =
      escapeHtml(p.identity.primaryCtaLabel) + ' <span aria-hidden="true">&searr;</span>';
    document.getElementById("hero-secondary-cta").textContent =
      p.identity.secondaryCtaLabel;

    // Portrait Frame
    const frame = document.getElementById("hero-portrait-frame");
    if (p.identity.portraitImage) {
      frame.innerHTML =
        '<img id="hero-portrait" src="' +
        escapeHtml(p.identity.portraitImage) +
        '" alt="' +
        escapeHtml(p.identity.portraitAlt) +
        '" />' +
        '<div class="portrait-scrim" aria-hidden="true"></div>' +
        '<figcaption class="portrait-caption"><div>' +
        '<p class="caption-name">' +
        escapeHtml(p.identity.fullName) +
        '</p><p class="caption-sub">' +
        escapeHtml(p.identity.portraitCaption) +
        '</p></div><span class="caption-tenure mono">' +
        escapeHtml(p.identity.tenureLabel) +
        "</span></figcaption>";
      bindImageFallback(
        document.getElementById("hero-portrait"),
        p.identity.fullName,
        p.identity.monogram,
        p.identity.tenureLabel
      );
    } else {
      frame.innerHTML = createFallbackHtml(
        p.identity.fullName,
        p.identity.monogram,
        p.identity.tenureLabel
      );
    }

    // Metrics Strip
    document.getElementById("metrics-grid").innerHTML = p.metrics
      .map(
        (m, idx) =>
          '<div class="reveal" data-delay="' +
          idx * 80 +
          '">' +
          '<p class="metric-value" data-value="' +
          escapeHtml(m.value) +
          '">' +
          escapeHtml(m.value) +
          '</p><p class="metric-label">' +
          escapeHtml(m.label) +
          '</p><p class="metric-timeframe mono">' +
          escapeHtml(m.timeframe) +
          '</p><p class="metric-context">' +
          escapeHtml(m.context) +
          "</p></div>"
      )
      .join("");

    // Biography & Pillars
    document.getElementById("bio-paragraphs").innerHTML = (p.identity.biography || [])
      .map((para) => "<p>" + escapeHtml(para) + "</p>")
      .join("");

    document.getElementById("pillars-grid").innerHTML = p.pillars
      .map(
        (pillar, idx) =>
          '<article class="pillar-card reveal" data-delay="' +
          (120 + idx * 70) +
          '">' +
          '<span class="mono kicker">' +
          escapeHtml(pillar.index) +
          '</span><h4 class="pillar-title">' +
          escapeHtml(pillar.title) +
          '</h4><p class="pillar-desc">' +
          escapeHtml(pillar.description) +
          "</p></article>"
      )
      .join("");

    // Case Studies Filters & Grid
    activeCategory = "All";
    renderCaseStudies();

    // Timeline
    document.getElementById("timeline-list").innerHTML = p.timeline
      .map(
        (item, idx) =>
          '<div class="timeline-row reveal" data-delay="' +
          idx * 60 +
          '">' +
          '<div><span class="mono kicker">' +
          escapeHtml(item.period) +
          '</span><p class="muted-xs" style="margin-top:4px">' +
          escapeHtml(item.location) +
          '</p></div><div><h3 class="timeline-role">' +
          escapeHtml(item.role) +
          ' <span class="timeline-org">· ' +
          escapeHtml(item.organization) +
          '</span></h3><p class="timeline-desc">' +
          escapeHtml(item.highlight) +
          "</p></div></div>"
      )
      .join("");

    // Honors
    document.getElementById("honors-list").innerHTML = (p.honors || [])
      .map(
        (h) =>
          '<div class="honor-row">' +
          '<span class="mono kicker">' +
          escapeHtml(h.year) +
          '</span><div><p class="honor-title">' +
          escapeHtml(h.title) +
          ' <span class="honor-issuer">· ' +
          escapeHtml(h.issuer) +
          '</span></p><p class="honor-scope">' +
          escapeHtml(h.scope) +
          "</p></div></div>"
      )
      .join("");

    // Quotes
    activeQuoteIdx = 0;
    renderQuote();

    // Philanthropy
    document.getElementById("impact-title").textContent = p.philanthropy.sectionTitle;
    document.getElementById("impact-intro").textContent = p.philanthropy.intro;
    document.getElementById("impact-grid").innerHTML = p.philanthropy.initiatives
      .map(
        (item, idx) =>
          '<article class="impact-card reveal" data-delay="' +
          idx * 75 +
          '">' +
          '<div class="impact-card-head">' +
          '<span><span class="mono kicker">' +
          escapeHtml(item.index) +
          '</span> · ' +
          escapeHtml(item.focusArea) +
          '</span><span class="impact-scale">' +
          escapeHtml(item.scale) +
          '</span></div><h3 class="impact-title">' +
          escapeHtml(item.title) +
          '</h3><p class="impact-desc">' +
          escapeHtml(item.description) +
          "</p></article>"
      )
      .join("");

    // Contact Details & Dropdown
    document.getElementById("contact-title").textContent = p.contact.sectionTitle;
    document.getElementById("contact-intro").textContent = p.contact.intro;
    const channelsHtml = (p.contact.channels || [])
      .map(
        (ch) =>
          "<div><dt>" +
          escapeHtml(ch.label) +
          "</dt><dd>" +
          escapeHtml(ch.value) +
          "</dd>" +
          (ch.note ? '<dd class="sub">' + escapeHtml(ch.note) + "</dd>" : "") +
          "</div>"
      )
      .join("");

    document.getElementById("contact-details").innerHTML =
      "<div><dt>Office</dt><dd><strong>" +
      escapeHtml(p.contact.officeName) +
      '</strong></dd><dd class="sub">' +
      escapeHtml(p.contact.address) +
      "</dd></div>" +
      channelsHtml +
      "<div><dt>Information</dt><dd>" +
      escapeHtml(p.contact.responseWindow) +
      "</dd></div>";

    const select = document.getElementById("contact-category");
    select.innerHTML = (p.contact.inquiryCategories || ["General Inquiry"])
      .map((cat) => '<option value="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</option>")
      .join("");

    // Footer
    document.getElementById("footer-name").textContent = p.identity.fullName;
    document.getElementById("footer-meta").textContent =
      p.identity.organization + " · " + p.identity.tenureLabel;

    initReveals();
    animateMetricCounters();
    renderSavedNotes();
  }

  function renderCaseStudies() {
    const studies = state.profile.caseStudies || [];
    const categories = ["All"].concat(
      Array.from(new Set(studies.map((cs) => cs.category)))
    );

    const filterBox = document.getElementById("case-filters");
    filterBox.innerHTML = categories
      .map(
        (cat) =>
          '<button type="button" role="tab" aria-selected="' +
          (cat === activeCategory) +
          '" class="filter-tab ' +
          (cat === activeCategory ? "active" : "") +
          '" data-category="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          "</button>"
      )
      .join("");

    filterBox.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-category") || "All";
        renderCaseStudies();
      });
    });

    const filtered =
      activeCategory === "All"
        ? studies
        : studies.filter((cs) => cs.category === activeCategory);

    const showFeatured = activeCategory === "All" && filtered.length >= 2;
    const featuredSlot = document.getElementById("featured-case-slot");
    const grid = document.getElementById("cases-grid");

    if (showFeatured) {
      const f = filtered[0];
      featuredSlot.innerHTML =
        '<article class="featured-case fade-switch">' +
        '<button type="button" class="featured-case-btn" data-study-id="' +
        escapeHtml(f.id) +
        '"><div class="case-media">' +
        (f.coverImage
          ? '<img src="' +
            escapeHtml(f.coverImage) +
            '" alt="' +
            escapeHtml(f.coverAlt) +
            '" />'
          : createFallbackHtml(f.title, "Case " + f.index, f.year)) +
        '</div><div class="featured-case-copy"><div>' +
        '<div class="meta-line"><span class="mono meta-accent">Case ' +
        escapeHtml(f.index) +
        '</span><span aria-hidden="true">·</span><span>' +
        escapeHtml(f.category) +
        '</span><span aria-hidden="true">·</span><span class="mono">' +
        escapeHtml(f.year) +
        '</span></div><h3 class="featured-case-title">' +
        escapeHtml(f.title) +
        '</h3><p class="featured-case-summary">' +
        escapeHtml(f.summary) +
        '</p></div><div class="featured-outcomes">' +
        (f.outcomes || [])
          .slice(0, 2)
          .map(
            (o) =>
              '<div><p class="outcome-metric">' +
              escapeHtml(o.metric) +
              '</p><p class="outcome-label">' +
              escapeHtml(o.label) +
              "</p></div>"
          )
          .join("") +
        '<span class="read-cta">Read Study &nearr;</span></div></div></button></article>';
      const fImg = featuredSlot.querySelector("img");
      if (fImg) bindImageFallback(fImg, f.title, "Case " + f.index, f.year);
    } else {
      featuredSlot.innerHTML = "";
    }

    const list = showFeatured ? filtered.slice(1) : filtered;
    grid.className = "cases-grid fade-switch";
    grid.innerHTML = list
      .map(
        (cs) =>
          '<article><button type="button" class="case-card-btn" data-study-id="' +
          escapeHtml(cs.id) +
          '"><div class="case-media">' +
          (cs.coverImage
            ? '<img src="' +
              escapeHtml(cs.coverImage) +
              '" alt="' +
              escapeHtml(cs.coverAlt) +
              '" />'
            : createFallbackHtml(cs.title, "Case " + cs.index, cs.year)) +
          '</div><div class="meta-line"><span class="mono meta-accent">' +
          escapeHtml(cs.index) +
          '</span><span aria-hidden="true">·</span><span>' +
          escapeHtml(cs.category) +
          '</span><span aria-hidden="true">·</span><span>' +
          escapeHtml(cs.organization) +
          '</span><span aria-hidden="true">·</span><span class="mono">' +
          escapeHtml(cs.year) +
          '</span></div><h3 class="case-card-title">' +
          escapeHtml(cs.title) +
          '</h3><p class="case-card-sub">' +
          escapeHtml(cs.subtitle) +
          '</p><div class="case-card-foot"><div class="case-card-foot-inner">' +
          '<span><strong class="mono">' +
          escapeHtml(cs.outcomes && cs.outcomes[0] ? cs.outcomes[0].metric : "") +
          '</strong> <span style="color:#8a8882">' +
          escapeHtml(cs.outcomes && cs.outcomes[0] ? cs.outcomes[0].label : "") +
          '</span></span><span class="read-cta">Examine &nearr;</span>' +
          "</div></div></button></article>"
      )
      .join("");

    // Bind image fallbacks & click handlers
    grid.querySelectorAll("img").forEach((img, i) => {
      const cs = list[i];
      if (cs) bindImageFallback(img, cs.title, "Case " + cs.index, cs.year);
    });

    document.querySelectorAll("[data-study-id]").forEach((btn) => {
      btn.addEventListener("click", function () {
        openCaseModal(btn.getAttribute("data-study-id"));
      });
    });
  }

  // Case Study Modal
  function openCaseModal(studyId) {
    const studies = state.profile.caseStudies || [];
    const idx = studies.findIndex((s) => s.id === studyId);
    if (idx === -1) return;
    activeStudyId = studyId;
    const cs = studies[idx];

    document.getElementById("case-modal-meta").textContent =
      "Case " + cs.index + " · " + cs.category + " · " + cs.year;

    const stepsHtml = (cs.execution || [])
      .map(
        (step, i) =>
          '<li><span class="mono" style="color:#8a8882">0' +
          (i + 1) +
          "</span><span>" +
          escapeHtml(step) +
          "</span></li>"
      )
      .join("");

    const quoteHtml = cs.quote
      ? '<blockquote class="modal-quote"><p>“' +
        escapeHtml(cs.quote.text) +
        "”</p><footer>" +
        escapeHtml(cs.quote.attribution) +
        "</footer></blockquote>"
      : "";

    document.getElementById("case-modal-body").innerHTML =
      '<h2 class="modal-case-title" id="case-modal-title">' +
      escapeHtml(cs.title) +
      '</h2><p class="modal-case-sub">' +
      escapeHtml(cs.subtitle) +
      '</p><dl class="modal-meta-grid">' +
      "<div><dt>Organization</dt><dd>" +
      escapeHtml(cs.organization) +
      "</dd></div><div><dt>Role</dt><dd>" +
      escapeHtml(cs.role) +
      "</dd></div><div><dt>Region</dt><dd>" +
      escapeHtml(cs.region) +
      '</dd></div><div><dt>Horizon</dt><dd class="mono">' +
      escapeHtml(cs.duration) +
      '</dd></div></dl><div class="modal-cover">' +
      (cs.coverImage
        ? '<img id="modal-cover-img" src="' +
          escapeHtml(cs.coverImage) +
          '" alt="' +
          escapeHtml(cs.coverAlt) +
          '" />'
        : createFallbackHtml(cs.title, "Case " + cs.index, cs.duration)) +
      '</div><div class="modal-outcomes">' +
      (cs.outcomes || [])
        .map(
          (o) =>
            '<div><p class="modal-outcome-val">' +
            escapeHtml(o.metric) +
            '</p><p class="outcome-label">' +
            escapeHtml(o.label) +
            "</p></div>"
        )
        .join("") +
      '</div><div class="modal-section"><h3 class="kicker">Context &amp; Challenge</h3><p>' +
      escapeHtml(cs.challenge) +
      '</p></div><div class="modal-section"><h3 class="kicker">Strategic Approach</h3><p>' +
      escapeHtml(cs.strategy) +
      '</p></div><div class="modal-section"><h3 class="kicker">Key Actions</h3><ol class="modal-steps">' +
      stepsHtml +
      "</ol></div>" +
      quoteHtml +
      '<div class="modal-domains meta-line"><span>Domains:</span> ' +
      escapeHtml((cs.domains || []).join(" · ")) +
      "</div>";

    const mImg = document.getElementById("modal-cover-img");
    if (mImg) bindImageFallback(mImg, cs.title, "Case " + cs.index, cs.duration);

    const prev = studies[(idx - 1 + studies.length) % studies.length];
    const next = studies[(idx + 1) % studies.length];
    const prevBtn = document.getElementById("case-modal-prev");
    const nextBtn = document.getElementById("case-modal-next");
    prevBtn.textContent = studies.length > 1 ? "← " + prev.title : "";
    nextBtn.textContent = studies.length > 1 ? next.title + " →" : "";
    prevBtn.onclick = () => openCaseModal(prev.id);
    nextBtn.onclick = () => openCaseModal(next.id);

    const modal = document.getElementById("case-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCaseModal() {
    document.getElementById("case-modal").hidden = true;
    document.body.style.overflow = "";
    activeStudyId = null;
  }

  // Leadership Quote Switcher
  function renderQuote() {
    const quotes = state.profile.quotes || [];
    const card = document.getElementById("quote-card");
    if (!quotes.length) {
      card.style.display = "none";
      return;
    }
    card.style.display = "";
    const q = quotes[activeQuoteIdx % quotes.length];
    const block = document.getElementById("quote-block");
    block.classList.remove("fade-switch");
    void block.offsetWidth; // trigger reflow for smooth replay
    block.classList.add("fade-switch");

    document.getElementById("quote-text").textContent = "“" + q.text + "”";
    document.getElementById("quote-context").textContent = q.context;
    document.getElementById("quote-counter").textContent =
      "0" + (activeQuoteIdx + 1) + " / 0" + quotes.length;
    document.getElementById("quote-controls").style.display =
      quotes.length > 1 ? "flex" : "none";
  }

  // Contact Form & Saved Notes (localStorage)
  function getSavedNotes() {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function renderSavedNotes() {
    const notes = getSavedNotes();
    const wrapper = document.getElementById("saved-notes-wrapper");
    const list = document.getElementById("saved-notes-list");
    const toggle = document.getElementById("toggle-notes-btn");
    const clear = document.getElementById("clear-notes-btn");

    if (!notes.length) {
      wrapper.hidden = true;
      return;
    }
    wrapper.hidden = false;
    toggle.textContent = list.hidden
      ? "View Sent Notes (" + notes.length + ")"
      : "Hide Sent Notes";
    list.innerHTML = notes
      .map(
        (n) =>
          '<div class="saved-note-card"><div class="saved-note-meta"><span>' +
          escapeHtml(n.category) +
          " · " +
          escapeHtml(n.submittedAt) +
          "</span><span>" +
          escapeHtml(n.profileName) +
          '</span></div><p class="saved-note-author">' +
          escapeHtml(n.name) +
          " (" +
          escapeHtml(n.organization) +
          ')</p><p class="saved-note-body">' +
          escapeHtml(n.message) +
          "</p></div>"
      )
      .join("");
    clear.hidden = list.hidden;
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const errBox = document.getElementById("form-error");
    const success = document.getElementById("form-success");
    const successText = document.getElementById("form-success-text");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errBox.hidden = true;

      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const organization =
        document.getElementById("contact-org").value.trim() || "Independent";
      const category = document.getElementById("contact-category").value;
      const message = document.getElementById("contact-message").value.trim();

      if (name.length < 2) {
        errBox.textContent = "Please enter your full name.";
        errBox.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errBox.textContent = "Please provide a valid email address.";
        errBox.hidden = false;
        return;
      }
      if (message.length < 15) {
        errBox.textContent = "Please share at least a brief note (15 characters minimum).";
        errBox.hidden = false;
        return;
      }

      const record = {
        name,
        email,
        organization,
        category,
        message,
        profileName: state.profile.identity.fullName,
        submittedAt: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric"
        })
      };

      const next = [record].concat(getSavedNotes()).slice(0, 12);
      try {
        localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }

      successText.textContent =
        "Thank you, " +
        name +
        ". Your note regarding " +
        category +
        " for " +
        state.profile.identity.fullName +
        " has been saved locally in this browser.";
      form.hidden = true;
      success.hidden = false;
      form.reset();
      renderSavedNotes();
    });

    document.getElementById("send-another-btn").addEventListener("click", function () {
      success.hidden = true;
      form.hidden = false;
    });

    document.getElementById("toggle-notes-btn").addEventListener("click", function () {
      const list = document.getElementById("saved-notes-list");
      list.hidden = !list.hidden;
      renderSavedNotes();
    });

    document.getElementById("clear-notes-btn").addEventListener("click", function () {
      try {
        localStorage.removeItem(INQUIRIES_STORAGE_KEY);
      } catch {
        // Ignore
      }
      document.getElementById("saved-notes-list").hidden = true;
      renderSavedNotes();
    });
  }

  // Reusable Schema Modal
  function initSchemaModal() {
    const modal = document.getElementById("schema-modal");
    const textarea = document.getElementById("schema-textarea");
    const errBox = document.getElementById("schema-error");
    const resetBtn = document.getElementById("schema-reset-btn");
    const copyBtn = document.getElementById("schema-copy-btn");

    function open() {
      textarea.value = JSON.stringify(state.profile, null, 2);
      errBox.hidden = true;
      resetBtn.hidden = !state.isCustom;
      copyBtn.textContent = "Copy JSON";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function close() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    document.getElementById("open-schema-btn").addEventListener("click", open);
    document.getElementById("schema-modal-close").addEventListener("click", close);
    document.getElementById("schema-cancel-btn").addEventListener("click", close);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });

    document.getElementById("schema-load-starter").addEventListener("click", function () {
      textarea.value = JSON.stringify(window.STARTER_ENTREPRENEUR_PROFILE, null, 2);
      errBox.hidden = true;
    });

    copyBtn.addEventListener("click", function () {
      navigator.clipboard
        .writeText(textarea.value)
        .then(function () {
          copyBtn.textContent = "Copied";
          setTimeout(() => (copyBtn.textContent = "Copy JSON"), 1600);
        })
        .catch(function () {
          errBox.textContent = "Unable to access clipboard. Copy directly from the text box.";
          errBox.hidden = false;
        });
    });

    document.getElementById("schema-export-btn").addEventListener("click", function () {
      const blob = new Blob([textarea.value], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = (state.profile.profileId || "entrepreneur-profile") + ".json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("schema-apply-btn").addEventListener("click", function () {
      try {
        const parsed = JSON.parse(textarea.value);
        if (!isValidProfile(parsed)) {
          errBox.textContent =
            "JSON is missing required sections: identity, metrics, pillars, caseStudies, timeline, philanthropy, contact.";
          errBox.hidden = false;
          return;
        }
        state = { profile: parsed, isCustom: true };
        try {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(parsed));
        } catch {
          // Ignore
        }
        renderPortfolio();
        close();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch {
        errBox.textContent = "Invalid JSON syntax. Please check commas, quotes, and brackets.";
        errBox.hidden = false;
      }
    });

    resetBtn.addEventListener("click", function () {
      state = { profile: window.DEFAULT_ENTREPRENEUR_PROFILE, isCustom: false };
      try {
        localStorage.removeItem(PROFILE_STORAGE_KEY);
      } catch {
        // Ignore
      }
      renderPortfolio();
      close();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Mobile Menu & Global Keyboard Shortcuts
  function initUIControls() {
    const toggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    toggle.addEventListener("click", function () {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      toggle.setAttribute("aria-expanded", String(isHidden));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        mobileNav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("case-modal-close").addEventListener("click", closeCaseModal);
    document.getElementById("case-modal").addEventListener("click", function (e) {
      if (e.target.id === "case-modal") closeCaseModal();
    });

    document.getElementById("quote-prev").addEventListener("click", function () {
      const len = (state.profile.quotes || []).length;
      if (!len) return;
      activeQuoteIdx = (activeQuoteIdx - 1 + len) % len;
      renderQuote();
    });
    document.getElementById("quote-next").addEventListener("click", function () {
      const len = (state.profile.quotes || []).length;
      if (!len) return;
      activeQuoteIdx = (activeQuoteIdx + 1) % len;
      renderQuote();
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!document.getElementById("case-modal").hidden) closeCaseModal();
        if (!document.getElementById("schema-modal").hidden) {
          document.getElementById("schema-modal").hidden = true;
          document.body.style.overflow = "";
        }
      } else if (activeStudyId && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const studies = state.profile.caseStudies || [];
        if (studies.length < 2) return;
        const idx = studies.findIndex((s) => s.id === activeStudyId);
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % studies.length
            : (idx - 1 + studies.length) % studies.length;
        openCaseModal(studies[nextIdx].id);
      }
    });
  }

  // Boot
  initScrollProgress();
  initUIControls();
  initContactForm();
  initSchemaModal();
  renderPortfolio();
})();
