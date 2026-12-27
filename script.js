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
        { type: "image", src: "assets/gestalt-01-family.jpg", caption: "01 · Family", prompt: "Make a family — similarity, proximity, scale", alt: "Gestalt exploration: a family of yellow skulls on a red field." },
        { type: "image", src: "assets/gestalt-02-pattern.jpg", caption: "02 · Pattern", prompt: "Make a pattern — repetition, rhythm, contrast", alt: "Gestalt exploration: a repeated pattern of yellow skulls on red." },
        { type: "image", src: "assets/gestalt-03-break-pattern.jpg", caption: "03 · Break a pattern", prompt: "Break a pattern — repetition, rhythm, contrast, hierarchy", alt: "Gestalt exploration: a grid of yellow skulls with the pattern broken." },
        { type: "image", src: "assets/gestalt-04-two-shapes.jpg", caption: "04 · Two shapes talk", prompt: "Make two shapes talk — proximity, scale, balance, tension", alt: "Gestalt exploration: two yellow skull shapes on a red field." },
        { type: "image", src: "assets/gestalt-05-obstruct.jpg", caption: "05 · Obstruct", prompt: "Obstruct something — closure, cropping, positive/negative space", alt: "Gestalt exploration: a yellow skull obstructed by vertical bars." },
        { type: "image", src: "assets/gestalt-06-make-room.jpg", caption: "06 · Make room", prompt: "Make room — negative space, balance, scale, figure/ground", alt: "Gestalt exploration: a small yellow skull with negative space around it." },
        { type: "image", src: "assets/gestalt-07-draw-something.jpg", caption: "07 · Draw something", prompt: "Draw something", alt: "Gestalt exploration: a yellow skull with blue drawn lines." },
        { type: "image", src: "assets/gestalt-08-wildcard.jpg", caption: "08 · Wildcard", prompt: "Wildcard", alt: "Gestalt exploration: a blue field with a pink outlined skull and the words feeling blue." },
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
        { type: "image", src: "assets/nyra-type.jpg", caption: "Original / reset", alt: "Side-by-side overview of NYRA Version 1 (one typeface) and Version 2 (three typefaces) with type notes." },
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


  const NYRA_PARAS = [
    "Iconic. Slick with smarm and courtly cliché, it’s a word we at New York Review of Architecture programmatically pooh-pooh. But Madelon Vriesendorp’s jacket for the original 1978 edition of Rem Koolhaas’s Delirious New York forces our hand. In this pomo cult image, a peeping 30 Rock catches the Empire State and Chrysler Buildings in flagrante delicto, the delineator’s lubricious late surrealism elucidating the Dutchman’s “Retroactive Manifesto” for the city formerly known as New Amsterdam. Vriesendorp obligingly revisits the primal scene on our present cover, which finds NYRA’s mascot ménageing with Van Alen’s tower and the Statue of Liberty under a preparatory study for Broadway Boogie Woogie (1943), Piet’s primaries translated into startling black and white. Lady Liberty forgoes the pillow talk for some meta reading material, tipping the vignette into mise en abyme.",
    "Delirious substituted a program for what New York should be with a description of what it already was: a “culture of congestion” in thrall to the stacked densities and infrastructural collisions maligned by the eggheads as failures of planning. On paper, its laissez-faire postmodernism is a strange inheritance for NYRA, which as of this writing—and against odds that would make Polymarket’s bookmakers blush—celebrates its fiftieth issue. Much of what is published in our pages, including those to follow, reflects an aspiration toward the collective provisions of democratic socialism and a sympathy, belated as it is, with modernism’s utopian imagination. Where Koolhaas suspended a rhetoric of improvement for one of attention, NYRA asks—attentively, even anxiously—what improvement might still mean today.",
    "Sometimes, it might mean building nothing at all. In #50, Paul Goldberger and Mark Krotov debate the ambivalent achievement] of Foster + Partners’ $3 billion monument to Jamie Dimon at 270 Park Avenue. JPMorgan Chase’s harlequin corporate headquarters is the city’s buzziest new building in a decade. It also replaces a recently renovated (!) midcentury high-rise by Skidmore, Owings & Merrill that once stood on the site, a loss that indexes the environmental and cultural costs embedded in the cycle of demolition and rebuilding that passes, with ever-diminishing persuasiveness, for progress.",
    "Careful readers will recognize this line of argument from the criticism of Thomas de Monchaux, for whom the vast expenditures of energy embodied in any new construction—irrespective of its ballyhooed efficiencies or biophilic décor (vide Ann Manov’s WRECKING BALL in this issue)—amount to a catastrophic indictment of the building art. Reviewing two recent projects by Adjaye Associates, whose founder stepped out of the public eye following sexual assault allegations made against him in 2023, de Monchaux maintains that architecture cannot be extricated from the circumstances of its making; its professed improvements must be weighed against its procedural cruelties—to “places, to planets, to people.”",
    "Preservation, if it is to preserve anything besides antiquarian fauxtopias for the elite, must extend beyond physical buildings to the systems that make a place livable. In her essay on Ditmas Park and its environs], Randle Browning dilates from a sagging Victorian on Ocean Avenue to the histories of exclusion and erasure that shaped this sylvan pocket of South Brooklyn, where affordability is unevenly distributed beneath the canopy of conservation. And in a warm and wonky CONVERSATION, urban planner Jonathan Tarleton and policy analyst Oksana Mironova untangle the city’s fragile safety net of social housing, from Mitchell-Lama co-ops to rent stabilization to public ownership. Tarleton and Mironova converge on a shared vision of homes as public goods rather than speculative assets, and on a cautious hope stirred by Mamdani’s young mayoralty.",
    "You may have noticed that NYRA #50 brought company. To supplement our fiftieth edition, we invited writers, architects, and artists to collaborate on a wayward guide to New York, one that trades Chrysler’s spire and Dimon’s demesne for diamonds in the rough that make daily life in our difficult, at times deleterious New York nonetheless worth living. These excursions take the place of SHORTCUTS and ADDRESS A BUILDING in this issue; we invite you enjoy them under separate cover.",
  ];

  const NYRA_COLOPHON = {
    v1: {
      title: "Version 1 — One typeface",
      specs: "Newsreader throughout. Masthead italic 16, lowercase. Headline regular 54/60, title case. Dek italic 21/30. Date regular 15/22. Caption italic 14/20. Body regular 19/30, 660px column, off-center left. Pull quote regular 32/42, flush left with the body. Ink #1E1C19, gray #6E685E.",
      why: "Only one plain serif font. Hierarchy comes from size and italics. This makes it easy on the brain to read. Column is aligned left and off-center, creating large and interesting unmatched margins reminiscent of a book or magazine. Keeps single lines short and easy to process. Pull-out quote aligned with title for harmony. Implicit alignment with the picture also helps visual harmony.",
    },
    v2: {
      title: "Version 2 — Three typefaces",
      specs: "Instrument Serif headline 150/140, display. Dek Instrument Serif 30/36. Pull quote Instrument Serif 64/66, lined up with the headline. Body Space Grotesk regular 18/30, 660px column. Labels Space Mono regular 12/18: masthead, margin notes, caption. Ink #1E1C19, gray #6E685E.",
      why: "Three typefaces, although Space Mono is barely used or visible. Serif text feels more apt for web reading. Scale of the title makes it really stand out. Instrument Serif is a familiar, authoritative font. Space Grotesk, with its quirks, is a nice contrast. Space mono is understated, typewriter-y, and stays out of the way because of the size as well. Pull out quote again connects back to the title in font and alignment.",
    },
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function leaveNews() {
    if (history.state && history.state.modal) closeLightbox();
    else {
      closeLightbox(true);
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    }
  }

  function buildNewsReader() {
    const root = el("article", "nyra-site nyra-site--v2");
    root.dataset.version = "2";

    const barEl = el("header", "nyra-site__bar");
    const back = el("button", "nyra-site__back", "← Fall 2026");
    back.type = "button";
    back.addEventListener("click", leaveNews);
    const mast = el("p", "nyra-site__mast", "New York Review of Architecture");
    const sw = el("div", "nyra-site__switch");
    sw.setAttribute("role", "group");
    sw.setAttribute("aria-label", "Typographic version");
    const b1 = el("button", "", "Version 1");
    const b2 = el("button", "is-active", "Version 2");
    b1.type = "button";
    b2.type = "button";
    b1.setAttribute("aria-pressed", "false");
    b2.setAttribute("aria-pressed", "true");
    function setVersion(v) {
      root.dataset.version = v;
      root.classList.toggle("nyra-site--v1", v === "1");
      root.classList.toggle("nyra-site--v2", v === "2");
      b1.classList.toggle("is-active", v === "1");
      b2.classList.toggle("is-active", v === "2");
      b1.setAttribute("aria-pressed", v === "1" ? "true" : "false");
      b2.setAttribute("aria-pressed", v === "2" ? "true" : "false");
      const c = NYRA_COLOPHON["v" + v];
      colTitle.textContent = c.title;
      colSpecs.textContent = c.specs;
      colWhy.textContent = c.why;
    }
    b1.addEventListener("click", () => setVersion("1"));
    b2.addEventListener("click", () => setVersion("2"));
    sw.append(b1, b2);
    barEl.append(back, mast, sw);
    root.appendChild(barEl);

    const note = el("aside", "nyra-note");
    const noteP = el("p", "nyra-note__text");
    noteP.appendChild(document.createTextNode("Typography exercise for GPUB 5002, Design and the Future of Publishing: one web article reset twice — Version 1 in a single typeface, Version 2 in three. The text is “Strange Bedfellows,” the editors’ note in New York Review of Architecture Issue #50, on Rem Koolhaas’s Delirious New York and Madelon Vriesendorp’s cover illustration. "));
    const src = el("a", "nyra-note__link", "Read the original on nyra.nyc ↗");
    src.href = "https://nyra.nyc/articles/strange-bedfellows";
    src.target = "_blank";
    src.rel = "noopener";
    noteP.appendChild(src);
    note.appendChild(noteP);
    root.appendChild(note);

    const page = el("div", "nyra-page");

    const pub = el("div", "nyra-pub");
    pub.append(el("span", "nyra-pub__name", "NYRA"), el("span", "nyra-pub__meta", "Issue #50  ·  Apr 30, 2026"));
    page.appendChild(pub);

    const kicker = el("p", "nyra-kicker", "nyra #50");
    page.appendChild(kicker);

    const h1 = el("h1", "nyra-hed");
    h1.append(el("span", "nyra-hed__v2", "Strange Bedfellows"), el("span", "nyra-hed__v1", "Strange Bedfellows"));
    page.appendChild(h1);

    page.appendChild(el("div", "nyra-rule"));

    const intro = el("div", "nyra-intro");
    const margin = el("aside", "nyra-margin");
    const bits = [
      ["Illustration", "Madelon Vriesendorp"],
      ["Issue", "#50"],
      ["Date", "Apr 30, 2026"],
      ["Source", "nyra.nyc"],
    ];
    bits.forEach(([k, v]) => {
      const row = el("div", "nyra-margin__row");
      row.append(el("span", "nyra-margin__k", k), el("span", "nyra-margin__v", v));
      margin.appendChild(row);
    });
    const dekWrap = el("div", "nyra-dekwrap");
    dekWrap.appendChild(el("p", "nyra-dek", "New York Review of Architecture reviews architecture, in New York."));
    dekWrap.appendChild(el("p", "nyra-date", "Apr 30, 2026"));
    intro.append(margin, dekWrap);
    page.appendChild(intro);

    const fig = el("figure", "nyra-figure");
    const img = el("img", "nyra-figure__img");
    img.src = "assets/nyra-illustration.png";
    img.width = 1500;
    img.height = 1178;
    img.alt = "Madelon Vriesendorp line drawing: the Statue of Liberty reading NYRA in bed beside the Chrysler Building.";
    fig.appendChild(img);
    fig.appendChild(el("figcaption", "nyra-figure__cap", "Madelon Vriesendorp"));
    page.appendChild(fig);

    const body = el("div", "nyra-body");
    NYRA_PARAS.slice(0, 3).forEach((t) => body.appendChild(el("p", "", t)));
    page.appendChild(body);

    const quote = el("blockquote", "nyra-quote");
    quote.appendChild(el("p", "", "Sometimes, it might mean building nothing at all."));
    const qnote = el("aside", "nyra-qnote");
    qnote.append(el("span", "nyra-margin__k", "#50"), el("span", "nyra-margin__v", "Preservation, housing, the guide"));
    quote.appendChild(qnote);
    page.appendChild(quote);

    const body2 = el("div", "nyra-body");
    NYRA_PARAS.slice(3).forEach((t) => body2.appendChild(el("p", "", t)));
    page.appendChild(body2);

    const end = el("p", "nyra-end", "nyra.nyc");
    page.appendChild(end);

    const foot = el("footer", "nyra-colophon");
    const colTitle = el("p", "nyra-colophon__title");
    const colSpecs = el("p", "nyra-colophon__specs");
    const colWhy = el("p", "nyra-colophon__why");
    foot.append(colTitle, colSpecs, colWhy);
    page.appendChild(foot);
    setVersion("2");

    root.appendChild(page);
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
    lightbox.classList.remove("lightbox--type");
    if (id === "nyra") {
      lightbox.classList.add("lightbox--type");
      bar.hidden = true;
      stage.className = "lightbox__stage nyra-stage";
      stage.appendChild(buildNewsReader());
      stage.scrollTop = 0;
      showDialog();
      lightbox.scrollTop = 0;
      if (!fromHistory) pushModalState({ modal: true, gallery: id }, "#" + id);
      return;
    }
    if (id === "gestalt") {
      stage.className = "lightbox__stage gallery-stack";
      const intro = document.createElement("figure");
      intro.className = "gallery-intro";
      const introImg = document.createElement("img");
      introImg.src = "assets/gestalt-intro.jpg";
      introImg.width = 3840;
      introImg.height = 2160;
      introImg.alt = "Source file slide: the original yellow skull sticker sheet, with the link https://www.cosmos.so/e/648110665.";
      intro.appendChild(introImg);
      const introCap = document.createElement("figcaption");
      introCap.textContent = "Source file";
      intro.appendChild(introCap);
      stage.appendChild(intro);
      const grid = document.createElement("div");
      grid.className = "gallery-grid gallery-grid--works";
      gallery.items.forEach((item) => {
        const fig = document.createElement("figure");
        fig.className = "gallery-item gallery-item--prompt";
        fig.tabIndex = 0;
        fig.appendChild(mediaNode(item));
        if (item.prompt) {
          const overlay = document.createElement("div");
          overlay.className = "prompt-overlay";
          overlay.textContent = item.prompt;
          fig.appendChild(overlay);
          fig.setAttribute("aria-label", (item.caption || "") + ". " + item.prompt);
        }
        const cap = document.createElement("figcaption");
        cap.textContent = item.caption || "";
        fig.appendChild(cap);
        fig.addEventListener("click", (e) => {
          e.stopPropagation();
          const open = fig.classList.contains("is-revealed");
          grid.querySelectorAll(".is-revealed").forEach((n) => n.classList.remove("is-revealed"));
          if (!open) fig.classList.add("is-revealed");
        });
        grid.appendChild(fig);
      });
      stage.appendChild(grid);
      stage.scrollTop = 0;
      showDialog();
      lightbox.scrollTop = 0;
      if (!fromHistory) pushModalState({ modal: true, gallery: id }, "#" + id);
      return;
    }
    stage.className = "lightbox__stage gallery-grid";
    if (gallery.items.length === 1) stage.classList.add("gallery-grid--single");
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
    } else if (!closingFromPopstate && galleries[location.hash.replace(/^#/, "")]) {
      history.replaceState(null, "", location.pathname + location.search);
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
