// Replace the dummy details in index.html before publishing.
const weddingDate = new Date("2027-01-31T19:00:00+05:30");
// Replace with the couple's WhatsApp number: country code + number, digits only.
// India example: 919876543210
const whatsappNumber = "9536277034";
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const d = weddingDate - new Date();
  if (d <= 0) {
    document.querySelector(".countdown h2").textContent =
      "The celebration has begun!";
    return;
  }
  document.getElementById("days").textContent = String(
    Math.floor(d / 86400000),
  ).padStart(3, "0");
  document.getElementById("hours").textContent = pad(
    Math.floor((d % 86400000) / 3600000),
  );
  document.getElementById("minutes").textContent = pad(
    Math.floor((d % 3600000) / 60000),
  );
  document.getElementById("seconds").textContent = pad(
    Math.floor((d % 60000) / 1000),
  );
}
tick();
setInterval(tick, 1000);
const screen = document.getElementById("envelope-screen"),
  env = document.getElementById("envelope");
document.getElementById("open-invitation").addEventListener("click", () => {
  env.classList.add("open");
  setTimeout(() => {
    screen.classList.add("hide");
    document.body.classList.remove("locked");
    document.getElementById("invitation").setAttribute("aria-hidden", "false");
  }, 1100);
  setTimeout(() => screen.remove(), 2100);
});
const menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );

document.getElementById("rsvp-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget),
    name = String(f.get("name")).trim();
  if (!/^\d{10,15}$/.test(whatsappNumber)) {
    document.getElementById("form-message").textContent =
      "Add the couple's WhatsApp number in script.js first.";
    return;
  }
  const msg = `Hello Shivani & Yogash\n\nName: ${name}\nGuests: ${f.get("guests")}\nResponse: ${f.get("attendance")}\n\nBest wishes!`;
  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener,noreferrer",
  );
  document.getElementById("form-message").textContent =
    "WhatsApp opened. Please press Send to confirm your RSVP.";
});
