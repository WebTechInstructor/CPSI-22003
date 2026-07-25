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
