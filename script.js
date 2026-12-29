// Special-offer bar: change false to true to show it.
const SHOW_OFFER = false;

// Opening hours in 24-hour time, Sunday first. If these change, also update
// the hours table and the structured data in index.html.
const HOURS = [
  [9, 16], // Sunday
  [7, 15], [7, 15], [7, 15], [7, 15], [7, 15], // Monday to Friday
  [9, 16], // Saturday
];

const clock = (h) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;

// Current day and time in Kingston, wherever the visitor is.
function kingstonNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto", weekday: "short",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")),
    time: Number(get("hour")) + Number(get("minute")) / 60,
  };
}

function update() {
  const { day, time } = kingstonNow();
  const [open, close] = HOURS[day];
  let text;
  if (time < open) text = `Closed now. Opens at ${clock(open)}`;
  else if (time < close) text = `Open until ${clock(close)}`;
  else text = `Closed now. Opens tomorrow at ${clock(HOURS[(day + 1) % 7][0])}`;
  document.getElementById("status").textContent = text;

  const isOpen = time >= open && time < close;
  const mins = Math.round((close - time) * 60);
  document.getElementById("dot").classList.toggle("open", isOpen);
  document.getElementById("left").textContent = isOpen && mins <= 90
    ? `(${mins >= 60 ? "1 h " : ""}${mins % 60} min left)` : "";

  document.querySelectorAll("tr[data-day]").forEach((row) => {
    const today = Number(row.dataset.day) === day;
    row.classList.toggle("today", today);
    if (today) row.setAttribute("aria-current", "date");
    else row.removeAttribute("aria-current");
  });
}

document.getElementById("offer").hidden = !SHOW_OFFER;
update();
setInterval(update, 30000);

// Sections fade up as they come into view.
const seen = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));

// Scrolling moves the car, the name bands and the stamp. Nothing moves on its own,
// and nothing moves for visitors who ask for reduced motion.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const lane = document.getElementById("lane");
const car = document.getElementById("car");
const band = document.querySelector(".band");
const stamp = document.querySelector(".stamp");

// 0 when the element enters the bottom of the screen, 1 when it leaves the top.
function progress(el) {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
}

function move() {
  if (still.matches) return;
  band.style.setProperty("--p", progress(band));
  const hatch = lane.querySelector(".hatch");
  const end = hatch.offsetLeft - car.getBoundingClientRect().width * 0.75;
  const t = Math.min(1, Math.max(0, (progress(lane) - 0.15) / 0.5));
  car.style.setProperty("--drive", `${t * end}px`);
  stamp.style.setProperty("--spin", `${scrollY / 4 - 8}deg`);
}
addEventListener("scroll", () => requestAnimationFrame(move), { passive: true });
addEventListener("resize", move);
move();
