"use strict";

try {
  if (localStorage.getItem("ballistics-theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {
  // The default light theme also works when browser storage is unavailable.
}
