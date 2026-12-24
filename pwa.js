"use strict";
// Keep the service worker within this GitHub Pages project.
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", {scope:"./"})
      .catch(error => console.warn("No se pudo registrar la aplicación instalable:", error));
  });
}
