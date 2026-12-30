const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");
const hourRing = document.querySelector(".ring-h");
const minuteRing = document.querySelector(".ring-m");
const secondRing = document.querySelector(".ring-s");

function tick() {
  const now = new Date();
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  secondRing.style.transform = `rotate(${seconds * 6}deg)`;
  minuteRing.style.transform = `rotate(${minutes * 6}deg)`;
  hourRing.style.transform = `rotate(${hours * 30}deg)`;

  timeEl.textContent = now.toLocaleTimeString([], { hour12: false });
  dateEl.textContent = now.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  requestAnimationFrame(tick);
}

tick();
