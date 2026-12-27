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
    lightbox.classList.remove("lightbox--type");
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


  function noteBlock(title, rows, why) {
    const wrap = document.createElement("div");
    wrap.className = "type-notes";
    const h = document.createElement("h3");
    h.textContent = title;
    wrap.appendChild(h);
    const dl = document.createElement("dl");
    rows.forEach(([term, detail]) => {
      const dt = document.createElement("dt");
      dt.textContent = term;
      const dd = document.createElement("dd");
      dd.textContent = detail;
      dl.appendChild(dt);
      dl.appendChild(dd);
    });
    wrap.appendChild(dl);
    const p = document.createElement("p");
    p.className = "type-notes__why";
    const label = document.createElement("span");
    label.textContent = "Why";
    p.appendChild(label);
    p.appendChild(document.createTextNode(why));
    wrap.appendChild(p);
    return wrap;
  }

  function specimen(src, w, h, alt, caption) {
    const fig = document.createElement("figure");
    fig.className = "type-specimen";
    const img = document.createElement("img");
    img.src = src;
    img.width = w;
    img.height = h;
    img.alt = alt;
    fig.appendChild(img);
    const cap = document.createElement("figcaption");
    cap.textContent = caption;
    fig.appendChild(cap);
    return fig;
  }

  function buildTypeShowcase() {
    const root = document.createElement("div");
    root.className = "type-showcase__inner";

    const hero = document.createElement("section");
    hero.className = "type-hero";
    const kicker = document.createElement("p");
    kicker.className = "type-kicker";
    kicker.textContent = "Strange Bedfellows · Reset";
    hero.appendChild(kicker);
    const heroImg = document.createElement("img");
    heroImg.src = "assets/nyra-strange-bedfellows.jpg";
    heroImg.width = 1198;
    heroImg.height = 1346;
    heroImg.alt = "Strange Bedfellows, the NYRA typographic reset, with the Statue of Liberty and Chrysler Building illustration.";
    hero.appendChild(heroImg);
    root.appendChild(hero);

    const v1 = document.createElement("section");
    v1.className = "type-row";
    v1.appendChild(specimen(
      "assets/nyra-version-1.jpg", 420, 1024,
      "NYRA type activity, version 1, one typeface.",
      "Version 1 · One typeface"
    ));
    v1.appendChild(noteBlock("Version 1 · One typeface", [
      ["Typeface", "Newsreader (serif), only this one"],
      ["Masthead", "Newsreader Italic 16, lowercase, gray"],
      ["Headline", "Newsreader Regular 54/60, title case"],
      ["Dek", "Newsreader Italic 21/30, gray"],
      ["Date", "Newsreader Regular 15/22, gray"],
      ["Caption", "Newsreader Italic 14/20, gray"],
      ["Body", "Newsreader Regular 19/30, 660px column, off-center left"],
      ["Pull quote", "Newsreader Regular 32/42, flush left with the body"],
      ["Color", "White background, ink #1E1C19, gray #6E685E"],
    ], "Only one plain serif font. Hierarchy comes from size and italics. This makes it easy on the brain to read. Column is aligned left and off-center, creating large and interesting unmatched margins reminiscent of a book or magazine. Keeps single lines short and easy to process. Pull-out quote aligned with title for harmony. Implicit alignment with the picture also helps visual harmony."));
    root.appendChild(v1);

    const v2 = document.createElement("section");
    v2.className = "type-row";
    v2.appendChild(specimen(
      "assets/nyra-version-2.jpg", 367, 1024,
      "NYRA type activity, version 2, three typefaces.",
      "Version 2 · Three typefaces"
    ));
    v2.appendChild(noteBlock("Version 2 · Three typefaces", [
      ["Headline", "Instrument Serif Regular 150/140, title case, display"],
      ["Dek", "Instrument Serif Regular 30/36, right under the headline"],
      ["Pull quote", "Instrument Serif Regular 64/66, lined up with the headline"],
      ["Body", "Space Grotesk Regular 18/30, 660px column, text"],
      ["Labels", "Space Mono Regular 12/18, masthead, margin notes, caption; gray"],
      ["Color", "White background, ink #1E1C19, gray #6E685E"],
    ], "Three typefaces, although Space Mono is barely used or visible. Serif text feels more apt for web reading. Scale of the title makes it really stand out. Instrument Serif is a familiar, authoritative font. Space Grotesk, with its quirks, is a nice contrast. Space mono is understated, typewriter-y, and stays out of the way because of the size as well. Pull out quote again connects back to the title in font and alignment."));
    root.appendChild(v2);

    const compare = document.createElement("section");
    compare.className = "type-compare";
    const ck = document.createElement("p");
    ck.className = "type-kicker";
    ck.textContent = "Original / reset";
    compare.appendChild(ck);
    const cimg = document.createElement("img");
    cimg.src = "assets/nyra-type-crop.jpg";
    cimg.width = 800;
    cimg.height = 950;
    cimg.alt = "Side-by-side comparison of the original NYRA page and the typographic reset.";
    compare.appendChild(cimg);
    root.appendChild(compare);

    return root;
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
    lightbox.classList.toggle("lightbox--type", id === "nyra");
    if (id === "nyra") {
      stage.className = "lightbox__stage type-showcase";
      stage.appendChild(buildTypeShowcase());
      stage.scrollTop = 0;
      showDialog();
      lightbox.scrollTop = 0;
      if (!fromHistory) pushModalState({ modal: true, gallery: id }, "#" + id);
      return;
    }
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
