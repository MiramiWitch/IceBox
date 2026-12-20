(() => {
  const data = window.STORY_DATA;
  if (!data) return;

  const $ = (sel) => document.querySelector(sel);

  /* ---------- 1. Hydrate Hero & Meta ---------- */
  document.title = `${data.meta.brand} — Official Story Worldview`;
  $(".brand-text").textContent = data.meta.brand;
  $("#hero-eyebrow").textContent = data.meta.eyebrow;
  $("#hero-title").textContent = data.meta.title;
  $("#hero-subtitle").textContent = data.meta.subtitle;
  $("#hero-badge-text").textContent = data.meta.heroBadge;
  $("#hero-caption").textContent = data.meta.heroCaption;
  $("#world-lead").textContent = data.meta.worldLead;
  $("#footer-credit").textContent = data.meta.footerCredit;

  const oocLink = $("#ooc-play-link");
  oocLink.href = data.meta.oocUrl || "#";

  const tagsWrap = $("#hero-tags");
  tagsWrap.innerHTML = data.meta.tags
    .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
    .join("");

  // Toggle animated WebP vs static JPG on hero
  const heroImg = $("#hero-img");
  const motionBtn = $("#toggle-hero-motion");
  let motionOn = true;
  heroImg.src = data.meta.heroAnimated;
  motionBtn.addEventListener("click", () => {
    motionOn = !motionOn;
    heroImg.src = motionOn ? data.meta.heroAnimated : data.meta.heroStill;
    motionBtn.textContent = motionOn ? "Motion: ON" : "Motion: OFF";
  });
  heroImg.addEventListener("click", () => openLightbox(heroImg.src, data.meta.heroCaption));

  /* ---------- 2. Worldview Tabs ---------- */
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

  /* ---------- 3. Character Dossiers ---------- */
  const charSelector = $("#char-selector");
  const charStage = $("#char-stage");
  let activeCharIdx = 0;

  function renderCharacters() {
    charSelector.innerHTML = data.characters
      .map(
        (c, idx) => `
      <button type="button" class="char-pill ${idx === activeCharIdx ? "is-active" : ""}" role="tab" aria-selected="${idx === activeCharIdx}" data-idx="${idx}">
        ${escapeHtml(c.name)}
      </button>`
      )
      .join("");

    const c = data.characters[activeCharIdx];
    const portraitHtml = c.portrait
      ? `<img src="${escapeAttr(c.portrait)}" alt="${escapeAttr(c.portraitAlt || c.name)}" data-lightbox-src="${escapeAttr(c.portrait)}" data-lightbox-cap="${escapeAttr(c.name)}" />`
      : `<div class="char-placeholder">ARTWORK SLOT<br />Drop portrait into assets/images/</div>`;

    charStage.innerHTML = `
      <article class="char-card">
        <div class="char-portrait">${portraitHtml}</div>
        <div>
          <div class="char-header-row">
            <h3 class="char-name">${escapeHtml(c.name)}</h3>
            <span class="char-role">${escapeHtml(c.role)}</span>
          </div>
          <blockquote class="char-quote">${escapeHtml(c.quote)}</blockquote>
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
          ${
            c.secret
              ? `<button type="button" class="secret-toggle" id="secret-toggle">▸ Reveal Spoiler / Hidden Dossier</button>
                 <div class="secret-note" id="secret-note" hidden>${escapeHtml(c.secret)}</div>`
              : ""
          }
        </div>
      </article>
    `;

    charSelector.querySelectorAll(".char-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCharIdx = Number(btn.dataset.idx);
        renderCharacters();
      });
    });

    const secretToggle = $("#secret-toggle");
    const secretNote = $("#secret-note");
    if (secretToggle && secretNote) {
      secretToggle.addEventListener("click", () => {
        const open = !secretNote.hidden;
        secretNote.hidden = open;
        secretToggle.textContent = open
          ? "▸ Reveal Spoiler / Hidden Dossier"
          : "▾ Hide Spoiler / Hidden Dossier";
      });
    }

    const imgEl = charStage.querySelector("img[data-lightbox-src]");
    if (imgEl) {
      imgEl.addEventListener("click", () => openLightbox(imgEl.dataset.lightboxSrc, imgEl.dataset.lightboxCap));
    }
  }
  renderCharacters();

  /* ---------- 4. Locations Grid ---------- */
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
    imgEl.addEventListener("click", () => openLightbox(imgEl.dataset.lightboxSrc, imgEl.dataset.lightboxCap));
  });

  /* ---------- 5. Soundtrack Audio Player ---------- */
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
        ostStatus.textContent = `Audio file not found yet — drop your MP3 at ${tr.src} to enable playback.`;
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

  /* ---------- 6. Lightbox ---------- */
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

  /* ---------- 7. Subtle Background Snow Canvas ---------- */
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
      r: 1.2 + Math.random() * 2.6,
      vx: 0.25 + Math.random() * 0.45,
      vy: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.45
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
