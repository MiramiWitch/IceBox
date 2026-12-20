(() => {
  const data = window.STORY_DATA;
  if (!data) return;

  const $ = (sel) => document.querySelector(sel);

  /* ---------- 1. Hydrate Meta & Hero ---------- */
  document.title = `${data.meta.brand} — Official Story Worldview & Incident Archive`;
  $("#brand-title").textContent = data.meta.brand;
  $("#alert-bar-text").textContent = data.meta.alertBar;
  $("#hero-eyebrow").textContent = data.meta.eyebrow;
  $("#hero-title").textContent = data.meta.title;
  $("#hero-tagline").textContent = data.meta.tagline;
  $("#hero-subtitle").textContent = data.meta.subtitle;
  $("#world-lead").textContent = data.meta.worldLead;
  $("#footer-credit").textContent = data.meta.footerCredit;
  $("#ooc-play-link").href = data.meta.oocUrl || "#";

  $("#hero-tags").innerHTML = data.meta.tags
    .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
    .join("");

  // Interactive Hero Preview Switcher
  const heroFrame = $("#hero-frame");
  const heroImg = $("#hero-img");
  const heroBadgeText = $("#hero-badge-text");
  const heroCaption = $("#hero-caption");
  const heroSwitcher = $("#hero-switcher");
  let activeHeroIdx = 0;

  function renderHeroPreview() {
    const p = data.heroPreviews[activeHeroIdx];
    if (!p) return;
    heroImg.src = p.src;
    heroImg.alt = p.caption;
    heroBadgeText.textContent = p.badge;
    heroCaption.textContent = p.caption;
    heroFrame.className = `hero-frame ${p.frameClass || ""}`.trim();

    heroSwitcher.innerHTML = data.heroPreviews
      .map(
        (item, idx) => `
      <button type="button" class="hero-switch-btn ${idx === activeHeroIdx ? "is-active" : ""}" role="tab" aria-selected="${idx === activeHeroIdx}" data-idx="${idx}">
        ${escapeHtml(item.label)}
      </button>`
      )
      .join("");

    heroSwitcher.querySelectorAll(".hero-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeHeroIdx = Number(btn.dataset.idx);
        renderHeroPreview();
      });
    });
  }
  renderHeroPreview();
  heroImg.addEventListener("click", () => {
    const p = data.heroPreviews[activeHeroIdx];
    openLightbox(p.src, p.caption);
  });

  /* ---------- 2. Section 01: Lockout Anomaly ---------- */
  $("#anomaly-lead").textContent = data.anomaly.lead;
  $("#anomaly-grid").innerHTML = data.anomaly.vectors
    .map(
      (v) => `
    <article class="anomaly-card">
      <div class="anomaly-card-head">
        <span class="anomaly-code">${escapeHtml(v.code)}</span>
        <span class="anomaly-status">${escapeHtml(v.status)}</span>
      </div>
      <h3>${escapeHtml(v.title)}</h3>
      <p>${escapeHtml(v.description)}</p>
      <div class="anomaly-result">${escapeHtml(v.result)}</div>
    </article>`
    )
    .join("");

  $("#mission-banner").innerHTML = `
    <div>
      <strong>${escapeHtml(data.anomaly.missionLabel)}</strong>
      <p>${escapeHtml(data.anomaly.missionText)}</p>
    </div>
    <div class="mission-stat">${escapeHtml(data.anomaly.missionStat)}</div>
  `;

  /* ---------- 3. Section 02: Worldview Tabs ---------- */
  const loreTabs = $("#lore-tabs");
  const lorePanel = $("#lore-panel");
  let activeLoreIdx = 0;

  function renderLore() {
    loreTabs.innerHTML = data.lore
      .map(
        (item, idx) => `
      <button type="button" class="lore-tab ${idx === activeLoreIdx ? "is-active" : ""}" role="tab" aria-selected="${idx === activeLoreIdx}" data-idx="${idx}">
        <span class="lore-tab-code">${escapeHtml(item.code)}</span>
        <span class="lore-tab-name">${escapeHtml(item.name)}</span>
      </button>`
      )
      .join("");

    const cur = data.lore[activeLoreIdx];
    lorePanel.innerHTML = `
      <span class="mono-label">${escapeHtml(cur.code)} · ${escapeHtml(cur.name)}</span>
      <h3>${escapeHtml(cur.title)}</h3>
      ${cur.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
      <div class="lore-facts">
        ${cur.facts
          .map(
            (f) => `
          <div class="fact-box">
            <span class="fact-label">${escapeHtml(f.label)}</span>
            <span class="fact-val">${escapeHtml(f.value)}</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    loreTabs.querySelectorAll(".lore-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLoreIdx = Number(btn.dataset.idx);
        renderLore();
      });
    });
  }
  renderLore();

  /* ---------- 4. Section 03: Character Roster & Expression Viewer ---------- */
  const charSelector = $("#char-selector");
  const charStage = $("#char-stage");
  let activeCharIdx = 0;
  const activeExprByChar = {};
  data.characters.forEach((c) => {
    activeExprByChar[c.id] = c.defaultExpression || (c.expressions[0]?.id ?? "");
  });

  function renderCharacters() {
    const c = data.characters[activeCharIdx];
    document.documentElement.style.setProperty("--accent", c.accent || "#214eb5");

    charSelector.innerHTML = data.characters
      .map(
        (ch, idx) => `
      <button type="button" class="char-pill ${idx === activeCharIdx ? "is-active" : ""}" role="tab" aria-selected="${idx === activeCharIdx}" data-idx="${idx}">
        <span class="char-pill-dot" style="background:${escapeAttr(ch.accent || "#214eb5")}"></span>
        ${ch.code ? `<span style="opacity:0.65;font-family:var(--font-mono);font-size:0.75rem">${escapeHtml(ch.code)}</span>` : ""}
        ${escapeHtml(ch.name)}
      </button>`
      )
      .join("");

    const exprId = activeExprByChar[c.id];
    const activeExpr =
      c.expressions.find((e) => e.id === exprId) || c.expressions[0] || null;
    const isSkillMode = Boolean(activeExpr && activeExpr.isSkill);

    const portraitHtml = activeExpr
      ? `<img src="${escapeAttr(activeExpr.src)}" alt="${escapeAttr(c.name)} — ${escapeAttr(activeExpr.label)}" data-lightbox-src="${escapeAttr(activeExpr.src)}" data-lightbox-cap="${escapeAttr(c.name)} · ${escapeAttr(activeExpr.label)} (${escapeAttr(activeExpr.code)})" />
         <span class="sprite-code-badge">${escapeHtml(activeExpr.code)}</span>`
      : `<div class="char-placeholder">FACULTY &amp; CLASSMATES<br />Drop new sprites into assets/images/characters/</div>`;

    const exprButtonsHtml =
      c.expressions.length > 0 || (c.upcomingExpressions && c.upcomingExpressions.length > 0)
        ? `<div class="expr-bar" role="tablist" aria-label="${escapeAttr(c.name)} expressions">
            ${c.expressions
              .map(
                (e) => `
              <button type="button" class="expr-btn ${e.id === activeExpr?.id ? "is-active" : ""} ${e.isSkill ? "is-skill-btn" : ""}" data-expr-id="${escapeAttr(e.id)}">
                ${escapeHtml(e.label)}
              </button>`
              )
              .join("")}
            ${(c.upcomingExpressions || [])
              .map((u) => `<button type="button" class="expr-btn" disabled>${escapeHtml(u)}</button>`)
              .join("")}
          </div>`
        : "";

    let widgetHtml = "";
    if (c.widgetType === "oracle" && c.oraclePool) {
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">✦ Herta's 50/50 Precognition Terminal</span>
            <button type="button" class="oracle-btn" id="oracle-flip-btn">Flip Prophecy (50/50)</button>
          </div>
          <p class="oracle-output" id="oracle-output">
            Click to test her accuracy — half the time it comes true, half the time reality does the exact opposite.
          </p>
        </div>`;
    } else if (c.widgetType === "vampireFaq" && c.vampireFaq) {
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">⚠ Vampire FAQ (Do NOT Ask Haller These)</span>
          </div>
          <ul class="faq-list">
            ${c.vampireFaq
              .map(
                (item) => `<li><strong>${escapeHtml(item.q)}</strong>${escapeHtml(item.a)}</li>`
              )
              .join("")}
          </ul>
        </div>`;
    } else if (c.widgetType === "tangents" && c.tangents) {
      const first = c.tangents[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">✦ Mid-Lecture Tangent Archive</span>
            <button type="button" class="oracle-btn" id="tangent-btn">Next Tangent</button>
          </div>
          <p class="oracle-output" id="tangent-output">
            <span class="tangent-tag">${escapeHtml(first.topic)}</span>${escapeHtml(first.line)}
          </p>
        </div>`;
    } else if (c.widgetType === "rumors" && c.rumors) {
      const first = c.rumors[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">◈ Rooftop Rumor Mill &amp; Barter Desk</span>
            <button type="button" class="oracle-btn" id="rumor-btn">Propose a Deal</button>
          </div>
          <p class="oracle-output" id="rumor-output">
            <span class="rumor-tag">${escapeHtml(first.price)}</span>${escapeHtml(first.rumor)}
          </p>
        </div>`;
    } else if (c.widgetType === "streamCard" && c.streamInfo) {
      const st = c.streamInfo;
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">♫ ${escapeHtml(st.band)} — Mountain Stream</span>
          </div>
          <div class="stream-meta">
            <span class="stream-pill">${escapeHtml(st.status)}</span>
            <span class="stream-pill is-warn">${escapeHtml(st.tourNote)}</span>
          </div>
          <p class="oracle-output">${escapeHtml(st.bandwidthBlame)}</p>
          <ul class="stream-setlist">
            ${st.setlist.map((song) => `<li>${escapeHtml(song)}</li>`).join("")}
          </ul>
        </div>`;
    }

    charStage.innerHTML = `
      <article class="char-card ${isSkillMode ? "is-skill-mode" : ""}">
        <div class="char-visual-col">
          <div class="char-portrait">${portraitHtml}</div>
          ${exprButtonsHtml}
          ${activeExpr ? `<p class="expr-caption">${escapeHtml(activeExpr.caption)}</p>` : ""}
        </div>

        <div>
          <div class="char-header-row">
            <h3 class="char-name">${escapeHtml(c.name)}</h3>
            <span class="char-role">${escapeHtml(c.role)}</span>
          </div>
          <p class="char-epithet">${escapeHtml(c.epithet)}</p>
          ${activeExpr ? `<blockquote class="char-quote">${escapeHtml(activeExpr.quote)}</blockquote>` : ""}
          <p class="char-bio">${escapeHtml(c.bio)}</p>

          <div class="char-stats">
            ${c.stats
              .map(
                (s) => `
              <div class="fact-box">
                <span class="fact-label">${escapeHtml(s.label)}</span>
                <span class="fact-val">${escapeHtml(s.value)}</span>
              </div>`
              )
              .join("")}
          </div>

          ${widgetHtml}

          ${
            c.secret
              ? `<button type="button" class="secret-toggle" id="secret-toggle">▸ Reveal Field Notes / Spoiler File</button>
                 <div class="secret-note" id="secret-note" hidden>${escapeHtml(c.secret)}</div>`
              : ""
          }
        </div>
      </article>
    `;

    // Character switcher clicks
    charSelector.querySelectorAll(".char-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCharIdx = Number(btn.dataset.idx);
        renderCharacters();
      });
    });

    // Expression switcher clicks
    charStage.querySelectorAll(".expr-btn[data-expr-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExprByChar[c.id] = btn.dataset.exprId;
        renderCharacters();
      });
    });

    // Herta 50/50 Oracle button
    const oracleBtn = $("#oracle-flip-btn");
    const oracleOut = $("#oracle-output");
    if (oracleBtn && oracleOut && c.oraclePool) {
      oracleBtn.addEventListener("click", () => {
        const pick = c.oraclePool[Math.floor(Math.random() * c.oraclePool.length)];
        const cameTrue = Math.random() < 0.5;
        const badge = cameTrue
          ? `<span class="oracle-badge is-true">TRUE (50%)</span>`
          : `<span class="oracle-badge is-flip">EXACT OPPOSITE (50%)</span>`;
        const outcome = cameTrue ? pick.trueText : pick.flipText;
        oracleOut.innerHTML = `${badge}<strong>Prediction:</strong> "${escapeHtml(pick.prophecy)}"<br /><strong>Reality:</strong> ${escapeHtml(outcome)}`;
      });
    }

    // Shrike Mid-Lecture Tangent button
    const tangentBtn = $("#tangent-btn");
    const tangentOut = $("#tangent-output");
    if (tangentBtn && tangentOut && c.tangents) {
      let tIdx = 0;
      tangentBtn.addEventListener("click", () => {
        tIdx = (tIdx + 1) % c.tangents.length;
        const t = c.tangents[tIdx];
        tangentOut.innerHTML = `<span class="tangent-tag">${escapeHtml(t.topic)}</span>${escapeHtml(t.line)}`;
      });
    }

    // Kakya Rumor Barter button
    const rumorBtn = $("#rumor-btn");
    const rumorOut = $("#rumor-output");
    if (rumorBtn && rumorOut && c.rumors) {
      let rIdx = 0;
      rumorBtn.addEventListener("click", () => {
        rIdx = (rIdx + 1) % c.rumors.length;
        const r = c.rumors[rIdx];
        rumorOut.innerHTML = `<span class="rumor-tag">${escapeHtml(r.price)}</span>${escapeHtml(r.rumor)}`;
      });
    }

    // Secret toggle
    const secretToggle = $("#secret-toggle");
    const secretNote = $("#secret-note");
    if (secretToggle && secretNote) {
      secretToggle.addEventListener("click", () => {
        const open = !secretNote.hidden;
        secretNote.hidden = open;
        secretToggle.textContent = open
          ? "▸ Reveal Field Notes / Spoiler File"
          : "▾ Hide Field Notes / Spoiler File";
      });
    }

    // Portrait lightbox
    const imgEl = charStage.querySelector("img[data-lightbox-src]");
    if (imgEl) {
      imgEl.addEventListener("click", () =>
        openLightbox(imgEl.dataset.lightboxSrc, imgEl.dataset.lightboxCap)
      );
    }
  }
  renderCharacters();

  /* ---------- 5. Section 04: Locations ---------- */
  const locGrid = $("#locations-grid");
  locGrid.innerHTML = data.locations
    .map((loc) => {
      const thumb = loc.image
        ? `<img src="${escapeAttr(loc.image)}" alt="${escapeAttr(loc.title)}" data-lightbox-src="${escapeAttr(loc.image)}" data-lightbox-cap="${escapeAttr(loc.title)}" />`
        : `<div class="char-placeholder">LOCATION ART SLOT<br />assets/images/</div>`;
      return `
      <article class="loc-card">
        <div class="loc-thumb">${thumb}</div>
        <div class="loc-body">
          <span class="loc-meta">${escapeHtml(loc.meta)}</span>
          <h3>${escapeHtml(loc.title)}</h3>
          <p>${escapeHtml(loc.description)}</p>
        </div>
      </article>`;
    })
    .join("");

  locGrid.querySelectorAll("img[data-lightbox-src]").forEach((imgEl) => {
    imgEl.addEventListener("click", () =>
      openLightbox(imgEl.dataset.lightboxSrc, imgEl.dataset.lightboxCap)
    );
  });

  /* ---------- 6. Section 05: Soundtrack Player ---------- */
  const audio = $("#audio-el");
  const ostCover = $("#ost-cover");
  const ostVinyl = $("#ost-vinyl");
  const ostNum = $("#ost-track-num");
  const ostTitle = $("#ost-track-title");
  const ostVibe = $("#ost-track-vibe");
  const ostPlayBtn = $("#ost-play-btn");
  const miniPlayBtn = $("#mini-play-btn");
  const miniTitle = $("#mini-title");
  const heroPlayBtn = $("#hero-play-ost");
  const ostSeek = $("#ost-seek");
  const ostCur = $("#ost-time-cur");
  const ostDur = $("#ost-time-dur");
  const ostStatus = $("#ost-status");
  const ostTracklist = $("#ost-tracklist");
  const lyricsContent = $("#lyrics-content");
  const toggleLyricsBtn = $("#toggle-lyrics-btn");

  let activeTrackIdx = 0;

  function formatTime(sec) {
    if (!Number.isFinite(sec)) return "--:--";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function setPlayingUI(isPlaying) {
    const icon = isPlaying ? "❚❚" : "▶";
    ostPlayBtn.textContent = icon;
    miniPlayBtn.textContent = icon;
    ostVinyl.classList.toggle("is-spinning", isPlaying);
  }

  function loadTrack(idx, autoplay = false) {
    activeTrackIdx = idx;
    const tr = data.soundtrack[idx];
    if (!tr) return;

    ostNum.textContent = tr.num;
    ostTitle.textContent = tr.title;
    miniTitle.textContent = tr.title;
    ostVibe.textContent = tr.vibe;
    if (tr.cover) ostCover.src = tr.cover;
    lyricsContent.textContent = tr.lyrics || "Instrumental track.";
    ostStatus.textContent = "";
    ostSeek.value = 0;
    ostCur.textContent = "0:00";
    ostDur.textContent = "--:--";

    audio.src = tr.src;
    renderTracklist();

    if (autoplay) {
      attemptPlay();
    } else {
      setPlayingUI(false);
    }
  }

  function attemptPlay() {
    audio
      .play()
      .then(() => {
        ostStatus.textContent = "";
        setPlayingUI(true);
      })
      .catch(() => {
        setPlayingUI(false);
        const tr = data.soundtrack[activeTrackIdx];
        ostStatus.textContent = `Audio file not added yet — drop your MP3 at ${tr.src} to enable playback.`;
      });
  }

  function togglePlay() {
    if (audio.paused) {
      attemptPlay();
    } else {
      audio.pause();
      setPlayingUI(false);
    }
  }

  function renderTracklist() {
    ostTracklist.innerHTML = data.soundtrack
      .map(
        (tr, idx) => `
      <button type="button" class="track-row ${idx === activeTrackIdx ? "is-active" : ""}" data-idx="${idx}">
        <div>
          <div class="track-row-title">${escapeHtml(tr.title)}</div>
          <div class="track-row-sub">${escapeHtml(tr.vibe)}</div>
        </div>
        <span class="mono-label">${escapeHtml(tr.num)}</span>
      </button>`
      )
      .join("");

    ostTracklist.querySelectorAll(".track-row").forEach((btn) => {
      btn.addEventListener("click", () => loadTrack(Number(btn.dataset.idx), true));
    });
  }

  ostPlayBtn.addEventListener("click", togglePlay);
  miniPlayBtn.addEventListener("click", togglePlay);
  heroPlayBtn.addEventListener("click", () => {
    document.querySelector("#soundtrack").scrollIntoView({ behavior: "smooth" });
    togglePlay();
  });

  audio.addEventListener("loadedmetadata", () => {
    ostDur.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    ostSeek.value = (audio.currentTime / audio.duration) * 100;
    ostCur.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    const next = (activeTrackIdx + 1) % data.soundtrack.length;
    loadTrack(next, data.soundtrack.length > 1);
  });

  ostSeek.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(ostSeek.value) / 100) * audio.duration;
  });

  toggleLyricsBtn.addEventListener("click", () => {
    const hidden = lyricsContent.classList.toggle("is-hidden");
    toggleLyricsBtn.textContent = hidden ? "Show Lyrics" : "Hide Lyrics";
  });

  loadTrack(0, false);

  /* ---------- 7. Lightbox ---------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxCap = $("#lightbox-caption");
  const lightboxClose = $("#lightbox-close");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCap.textContent = caption || "";
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  /* ---------- 8. Subtle Background Snow Canvas ---------- */
  const canvas = $("#snow-canvas");
  const ctx = canvas.getContext("2d");
  const snowBtn = $("#toggle-snow-btn");
  let snowEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flakes = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(34, Math.max(14, Math.floor(window.innerWidth / 45)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.5,
      vx: 0.25 + Math.random() * 0.45,
      vy: 0.35 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.24 + Math.random() * 0.42
    }));
  }

  function tickSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (snowEnabled) {
      for (const f of flakes) {
        f.phase += 0.015;
        f.x += f.vx + Math.sin(f.phase) * 0.22;
        f.y += f.vy;
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.y > canvas.height + 10) {
          f.y = -10;
          f.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 184, 232, ${f.alpha})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(tickSnow);
  }

  snowBtn.classList.toggle("is-off", !snowEnabled);
  snowBtn.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    snowBtn.classList.toggle("is-off", !snowEnabled);
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  tickSnow();

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
