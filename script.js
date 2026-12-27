// Class filters + single-image lightbox + project galleries.
// To add more scanner pieces, append an entry to galleries.scanner.items.
// The tile count ("N works") is filled from that array.
(function () {
  const galleries = {
    scanner: {
      title: "Scanner Studies",
      items: [
        { type: "image", src: "assets/scan-01-lid-on.jpg", caption: "01 · Lid on", alt: "Scan of a magenta toy car on a green scanner bed." },
        { type: "image", src: "assets/scan-02-lid-off.jpg", caption: "02 · Lid off", alt: "Scan of a magenta toy car with the lid off, on a black scanner bed." },
        { type: "image", src: "assets/scan-03-object-plus.jpg", caption: "03 · Object + something else", alt: "Scan of a pink car silhouette over a dark, distorted city map." },
        { type: "image", src: "assets/scan-04-object-motion.jpg", caption: "04 · Object + motion", alt: "Scan of a magenta car stretched by motion across a black scanner bed." },
      ],
    },
    gestalt: {
      title: "Photoshop Exercise",
      items: [
        { type: "image", src: "assets/gestalt-01-family.jpg", caption: "01 · Family", alt: "Gestalt exploration: a family of yellow skulls on a red field." },
        { type: "image", src: "assets/gestalt-02-pattern.jpg", caption: "02 · Pattern", alt: "Gestalt exploration: a repeated pattern of yellow skulls on red." },
        { type: "image", src: "assets/gestalt-03-break-pattern.jpg", caption: "03 · Break a pattern", alt: "Gestalt exploration: a grid of yellow skulls with the pattern broken." },
        { type: "image", src: "assets/gestalt-04-two-shapes.jpg", caption: "04 · Two shapes talk", alt: "Gestalt exploration: two yellow skull shapes on a red field." },
        { type: "image", src: "assets/gestalt-05-obstruct.jpg", caption: "05 · Obstruct", alt: "Gestalt exploration: a yellow skull obstructed by vertical bars." },
        { type: "image", src: "assets/gestalt-06-make-room.jpg", caption: "06 · Make room", alt: "Gestalt exploration: a small yellow skull with negative space around it." },
        { type: "image", src: "assets/gestalt-07-draw-something.jpg", caption: "07 · Draw something", alt: "Gestalt exploration: a yellow skull with blue drawn lines." },
        { type: "image", src: "assets/gestalt-08-wildcard.jpg", caption: "08 · Wildcard", alt: "Gestalt exploration: a blue field with a pink outlined skull and the words feeling blue." },
      ],
    },
    screensaver: {
      title: "Archive Screensaver",
      items: [
        { type: "video", src: "assets/screensaver-loop.mp4", poster: "assets/screensaver-poster.jpg", caption: "Loop", alt: "Archive Screensaver loop." },
        { type: "image", src: "assets/screensaver-slide-01-source.jpg", caption: "01 · Source", alt: "Archive Screensaver source slide." },
        { type: "image", src: "assets/screensaver-slide-02-notes.jpg", caption: "02 · Notes", alt: "Archive Screensaver notes slide." },
        { type: "image", src: "assets/screensaver-slide-03-screensaver.jpg", caption: "03 · Screensaver", alt: "Archive Screensaver slide." },
        { type: "image", src: "assets/screensaver-slide-04-elements.jpg", caption: "04 · Elements", alt: "Archive Screensaver elements slide." },
      ],
    },
    nyra: {
      title: "Typography",
      items: [
        { type: "image", src: "assets/nyra-type.jpg", caption: "Original / reset", alt: "Side-by-side comparison of the original NYRA page and the typographic reset." },
        { type: "image", src: "assets/nyra-version-1.jpg", caption: "Version 1 · One typeface", alt: "NYRA type activity, version 1, one typeface." },
        { type: "image", src: "assets/nyra-version-2.jpg", caption: "Version 2 · Three typefaces", alt: "NYRA type activity, version 2, three typefaces." },
        { type: "image", src: "assets/nyra-notes-v2.jpg", caption: "Version 2 · Type notes", alt: "Type notes for NYRA version 2." },
      ],
    },
    quotemachine: {
      title: "quote un-quote",
      links: [
        { label: "Live site", href: "https://vishadrajonta.github.io/quotemachine/" },
        { label: "Code", href: "https://github.com/vishadrajonta/quotemachine" },
      ],
      items: [
        { type: "image", src: "assets/quote-slide-title.jpg", caption: "Title slide", alt: "quote un-quote title slide." },
        { type: "image", src: "assets/quote-slide-process.jpg", caption: "Process slide", alt: "quote un-quote process slide." },
      ],
    },
  };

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

  document.querySelectorAll("[data-gallery]").forEach((card) => {
    const gallery = galleries[card.dataset.gallery];
    const count = card.querySelector("[data-gallery-count]");
    if (gallery && count) {
      count.textContent = gallery.items.length + (gallery.items.length === 1 ? " work" : " works");
    }
  });

  const lightbox = document.getElementById("lightbox");
  const stage = document.getElementById("lightbox-stage");
  const caption = document.getElementById("lightbox-caption");
  const bar = document.getElementById("lightbox-bar");
  const titleEl = document.getElementById("lightbox-title");
  const countEl = document.getElementById("lightbox-count");
  const linksEl = document.getElementById("lightbox-links");

  function mediaNode(item) {
    if (item.type === "video") {
      const node = document.createElement("video");
      node.src = item.src;
      if (item.poster) node.poster = item.poster;
      node.autoplay = true;
      node.muted = true;
      node.loop = true;
      node.playsInline = true;
      node.controls = true;
      node.setAttribute("aria-label", item.alt || item.caption || "");
      return node;
    }
    const node = document.createElement("img");
    node.src = item.src;
    node.alt = item.alt || item.caption || "";
    return node;
  }

  let closingFromPopstate = false;

  function isDialogOpen() {
    return lightbox.open || lightbox.hasAttribute("open");
  }

  function showDialog() {
    if (isDialogOpen()) return;
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
  }

  function pushModalState(state, hash) {
    if (history.state && history.state.modal) {
      history.replaceState(state, "", hash);
    } else {
      history.pushState(state, "", hash);
    }
  }

  function openLightbox(el, fromHistory) {
    lightbox.classList.remove("lightbox--gallery");
    bar.hidden = true;
    if (linksEl) linksEl.innerHTML = "";
    caption.hidden = false;
    stage.innerHTML = "";
    stage.className = "lightbox__stage";
    stage.appendChild(mediaNode({
      type: el.dataset.type,
      src: el.dataset.full,
      poster: el.dataset.poster,
      caption: el.dataset.caption,
      alt: el.dataset.caption,
    }));
    caption.textContent = el.dataset.caption || "";
    lightbox.setAttribute("aria-label", el.dataset.caption || "Full-size view");
    showDialog();
    if (!fromHistory) pushModalState({ modal: true }, "#view");
  }

  function openGallery(id, fromHistory) {
    const gallery = galleries[id];
    if (!gallery) return;
    lightbox.classList.add("lightbox--gallery");
    bar.hidden = false;
    caption.hidden = true;
    caption.textContent = "";
    titleEl.textContent = gallery.title;
    countEl.textContent = gallery.items.length + (gallery.items.length === 1 ? " work" : " works");
    if (linksEl) {
      linksEl.innerHTML = "";
      (gallery.links || []).forEach((link) => {
        const a = document.createElement("a");
        a.href = link.href;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = link.label;
        linksEl.appendChild(a);
      });
    }
    lightbox.setAttribute("aria-label", gallery.title);
    stage.innerHTML = "";
    stage.className = "lightbox__stage gallery-grid";
    if (gallery.items.length === 2) stage.classList.add("gallery-grid--pair");
    gallery.items.forEach((item) => {
      const fig = document.createElement("figure");
      fig.className = "gallery-item";
      fig.appendChild(mediaNode(item));
      const cap = document.createElement("figcaption");
      cap.textContent = item.caption || "";
      fig.appendChild(cap);
      stage.appendChild(fig);
    });
    stage.scrollTop = 0;
    showDialog();
    lightbox.scrollTop = 0;
    if (!fromHistory) pushModalState({ modal: true, gallery: id }, "#" + id);
  }

  function closeLightbox(fromHistory) {
    if (fromHistory) closingFromPopstate = true;
    stage.innerHTML = "";
    if (isDialogOpen()) {
      if (typeof lightbox.close === "function") lightbox.close();
      else lightbox.removeAttribute("open");
    }
    closingFromPopstate = false;
  }


  document.querySelectorAll(".card--site").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const url = card.dataset.site;
      if (!url) return;
      window.open(url, "_blank", "noopener");
    });
  });

  document.querySelectorAll("[data-full]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(el);
    });
  });

  document.querySelectorAll("[data-gallery]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openGallery(card.dataset.gallery);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGallery(card.dataset.gallery);
      }
    });
  });

  lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
    if (e.target === stage) closeLightbox();
    if (e.target.classList && e.target.classList.contains("gallery-grid")) closeLightbox();
  });
  lightbox.addEventListener("close", () => {
    stage.innerHTML = "";
    if (!closingFromPopstate && history.state && history.state.modal) {
      history.back();
    }
  });

  window.addEventListener("popstate", (e) => {
    if (e.state && e.state.modal && e.state.gallery && galleries[e.state.gallery]) {
      openGallery(e.state.gallery, true);
    } else if (isDialogOpen()) {
      closeLightbox(true);
    }
  });

  const initialHash = window.location.hash.replace(/^#/, "");
  if (initialHash && galleries[initialHash]) {
    openGallery(initialHash, true);
  }
})();
