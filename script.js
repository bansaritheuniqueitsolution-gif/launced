/**
 * Vyntra Creative Studio — Launch / Countdown Section Config
 *
 * Update `launchDate` to change the target date.
 * - Future date (default): counts DOWN to launch, then auto-flips to counting UP once live.
 * - Past date (e.g. '2026-01-01T00:00:00+05:30'): immediately counts UP (time since launch).
 */
const VYNTRA_CONFIG = {
  launchDate: "2027-01-01T00:00:00+05:30",
  runwayStartDate: "2026-12-01T00:00:00+05:30",
  timezone: "Asia/Kolkata",
  timezoneShort: "IST",
  storageKey: "vyntra_early_access_email",
};

const launchMs = new Date(VYNTRA_CONFIG.launchDate).getTime();
const runwayStartMs = new Date(VYNTRA_CONFIG.runwayStartDate).getTime();

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  statusText: document.getElementById("statusText"),
  counterLabel: document.getElementById("counterLabel"),
  targetLabel: document.getElementById("targetLabel"),
  eyebrowText: document.getElementById("eyebrowText"),
  subcopy: document.getElementById("subcopy"),
  studioClock: document.getElementById("studioClock"),
  progressWrap: document.getElementById("progressWrap"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  progressStartLabel: document.getElementById("progressStartLabel"),
  progressPct: document.getElementById("progressPct"),
  bgSpotlight: document.getElementById("bgSpotlight"),
  notifyForm: document.getElementById("notifyForm"),
  notifyEmail: document.getElementById("notifyEmail"),
  notifyBtn: document.getElementById("notifyBtn"),
  notifyFeedback: document.getElementById("notifyFeedback"),
};

const prevValues = { days: null, hours: null, minutes: null, seconds: null };

function pad(value, minDigits = 2) {
  return String(value).padStart(minDigits, "0");
}

function formatLaunchLabel(ms) {
  const date = new Date(ms);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: VYNTRA_CONFIG.timezone,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.day} ${map.month} ${map.year}`;
}

function formatEyebrowDate(ms) {
  const date = new Date(ms);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: VYNTRA_CONFIG.timezone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.day} . ${map.month} . ${map.year}`;
}

function setDigit(key, text) {
  const el = els[key];
  if (!el || prevValues[key] === text) return;
  prevValues[key] = text;
  el.textContent = text;
  el.classList.remove("tick");
  // Force reflow so the subtle vertical tick animation replays cleanly
  void el.offsetWidth;
  el.classList.add("tick");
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

  const prettyDate = formatLaunchLabel(launchMs);
  els.eyebrowText.textContent = `${isLive ? "Live Since" : "Chapter One"} · ${formatEyebrowDate(launchMs)}`;

  if (isLive) {
    els.statusText.textContent = `Live Since · ${prettyDate}`;
    els.counterLabel.textContent = "Building brands & growth for";
    els.targetLabel.textContent = `Started ${prettyDate} · 00:00 ${VYNTRA_CONFIG.timezoneShort}`;
    els.subcopy.innerHTML =
      `Strategy, paid media, and brand storytelling built for ambitious companies. ` +
      `Officially live since <strong>${prettyDate}</strong>.`;
    els.progressWrap.hidden = true;
  } else {
    els.statusText.textContent = `Launching · ${prettyDate}`;
    els.counterLabel.textContent = "Counting down to launch";
    els.targetLabel.textContent = `${prettyDate} · 00:00 ${VYNTRA_CONFIG.timezoneShort}`;
    els.progressWrap.hidden = false;

    const totalRunway = Math.max(1, launchMs - runwayStartMs);
    const elapsed = Math.min(Math.max(0, now - runwayStartMs), totalRunway);
    const pct = (elapsed / totalRunway) * 100;
    const rounded = Math.min(99.9, pct).toFixed(1);

    els.progressFill.style.width = `${pct.toFixed(2)}%`;
    els.progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    els.progressStartLabel.textContent = days <= 1 ? "Final hours" : `${days} days remaining`;
    els.progressPct.textContent = `${rounded}% to go-live`;
  }

  updateClock(now);
}

// Gentle pointer spotlight on desktop pointers
if (window.matchMedia("(pointer: fine)").matches && els.bgSpotlight) {
  window.addEventListener(
    "pointermove",
    (e) => {
      const x = ((e.clientX / window.innerWidth) * 100).toFixed(2);
      const y = ((e.clientY / window.innerHeight) * 100).toFixed(2);
      els.bgSpotlight.style.setProperty("--mx", `${x}%`);
      els.bgSpotlight.style.setProperty("--my", `${y}%`);
    },
    { passive: true }
  );
}

// Early-access form handling with localStorage persistence
function restoreSavedSignup() {
  try {
    const saved = localStorage.getItem(VYNTRA_CONFIG.storageKey);
    if (saved) {
      els.notifyEmail.value = saved;
      els.notifyFeedback.textContent = `You’re on the list — we’ll reach out to ${saved} on launch day.`;
      els.notifyFeedback.className = "notify-feedback is-success";
      els.notifyBtn.querySelector("span").textContent = "Joined";
    }
  } catch {
    // Storage unavailable; fail silently
  }
}

els.notifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = els.notifyEmail.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  if (!valid) {
    els.notifyForm.classList.add("is-invalid");
    els.notifyFeedback.textContent = "Please enter a valid email address.";
    els.notifyFeedback.className = "notify-feedback is-error";
    els.notifyEmail.focus();
    return;
  }

  els.notifyForm.classList.remove("is-invalid");
  try {
    localStorage.setItem(VYNTRA_CONFIG.storageKey, email);
  } catch {
    // Ignore storage quota / privacy errors
  }

  els.notifyFeedback.textContent = `You’re on the list — we’ll reach out to ${email} on launch day.`;
  els.notifyFeedback.className = "notify-feedback is-success";
  els.notifyBtn.querySelector("span").textContent = "Joined";
});

els.notifyEmail.addEventListener("input", () => {
  els.notifyForm.classList.remove("is-invalid");
  if (els.notifyFeedback.classList.contains("is-error")) {
    els.notifyFeedback.textContent = "";
    els.notifyFeedback.className = "notify-feedback";
  }
});

// Boot
restoreSavedSignup();
updateCountdown();
setInterval(updateCountdown, 1000);
