const filterPanel = document.querySelector(".filter-panel");
const categoryNavigation = document.querySelector(".category-nav");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const serviceItems = [...document.querySelectorAll(".service-item[data-category]")];
const filterStatus = document.querySelector(".filter-status");

const requiredElementsArePresent =
  filterPanel &&
  categoryNavigation &&
  filterButtons.length > 0 &&
  serviceItems.length > 0 &&
  filterStatus;

if (requiredElementsArePresent) {
  let selectedCategory = "all";

  const renderFilterState = () => {
    let visibleCount = 0;

    serviceItems.forEach((item) => {
      const shouldShow =
        selectedCategory === "all" ||
        item.dataset.category === selectedCategory;

      item.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    filterButtons.forEach((button) => {
      const isSelected = button.dataset.filter === selectedCategory;
      button.setAttribute("aria-pressed", String(isSelected));
    });

    const selectedButton = filterButtons.find(
      (button) => button.dataset.filter === selectedCategory,
    );
    const selectedLabel = selectedButton?.textContent.trim() ?? "services";
    const noun = visibleCount === 1 ? "service" : "services";

    filterStatus.textContent =
      selectedCategory === "all"
        ? `Showing all ${visibleCount} ${noun}.`
        : `Showing ${visibleCount} ${noun} in ${selectedLabel}.`;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.filter;
      renderFilterState();
    });
  });

  // Replace the useful native navigation only after the enhancement is ready.
  renderFilterState();
  filterPanel.hidden = false;
  categoryNavigation.hidden = true;
}

// Module 07: one small, non-sensitive saved-services preference.
const STORAGE_KEY = "campus-service-finder:saved-services";
const savedPanel = document.querySelector(".saved-panel");
const savedSummary = document.querySelector(".saved-summary");
const clearSavedButton = document.querySelector(".clear-saved-button");
const saveServiceButtons = [...document.querySelectorAll("[data-save-service]")];

const savedElementsArePresent =
  savedPanel &&
  savedSummary &&
  clearSavedButton &&
  saveServiceButtons.length === serviceItems.length;

if (savedElementsArePresent) {
  const validServiceIds = new Set(serviceItems.map((item) => item.id));
  let storageIsAvailable = true;

  const normalizeServiceIds = (value) => {
    if (!Array.isArray(value)) return [];

    return [
      ...new Set(
        value.filter(
          (serviceId) =>
            typeof serviceId === "string" && validServiceIds.has(serviceId),
        ),
      ),
    ];
  };

  const storeServiceIds = (serviceIds) => {
    try {
      if (serviceIds.length === 0) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serviceIds));
      }
      return true;
    } catch {
      storageIsAvailable = false;
      return false;
    }
  };

  const restoreSavedServiceIds = () => {
    let storedValue;

    try {
      storedValue = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      storageIsAvailable = false;
      return [];
    }

    if (storedValue === null) return [];

    let parsedValue;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch {
      storeServiceIds([]);
      return [];
    }

    if (!Array.isArray(parsedValue)) {
      storeServiceIds([]);
      return [];
    }

    const normalizedIds = normalizeServiceIds(parsedValue);
    if (JSON.stringify(normalizedIds) !== JSON.stringify(parsedValue)) {
      storeServiceIds(normalizedIds);
    }

    return normalizedIds;
  };

  let savedServiceIds = restoreSavedServiceIds();

  const renderSavedState = () => {
    saveServiceButtons.forEach((button) => {
      const serviceItem = button.closest(".service-item");
      const serviceId = serviceItem?.id ?? "";
      const serviceName =
        serviceItem?.querySelector("h3")?.textContent.trim() ?? "service";
      const isSaved = savedServiceIds.includes(serviceId);

      button.setAttribute("aria-pressed", String(isSaved));
      button.textContent = isSaved ? "Remove saved service" : "Save service";
      button.setAttribute(
        "aria-label",
        isSaved
          ? `Remove ${serviceName} from saved services`
          : `Save ${serviceName}`,
      );
    });

    const savedCount = savedServiceIds.length;
    const baseMessage =
      savedCount === 0
        ? "No services saved."
        : `${savedCount} ${savedCount === 1 ? "service" : "services"} saved.`;

    savedSummary.textContent = storageIsAvailable
      ? baseMessage
      : `${baseMessage} Changes last for this visit only because browser storage is unavailable.`;
  };

  saveServiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const serviceId = button.closest(".service-item")?.id;
      if (!serviceId || !validServiceIds.has(serviceId)) return;

      savedServiceIds = savedServiceIds.includes(serviceId)
        ? savedServiceIds.filter((savedId) => savedId !== serviceId)
        : [...savedServiceIds, serviceId];

      storeServiceIds(savedServiceIds);
      renderSavedState();
    });
  });

  clearSavedButton.addEventListener("click", () => {
    savedServiceIds = [];
    storeServiceIds(savedServiceIds);
    renderSavedState();
  });

  renderSavedState();
  savedPanel.hidden = false;
  saveServiceButtons.forEach((button) => {
    button.hidden = false;
  });
}

// Module 08: optional availability data that never replaces the static task.
const availabilityPanel = document.querySelector(".availability-panel");
const availabilitySummary = document.querySelector(".availability-summary");
const availabilityNote = document.querySelector(".availability-note");
const availabilityRegions = [
  ...document.querySelectorAll("[data-availability]"),
];

const availabilityElementsArePresent =
  availabilityPanel &&
  availabilitySummary &&
  availabilityNote &&
  availabilityRegions.length === serviceItems.length;

if (availabilityElementsArePresent) {
  const renderAvailabilityLoading = () => {
    availabilitySummary.textContent = "Checking current availability...";
    availabilityNote.textContent =
      "Service descriptions and contact options remain available while updates load.";
    availabilityRegions.forEach((region) => {
      region.className = "availability-status is-loading";
      region.textContent = "Checking current availability...";
      region.hidden = false;
    });
  };

  const normalizeAvailabilityData = (value) => {
    if (!value || !Array.isArray(value.services)) {
      throw new Error("Availability data does not include a services array.");
    }

    const updates = new Map();

    value.services.forEach((entry) => {
      const hasValidShape =
        entry &&
        typeof entry.id === "string" &&
        (typeof entry.availability === "string" ||
          entry.availability === null);

      if (!hasValidShape) {
        throw new Error("An availability entry has an unexpected shape.");
      }

      if (!updates.has(entry.id)) {
        const message =
          typeof entry.availability === "string"
            ? entry.availability.trim()
            : "";
        updates.set(entry.id, message);
      }
    });

    return updates;
  };

  const renderAvailabilityUpdates = (updates) => {
    let updateCount = 0;

    availabilityRegions.forEach((region) => {
      const serviceId = region.closest(".service-item")?.id ?? "";
      const update = updates.get(serviceId) ?? "";

      region.className = update
        ? "availability-status has-update"
        : "availability-status no-update";
      region.textContent = update
        ? `Current availability: ${update}`
        : "No current availability update.";

      if (update) updateCount += 1;
    });

    availabilitySummary.textContent =
      updateCount === 0
        ? "No current availability updates are available. Service descriptions and contact options remain available."
        : `${updateCount} of ${availabilityRegions.length} services have current availability updates.`;
    availabilityNote.textContent =
      updateCount === 0
        ? "Use the service details and contact options below."
        : "Availability information is optional and may not apply to every service.";
  };

  const renderAvailabilityFailure = () => {
    availabilitySummary.textContent =
      "Current availability could not be loaded. Service descriptions and contact options remain available.";
    availabilityNote.textContent =
      "Use the service details and contact options below while availability is unavailable.";

    availabilityRegions.forEach((region) => {
      region.className = "availability-status is-unavailable";
      region.textContent = "Current availability is unavailable.";
    });
  };

  const loadAvailability = async () => {
    renderAvailabilityLoading();
    availabilityPanel.hidden = false;

    try {
      // Intentional diagnostic defect 1: the relative path omits the data directory.
      const response = await fetch("availability.json");
      if (!response.ok) {
        throw new Error(`Availability request failed with ${response.status}.`);
      }

      const data = await response.json();
      const updates = normalizeAvailabilityData(data);
      renderAvailabilityUpdates(updates);
    } catch (error) {
      console.error("Availability enhancement failed.", error);
      // Intentional diagnostic defect 2: the visible state never leaves loading.
      // renderAvailabilityFailure();
    }
  };

  loadAvailability();
}
