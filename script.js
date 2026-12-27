/**
 * Vyntra Creative Studio — Launch Countdown
 * Target: 1 January 2027 (00:00 IST)
 */
const LAUNCH_DATE = "2027-01-01T00:00:00+05:30";
const TIMEZONE = "Asia/Kolkata";
const STORAGE_KEY = "vyntra_notify_email";

const launchMs = new Date(LAUNCH_DATE).getTime();

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  clock: document.getElementById("studioClock"),
  caption: document.getElementById("countdownCaption"),
  launchLabel: document.getElementById("launchLabel"),
  mastheadDate: document.getElementById("mastheadDate"),
  heroDesc: document.getElementById("heroDesc"),
  form: document.getElementById("notifyForm"),
  email: document.getElementById("notifyEmail"),
  btn: document.getElementById("notifyBtn"),
  feedback: document.getElementById("notifyFeedback"),
};

const prev = { days: null, hours: null, minutes: null, seconds: null };

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateDigit(key, text) {
  const el = els[key];
  if (!el || prev[key] === text) return;
  prev[key] = text;
  el.textContent = text;
  el.classList.remove("tick");
  void el.offsetWidth;
  el.classList.add("tick");
}

function updateClock(nowMs) {
  try {
    const t = new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date(nowMs));
    els.clock.textContent = `${t} IST`;
  } catch {
    els.clock.textContent = `${new Date(nowMs).toTimeString().slice(0, 8)} IST`;
  }
}

function tick() {
  const now = Date.now();
  const diff = launchMs - now;
  const isLive = diff <= 0;
  const totalSec = Math.floor(Math.abs(diff) / 1000);

  updateDigit("days", pad(Math.floor(totalSec / 86400)));
  updateDigit("hours", pad(Math.floor((totalSec % 86400) / 3600)));
  updateDigit("minutes", pad(Math.floor((totalSec % 3600) / 60)));
  updateDigit("seconds", pad(totalSec % 60));

  if (isLive) {
    els.launchLabel.textContent = "OPEN FOR BUSINESS · SINCE 01.01.2027";
    els.mastheadDate.textContent = "Live";
    els.caption.textContent = "Live since January 1, 2027";
    els.heroDesc.textContent =
      "Vyntra Creative Studio is officially open — partnering with brands ready to stand out, connect and grow.";
  }

  updateClock(now);
}

/* Email signup persisted in localStorage */
function restoreSignup() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    els.email.value = saved;
    els.feedback.className = "notify-note is-success";
    els.feedback.textContent = `Thanks — we'll write to ${saved} on January 1.`;
    els.btn.querySelector("span").textContent = "Added";
  } catch {
    // Storage unavailable
  }
}

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const address = els.email.value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address);

  if (!ok) {
    els.form.classList.add("is-invalid");
    els.feedback.className = "notify-note is-error";
    els.feedback.textContent = "Please enter a valid email address.";
    els.email.focus();
    return;
  }

  els.form.classList.remove("is-invalid");
  try {
    localStorage.setItem(STORAGE_KEY, address);
  } catch {
    // Ignore storage quota errors
  }

  els.feedback.className = "notify-note is-success";
  els.feedback.textContent = `Thanks — we'll write to ${address} on January 1.`;
  els.btn.querySelector("span").textContent = "Added";
});

els.email.addEventListener("input", () => {
  els.form.classList.remove("is-invalid");
  if (els.feedback.classList.contains("is-error")) {
    els.feedback.className = "notify-note";
    els.feedback.textContent =
      "Leave your email and we’ll send a single note when we open on January 1.";
  }
});

restoreSignup();
tick();
setInterval(tick, 1000);
