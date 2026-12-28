document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const searchInput = document.getElementById("blog-search");
  if (searchInput) {
    const cards = Array.from(document.querySelectorAll(".blog-card"));
    const emptyMsg = document.getElementById("blog-empty");

    searchInput.addEventListener("input", (event) => {
      const query = event.target.value.trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const match = query === "" || text.includes(query);
        card.style.display = match ? "" : "none";
        if (match) visibleCount += 1;
      });

      if (emptyMsg) {
        emptyMsg.hidden = visibleCount > 0;
      }
    });
  }
});
