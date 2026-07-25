const STORAGE_KEY = "field-notes-tracker:notes";

export function initNotesFeature() {
  const form = document.querySelector("#note-form");
  const observationInput = document.querySelector("#observation");
  const importantInput = document.querySelector("#important");
  const notesList = document.querySelector("#notes-list");
  const emptyState = document.querySelector("#empty-state");
  const taskStatus = document.querySelector("#task-status");

  if (!form || !observationInput || !importantInput || !notesList || !emptyState || !taskStatus) {
    console.error("The notes feature could not start because required interface elements are missing.");
    return;
  }

  let persistenceAvailable = true;
  let notes = readStoredNotes();

  renderNotes();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = observationInput.value.trim();
    if (!text) {
      taskStatus.textContent = "Enter a short observation before saving.";
      observationInput.focus();
      return;
    }

    const note = {
      id: globalThis.crypto?.randomUUID?.() ?? `note-${Date.now()}`,
      text,
      important: importantInput.checked,
      createdAt: new Date().toISOString(),
    };

    notes = [note, ...notes];
    persistNotes();
    renderNotes();

    form.reset();
    observationInput.focus();
    taskStatus.textContent = persistenceAvailable
      ? "Observation saved and available for review."
      : "Observation saved for this visit. Browser persistence is unavailable.";
  });

  notesList.addEventListener("click", (event) => {
    const toggleButton = event.target.closest("button[data-note-id]");
    if (!toggleButton) {
      return;
    }

    const noteId = toggleButton.dataset.noteId;
    notes = notes.map((note) => (
      note.id === noteId ? { ...note, important: !note.important } : note
    ));

    persistNotes();
    renderNotes();

    const updatedNote = notes.find((note) => note.id === noteId);
    taskStatus.textContent = updatedNote?.important
      ? "Observation marked as important."
      : "Important mark removed from the observation.";

    notesList.querySelector(`button[data-note-id="${CSS.escape(noteId)}"]`)?.focus();
  });

  function readStoredNotes() {
    try {
      const rawValue = localStorage.getItem(STORAGE_KEY);
      if (!rawValue) {
        return [];
      }

      const parsedValue = JSON.parse(rawValue);
      if (!Array.isArray(parsedValue)) {
        return [];
      }

      return parsedValue.filter(isValidNote);
    } catch (error) {
      persistenceAvailable = false;
      taskStatus.textContent = "Browser persistence is unavailable. Notes will remain for this visit only.";
      return [];
    }
  }

  function persistNotes() {
    if (!persistenceAvailable) {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      persistenceAvailable = false;
    }
  }

  function renderNotes() {
    notesList.replaceChildren(...notes.map(createNoteItem));
    emptyState.hidden = notes.length > 0;
  }
}

function isValidNote(note) {
  return Boolean(
    note
    && typeof note.id === "string"
    && typeof note.text === "string"
    && note.text.trim()
    && typeof note.important === "boolean"
    && typeof note.createdAt === "string"
  );
}

function createNoteItem(note) {
  const item = document.createElement("li");
  item.className = "note-card";
  item.dataset.important = String(note.important);

  const text = document.createElement("p");
  text.textContent = note.text;

  const meta = document.createElement("p");
  meta.className = "note-meta";
  meta.textContent = `${note.important ? "Important observation" : "Standard observation"} - ${formatDate(note.createdAt)}`;

  const actions = document.createElement("div");
  actions.className = "note-actions";

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.dataset.noteId = note.id;
  toggleButton.dataset.state = note.important ? "important" : "standard";
  toggleButton.setAttribute("aria-pressed", String(note.important));
  toggleButton.textContent = note.important ? "Remove important mark" : "Mark as important";

  actions.append(toggleButton);
  item.append(text, meta, actions);
  return item;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Saved time unavailable";
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
