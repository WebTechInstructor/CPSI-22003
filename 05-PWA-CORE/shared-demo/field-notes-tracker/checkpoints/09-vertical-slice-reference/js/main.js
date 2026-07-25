import { initNotesFeature } from "./notes.js";
import { initReferencePrompt } from "./reference.js";

initNotesFeature();
initReferencePrompt();

document.documentElement.dataset.enhanced = "true";
