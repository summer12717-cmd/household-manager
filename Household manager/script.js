// Grab main + screens
const main = document.querySelector("main");

const screenNotices = document.getElementById("screenNotices");
const screenPayments = document.getElementById("screenPayments");
const screenMaintenance = document.getElementById("screenMaintenance");

// Button click handlers
document.getElementById("btnNotices").addEventListener("click", () => {
  openScreen(screenNotices);
});

document.getElementById("btnPayments").addEventListener("click", () => {
  openScreen(screenPayments);
});

document.getElementById("btnMaintenance").addEventListener("click", () => {
  openScreen(screenMaintenance);
});

// Screen control functions
function openScreen(screen) {
  main.style.display = "none";
  screenNotices.style.display = "none";
  screenPayments.style.display = "none";
  screenMaintenance.style.display = "none";

  screen.style.display = "block";
}

function goHome() {
  screenNotices.style.display = "none";
  screenPayments.style.display = "none";
  screenMaintenance.style.display = "none";
  main.style.display = "block";
}