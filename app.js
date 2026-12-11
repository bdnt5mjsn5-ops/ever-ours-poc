"use strict";

const screens = new Map(
  Array.from(document.querySelectorAll("main > section"), (screen) => [screen.id, screen])
);
const navigation = document.querySelectorAll(".site-nav a");

function showScreen(moveFocus = false) {
  const requested = window.location.hash.slice(1);
  const active = screens.has(requested) ? requested : "home";

  for (const [id, screen] of screens) {
    screen.hidden = id !== active;
  }

  for (const link of navigation) {
    if (link.hash === `#${active}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  if (moveFocus) {
    screens.get(active).querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => showScreen(true));
showScreen();

const dateForm = document.querySelector("#date-form");
const dateTitle = document.querySelector("#date-title");
const dateError = document.querySelector("#date-error");
const dateStatus = document.querySelector("#date-status");
const dateList = document.querySelector("#date-list");

function clearDateError() {
  dateTitle.removeAttribute("aria-invalid");
  dateTitle.setAttribute("aria-describedby", "date-note");
  dateError.hidden = true;
}

dateTitle.addEventListener("input", () => {
  dateStatus.textContent = "";
  if (dateTitle.value.trim()) {
    clearDateError();
  }
});

dateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  dateStatus.textContent = "";
  const title = dateTitle.value.trim();

  if (!title) {
    dateTitle.setAttribute("aria-invalid", "true");
    dateError.hidden = false;
    dateTitle.setAttribute("aria-describedby", "date-note date-error");
    dateTitle.focus();
    return;
  }

  const item = document.createElement("li");
  item.className = "card";
  const label = document.createElement("strong");
  label.textContent = title;
  const category = document.createElement("span");
  category.textContent = "Demo idea";
  item.append(label, category);
  dateList.append(item);
  dateForm.reset();
  clearDateError();
  dateStatus.textContent = "Demo idea added for this session.";
});

const standaloneMode = window.matchMedia("(display-mode: standalone)");
const standaloneStatus = document.querySelector("#standalone");
const viewportStatus = document.querySelector("#viewport");
const connectionStatus = document.querySelector("#connection");

function updateStandalone() {
  const standalone = standaloneMode.matches || navigator.standalone === true;
  standaloneStatus.textContent = standalone ? "Detected" : "Not detected";
}

function updateViewport() {
  const width = window.visualViewport?.width ?? window.innerWidth;
  const height = window.visualViewport?.height ?? window.innerHeight;
  viewportStatus.textContent = `${Math.round(width)} × ${Math.round(height)} CSS px`;
}

function updateConnection() {
  connectionStatus.textContent = navigator.onLine ? "Online" : "Offline";
}

standaloneMode.addEventListener("change", updateStandalone);
window.addEventListener("resize", updateViewport);
window.visualViewport?.addEventListener("resize", updateViewport);
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
window.addEventListener("pageshow", () => {
  updateStandalone();
  updateViewport();
  updateConnection();
});

updateStandalone();
updateViewport();
updateConnection();
