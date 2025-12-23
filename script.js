const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".menu-card");

const setActiveFilter = (button) => {
  filters.forEach((filter) => filter.classList.remove("active"));
  button.classList.add("active");
};

const applyFilter = (category) => {
  cards.forEach((card) => {
    const matches = category === "all" || card.dataset.category === category;
    card.classList.toggle("hidden", !matches);
  });
};

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    setActiveFilter(filter);
    applyFilter(category);
  });
});
