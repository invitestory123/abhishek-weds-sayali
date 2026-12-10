import { weddingConfig } from "./config-v3.js";
import { renderInvitation, BLOOM_DIVIDER_SVG } from "./components/render.js";
import { initScratchReveal } from "./lib/scratch-v5.js";
import { showerPetals } from "./lib/petals.js";

function applyThemeTokens(theme) {
  if (!theme) return;
  const root = document.documentElement;
  const colorMap = {
    sage: "--sage",
    sageDeep: "--sage-deep",
    cream: "--cream",
    paper: "--paper",
    blush: "--blush",
    rose: "--rose",
    champagne: "--champagne",
    ink: "--ink",
    muted: "--muted"
  };

  Object.entries(colorMap).forEach(([key, cssVar]) => {
    const val = theme.colors?.[key];
    if (val) root.style.setProperty(cssVar, val);
  });

  if (theme.fonts?.names) root.style.setProperty("--font-names", theme.fonts.names);
  if (theme.fonts?.display) root.style.setProperty("--font-display", theme.fonts.display);
  if (theme.fonts?.body) root.style.setProperty("--font-body", theme.fonts.body);
}

function injectBloomDividers(app) {
  const sections = [...app.querySelectorAll("section.section, footer.closing")];
  sections.slice(1).forEach((sec) => {
    const divider = document.createElement("div");
    divider.className = "bloom-divider";
    divider.innerHTML = BLOOM_DIVIDER_SVG;
    sec.before(divider);
  });
}

function setupOpeningExperience(config) {
  const gate = document.getElementById("opening-gate");
  const video = document.getElementById("intro-video");
  const poster = document.getElementById("hero-poster-frame");
  const heroContent = document.getElementById("hero-content");
  const scrollCue = document.getElementById("scroll-cue");
  const musicBtn = document.getElementById("music-control");
  const musicLabel = musicBtn?.querySelector(".music-control__label");
  const audio = document.getElementById("background-music");

  let opened = false;
  let namesShown = false;
  let userMuted = false;
  let musicPlaying = false;

  if (audio) audio.volume = 0.38;

  function syncMusicButton() {
    if (!musicBtn) return;
    if (!opened) {
      musicBtn.classList.toggle("is-muted", userMuted);
      musicBtn.setAttribute("aria-label", userMuted ? "Turn music on" : "Turn music off");
      if (musicLabel) musicLabel.textContent = userMuted ? "Sound off" : "Sound ready";
      return;
    }
    const active = musicPlaying && !userMuted;
    musicBtn.classList.toggle("is-muted", !active);
    musicBtn.setAttribute("aria-label", active ? "Turn music off" : "Turn music on");
    if (musicLabel) musicLabel.textContent = active ? "Sound on" : "Sound off";
  }

  function startMusic() {
    if (!audio || userMuted) return;
    audio
      .play()
      .then(() => {
        musicPlaying = true;
        syncMusicButton();
      })
      .catch(() => {
        musicPlaying = false;
        syncMusicButton();
      });
  }

  musicBtn?.addEventListener("click", () => {
    if (!audio) return;
    if (audio.paused) {
      userMuted = false;
      startMusic();
    } else {
      userMuted = true;
      audio.pause();
      musicPlaying = false;
      syncMusicButton();
    }
  });

  function showHeroNames() {
    if (namesShown) return;
    namesShown = true;
    heroContent?.classList.add("is-visible");
    heroContent?.setAttribute("aria-hidden", "false");
    scrollCue?.classList.add("is-visible");
    document.documentElement.classList.remove("scroll-locked");
    document.body.classList.remove("scroll-locked");
    document.body.classList.add("experience-open");
  }

  function openInvitation() {
    if (opened) return;
    opened = true;

    gate?.classList.add("is-opening");
    if (gate) gate.hidden = true;

    if (config.experience?.unlockScrollOnTap !== false) {
      document.documentElement.classList.remove("scroll-locked");
      document.body.classList.remove("scroll-locked");
      document.body.classList.add("experience-open");
    }

    startMusic();
    syncMusicButton();

    const appearAt = Number(config.experience?.namesAppearAtSeconds ?? 3.8);

    if (!video || config.experience?.introEnabled === false) {
      poster?.classList.add("is-hidden");
      showHeroNames();
      return;
    }

    const onVideoPlaying = () => {
      poster?.classList.add("is-hidden");
    };
    const onTimeUpdate = () => {
      if (video.currentTime >= appearAt) {
        video.removeEventListener("timeupdate", onTimeUpdate);
        showHeroNames();
      }
    };

    video.addEventListener("playing", onVideoPlaying, { once: true });
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", showHeroNames, { once: true });
    video.addEventListener("error", () => {
      poster?.classList.add("is-hidden");
      showHeroNames();
    }, { once: true });

    video.play().then(onVideoPlaying).catch(() => {
      showHeroNames();
    });

    setTimeout(showHeroNames, Math.max(1200, appearAt * 1000 + 600));
  }

  gate?.addEventListener("click", openInvitation);
  syncMusicButton();
}

function setupScrollReveal() {
  const nodes = document.querySelectorAll(".reveal-on-scroll");
  if (!nodes.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  nodes.forEach((el) => observer.observe(el));
}

function setupGallery(options) {
  const slider = document.getElementById("gallery-slider");
  if (!slider) return;
  const slides = [...slider.querySelectorAll(".gallery__slide")];
  const dots = [...slider.querySelectorAll(".gallery__dots button")];
  if (slides.length <= 1) return;

  let current = 0;
  let timer = 0;
  let inView = false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const intervalMs = Number(options?.intervalMs || 4200);
  const pauseAfterMs = Number(options?.pauseAfterInteractionMs || 5000);

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === current;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-hidden", active ? "false" : "true");
    });
    dots.forEach((d, i) => {
      const active = i === current;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function scheduleAutoplay(delay = intervalMs) {
    clearTimeout(timer);
    if (!options?.autoplay || reduced || !inView) return;
    timer = setTimeout(() => {
      goTo(current + 1);
      scheduleAutoplay(intervalMs);
    }, delay);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.slide || 0));
      scheduleAutoplay(pauseAfterMs);
    });
  });

  let touchStartX = null;
  slider.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0]?.clientX ?? null;
  }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 40) {
      goTo(current + (dx < 0 ? 1 : -1));
      scheduleAutoplay(pauseAfterMs);
    }
  }, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView) scheduleAutoplay(intervalMs);
      else clearTimeout(timer);
    },
    { threshold: 0.2 }
  );
  observer.observe(slider);
}

function setupCountdown() {
  const clock = document.getElementById("countdown-clock");
  if (!clock) return;
  const targetMs = new Date(clock.dataset.target || "").getTime();
  if (!Number.isFinite(targetMs)) return;

  const heading = document.getElementById("countdown-heading");
  const daysEl = clock.querySelector('[data-unit="days"]');
  const hoursEl = clock.querySelector('[data-unit="hours"]');
  const minsEl = clock.querySelector('[data-unit="minutes"]');
  const secsEl = clock.querySelector('[data-unit="seconds"]');
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function tick() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (heading) heading.textContent = "Today is the day";
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "00";
      return false;
    }

    const totalSecs = Math.floor(diff / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
    return true;
  }

  if (tick()) {
    const id = setInterval(() => {
      if (!tick()) clearInterval(id);
    }, 1000);
  }
}

function setupScratch(config) {
  const canvas = document.getElementById("scratch-canvas");
  if (!canvas) return;
  const kicker = document.getElementById("date-kicker");
  const heading = document.getElementById("date-heading");
  const petalLayer = document.getElementById("petal-layer");

  initScratchReveal({
    canvas,
    onReveal() {
      if (kicker) kicker.textContent = "Our forever begins";
      if (heading) heading.textContent = config.copy?.dateRevealed || "Save our date";
      showerPetals(petalLayer, 58);
    }
  });
}

function setupCalendarButtons(config) {
  if (!window.WedCal) return;
  const events = config.preWeddingEvents || [];
  const titlePrefix = `${config.couple?.brideName?.split(" ")[0] || "Sayali"} & ${config.couple?.groomName?.split(" ")[0] || "Abhishek"}`;

  document.querySelectorAll(".event-card__cal[data-cal]").forEach((btn) => {
    const idx = Number(btn.dataset.cal);
    const ev = events[idx];
    if (!ev) return;
    window.WedCal.attach(btn, () => [
      {
        title: `${titlePrefix} — ${ev.title}`,
        start: ev.start,
        end: ev.end,
        location: ev.venue,
        details: `${ev.title} (${ev.time})\n${ev.note || ""}`
      }
    ]);
  });
}

function setupRsvp(config) {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");
  const waNumber = String(config.rsvp?.whatsappNumber || "").replace(/\D/g, "");
  if (!form || !waNumber) return;

  const attendanceInputs = [...form.querySelectorAll('input[name="attendance"]')];
  const eventCheckboxes = [...form.querySelectorAll('input[name="events"]')];
  const guestCountSelect = form.querySelector('select[name="guestCount"]');

  function syncAttendanceState() {
    const declining = form.querySelector('input[name="attendance"]:checked')?.value === "Regretfully Declines";
    eventCheckboxes.forEach((cb) => {
      cb.disabled = declining;
    });
    if (guestCountSelect) guestCountSelect.disabled = declining;
  }

  attendanceInputs.forEach((radio) => radio.addEventListener("change", syncAttendanceState));
  syncAttendanceState();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = form.querySelector('input[name="guestName"]');
    const guestName = nameInput?.value.trim() || "";

    if (!guestName) {
      if (status) {
        status.classList.remove("is-success");
        status.textContent = "Please enter your name before sending your RSVP.";
      }
      nameInput?.focus();
      return;
    }

    const attendance = form.querySelector('input[name="attendance"]:checked')?.value || "Joyfully Accepts";
    const declining = attendance === "Regretfully Declines";
    const guestCount = guestCountSelect?.value || "1 Guest";
    const selectedEvents = eventCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value);
    const note = form.querySelector('textarea[name="message"]')?.value.trim() || "";
    const coupleLabel = config.couple?.closingNames || "Sayali & Abhishek";

    const lines = [
      `Namaste! Wedding RSVP for ${coupleLabel}`,
      `Name: ${guestName}`,
      `Response: ${attendance}`
    ];
    if (!declining) {
      lines.push(`Guests: ${guestCount}`);
      if (selectedEvents.length) lines.push(`Events: ${selectedEvents.join(", ")}`);
    }
    if (note) lines.push(`Message: ${note}`);

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    if (status) {
      status.classList.add("is-success");
      status.innerHTML = "";
      const msgNode = document.createTextNode(
        `Opening WhatsApp (${config.rsvp?.whatsappDisplay || `+${waNumber}`}) — `
      );
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.className = "rsvp-direct-link";
      link.textContent = "Tap here if it didn’t open ↗";
      status.append(msgNode, link);
    }
  });
}

function boot() {
  const app = document.getElementById("app");
  if (!app) return;

  applyThemeTokens(weddingConfig.theme);
  app.innerHTML = renderInvitation(weddingConfig);
  injectBloomDividers(app);

  setupOpeningExperience(weddingConfig);
  setupScrollReveal();
  setupScratch(weddingConfig);
  setupGallery(weddingConfig.galleryOptions);
  setupCountdown();
  setupCalendarButtons(weddingConfig);
  setupRsvp(weddingConfig);
}

boot();
