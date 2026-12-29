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
