import { initNotesFeature } from "./notes.js";
import { initReferencePrompt } from "./reference.js";

initNotesFeature();
initReferencePrompt();

if ("serviceWorker" in navigator && globalThis.isSecureContext) {
  globalThis.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./service-worker.js");
      console.info("Field Notes Tracker service worker registered for:", registration.scope);
    } catch (error) {
      console.info("Field Notes Tracker service worker was not registered.", error);
    }
  });
}

document.documentElement.dataset.enhanced = "true";
