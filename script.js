(() => {
  "use strict";

  const CFG = window.INVITE_CONFIG || {};
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. HYDRATE DOM FROM CONFIG
     ======================================================================== */
  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (key === "presentesTitulo" && CFG.presentes?.titulo) {
        el.textContent = CFG.presentes.titulo;
      } else if (key === "presentesDescricao" && CFG.presentes?.descricao) {
        el.textContent = CFG.presentes.descricao;
      } else if (CFG[key] !== undefined && CFG[key] !== null) {
        if (key === "fraseAbertura") {
          el.textContent = `“${CFG[key]}”`;
        } else {
          el.textContent = CFG[key];
        }
      }
    });

    const mapsLink = document.getElementById("maps-link");
    if (mapsLink && CFG.mapsUrl) {
      mapsLink.href = CFG.mapsUrl;
    }

    // Optional personalized guest greeting via ?convidado=Maria
    const params = new URLSearchParams(window.location.search);
    const guestParam = params.get("convidado");
    const guestHint = document.getElementById("envelope-guest-hint");
    if (guestParam && guestHint) {
      const cleanName = guestParam.trim().slice(0, 48);
      if (cleanName) {
        guestHint.textContent = `Para ${cleanName} • Toque no selo`;
        const rsvpName = document.getElementById("rsvp-name");
        if (rsvpName && !rsvpName.value) {
          rsvpName.value = cleanName;
        }
      }
    }

    // Populate Royal Timeline
    const timelineEl = document.getElementById("timeline-list");
    if (timelineEl && Array.isArray(CFG.programacao)) {
      timelineEl.innerHTML = "";
      CFG.programacao.forEach((item, index) => {
        const article = document.createElement("article");
        article.className = "timeline-item reveal reveal-up";
        article.style.transitionDelay = `${index * 90}ms`;

        const time = document.createElement("span");
        time.className = "timeline-time";
        time.textContent = item.horario || "";

        const title = document.createElement("h3");
        title.className = "timeline-title";
        title.textContent = item.titulo || "";

        const desc = document.createElement("p");
        desc.className = "timeline-desc";
        desc.textContent = item.descricao || "";

        article.append(time, title, desc);
        timelineEl.appendChild(article);
      });
    }

    // Populate Gifts Modal
    const giftsList = document.getElementById("gifts-list");
    if (giftsList && Array.isArray(CFG.presentes?.sugestoes)) {
      giftsList.innerHTML = "";
      CFG.presentes.sugestoes.forEach((txt) => {
        const li = document.createElement("li");
        li.textContent = txt;
        giftsList.appendChild(li);
      });
    }
    const pixKeyEl = document.getElementById("pix-key-text");
    const pixOwnerEl = document.getElementById("pix-owner-text");
    if (pixKeyEl && CFG.presentes?.pixChave) {
      pixKeyEl.textContent = CFG.presentes.pixChave;
    }
    if (pixOwnerEl && CFG.presentes?.pixBeneficiario) {
      pixOwnerEl.textContent = CFG.presentes.pixBeneficiario;
    }
  }

  /* ========================================================================
     2. CANVAS MAGIC ENGINE (STARDUST, CRIMSON PETALS & BURST SPARKS)
     ======================================================================== */
  const MagicCanvas = (() => {
    const canvas = document.getElementById("magic-canvas");
    if (!canvas) return { burst: () => {} };
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTrailAt = 0;

    const dustParticles = [];
    const petalParticles = [];
    const burstSparks = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createDust(randomY = false) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 40,
        r: 0.9 + Math.random() * 2.1,
        vy: -(0.18 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.018 + Math.random() * 0.032,
        alpha: 0.35 + Math.random() * 0.55
      };
    }

    function createPetal(randomY = false) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20 - Math.random() * 60,
        size: 5 + Math.random() * 5.5,
        vy: 0.42 + Math.random() * 0.58,
        vx: (Math.random() - 0.5) * 0.35,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.35
      };
    }

    function initParticles() {
      dustParticles.length = 0;
      petalParticles.length = 0;
      const dustCount = prefersReducedMotion ? 16 : 46;
      const petalCount = prefersReducedMotion ? 4 : 13;
      for (let i = 0; i < dustCount; i++) dustParticles.push(createDust(true));
      for (let i = 0; i < petalCount; i++) petalParticles.push(createPetal(true));
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, 0.72 + Math.sin(p.swayPhase) * 0.22);
      ctx.globalAlpha = p.alpha;

      const grad = ctx.createRadialGradient(-p.size * 0.2, -p.size * 0.2, 1, 0, 0, p.size * 1.1);
      grad.addColorStop(0, "#d41b39");
      grad.addColorStop(0.65, "#8f081e");
      grad.addColorStop(1, "#4a030e");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.85, p.size * 0.7, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    function drawStar(x, y, radius, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 2.4);
      g.addColorStop(0, "rgba(255, 250, 224, 1)");
      g.addColorStop(0.35, "rgba(249, 215, 118, 0.85)");
      g.addColorStop(1, "rgba(217, 167, 66, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function burst(cx, cy, count = 80) {
      if (prefersReducedMotion) return;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 1.6 + Math.random() * 6.4;
        burstSparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.1,
          r: 1.4 + Math.random() * 2.6,
          life: 1,
          decay: 0.013 + Math.random() * 0.015
        });
      }
    }

    function addTrail(cx, cy) {
      const now = performance.now();
      if (prefersReducedMotion || now - lastTrailAt < 45) return;
      lastTrailAt = now;
      burstSparks.push({
        x: cx + (Math.random() - 0.5) * 8,
        y: cy + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -0.4 - Math.random() * 0.6,
        r: 1.1 + Math.random() * 1.4,
        life: 0.85,
        decay: 0.025
      });
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      // Update & draw gold stardust
      for (let i = 0; i < dustParticles.length; i++) {
        const d = dustParticles[i];
        d.phase += d.twinkleSpeed;
        d.y += d.vy;
        d.x += d.vx + Math.sin(d.phase * 0.7) * 0.16;

        if (d.y < -15 || d.x < -15 || d.x > width + 15) {
          dustParticles[i] = createDust(false);
          continue;
        }
        const twinkle = 0.45 + 0.55 * Math.sin(d.phase);
        drawStar(d.x, d.y, d.r, d.alpha * twinkle);
      }

      // Update & draw crimson rose petals
      for (let i = 0; i < petalParticles.length; i++) {
        const p = petalParticles[i];
        p.swayPhase += 0.025;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.42;
        p.angle += p.spin;

        if (p.y > height + 30) {
          petalParticles[i] = createPetal(false);
          continue;
        }
        drawPetal(p);
      }

      // Update & draw burst sparks
      for (let i = burstSparks.length - 1; i >= 0; i--) {
        const s = burstSparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.055; // soft gravity
        s.vx *= 0.985;
        s.life -= s.decay;

        if (s.life <= 0) {
          burstSparks.splice(i, 1);
          continue;
        }
        drawStar(s.x, s.y, s.r * s.life, s.life);
      }

      requestAnimationFrame(tick);
    }

    resize();
    initParticles();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => addTrail(e.clientX, e.clientY), { passive: true });
    requestAnimationFrame(tick);

    return { burst };
  })();

  /* ========================================================================
     3. ROYAL THEME MUSIC PLAYER (MP3 WITH SMOOTH FADE-IN)
     ======================================================================== */
  const RoyalMusicBox = (() => {
    const toggleBtn = document.getElementById("music-toggle");
    const targetVolume =
      typeof CFG.musicaVolume === "number" ? Math.min(1, Math.max(0.05, CFG.musicaVolume)) : 0.45;
    const audio = CFG.musicaUrl ? new Audio(CFG.musicaUrl) : null;
    let isPlaying = false;
    let fadeTimer = null;

    if (audio) {
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
    }

    function updateButton() {
      if (!toggleBtn) return;
      toggleBtn.setAttribute("aria-pressed", String(isPlaying));
    }

    function clearFade() {
      if (fadeTimer) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
    }

    function fadeIn() {
      if (!audio) return;
      clearFade();
      audio.volume = 0;
      const stepMs = 50;
      const steps = 28; // ~1.4s smooth luxury fade-in
      let count = 0;
      fadeTimer = window.setInterval(() => {
        count++;
        audio.volume = Math.min(targetVolume, (targetVolume * count) / steps);
        if (count >= steps) {
          clearFade();
        }
      }, stepMs);
    }

    function start() {
      if (!audio || isPlaying) return;
      isPlaying = true;
      updateButton();
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            fadeIn();
          })
          .catch(() => {
            isPlaying = false;
            updateButton();
          });
      } else {
        fadeIn();
      }
    }

    function stop() {
      clearFade();
      isPlaying = false;
      if (audio) {
        audio.pause();
      }
      updateButton();
    }

    function toggle() {
      if (isPlaying) {
        stop();
      } else {
        start();
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggle);
    }

    return { start, stop, toggle };
  })();

  /* ========================================================================
     4. ENVELOPE OPENING & REPLAY CHOREOGRAPHY
     ======================================================================== */
  const envelopeStage = document.getElementById("envelope-stage");
  const sealBtn = document.getElementById("wax-seal-btn");
  const replayBtn = document.getElementById("replay-envelope");
  const royalControls = document.getElementById("royal-controls");
  let isOpening = false;

  function openEnvelope() {
    if (isOpening || !envelopeStage) return;
    isOpening = true;

    const rect = sealBtn.getBoundingClientRect();
    MagicCanvas.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 90);
    RoyalMusicBox.start();

    envelopeStage.classList.add("is-opening");

    window.setTimeout(() => {
      document.body.classList.remove("envelope-locked");
      document.body.classList.add("is-open");
      if (royalControls) royalControls.setAttribute("aria-hidden", "false");
    }, 680);

    window.setTimeout(() => {
      envelopeStage.classList.add("is-hidden");
      triggerVisibleReveals();
    }, 1250);
  }

  function replayEnvelope() {
    if (!envelopeStage) return;
    isOpening = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.classList.remove("is-open");
    document.body.classList.add("envelope-locked");
    if (royalControls) royalControls.setAttribute("aria-hidden", "true");

    envelopeStage.classList.remove("is-hidden", "is-opening");
  }

  if (sealBtn) {
    sealBtn.addEventListener("click", openEnvelope);
  }
  if (replayBtn) {
    replayBtn.addEventListener("click", replayEnvelope);
  }

  /* ========================================================================
     5. LIVE ROYAL COUNTDOWN TIMER
     ======================================================================== */
  function startCountdown() {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");
    const gridEl = document.getElementById("countdown-grid");
    const celebEl = document.getElementById("countdown-celebration");

    if (!daysEl || !CFG.dataISO) return;
    const targetMs = new Date(CFG.dataISO).getTime();
    if (Number.isNaN(targetMs)) return;

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, "0");
    }

    function update() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        if (gridEl) gridEl.hidden = true;
        if (celebEl) celebEl.hidden = false;
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
    }

    update();
    window.setInterval(update, 1000);
  }

  /* ========================================================================
     6. SCROLL REVEAL & SUBTLE HERO PARALLAX
     ======================================================================== */
  let revealObserver = null;

  function setupReveals() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  function triggerVisibleReveals() {
    document.querySelectorAll(".panel-hero .reveal").forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  function setupHeroParallax() {
    if (prefersReducedMotion) return;
    const heroImg = document.getElementById("hero-parallax-img");
    if (!heroImg) return;

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 700);
          heroImg.style.transform = `translate3d(0, ${y * 0.08}px, 0) scale(${1 + y * 0.00018})`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ========================================================================
     7. TOAST, MODALS, RSVP WHATSAPP, COPY & CALENDAR (.ICS)
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("royal-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    const firstInput = modal.querySelector("input, button.modal-close");
    if (firstInput) firstInput.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  function setupInteractions() {
    // Modal open triggers
    const openRsvpBtn = document.getElementById("open-rsvp-btn");
    const openGiftsBtn = document.getElementById("open-gifts-btn");
    if (openRsvpBtn) openRsvpBtn.addEventListener("click", () => openModal("rsvp-modal"));
    if (openGiftsBtn) openGiftsBtn.addEventListener("click", () => openModal("gifts-modal"));

    // Modal close triggers
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.getAttribute("data-close-modal")));
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("rsvp-modal");
        closeModal("gifts-modal");
      }
    });

    // Guest count stepper & attendance radio toggle
    const guestsInput = document.getElementById("rsvp-guests");
    const guestsField = document.getElementById("guests-count-field");
    const decBtn = document.getElementById("guests-dec");
    const incBtn = document.getElementById("guests-inc");

    if (decBtn && guestsInput) {
      decBtn.addEventListener("click", () => {
        const val = parseInt(guestsInput.value, 10) || 1;
        guestsInput.value = String(Math.max(1, val - 1));
      });
    }
    if (incBtn && guestsInput) {
      incBtn.addEventListener("click", () => {
        const val = parseInt(guestsInput.value, 10) || 1;
        guestsInput.value = String(Math.min(8, val + 1));
      });
    }

    document.querySelectorAll('input[name="presenca"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        if (guestsField) {
          guestsField.style.display = radio.value === "sim" && radio.checked ? "block" : "none";
        }
      });
    });

    // RSVP form submit -> WhatsApp + Burst
    const rsvpForm = document.getElementById("rsvp-form");
    const confirmedBanner = document.getElementById("rsvp-confirmed-banner");
    if (rsvpForm) {
      rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = (document.getElementById("rsvp-name")?.value || "").trim();
        if (!nome) return;

        const presenca =
          document.querySelector('input[name="presenca"]:checked')?.value || "sim";
        const qtd = document.getElementById("rsvp-guests")?.value || "1";
        const note = (document.getElementById("rsvp-note")?.value || "").trim();

        const lines = [
          `✨ *Confirmação de Presença — Convite de ${CFG.nome || "Marianne"}* ✨`,
          ``,
          `👤 *Nome:* ${nome}`,
          presenca === "sim"
            ? `✅ *Presença:* Confirmada (${qtd} ${Number(qtd) === 1 ? "pessoa" : "pessoas"})`
            : `💌 *Presença:* Infelizmente não poderei comparecer`,
          `📅 *Evento:* ${CFG.dataFormatada || ""} às ${CFG.horario || ""}`
        ];
        if (note) {
          lines.push(`🌹 *Recado:* ${note}`);
        }

        const phone = String(CFG.whatsappNumero || "").replace(/\D/g, "");
        const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;

        MagicCanvas.burst(window.innerWidth / 2, window.innerHeight / 2, 75);
        closeModal("rsvp-modal");
        if (confirmedBanner) confirmedBanner.hidden = false;
        showToast("✦ Abrindo WhatsApp para envio ✦");

        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }

    // Copy Address
    const copyAddressBtn = document.getElementById("copy-address-btn");
    if (copyAddressBtn) {
      copyAddressBtn.addEventListener("click", async () => {
        const text = `${CFG.localNome || ""} — ${CFG.endereco || ""}`;
        try {
          await navigator.clipboard.writeText(text);
          showToast("✦ Endereço copiado com sucesso ✦");
        } catch {
          showToast(CFG.endereco || "Endereço exibido no convite");
        }
      });
    }

    // Copy PIX
    const copyPixBtn = document.getElementById("copy-pix-btn");
    if (copyPixBtn) {
      copyPixBtn.addEventListener("click", async () => {
        const pix = CFG.presentes?.pixChave || "";
        try {
          await navigator.clipboard.writeText(pix);
          showToast("✦ Chave PIX copiada! ✦");
        } catch {
          showToast(`PIX: ${pix}`);
        }
      });
    }

    // Save Calendar (.ics)
    const saveCalBtn = document.getElementById("save-calendar-btn");
    if (saveCalBtn) {
      saveCalBtn.addEventListener("click", () => {
        const start = new Date(CFG.dataISO || Date.now());
        const end = new Date(start.getTime() + 4.5 * 60 * 60 * 1000);
        const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

        const icsContent = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Convite Real Marianne//PT-BR",
          "BEGIN:VEVENT",
          `UID:convite-marianne-${start.getTime()}@convitereal`,
          `DTSTAMP:${fmt(new Date())}`,
          `DTSTART:${fmt(start)}`,
          `DTEND:${fmt(end)}`,
          `SUMMARY:Convite Real — ${CFG.nome || "Marianne"} (${CFG.subtitulo || "Aniversário"})`,
          `DESCRIPTION:${CFG.textoConvite || "Celebração especial"}`,
          `LOCATION:${CFG.localNome || ""} - ${CFG.endereco || ""}`,
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");

        const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Convite-${(CFG.nome || "Marianne").replace(/\s+/g, "-")}.ics`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        showToast("✦ Evento salvo na agenda! ✦");
      });
    }
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  hydrateConfig();
  startCountdown();
  setupReveals();
  setupHeroParallax();
  setupInteractions();
})();
