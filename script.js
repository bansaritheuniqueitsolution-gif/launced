/**
 * Vyntra Creative Studio — Digital Marketing Launch Experience
 *
 * Update `launchDate` to change the target date:
 * - Future date (default): counts DOWN to launch, then auto-flips to counting UP once live.
 * - Past date (e.g. '2026-01-01T00:00:00+05:30'): immediately counts UP from day one.
 */
const VYNTRA_CONFIG = {
  launchDate: "2027-01-01T00:00:00+05:30",
  runwayStartDate: "2026-12-01T00:00:00+05:30",
  timezone: "Asia/Kolkata",
  timezoneShort: "IST",
  storageKey: "vyntra_launch_waitlist",
  autoCycleMs: 5500,
};

const DIAL_CIRCUMFERENCE = 2 * Math.PI * 49; // r=49 inside 112x112 viewBox

const SERVICES = {
  ads: {
    index: "01 / 04",
    kicker: "PAID ACQUISITION ENGINE",
    heading: "Performance Ads",
    desc: "High-intent campaign architecture across Meta, Google, and YouTube designed to turn ad spend into predictable demand.",
    tags: ["Meta & Google Ads", "Creative Testing", "Full-Funnel Media"],
    svg: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="adsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e7bba6" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#e7bba6" stop-opacity="0" />
          </linearGradient>
        </defs>
        <g stroke="rgba(220,210,200,0.09)" stroke-width="1">
          <line x1="0" y1="26" x2="360" y2="26" />
          <line x1="0" y1="62" x2="360" y2="62" />
          <line x1="0" y1="98" x2="360" y2="98" />
        </g>
        <path d="M12 106 C56 102, 74 86, 112 82 C154 78, 174 58, 214 54 C252 50, 282 28, 348 16 L348 118 L12 118 Z" fill="url(#adsGrad)" />
        <path class="svg-draw" d="M12 106 C56 102, 74 86, 112 82 C154 78, 174 58, 214 54 C252 50, 282 28, 348 16" stroke="#e7bba6" stroke-width="2.4" stroke-linecap="round" />
        <path d="M12 112 C62 110, 96 100, 146 96 C198 92, 238 80, 348 64" stroke="rgba(220,210,200,0.34)" stroke-width="1.2" stroke-dasharray="4 5" />
        <circle cx="112" cy="82" r="3.5" fill="#dcd2c8" />
        <circle cx="214" cy="54" r="3.5" fill="#dcd2c8" />
        <circle cx="348" cy="16" r="5" fill="#f0e8df" />
        <circle cx="348" cy="16" r="10" stroke="rgba(240,232,223,0.35)" stroke-width="1" />
        <text x="12" y="18" fill="rgba(220,210,200,0.5)" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.4">DEMAND SIGNAL &middot; ILLUSTRATIVE</text>
        <text x="278" y="114" fill="rgba(231,187,166,0.72)" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1">SCALE PHASE</text>
      </svg>
    `,
  },
  social: {
    index: "02 / 04",
    kicker: "ATTENTION & CULTURE SYSTEMS",
    heading: "Brand & Social",
    desc: "Scroll-stopping reels, editorial visual direction, and consistent publishing engines that earn organic recall.",
    tags: ["Reels & Video", "Visual Systems", "Community Growth"],
    svg: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="rgba(220,210,200,0.08)" stroke-width="1">
          <line x1="0" y1="108" x2="360" y2="108" />
          <line x1="0" y1="68" x2="360" y2="68" stroke-dasharray="3 5" />
        </g>
        <rect x="28" y="72" width="22" height="36" rx="5" fill="rgba(220,210,200,0.22)" />
        <rect x="66" y="54" width="22" height="54" rx="5" fill="rgba(220,210,200,0.34)" />
        <rect x="104" y="64" width="22" height="44" rx="5" fill="rgba(220,210,200,0.26)" />
        <rect x="142" y="38" width="22" height="70" rx="5" fill="rgba(204,155,134,0.58)" />
        <rect x="180" y="48" width="22" height="60" rx="5" fill="rgba(220,210,200,0.4)" />
        <rect x="218" y="26" width="22" height="82" rx="5" fill="rgba(231,187,166,0.78)" />
        <rect x="256" y="34" width="22" height="74" rx="5" fill="rgba(220,210,200,0.52)" />
        <rect x="294" y="16" width="22" height="92" rx="5" fill="#f0e8df" />
        <path class="svg-draw" d="M39 66 L77 48 L115 58 L153 32 L191 42 L229 20 L267 28 L305 11" stroke="#cc9b86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        <text x="12" y="18" fill="rgba(220,210,200,0.5)" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.4">CONTENT CADENCE &middot; REACH</text>
      </svg>
    `,
  },
  seo: {
    index: "03 / 04",
    kicker: "COMPOUNDING SEARCH AUTHORITY",
    heading: "SEO & Content",
    desc: "Technical site structure, high-intent topic clusters, and editorial content built to capture lasting organic traffic.",
    tags: ["Technical SEO", "Content Loops", "Search Intent"],
    svg: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e7bba6" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#e7bba6" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="68" r="48" fill="url(#nodeGlow)" />
        <circle cx="180" cy="68" r="34" stroke="rgba(220,210,200,0.16)" stroke-dasharray="3 4" />
        <circle cx="180" cy="68" r="54" stroke="rgba(220,210,200,0.09)" />
        <g stroke="rgba(220,210,200,0.34)" stroke-width="1.2">
          <line x1="180" y1="68" x2="72" y2="42" />
          <line x1="180" y1="68" x2="108" y2="102" />
          <line x1="180" y1="68" x2="262" y2="34" />
          <line x1="180" y1="68" x2="292" y2="96" />
          <line x1="180" y1="68" x2="210" y2="22" />
          <line x1="262" y1="34" x2="314" y2="44" />
        </g>
        <circle cx="180" cy="68" r="11" fill="#f0e8df" />
        <circle cx="72" cy="42" r="5" fill="#cc9b86" />
        <circle cx="108" cy="102" r="4.5" fill="#dcd2c8" />
        <circle cx="262" cy="34" r="6" fill="#e7bba6" />
        <circle cx="292" cy="96" r="5" fill="#dcd2c8" />
        <circle cx="210" cy="22" r="4" fill="#cc9b86" />
        <circle cx="314" cy="44" r="3.5" fill="rgba(220,210,200,0.65)" />
        <text x="12" y="18" fill="rgba(220,210,200,0.5)" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.4">TOPIC CLUSTER GRAPH</text>
        <text x="266" y="118" fill="rgba(231,187,166,0.72)" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1">AUTHORITY HUB</text>
      </svg>
    `,
  },
  cro: {
    index: "04 / 04",
    kicker: "REVENUE & ATTRIBUTION FLOW",
    heading: "Conversion & CRO",
    desc: "Fast landing pages, lifecycle email sequences, and clean analytics that turn existing visitors into loyal customers.",
    tags: ["Landing Pages", "Lifecycle Flows", "GA4 & Tracking"],
    svg: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.1">
          <rect x="18" y="34" width="76" height="62" rx="10" fill="rgba(220,210,200,0.14)" stroke="rgba(220,210,200,0.34)" />
          <text x="56" y="69" text-anchor="middle" fill="#f0e8df">REACH</text>

          <rect x="108" y="42" width="72" height="46" rx="10" fill="rgba(204,155,134,0.22)" stroke="rgba(204,155,134,0.52)" />
          <text x="144" y="69" text-anchor="middle" fill="#f0e8df">ENGAGE</text>

          <rect x="194" y="48" width="70" height="34" rx="9" fill="rgba(231,187,166,0.34)" stroke="rgba(231,187,166,0.68)" />
          <text x="229" y="69" text-anchor="middle" fill="#f0e8df">CONVERT</text>

          <rect x="278" y="52" width="64" height="26" rx="8" fill="#f0e8df" />
          <text x="310" y="69" text-anchor="middle" fill="#1b070a" font-weight="600">RETAIN</text>
        </g>
        <path class="svg-draw" d="M94 65 H108 M180 65 H194 M264 65 H278" stroke="#e7bba6" stroke-width="2" stroke-linecap="round" />
        <text x="18" y="18" fill="rgba(220,210,200,0.5)" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.4">FUNNEL ARCHITECTURE</text>
      </svg>
    `,
  },
};

const serviceOrder = Object.keys(SERVICES);
let currentServiceKey = "ads";
let cycleInterval = null;
let deckPaused = false;

const launchMs = new Date(VYNTRA_CONFIG.launchDate).getTime();
const runwayStartMs = new Date(VYNTRA_CONFIG.runwayStartDate).getTime();

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  dialProgress: document.getElementById("dialProgress"),
  statusText: document.getElementById("statusText"),
  broadcastText: document.getElementById("broadcastText"),
  counterLabel: document.getElementById("counterLabel"),
  targetLabel: document.getElementById("targetLabel"),
  heroCopy: document.getElementById("heroCopy"),
  studioClock: document.getElementById("studioClock"),
  runway: document.getElementById("runway"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  progressPct: document.getElementById("progressPct"),
  bgGlow: document.getElementById("bgGlow"),
  signalCanvas: document.getElementById("signalCanvas"),
  signalDeck: document.getElementById("signalDeck"),
  deckCounter: document.getElementById("deckCounter"),
  deckCard: document.getElementById("deckCard"),
  deckVisual: document.getElementById("deckVisual"),
  deckKicker: document.getElementById("deckKicker"),
  deckHeading: document.getElementById("deckHeading"),
  deckDesc: document.getElementById("deckDesc"),
  deckTags: document.getElementById("deckTags"),
  deckSelectBtn: document.getElementById("deckSelectBtn"),
  deckTimerFill: document.getElementById("deckTimerFill"),
  deckTabs: Array.from(document.querySelectorAll(".deck-tab")),
  notifyForm: document.getElementById("notifyForm"),
  notifyEmail: document.getElementById("notifyEmail"),
  notifyBtn: document.getElementById("notifyBtn"),
  notifyFeedback: document.getElementById("notifyFeedback"),
  selectedServiceNote: document.getElementById("selectedServiceNote"),
};

const prevValues = { days: null, hours: null, minutes: null, seconds: null };
let hasJoined = false;

function pad(value, minDigits = 2) {
  return String(value).padStart(minDigits, "0");
}

function formatLaunchDate(ms) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: VYNTRA_CONFIG.timezone,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).formatToParts(new Date(ms));
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.day} ${map.month} ${map.year}`;
}

function setDigit(key, text) {
  const el = els[key];
  if (!el || prevValues[key] === text) return;
  prevValues[key] = text;
  el.textContent = text;
  if (key !== "seconds") {
    el.classList.remove("tick");
    void el.offsetWidth;
    el.classList.add("tick");
  }
}

function updateClock(nowMs) {
  try {
    const formatted = new Intl.DateTimeFormat("en-GB", {
      timeZone: VYNTRA_CONFIG.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date(nowMs));
    els.studioClock.textContent = `${formatted} ${VYNTRA_CONFIG.timezoneShort}`;
  } catch {
    els.studioClock.textContent = new Date(nowMs).toTimeString().slice(0, 8);
  }
}

function updateCountdown() {
  const now = Date.now();
  const diff = launchMs - now;
  const isLive = diff <= 0;
  const absMs = Math.abs(diff);

  const totalSeconds = Math.floor(absMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setDigit("days", pad(days));
  setDigit("hours", pad(hours));
  setDigit("minutes", pad(minutes));
  setDigit("seconds", pad(seconds));

  // Smooth circular sweep for the seconds SVG dial
  const ratio = isLive ? seconds / 60 : (60 - seconds) / 60;
  const dashOffset = DIAL_CIRCUMFERENCE * (1 - ratio);
  els.dialProgress.setAttribute("stroke-dashoffset", dashOffset.toFixed(2));

  const prettyDate = formatLaunchDate(launchMs);

  if (isLive) {
    els.statusText.textContent = `Live Since · ${prettyDate}`;
    els.broadcastText.textContent = `STUDIO LIVE SINCE ${prettyDate.toUpperCase()}`;
    els.counterLabel.textContent = "Scaling brands since launch";
    els.targetLabel.textContent = `Started ${prettyDate} · 00:00 ${VYNTRA_CONFIG.timezoneShort}`;
    els.heroCopy.innerHTML =
      `Full-funnel digital marketing, scroll-stopping creative, and compounding search systems. ` +
      `Officially live since <strong>${prettyDate}</strong>.`;
    els.runway.hidden = true;
  } else {
    els.statusText.textContent = `Launching · ${prettyDate}`;
    els.broadcastText.textContent = `DOORS OPEN ${prettyDate.toUpperCase()}`;
    els.counterLabel.textContent = "Counting down to go-live";
    els.targetLabel.textContent = `${prettyDate} · 00:00 ${VYNTRA_CONFIG.timezoneShort}`;
    els.runway.hidden = false;

    const totalRunway = Math.max(1, launchMs - runwayStartMs);
    const elapsed = Math.min(Math.max(0, now - runwayStartMs), totalRunway);
    const pct = (elapsed / totalRunway) * 100;
    const rounded = Math.min(99.9, pct).toFixed(1);

    els.progressFill.style.width = `${pct.toFixed(2)}%`;
    els.progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    els.progressPct.textContent = `${rounded}%`;
  }

  updateClock(now);
}

/* Interactive Digital Marketing Signal Deck */
function restartCycleBar() {
  els.deckTimerFill.classList.remove("is-running");
  void els.deckTimerFill.offsetWidth;
  if (!deckPaused) {
    els.deckTimerFill.classList.add("is-running");
  }
}

function renderService(key, animate = true) {
  const service = SERVICES[key];
  if (!service) return;
  currentServiceKey = key;

  els.deckTabs.forEach((tab) => {
    const active = tab.dataset.service === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  const applyContent = () => {
    els.deckCounter.textContent = service.index;
    els.deckKicker.textContent = service.kicker;
    els.deckHeading.textContent = service.heading;
    els.deckDesc.textContent = service.desc;
    els.deckVisual.innerHTML = service.svg;
    els.deckTags.innerHTML = service.tags.map((t) => `<li>${t}</li>`).join("");

    if (!hasJoined) {
      const note = els.notifyFeedback.querySelector("#selectedServiceNote");
      if (note) {
        note.textContent = service.heading;
      } else {
        els.notifyFeedback.innerHTML = `Focus selected: <strong id="selectedServiceNote"></strong>`;
        els.notifyFeedback.querySelector("#selectedServiceNote").textContent = service.heading;
      }
    }
    els.deckCard.classList.remove("is-switching");
  };

  if (animate) {
    els.deckCard.classList.add("is-switching");
    setTimeout(applyContent, 160);
  } else {
    applyContent();
  }

  restartCycleBar();
}

function startAutoCycle() {
  stopAutoCycle();
  cycleInterval = setInterval(() => {
    if (deckPaused) return;
    const nextIdx = (serviceOrder.indexOf(currentServiceKey) + 1) % serviceOrder.length;
    renderService(serviceOrder[nextIdx], true);
  }, VYNTRA_CONFIG.autoCycleMs);
  restartCycleBar();
}

function stopAutoCycle() {
  if (cycleInterval) {
    clearInterval(cycleInterval);
    cycleInterval = null;
  }
}

els.deckTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    renderService(tab.dataset.service, true);
    startAutoCycle();
  });
});

els.signalDeck.addEventListener("pointerenter", () => {
  deckPaused = true;
  els.deckTimerFill.classList.remove("is-running");
});

els.signalDeck.addEventListener("pointerleave", () => {
  deckPaused = false;
  restartCycleBar();
});

els.deckSelectBtn.addEventListener("click", () => {
  const chosen = SERVICES[currentServiceKey].heading;
  if (!hasJoined) {
    els.notifyFeedback.className = "notify-feedback";
    els.notifyFeedback.innerHTML = `Focus selected: <strong id="selectedServiceNote"></strong>`;
    els.notifyFeedback.querySelector("#selectedServiceNote").textContent = chosen;
  }
  els.notifyEmail.focus({ preventScroll: false });
  els.notifyForm.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* Waitlist form with localStorage persistence */
function restoreSignup() {
  try {
    const raw = localStorage.getItem(VYNTRA_CONFIG.storageKey);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data && data.email) {
      hasJoined = true;
      els.notifyEmail.value = data.email;
      els.notifyFeedback.className = "notify-feedback is-success";
      els.notifyFeedback.textContent = `Reserved for ${data.email} (${data.service || "Digital Marketing"}).`;
      els.notifyBtn.querySelector("span").textContent = "Reserved";
    }
  } catch {
    // Ignore storage issues
  }
}

els.notifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = els.notifyEmail.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  if (!valid) {
    els.notifyForm.classList.add("is-invalid");
    els.notifyFeedback.className = "notify-feedback is-error";
    els.notifyFeedback.textContent = "Please enter a valid work email address.";
    els.notifyEmail.focus();
    return;
  }

  const serviceName = SERVICES[currentServiceKey].heading;
  hasJoined = true;
  els.notifyForm.classList.remove("is-invalid");

  try {
    localStorage.setItem(
      VYNTRA_CONFIG.storageKey,
      JSON.stringify({ email, service: serviceName, savedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage issues
  }

  els.notifyFeedback.className = "notify-feedback is-success";
  els.notifyFeedback.textContent = `Reserved for ${email} (${serviceName}). We’ll reach out on launch day.`;
  els.notifyBtn.querySelector("span").textContent = "Reserved";
});

els.notifyEmail.addEventListener("input", () => {
  els.notifyForm.classList.remove("is-invalid");
  if (els.notifyFeedback.classList.contains("is-error")) {
    els.notifyFeedback.className = "notify-feedback";
    els.notifyFeedback.innerHTML = `Focus selected: <strong id="selectedServiceNote"></strong>`;
    els.notifyFeedback.querySelector("#selectedServiceNote").textContent = SERVICES[currentServiceKey].heading;
  }
});

/* Subtle organic liquid-wave canvas echoing Vyntra's curved wordmark */
(function initSignalCanvas() {
  const canvas = els.signalCanvas;
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let pointerX = 0.5;
  let pointerY = 0.45;
  let smoothX = 0.5;
  let smoothY = 0.45;
  let t = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();

  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (e) => {
        pointerX = e.clientX / window.innerWidth;
        pointerY = e.clientY / window.innerHeight;
        els.bgGlow.style.setProperty("--mx", `${(pointerX * 100).toFixed(2)}%`);
        els.bgGlow.style.setProperty("--my", `${(pointerY * 100).toFixed(2)}%`);
      },
      { passive: true }
    );
  }

  const lines = 7;
  function frame() {
    t += 0.0045;
    smoothX += (pointerX - smoothX) * 0.04;
    smoothY += (pointerY - smoothY) * 0.04;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < lines; i++) {
      const progress = i / (lines - 1);
      const baseY = h * (0.2 + progress * 0.66);
      const amp = 22 + progress * 24;
      const alpha = 0.045 + Math.sin(progress * Math.PI) * 0.075;

      ctx.beginPath();
      ctx.strokeStyle = i % 2 === 0
        ? `rgba(220, 210, 200, ${alpha.toFixed(3)})`
        : `rgba(204, 155, 134, ${(alpha * 0.92).toFixed(3)})`;
      ctx.lineWidth = i === 3 ? 1.35 : 0.9;

      const step = 28;
      for (let x = -step; x <= w + step; x += step) {
        const nx = x / Math.max(1, w);
        const dx = nx - smoothX;
        const dy = baseY / Math.max(1, h) - smoothY;
        const pull = Math.exp(-(dx * dx + dy * dy) * 7.5) * 42 * (smoothY - 0.5);
        const y =
          baseY +
          Math.sin(nx * 4.2 + t * 2.2 + i * 0.65) * amp +
          Math.cos(nx * 2.1 - t * 1.4 + i * 0.4) * (amp * 0.45) +
          pull;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();

// Boot everything
els.dialProgress.setAttribute("stroke-dasharray", DIAL_CIRCUMFERENCE.toFixed(2));
renderService(currentServiceKey, false);
startAutoCycle();
restoreSignup();
updateCountdown();
setInterval(updateCountdown, 1000);
