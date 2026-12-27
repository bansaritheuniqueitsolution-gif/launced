/**
 * Vyntra Creative Studio — Coming Soon Countdown & Parallax Collage
 *
 * Launch target: 1 January 2027 (00:00 IST).
 * Automatically switches to elapsed mode once the launch moment arrives.
 */
const VYNTRA_CONFIG = {
  launchDate: "2027-01-01T00:00:00+05:30",
  timezone: "Asia/Kolkata",
  timezoneShort: "IST",
  storageKey: "vyntra_notify_email",
};

const launchMs = new Date(VYNTRA_CONFIG.launchDate).getTime();

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  studioClock: document.getElementById("studioClock"),
  launchBadgeText: document.getElementById("launchBadgeText"),
  heroSubtext: document.getElementById("heroSubtext"),
  notifyForm: document.getElementById("notifyForm"),
  notifyEmail: document.getElementById("notifyEmail"),
  notifyBtn: document.getElementById("notifyBtn"),
  notifyFeedback: document.getElementById("notifyFeedback"),
};

const prevDigits = { days: null, hours: null, minutes: null, seconds: null };

function pad(n) {
  return String(n).padStart(2, "0");
}

function setDigit(key, text) {
  const el = els[key];
  if (!el || prevDigits[key] === text) return;
  prevDigits[key] = text;
  el.textContent = text;
  el.classList.remove("tick");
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
  const totalSec = Math.floor(Math.abs(diff) / 1000);

  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  setDigit("days", pad(days));
  setDigit("hours", pad(hours));
  setDigit("minutes", pad(minutes));
  setDigit("seconds", pad(seconds));

  if (isLive) {
    els.launchBadgeText.textContent = "NOW LIVE • LAUNCHED 01.01.2027";
    els.heroSubtext.textContent =
      "We’re officially live — helping bold brands stand out, connect and grow across the digital world.";
  } else {
    els.launchBadgeText.textContent = "OFFICIALLY LAUNCHING 01.01.2027";
  }

  updateClock(now);
}

/* Smooth pointer parallax for the layered floating digital-marketing cards */
(function initParallax() {
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const items = Array.from(document.querySelectorAll("[data-depth]"));
  if (!items.length) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  function render() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    items.forEach((el) => {
      const depth = Number(el.dataset.depth) || 12;
      el.style.setProperty("--px", `${(currentX * depth).toFixed(2)}px`);
      el.style.setProperty("--py", `${(currentY * depth).toFixed(2)}px`);
    });

    if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(render);
    },
    { passive: true }
  );
})();

/* Early access email form with localStorage persistence */
function restoreEmail() {
  try {
    const saved = localStorage.getItem(VYNTRA_CONFIG.storageKey);
    if (!saved) return;
    els.notifyEmail.value = saved;
    els.notifyFeedback.className = "signup-feedback is-success";
    els.notifyFeedback.textContent = `You’re on the list — we’ll notify ${saved} on 01.01.2027.`;
    els.notifyBtn.querySelector("span").textContent = "Joined";
  } catch {
    // Ignore storage issues
  }
}

els.notifyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = els.notifyEmail.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  if (!valid) {
    els.notifyForm.classList.add("is-invalid");
    els.notifyFeedback.className = "signup-feedback is-error";
    els.notifyFeedback.textContent = "Please enter a valid email address.";
    els.notifyEmail.focus();
    return;
  }

  els.notifyForm.classList.remove("is-invalid");
  try {
    localStorage.setItem(VYNTRA_CONFIG.storageKey, email);
  } catch {
    // Ignore storage issues
  }

  els.notifyFeedback.className = "signup-feedback is-success";
  els.notifyFeedback.textContent = `You’re on the list — we’ll notify ${email} on 01.01.2027.`;
  els.notifyBtn.querySelector("span").textContent = "Joined";
});

els.notifyEmail.addEventListener("input", () => {
  els.notifyForm.classList.remove("is-invalid");
  if (els.notifyFeedback.classList.contains("is-error")) {
    els.notifyFeedback.className = "signup-feedback";
    els.notifyFeedback.textContent = "";
  }
});

// Boot
restoreEmail();
updateCountdown();
setInterval(updateCountdown, 1000);
