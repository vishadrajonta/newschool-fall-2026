// Class filters + lightbox.
(function () {
  const buttons = Array.from(document.querySelectorAll(".filter"));
  const cards = Array.from(document.querySelectorAll("#grid .card"));
  const status = document.getElementById("filter-status");

  function apply(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.course === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    if (status) status.textContent = "Showing " + shown + " items.";
  }

  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter)));

  const lightbox = document.getElementById("lightbox");
  const stage = document.getElementById("lightbox-stage");
  const caption = document.getElementById("lightbox-caption");

  function openLightbox(el) {
    stage.innerHTML = "";
    let node;
    if (el.dataset.type === "video") {
      node = document.createElement("video");
      node.src = el.dataset.full;
      if (el.dataset.poster) node.poster = el.dataset.poster;
      node.autoplay = true; node.muted = true; node.loop = true; node.playsInline = true; node.controls = true;
    } else {
      node = document.createElement("img");
      node.src = el.dataset.full;
      node.alt = el.dataset.caption || "";
    }
    stage.appendChild(node);
    caption.textContent = el.dataset.caption || "";
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
  }

  function closeLightbox() {
    stage.innerHTML = "";
    if (typeof lightbox.close === "function") lightbox.close();
    else lightbox.removeAttribute("open");
  }

  document.querySelectorAll("[data-full]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el));
  });
  lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target === stage) closeLightbox(); });
  lightbox.addEventListener("close", () => { stage.innerHTML = ""; });
})();
