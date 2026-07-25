const PROMPT_URL = "./data/field-prompts.json";

export async function initReferencePrompt() {
  const promptElement = document.querySelector("#reference-prompt");
  const statusElement = document.querySelector("#reference-status");

  if (!promptElement || !statusElement) {
    return;
  }

  try {
    const response = await fetch(PROMPT_URL);
    if (!response.ok) {
      throw new Error(`Prompt request returned ${response.status}.`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload.prompts) || payload.prompts.length === 0) {
      throw new Error("Prompt data does not contain a usable prompts list.");
    }

    const firstPrompt = payload.prompts.find((prompt) => typeof prompt === "string" && prompt.trim());
    if (!firstPrompt) {
      throw new Error("Prompt data does not contain a usable prompt.");
    }

    promptElement.textContent = firstPrompt;
    statusElement.textContent = "Optional prompt loaded from a same-repository resource.";
  } catch (error) {
    console.info("Optional observation prompt was not loaded.", error);
    promptElement.textContent = "Observation prompts are unavailable. You can still record and review notes.";
    statusElement.textContent = "The optional reference is unavailable. The core note task remains available.";
  }
}
