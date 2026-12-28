document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const search = document.getElementById("blog-search");
  if (search) {
    search.closest("label").hidden = false;
    const cards = document.querySelectorAll(".card");
    const empty = document.getElementById("blog-empty");
    search.addEventListener("input", () => {
      const query = normalize(search.value.trim());
      let count = 0;
      cards.forEach((card) => {
        card.hidden = !normalize(card.textContent).includes(query);
        if (!card.hidden) count += 1;
      });
      empty.hidden = count > 0;
    });
  }

  const filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      document.querySelectorAll(".work").forEach((work) => {
        work.hidden = button.dataset.filter !== "tutti" && work.dataset.cat !== button.dataset.filter;
      });
    });
  }
});
