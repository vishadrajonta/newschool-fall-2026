// Filter selected work by course.
(function () {
  const buttons = Array.from(document.querySelectorAll(".filter"));
  const cards = Array.from(document.querySelectorAll("#grid .card"));
  const status = document.getElementById("filter-status");

  function apply(filter, label) {
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.course === filter;
      card.hidden = !match;
      card.classList.remove("is-entering");
      if (match) {
        shown += 1;
        void card.offsetWidth;
        card.classList.add("is-entering");
      }
    });
    buttons.forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    if (status) status.textContent = "Showing " + shown + " items" + (filter === "all" ? "" : " for " + label) + ".";
    try { history.replaceState(null, "", filter === "all" ? location.pathname : "#" + filter); } catch (e) {}
  }

  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter, b.textContent.trim())));

  const initial = location.hash.replace("#", "");
  const match = buttons.find((b) => b.dataset.filter === initial);
  if (match && initial !== "all") apply(initial, match.textContent.trim());
})();
