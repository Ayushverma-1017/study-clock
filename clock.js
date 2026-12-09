(() => {
  const STORAGE_KEY = "study-clock-session-v1";
  const $ = (id) => document.getElementById(id);
  const parts = (date, options) => Object.fromEntries(
    new Intl.DateTimeFormat(undefined, options).formatToParts(date).map((part) => [part.type, part.value])
  );

  function loadSession() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Number.isFinite(saved.elapsedMs) && saved.elapsedMs >= 0) {
        return {
          elapsedMs: saved.elapsedMs,
          running: Boolean(saved.running),
          startedAt: saved.running && Number.isFinite(saved.startedAt) ? saved.startedAt : null,
        };
      }
    } catch (_) { /* Use a fresh session if stored data is unavailable. */ }
    return { elapsedMs: 0, running: true, startedAt: Date.now() };
  }

  let session = loadSession();
  if (session.running && !session.startedAt) session.startedAt = Date.now();

  function saveSession() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(session)); } catch (_) { /* The timer still works for this page. */ }
  }

  function elapsedNow(now = Date.now()) {
    return session.elapsedMs + (session.running ? Math.max(0, now - session.startedAt) : 0);
  }

  function formatDuration(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
  }

  function updateClock(now) {
    const dateParts = parts(now, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    const timeParts = parts(now, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
    $("weekday").textContent = dateParts.weekday;
    $("fullDate").textContent = `${dateParts.month} ${dateParts.day}, ${dateParts.year}`;
    $("monthDate").textContent = `${dateParts.month} ${dateParts.day}`;
    $("dateShort").textContent = `${dateParts.month.slice(0, 3)} ${dateParts.day}`;
    $("hours").textContent = timeParts.hour;
    $("minutes").textContent = timeParts.minute;
    $("seconds").textContent = timeParts.second;
    $("period").textContent = (timeParts.dayPeriod || "").toUpperCase();
  }

  function updateStatus() {
    $("status").classList.toggle("is-paused", !session.running);
    $("statusText").textContent = session.running ? "Session running" : "Session paused";
    $("toggleText").textContent = session.running ? "Pause" : "Resume";
    $("toggleIcon").innerHTML = session.running
      ? '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'
      : '<path d="m8 5 11 7-11 7V5Z"/>';
  }

  function tick() {
    const now = Date.now();
    $("studyTime").textContent = formatDuration(elapsedNow(now));
    updateClock(new Date(now));
  }

  $("toggleButton").addEventListener("click", () => {
    if (session.running) {
      session.elapsedMs = elapsedNow();
      session.running = false;
      session.startedAt = null;
    } else {
      session.running = true;
      session.startedAt = Date.now();
    }
    saveSession();
    updateStatus();
    tick();
  });

  $("restartButton").addEventListener("click", () => {
    session = { elapsedMs: 0, running: true, startedAt: Date.now() };
    saveSession();
    updateStatus();
    tick();
  });

  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone) $("timezone").textContent = timezone.replaceAll("_", " ");
  } catch (_) { /* Keep the generic local-time label. */ }

  saveSession();
  updateStatus();
  tick();
  window.setInterval(tick, 250);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {
        // The clock remains usable when offline app support is unavailable.
      });
    });
  }
})();
