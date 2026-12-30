// Special-offer bar: change false to true to show it.
// To preview it without editing anything, add ?offer to the end of the web address.
const SHOW_OFFER = false;

// Opening hours in 24-hour time, Sunday first. If these change, also update
// the hours table and the structured data in index.html.
const HOURS = [
  [9, 16], // Sunday
  [7, 15], [7, 15], [7, 15], [7, 15], [7, 15], // Monday to Friday
  [9, 16], // Saturday
];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const byId = (id) => document.getElementById(id);
const clock = (h) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;

// Current day and time in Kingston, wherever the visitor is.
function kingstonNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto", weekday: "long",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    day: DAYS.indexOf(get("weekday")),
    time: Number(get("hour")) + Number(get("minute")) / 60,
  };
}

function update() {
  const { day, time } = kingstonNow();
  const [open, close] = HOURS[day];
  const isOpen = time >= open && time < close;

  let text;
  if (time < open) text = `Closed now. Opens at ${clock(open)}`;
  else if (isOpen) text = `Open until ${clock(close)}`;
  else text = `Closed now. Opens tomorrow at ${clock(HOURS[(day + 1) % 7][0])}`;
  byId("status").textContent = text;

  const mins = Math.round((close - time) * 60);
  byId("dot").classList.toggle("open", isOpen);
  byId("left").textContent = isOpen && mins <= 90
    ? `(${mins >= 60 ? "1 h " : ""}${mins % 60} min left)` : "";

  byId("ticket-day").textContent = `Today, ${DAYS[day]}`;
  byId("ticket-hours").textContent = `${clock(open)} to ${clock(close)}`;
  byId("ticket").hidden = false;

  document.querySelectorAll("tr[data-day]").forEach((row) => {
    const today = Number(row.dataset.day) === day;
    row.classList.toggle("today", today);
    if (today) row.setAttribute("aria-current", "date");
    else row.removeAttribute("aria-current");
  });
}

byId("offer").hidden = !(SHOW_OFFER || new URLSearchParams(location.search).has("offer"));
update();
setInterval(update, 30000);

// Sandwich picker: click or use the arrow keys.
const picker = byId("sandwiches");
const tabs = [...picker.querySelectorAll('[role="tab"]')];

function pick(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    byId(t.getAttribute("aria-controls")).classList.toggle("on", on);
  });
  picker.dataset.pick = tab.id.replace("tab-", "");
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => pick(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next;
    if (step) next = tabs[(i + step + tabs.length) % tabs.length];
    else if (e.key === "Home") next = tabs[0];
    else if (e.key === "End") next = tabs[tabs.length - 1];
    else return;
    e.preventDefault();
    pick(next);
    next.focus();
  });
});

// Load all four photos once the picker is close, so switching is instant.
new IntersectionObserver(([entry], watcher) => {
  if (!entry.isIntersecting) return;
  picker.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
  watcher.disconnect();
}, { rootMargin: "600px" }).observe(picker);

// Sections fade up as they come into view.
const seen = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));

// Scrolling moves the photos, the name band and the stamp. Nothing loops on its
// own, and nothing moves for visitors who ask for reduced motion.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const band = document.querySelector(".band");
const stamp = document.querySelector(".stamp");
const heroImg = document.querySelector(".hero-photo img");
const toast = document.querySelector(".toast-photo");

// 0 when the element enters the bottom of the screen, 1 when it leaves the top.
function progress(el) {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
}

function move() {
  if (still.matches) return;
  heroImg.style.setProperty("--lift", `${Math.min(scrollY * 0.04, 16)}px`);
  band.style.setProperty("--p", progress(band));
  stamp.style.setProperty("--spin", `${scrollY / 4 - 8}deg`);
  toast.querySelector("img").style.setProperty("--zoom", 1 + progress(toast) * 0.1);
}
addEventListener("scroll", () => requestAnimationFrame(move), { passive: true });
addEventListener("resize", move);
move();
