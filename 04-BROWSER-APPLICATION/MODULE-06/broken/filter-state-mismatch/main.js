const filterPanel = document.querySelector(".filter-panel");
const categoryNavigation = document.querySelector(".category-nav");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const serviceItems = [...document.querySelectorAll(".service-item[data-category]")];
const filterStatus = document.querySelector(".filter-status");

if (
  filterPanel &&
  categoryNavigation &&
  filterButtons.length > 0 &&
  serviceItems.length > 0 &&
  filterStatus
) {
  const applyFilter = (selectedCategory) => {
    let visibleCount = 0;

    serviceItems.forEach((item) => {
      const shouldShow =
        selectedCategory === "all" ||
        item.dataset.category === selectedCategory;
      item.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    // Controlled defect: visual class changes, but aria-pressed stays stale.
    filterButtons.forEach((button) => {
      button.classList.toggle(
        "is-selected",
        button.dataset.filter === selectedCategory,
      );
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
      applyFilter(button.dataset.filter);
    });
  });

  filterPanel.hidden = false;
  categoryNavigation.hidden = true;
  applyFilter("all");
}
