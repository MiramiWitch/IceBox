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

  /* ---------- 4. Section 03: Character Roster, Outdoors/Indoors & Expression Viewer ---------- */
  const charSelector = $("#char-selector");
  const charStage = $("#char-stage");
  let activeCharIdx = 0;
  const activeSceneByChar = {};
  const activeExprByChar = {};
  data.characters.forEach((c) => {
    const hasOut = c.expressions && c.expressions.length > 0;
    const hasIn = c.indoorExpressions && c.indoorExpressions.length > 0;
    activeSceneByChar[c.id] = c.defaultScene || (!hasOut && hasIn ? "indoors" : "outdoors");
    activeExprByChar[c.id] = {
      outdoors: (hasOut && (c.expressions.find((e) => e.id === c.defaultExpression)?.id || c.expressions[0].id)) || "",
      indoors: (hasIn && (c.indoorExpressions.find((e) => e.id === c.defaultExpression)?.id || c.indoorExpressions[0].id)) || ""
    };
  });

  function renderCharacters() {
    const c = data.characters[activeCharIdx];
    document.documentElement.style.setProperty("--accent", c.accent || "#214eb5");

    charSelector.innerHTML = data.characters
      .map(
        (ch, idx) => `
      <button type="button" class="char-pill ${ch.isSecret ? "is-secret" : ""} ${idx === activeCharIdx ? "is-active" : ""}" role="tab" aria-selected="${idx === activeCharIdx}" data-idx="${idx}">
        <span class="char-pill-dot" style="background:${escapeAttr(ch.accent || "#214eb5")}"></span>
        ${ch.code ? `<span style="opacity:0.68;font-family:var(--font-mono);font-size:0.75rem">${escapeHtml(ch.code)}</span>` : ""}
        ${escapeHtml(ch.isSecret ? "The Witch" : ch.name)}
        ${ch.isSecret ? `<span class="secret-pill-tag">SECRET</span>` : ""}
      </button>`
      )
      .join("");

    const scene = activeSceneByChar[c.id] || "outdoors";
    const outdoorList = c.expressions || [];
    const indoorList = c.indoorExpressions || [];
    const curList = scene === "indoors" ? indoorList : outdoorList;

    const exprId = activeExprByChar[c.id][scene];
    const activeExpr = curList.find((e) => e.id === exprId) || curList[0] || null;

    // Determine card special visual mode (Secret Witch mode, Herta Ether Skill mode, or Tabitha Toxin Skill mode)
    let cardModeClass = "";
    if (c.isSecret) {
      cardModeClass = "is-secret-mode";
    } else if (activeExpr && activeExpr.isSkill) {
      cardModeClass = activeExpr.skillModeClass || "is-skill-mode";
    }

    const portraitHtml = activeExpr
      ? `<img src="${escapeAttr(activeExpr.src)}" alt="${escapeAttr(c.name)} — ${escapeAttr(activeExpr.label)}" data-lightbox-src="${escapeAttr(activeExpr.src)}" data-lightbox-cap="${escapeAttr(c.name)} · ${escapeAttr(activeExpr.label)} (${escapeAttr(activeExpr.code)})" />
         <span class="sprite-code-badge">${escapeHtml(activeExpr.code)}</span>`
      : `<div class="char-placeholder">${escapeHtml(
          scene === "indoors"
            ? c.indoorPlaceholder || "INDOORS ARTWORK · COMING SOON"
            : c.outdoorPlaceholder || "OUTDOORS ARTWORK · COMING SOON"
        ).replace(/\n/g, "<br />")}</div>`;

    const sceneTabsHtml = `
      <div class="scene-tabs" role="tablist" aria-label="${escapeAttr(c.name)} setting">
        <button type="button" class="scene-tab ${scene === "outdoors" ? "is-active" : ""}" role="tab" aria-selected="${scene === "outdoors"}" data-scene="outdoors">
          ❄ Outdoors <span class="scene-tab-count">(${outdoorList.length})</span>
        </button>
        <button type="button" class="scene-tab ${scene === "indoors" ? "is-active" : ""}" role="tab" aria-selected="${scene === "indoors"}" data-scene="indoors">
          ⌂ Indoors <span class="scene-tab-count">(${indoorList.length})</span>
        </button>
      </div>`;

    const upcoming = scene === "outdoors" ? (c.upcomingExpressions || []) : [];
    const exprButtonsHtml =
      curList.length > 0 || upcoming.length > 0
        ? `<div class="expr-bar" role="tablist" aria-label="${escapeAttr(c.name)} expressions">
            ${curList
              .map(
                (e) => `
              <button type="button" class="expr-btn ${e.id === activeExpr?.id ? "is-active" : ""} ${e.isSkill ? "is-skill-btn" : ""}" data-expr-id="${escapeAttr(e.id)}">
                ${escapeHtml(e.label)}
              </button>`
              )
              .join("")}
            ${upcoming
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
    } else if (c.widgetType === "folklore" && c.folkloreNotes) {
      const first = c.folkloreNotes[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">☾ Folklore Echoes · Mountain Aria</span>
            <button type="button" class="oracle-btn" id="folklore-btn">Listen Deeper</button>
          </div>
          <p class="oracle-output" id="folklore-output">
            <span class="folk-tag">${escapeHtml(first.motif)}</span>${escapeHtml(first.text)}
          </p>
        </div>`;
    } else if (c.widgetType === "darkJokes" && c.darkJokes) {
      const first = c.darkJokes[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">✿ Tabitha's Warm-to-Dark Check-In</span>
            <button type="button" class="oracle-btn" id="darkjoke-btn">Ask About Research</button>
          </div>
          <p class="oracle-output" id="darkjoke-output">
            <span class="darkjoke-tag">${escapeHtml(first.setup)}</span>${escapeHtml(first.line)}
          </p>
        </div>`;
    } else if (c.widgetType === "knightLog" && c.knightLogs) {
      const first = c.knightLogs[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">⚑ Knight Order Field Log</span>
            <button type="button" class="oracle-btn" id="knight-btn">Next Report</button>
          </div>
          <p class="oracle-output" id="knight-output">
            <span class="knight-tag">${escapeHtml(first.tag)}</span>${escapeHtml(first.text)}
          </p>
        </div>`;
    } else if (c.widgetType === "moviePull" && c.moviePulls) {
      const first = c.moviePulls[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">🎬 Obscure Movie Pull &amp; Dorm Notes</span>
            <button type="button" class="oracle-btn" id="movie-btn">Next Pull</button>
          </div>
          <p class="oracle-output" id="movie-output">
            <span class="movie-tag">${escapeHtml(first.ref)}</span>${escapeHtml(first.line)}
          </p>
        </div>`;
    } else if (c.widgetType === "undeadLines" && c.undeadLines) {
      const first = c.undeadLines[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">~ Unhurried Flirt &amp; Durability Log</span>
            <button type="button" class="oracle-btn" id="undead-btn">Next Line ~</button>
          </div>
          <p class="oracle-output" id="undead-output">
            <span class="undead-tag">${escapeHtml(first.tag)}</span>${escapeHtml(first.line)}
          </p>
        </div>`;
    } else if (c.widgetType === "citations" && c.citations) {
      const first = c.citations[0];
      widgetHtml = `
        <div class="char-widget">
          <div class="widget-head">
            <span class="widget-title">⚖ Disciplinary Citation &amp; Surveillance Desk</span>
            <button type="button" class="oracle-btn" id="citation-btn">Next Case File</button>
          </div>
          <p class="oracle-output" id="citation-output">
            <span class="law-tag">${escapeHtml(first.statute)}</span>${escapeHtml(first.text)}
          </p>
        </div>`;
    }

    const fallbackQuote =
      (outdoorList[0] && outdoorList[0].quote) ||
      (indoorList[0] && indoorList[0].quote) ||
      "";
    const shownQuote = activeExpr ? activeExpr.quote : fallbackQuote;

    charStage.innerHTML = `
      <article class="char-card ${cardModeClass}">
        <div class="char-visual-col">
          <div class="char-portrait">${portraitHtml}</div>
          ${sceneTabsHtml}
          ${exprButtonsHtml}
          ${activeExpr ? `<p class="expr-caption">${escapeHtml(activeExpr.caption)}</p>` : ""}
        </div>

        <div>
          ${c.isSecret ? `<div class="secret-file-banner">☾ UNREGISTERED FILE · SECRET CHARACTER</div>` : ""}
          <div class="char-header-row">
            ${
              c.nameEasterEgg
                ? `<h3 class="char-name char-name-interactive" id="char-name-egg" title="Click to inspect real name"><span class="char-name-inner" id="char-name-inner">${escapeHtml(c.name)}</span></h3>`
                : `<h3 class="char-name">${escapeHtml(c.name)}</h3>`
            }
            <span class="char-role">${escapeHtml(c.role)}</span>
          </div>
          <p class="char-epithet">${escapeHtml(c.epithet)}</p>
          ${shownQuote ? `<blockquote class="char-quote">${escapeHtml(shownQuote)}</blockquote>` : ""}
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

    // Kakya Name Easter Egg (Click 1: shake + "nu-uh!" stamp | Click 2: flip to ":)")
    const nameEgg = $("#char-name-egg");
    const nameInner = $("#char-name-inner");
    if (nameEgg && nameInner) {
      let eggClicks = 0;
      nameEgg.addEventListener("click", () => {
        eggClicks += 1;
        if (eggClicks === 1) {
          nameEgg.classList.remove("is-shaking");
          void nameEgg.offsetWidth;
          nameEgg.classList.add("is-shaking");
          if (!nameEgg.querySelector(".nu-uh-stamp")) {
            const stamp = document.createElement("span");
            stamp.className = "nu-uh-stamp";
            stamp.textContent = "nu-uh!";
            nameEgg.appendChild(stamp);
          }
        } else if (eggClicks === 2) {
          const stamp = nameEgg.querySelector(".nu-uh-stamp");
          if (stamp) stamp.remove();
          nameEgg.classList.remove("is-shaking");
          nameEgg.classList.add("is-flipped");
          nameInner.textContent = ":)";
        }
      });
    }

    // Character switcher clicks
    charSelector.querySelectorAll(".char-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCharIdx = Number(btn.dataset.idx);
        renderCharacters();
      });
    });

    // Outdoors / Indoors tab clicks
    charStage.querySelectorAll(".scene-tab[data-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSceneByChar[c.id] = btn.dataset.scene;
        renderCharacters();
      });
    });

    // Expression switcher clicks
    charStage.querySelectorAll(".expr-btn[data-expr-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExprByChar[c.id][scene] = btn.dataset.exprId;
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

    // Witch Folklore Echoes button
    const folkBtn = $("#folklore-btn");
    const folkOut = $("#folklore-output");
    if (folkBtn && folkOut && c.folkloreNotes) {
      let fIdx = 0;
      folkBtn.addEventListener("click", () => {
        fIdx = (fIdx + 1) % c.folkloreNotes.length;
        const f = c.folkloreNotes[fIdx];
        folkOut.innerHTML = `<span class="folk-tag">${escapeHtml(f.motif)}</span>${escapeHtml(f.text)}`;
      });
    }

    // Tabitha Warm-to-Dark Check-In button
    const darkBtn = $("#darkjoke-btn");
    const darkOut = $("#darkjoke-output");
    if (darkBtn && darkOut && c.darkJokes) {
      let dIdx = 0;
      darkBtn.addEventListener("click", () => {
        dIdx = (dIdx + 1) % c.darkJokes.length;
        const dj = c.darkJokes[dIdx];
        darkOut.innerHTML = `<span class="darkjoke-tag">${escapeHtml(dj.setup)}</span>${escapeHtml(dj.line)}`;
      });
    }

    // Banner Knight-Mage Field Log button
    const knightBtn = $("#knight-btn");
    const knightOut = $("#knight-output");
    if (knightBtn && knightOut && c.knightLogs) {
      let kIdx = 0;
      knightBtn.addEventListener("click", () => {
        kIdx = (kIdx + 1) % c.knightLogs.length;
        const kl = c.knightLogs[kIdx];
        knightOut.innerHTML = `<span class="knight-tag">${escapeHtml(kl.tag)}</span>${escapeHtml(kl.text)}`;
      });
    }

    // Slasher Movie Pull button (I)
    const movieBtn = $("#movie-btn");
    const movieOut = $("#movie-output");
    if (movieBtn && movieOut && c.moviePulls) {
      let mIdx = 0;
      movieBtn.addEventListener("click", () => {
        mIdx = (mIdx + 1) % c.moviePulls.length;
        const mp = c.moviePulls[mIdx];
        movieOut.innerHTML = `<span class="movie-tag">${escapeHtml(mp.ref)}</span>${escapeHtml(mp.line)}`;
      });
    }

    // Undead Flirt button (J)
    const undeadBtn = $("#undead-btn");
    const undeadOut = $("#undead-output");
    if (undeadBtn && undeadOut && c.undeadLines) {
      let uIdx = 0;
      undeadBtn.addEventListener("click", () => {
        uIdx = (uIdx + 1) % c.undeadLines.length;
        const ul = c.undeadLines[uIdx];
        undeadOut.innerHTML = `<span class="undead-tag">${escapeHtml(ul.tag)}</span>${escapeHtml(ul.line)}`;
      });
    }

    // Disciplinary Committee Citation button (K)
    const citationBtn = $("#citation-btn");
    const citationOut = $("#citation-output");
    if (citationBtn && citationOut && c.citations) {
      let cIdx = 0;
      citationBtn.addEventListener("click", () => {
        cIdx = (cIdx + 1) % c.citations.length;
        const ct = c.citations[cIdx];
        citationOut.innerHTML = `<span class="law-tag">${escapeHtml(ct.statute)}</span>${escapeHtml(ct.text)}`;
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

  let lastSnowTime = 0;
  function tickSnow(now) {
    requestAnimationFrame(tickSnow);
    if (now - lastSnowTime < 32) return; // Cap at ~30fps to prevent GPU compositor thrashing
    lastSnowTime = now;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (snowEnabled) {
      for (const f of flakes) {
        f.phase += 0.025;
        f.x += f.vx * 1.4 + Math.sin(f.phase) * 0.3;
        f.y += f.vy * 1.4;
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
  }

  snowBtn.classList.toggle("is-off", !snowEnabled);
  snowBtn.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    snowBtn.classList.toggle("is-off", !snowEnabled);
    if (!snowEnabled) ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  requestAnimationFrame(tickSnow);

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
