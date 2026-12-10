/**
 * ============================================================================
 *  BIRTHDAY SCROLL-STORYTELLING ENGINE — 11 DECEMBER
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.STORY_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
   * 1. DOM REFERENCES
   * ------------------------------------------------------------------------ */
  const els = {
    scrollProgress: document.getElementById("scroll-progress"),
    topbarName: document.getElementById("topbar-name"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroHeadline: document.getElementById("hero-headline"),
    heroSisterName: document.getElementById("hero-sister-name"),
    heroSubheadline: document.getElementById("hero-subheadline"),
    heroScrollPrompt: document.getElementById("hero-scroll-prompt"),

    countdownRow: document.getElementById("countdown-row"),
    countdownStatus: document.getElementById("countdown-status"),
    cdDays: document.getElementById("cd-days"),
    cdHours: document.getElementById("cd-hours"),
    cdMins: document.getElementById("cd-mins"),
    cdSecs: document.getElementById("cd-secs"),
    previewCelebrateBtn: document.getElementById("preview-celebrate-btn"),
    liveBirthdayRow: document.getElementById("live-birthday-row"),
    heroConfettiBtn: document.getElementById("hero-confetti-btn"),

    storyBeats: document.getElementById("story-beats"),
    stageCounter: document.getElementById("stage-counter"),
    stageYear: document.getElementById("stage-year"),
    stagePhoto: document.getElementById("stage-photo"),
    stageCaption: document.getElementById("stage-caption"),
    stageDemoChip: document.getElementById("stage-demo-chip"),
    stageFrame: document.querySelector(".polaroid-stage-frame"),
    stageDots: document.getElementById("stage-dots"),

    galleryEyebrow: document.getElementById("gallery-eyebrow"),
    galleryTitle: document.getElementById("gallery-title"),
    gallerySubtitle: document.getElementById("gallery-subtitle"),
    galleryGrid: document.getElementById("gallery-grid"),

    elevenEyebrow: document.getElementById("eleven-eyebrow"),
    elevenTitle: document.getElementById("eleven-title"),
    elevenSubtitle: document.getElementById("eleven-subtitle"),
    elevenGrid: document.getElementById("eleven-grid"),
    collectedCount: document.getElementById("collected-count"),
    collectedTotal: document.getElementById("collected-total"),

    wishEyebrow: document.getElementById("wish-eyebrow"),
    wishTitle: document.getElementById("wish-title"),
    wishSubtitle: document.getElementById("wish-subtitle"),
    blowCandlesBtn: document.getElementById("blow-candles-btn"),
    relightCandlesBtn: document.getElementById("relight-candles-btn"),
    wishGrantedCard: document.getElementById("wish-granted-card"),
    wishAfterTitle: document.getElementById("wish-after-title"),
    wishAfterText: document.getElementById("wish-after-text"),
    cakeHalo: document.getElementById("cake-halo"),
    candles: Array.from(document.querySelectorAll(".candle")),

    letterEyebrow: document.getElementById("letter-eyebrow"),
    envelopeSisterName: document.getElementById("envelope-sister-name"),
    envelopeFront: document.getElementById("envelope-front"),
    waxSealBtn: document.getElementById("wax-seal-btn"),
    letterSealedHint: document.getElementById("letter-sealed-hint"),
    letterPaper: document.getElementById("letter-paper"),
    letterSalutation: document.getElementById("letter-salutation"),
    letterBody: document.getElementById("letter-body"),
    letterClosing: document.getElementById("letter-closing"),
    letterSignature: document.getElementById("letter-signature"),
    letterPs: document.getElementById("letter-ps"),
    footerSisterName: document.getElementById("footer-sister-name"),

    confettiBtn: document.getElementById("confetti-btn"),
    footerConfettiBtn: document.getElementById("footer-confetti-btn"),
    soundToggle: document.getElementById("sound-toggle"),
    soundIcon: document.getElementById("sound-icon"),

    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxDate: document.getElementById("lightbox-date"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxNote: document.getElementById("lightbox-note"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
  };

  /* --------------------------------------------------------------------------
   * 2. HYDRATE CONTENT FROM STORY_DATA
   * ------------------------------------------------------------------------ */
  function hydrateStory() {
    document.title = `Happy Birthday, ${data.sisterName} · 11 December`;
    els.topbarName.textContent = `${data.sisterName}'s Day`;
    els.heroEyebrow.textContent = data.hero.eyebrow;
    els.heroHeadline.textContent = data.hero.headline;
    els.heroSisterName.textContent = data.sisterName;
    els.heroSubheadline.textContent = data.hero.subheadline;
    els.heroScrollPrompt.textContent = data.hero.scrollPrompt;
    els.envelopeSisterName.textContent = data.sisterName;
    els.footerSisterName.textContent = data.sisterName;

    // Scrollytelling Chapters
    els.storyBeats.innerHTML = "";
    els.stageDots.innerHTML = "";
    data.chapters.forEach((chapter, idx) => {
      const beat = document.createElement("article");
      beat.className = "story-beat" + (idx === 0 ? " is-active" : "");
      beat.dataset.chapterIndex = String(idx);
      beat.innerHTML = `
        <span class="beat-tag">${escapeHtml(chapter.tag)}</span>
        <h3 class="beat-title">${escapeHtml(chapter.title)}</h3>
        <p class="beat-body">${escapeHtml(chapter.body)}</p>
      `;
      els.storyBeats.appendChild(beat);

      const dot = document.createElement("span");
      dot.className = "stage-dot" + (idx === 0 ? " is-active" : "");
      els.stageDots.appendChild(dot);
    });
    updateStage(0, false);

    // Polaroid Gallery
    els.galleryEyebrow.textContent = data.gallery.eyebrow;
    els.galleryTitle.textContent = data.gallery.title;
    els.gallerySubtitle.textContent = data.gallery.subtitle;
    els.galleryGrid.innerHTML = "";

    data.gallery.items.forEach((item, idx) => {
      const card = document.createElement("figure");
      card.className = "polaroid-card";
      card.style.setProperty("--tilt", item.tilt || "0deg");
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open memory: ${item.caption}`);
      card.dataset.reveal = "";

      const demoHtml = item.isDemo ? `<span class="demo-chip">Demo Photo</span>` : "";
      card.innerHTML = `
        <div class="polaroid-thumb">
          ${demoHtml}
          <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        </div>
        <figcaption class="polaroid-meta">
          <span class="polaroid-date">${escapeHtml(item.date)}</span>
          <p class="polaroid-caption handwritten">${escapeHtml(item.caption)}</p>
        </figcaption>
      `;

      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      els.galleryGrid.appendChild(card);
    });

    // 11 Things Grid
    els.elevenEyebrow.textContent = data.elevenThings.eyebrow;
    els.elevenTitle.textContent = data.elevenThings.title;
    els.elevenSubtitle.textContent = data.elevenThings.subtitle;
    if (els.collectedTotal) {
      els.collectedTotal.textContent = String(data.elevenThings.reasons.length);
    }
    els.elevenGrid.innerHTML = "";

    const openedSet = new Set();
    data.elevenThings.reasons.forEach((reason, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reason-card";
      btn.dataset.reveal = "";
      btn.innerHTML = `
        <span class="reason-heart" aria-hidden="true">♡</span>
        <div class="reason-num">${num}</div>
        <h3 class="reason-title">${escapeHtml(reason.title)}</h3>
        <p class="reason-detail">${escapeHtml(reason.detail)}</p>
      `;

      btn.addEventListener("click", () => {
        btn.classList.toggle("is-opened");
        const heart = btn.querySelector(".reason-heart");
        if (btn.classList.contains("is-opened")) {
          openedSet.add(idx);
          heart.textContent = "❤️";
          playChime(523.25 + idx * 28, 0.14);
        } else {
          openedSet.delete(idx);
          heart.textContent = "♡";
        }
        els.collectedCount.textContent = String(openedSet.size);
        if (openedSet.size === data.elevenThings.reasons.length) {
          launchBurstAtElement(els.collectedCount, 45);
        }
      });

      els.elevenGrid.appendChild(btn);
    });

    // Wish & Letter
    els.wishEyebrow.textContent = data.wishSection.eyebrow;
    els.wishTitle.textContent = data.wishSection.title;
    els.wishSubtitle.textContent = data.wishSection.subtitle;
    els.blowCandlesBtn.textContent = data.wishSection.buttonText + " ✨";
    els.wishAfterTitle.textContent = data.wishSection.afterWishTitle;
    els.wishAfterText.textContent = data.wishSection.afterWishText;

    els.letterEyebrow.textContent = data.letter.eyebrow;
    els.letterSealedHint.textContent = data.letter.sealedHint;
    els.letterSalutation.textContent = data.letter.salutation;
    els.letterClosing.textContent = data.letter.closing || "";
    els.letterClosing.classList.toggle("is-hidden", !data.letter.closing);
    els.letterSignature.textContent = data.letter.signature || "";
    els.letterPs.textContent = data.letter.ps || "";
    els.letterPs.classList.toggle("is-hidden", !data.letter.ps);

    els.letterBody.innerHTML = "";
    data.letter.paragraphs.forEach((pText) => {
      const p = document.createElement("p");
      p.textContent = pText;
      els.letterBody.appendChild(p);
    });
  }

  /* --------------------------------------------------------------------------
   * 3. DECEMBER 11 COUNTDOWN & BIRTHDAY MODE
   * ------------------------------------------------------------------------ */
  let birthdayCelebrationTriggered = false;

  function activateBirthdayMode(withConfetti = true) {
    els.countdownRow.classList.add("is-hidden");
    els.liveBirthdayRow.classList.remove("is-hidden");
    if (withConfetti && !birthdayCelebrationTriggered) {
      birthdayCelebrationTriggered = true;
      launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 90);
      playCelebrationChord();
    }
  }

  function updateCountdown() {
    const now = new Date();
    const isBirthdayToday =
      now.getMonth() + 1 === data.birthdayMonth && now.getDate() === data.birthdayDay;

    if (isBirthdayToday) {
      activateBirthdayMode(false);
      return;
    }

    let targetYear = now.getFullYear();
    const targetThisYear = new Date(targetYear, data.birthdayMonth - 1, data.birthdayDay, 0, 0, 0);
    if (now > targetThisYear) {
      targetYear += 1;
    }
    const target = new Date(targetYear, data.birthdayMonth - 1, data.birthdayDay, 0, 0, 0);
    const diff = Math.max(0, target.getTime() - now.getTime());

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    els.cdDays.textContent = String(days).padStart(2, "0");
    els.cdHours.textContent = String(hours).padStart(2, "0");
    els.cdMins.textContent = String(mins).padStart(2, "0");
    els.cdSecs.textContent = String(secs).padStart(2, "0");

    if (days === 0 && hours === 0) {
      els.countdownStatus.textContent = "Almost Midnight — Counting down to 11 December";
    }
  }

  /* --------------------------------------------------------------------------
   * 4. STICKY SCROLLYTELLING STAGE & SCROLL OBSERVERS
   * ------------------------------------------------------------------------ */
  let activeChapterIdx = 0;

  function updateStage(idx, animate = true) {
    const chapter = data.chapters[idx];
    if (!chapter) return;

    const total = String(data.chapters.length).padStart(2, "0");
    const curr = String(idx + 1).padStart(2, "0");
    els.stageCounter.textContent = `${curr} / ${total}`;
    els.stageYear.textContent = chapter.year;
    els.stageDemoChip.classList.toggle("is-hidden", !chapter.isDemo);

    const dots = els.stageDots.querySelectorAll(".stage-dot");
    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));

    // Gentle alternating frame tilt
    const tilt = idx % 2 === 0 ? "-1.4deg" : "1.4deg";
    els.stageFrame.style.transform = `rotate(${tilt})`;

    if (!animate) {
      els.stagePhoto.src = chapter.photo;
      els.stagePhoto.alt = chapter.photoAlt || chapter.title;
      els.stagePhoto.style.objectPosition = chapter.photoPosition || "center 20%";
      els.stageCaption.textContent = chapter.polaroidCaption;
      return;
    }

    els.stageFrame.classList.add("is-switching");
    window.setTimeout(() => {
      els.stagePhoto.src = chapter.photo;
      els.stagePhoto.alt = chapter.photoAlt || chapter.title;
      els.stagePhoto.style.objectPosition = chapter.photoPosition || "center 20%";
      els.stageCaption.textContent = chapter.polaroidCaption;
      els.stageFrame.classList.remove("is-switching");
    }, 180);
  }

  function setupObservers() {
    // 4a. Reveal elements on scroll
    const revealEls = document.querySelectorAll("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // 4b. Sticky scrollytelling beat activation
    const beats = document.querySelectorAll(".story-beat");
    const beatObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.chapterIndex);
            if (!Number.isNaN(idx) && idx !== activeChapterIdx) {
              activeChapterIdx = idx;
              beats.forEach((b, i) => b.classList.toggle("is-active", i === idx));
              updateStage(idx, true);
            }
          }
        });
      },
      { rootMargin: "-32% 0px -42% 0px", threshold: 0.1 }
    );
    beats.forEach((b) => beatObserver.observe(b));

    // 4c. Side chapter nav highlight
    const sections = document.querySelectorAll("main > section[id]");
    const navDots = document.querySelectorAll(".chapter-dot");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navDots.forEach((dot) => {
              dot.classList.toggle("is-active", dot.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
   * 5. SMOOTH SCROLL PROGRESS & PARALLAX (RAF-THROTTLED)
   * ------------------------------------------------------------------------ */
  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    els.scrollProgress.style.width = `${progress}%`;

    if (!prefersReducedMotion) {
      parallaxItems.forEach((item) => {
        const speed = parseFloat(item.dataset.parallax || "0");
        const offset = scrollTop * speed;
        item.style.setProperty("--py", `${offset.toFixed(1)}px`);
      });
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );

  /* --------------------------------------------------------------------------
   * 6. INTERACTIVE CAKE, CANDLES & LETTER UNLOCK
   * ------------------------------------------------------------------------ */
  let candlesOutCount = 0;

  function extinguishCandle(candle) {
    if (candle.classList.contains("is-out")) return;
    candle.classList.add("is-out");
    candlesOutCount += 1;
    playChime(660 - candlesOutCount * 40, 0.12);

    if (candlesOutCount >= els.candles.length) {
      finishCandleWish();
    }
  }

  function finishCandleWish() {
    els.cakeHalo.classList.add("is-out");
    els.blowCandlesBtn.classList.add("is-hidden");
    els.relightCandlesBtn.classList.remove("is-hidden");
    els.wishGrantedCard.classList.remove("is-hidden");

    const rect = els.cakeHalo.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 110);
    playCelebrationChord();
  }

  function blowAllCandles() {
    els.candles.forEach((candle, idx) => {
      window.setTimeout(() => {
        extinguishCandle(candle);
      }, idx * 95);
    });
  }

  function relightCandles() {
    candlesOutCount = 0;
    els.candles.forEach((c) => c.classList.remove("is-out"));
    els.cakeHalo.classList.remove("is-out");
    els.blowCandlesBtn.classList.remove("is-hidden");
    els.relightCandlesBtn.classList.add("is-hidden");
    els.wishGrantedCard.classList.add("is-hidden");
  }

  /* --------------------------------------------------------------------------
   * 7. LIGHTBOX MODAL
   * ------------------------------------------------------------------------ */
  let currentLightboxIdx = 0;

  function openLightbox(idx) {
    const items = data.gallery.items;
    currentLightboxIdx = (idx + items.length) % items.length;
    const item = items[currentLightboxIdx];

    els.lightboxImg.src = item.photo;
    els.lightboxImg.alt = item.caption;
    els.lightboxDate.textContent = item.date;
    els.lightboxCaption.textContent = item.caption;
    els.lightboxNote.textContent = item.note;
    els.lightbox.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    els.lightbox.classList.add("is-hidden");
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
   * 8. CANVAS FLOATING PETALS & CONFETTI ENGINE
   * ------------------------------------------------------------------------ */
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  let cw = (canvas.width = window.innerWidth);
  let ch = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  });

  const palette = ["#c86d72", "#c69a58", "#f3dce0", "#e7989d", "#7d927b", "#f4d38a"];
  const confetti = [];
  const petals = [];

  if (!prefersReducedMotion) {
    for (let i = 0; i < 16; i++) {
      petals.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 4 + Math.random() * 5,
        vy: 0.25 + Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 0.35,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.015,
        color: i % 2 === 0 ? "rgba(200, 109, 114, 0.22)" : "rgba(198, 154, 88, 0.22)",
      });
    }
  }

  function launchConfetti(x, y, count = 70) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      confetti.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.008 + Math.random() * 0.006,
      });
    }
  }

  function launchBurstAtElement(el, count = 55) {
    const rect = el.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
  }

  function tickCanvas() {
    ctx.clearRect(0, 0, cw, ch);

    // Gentle floating petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.y * 0.012) * 0.25;
      p.rot += p.vrot;
      if (p.y > ch + 20) {
        p.y = -20;
        p.x = Math.random() * cw;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Burst confetti
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.vy += 0.19;
      c.vx *= 0.985;
      c.x += c.vx;
      c.y += c.vy;
      c.rot += c.vrot;
      c.life -= c.decay;

      if (c.life <= 0 || c.y > ch + 40) {
        confetti.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, c.life);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    window.requestAnimationFrame(tickCanvas);
  }

  /* --------------------------------------------------------------------------
   * 9. OPTIONAL WEB AUDIO CHIMES (NO EXTERNAL AUDIO FILES REQUIRED)
   * ------------------------------------------------------------------------ */
  let soundEnabled = false;
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playChime(freq = 587.33, duration = 0.25) {
    if (!soundEnabled) return;
    const ac = getAudioContext();
    if (!ac) return;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ac.currentTime);

    gain.gain.setValueAtTime(0.0001, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.07, ac.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + duration + 0.02);
  }

  function playCelebrationChord() {
    if (!soundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => playChime(n, 0.55), idx * 90);
    });
  }

  /* --------------------------------------------------------------------------
   * 10. EVENT BINDINGS & INIT
   * ------------------------------------------------------------------------ */
  function bindEvents() {
    els.previewCelebrateBtn.addEventListener("click", () => {
      activateBirthdayMode(true);
    });

    els.heroConfettiBtn.addEventListener("click", () => {
      launchBurstAtElement(els.heroConfettiBtn, 85);
      playCelebrationChord();
    });

    els.confettiBtn.addEventListener("click", () => {
      launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.25, 85);
      playCelebrationChord();
    });

    els.footerConfettiBtn.addEventListener("click", () => {
      launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.7, 90);
      playCelebrationChord();
    });

    els.soundToggle.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      els.soundToggle.setAttribute("aria-pressed", String(soundEnabled));
      els.soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
      if (soundEnabled) {
        playCelebrationChord();
      }
    });

    els.candles.forEach((candle) => {
      candle.addEventListener("click", () => extinguishCandle(candle));
    });
    els.blowCandlesBtn.addEventListener("click", blowAllCandles);
    els.relightCandlesBtn.addEventListener("click", relightCandles);

    els.waxSealBtn.addEventListener("click", () => {
      els.envelopeFront.classList.add("is-hidden");
      els.letterPaper.classList.remove("is-hidden");
      launchBurstAtElement(els.letterPaper, 75);
      playCelebrationChord();
    });

    // Lightbox events
    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightboxPrev.addEventListener("click", () => openLightbox(currentLightboxIdx - 1));
    els.lightboxNext.addEventListener("click", () => openLightbox(currentLightboxIdx + 1));
    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!els.lightbox.classList.contains("is-hidden")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox(currentLightboxIdx - 1);
        if (e.key === "ArrowRight") openLightbox(currentLightboxIdx + 1);
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // Boot
  hydrateStory();
  setupObservers();
  bindEvents();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  onScrollFrame();
  window.requestAnimationFrame(tickCanvas);
})();
