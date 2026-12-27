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
    "cpcj-opinion": {
      title: "If you ain't cheating, you ain't trying",
      items: [],
    },
    "cpcj-var": {
      title: "Is VAR ... Perfect?",
      items: [],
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
    lightbox.classList.remove("lightbox--type", "lightbox--sports");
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


  const SPORTS_ARTICLES = {
  "cpcj-opinion": {
    "theme": "opinion",
    "desk": "Premier League · Opinion",
    "kicker": "Premier League · Opinion",
    "headline": "If you ain't cheating, you ain't trying",
    "dek": "Manchester City's guilty verdict should put English football's spending rules on trial",
    "author": "Vishad Raj Onta",
    "course": "Fall 2026 · GPUB 5001 · CPCJ",
    "readTime": "5 min read",
    "hero": {
      "src": "assets/cpcj-opinion-hero.jpg?v=17",
      "caption": "The Etihad Stadium in Manchester, home of Manchester City.",
      "credit": "Photo: Sarmad Yaseen / Wikimedia Commons (CC BY-SA 4.0)",
      "alt": "Wide view of the Etihad Stadium pitch and stands in Manchester."
    },
    "blocks": [
      {
        "type": "p",
        "text": "In September, an independent commission found Manchester City guilty of breaking English football's financial rules, ruling that the club had under-reported costs and inflated revenue through much of the 2010s so it could outspend its rivals on the world's best players."
      },
      {
        "type": "p",
        "text": "City maintained their innocence and lodged an appeal on 1 October, but rival fans reached their own verdict long ago, greeting the team at every ground this season with “You cheating bastards” chants."
      },
      {
        "type": "p",
        "text": "As a Liverpool fan, I have watched City pip my club to more trophies than I would like to remember, so I have every reason to join in. Yet I am on City’s side. The rules City broke, known as Financial Fair Play, have done little to make English football fairer, and they need to be scrapped or rebuilt from the ground up."
      },
      {
        "type": "quote",
        "text": "“Yet I am on City’s side. The rules City broke, known as Financial Fair Play, have done little to make English football fairer, and they need to be scrapped or rebuilt from the ground up.”"
      },
      {
        "type": "subhed",
        "text": "A CLOSED SHOP"
      },
      {
        "type": "p",
        "text": "The English Premier League, by far the most watched league in the world, works very differently from American sport. In this twenty-team, thirty-eight gameweek long competition, there is no draft, no salary cap, and no system that sends promising players to struggling teams. Clubs buy and sell players on an open market, and the richest clubs usually get the best of them."
      },
      {
        "type": "p",
        "text": "Over the decades, this has produced a footballing aristocracy of four to six clubs, among them Manchester United, Liverpool, Arsenal and Chelsea, whose history of winning brings global fan bases, bigger sponsors and regular places in lucrative European competitions, which in turn pay for more winning."
      },
      {
        "type": "p",
        "text": "Jamie Carragher, the former Liverpool defender turned television pundit, put it bluntly last week when he said that Aston Villa would never become a club like Manchester United, and that United could poach Villa's best players whenever they wanted."
      },
      {
        "type": "p",
        "text": "Villa responded with legal action and Carragher withdrew the comment as clumsy, while the club's chairman Nassef Sawiris insisted that \"Aston Villa will not allow anyone to stop our ascension in English and European football.\""
      },
      {
        "type": "p",
        "text": "It was a spirited response, but Carragher had a point. When a smaller club does enjoy a breakthrough season, its stars tend to be gone by the following summer."
      },
      {
        "type": "subhed",
        "text": "FAIR PLAY FOR WHOM?"
      },
      {
        "type": "p",
        "text": "Financial Fair Play was introduced in 2011 to stop clubs from spending money they did not earn, protecting them from debt and, in theory, leveling the playing field."
      },
      {
        "type": "p",
        "text": "In practice, tying spending to income has done the opposite. Clubs that already earn the most can keep spending the most, while an ambitious club with a wealthy owner is forbidden from investing its way into contention."
      },
      {
        "type": "p",
        "text": "City are the clearest example. Bought by Abu Dhabi owners in 2008, the club poubred in money faster than the rules allowed, which the commission now calls a breach. I would call it the only realistic route a club like City had into the elite, and even that took the best part of two decades."
      },
      {
        "type": "figure",
        "src": "assets/cpcj-opinion-inline.jpg?v=17",
        "caption": "Manchester City and Liverpool meet under the lights at the Etihad Stadium.",
        "credit": "Photo: Timmy96 / Wikimedia Commons (CC0)",
        "alt": "Manchester City and Liverpool players on the pitch at the Etihad Stadium."
      },
      {
        "type": "p",
        "text": "It is also worth remembering what that money bought. City built one of Europe's best academies, played some of the finest football the league has seen, and between 2018 and 2022 fought title races with Liverpool that went down to the final day more than once. For fans of either club, it was football at its very best."
      },
      {
        "type": "subhed",
        "text": "SPEND MORE GET TAXED"
      },
      {
        "type": "p",
        "text": "The fix I would propose comes in two parts, and each one covers the other's weakness."
      },
      {
        "type": "p",
        "text": "The first is spending freedom: let owners invest as much as they like, so long as the money is guaranteed and no club is left to collapse. In practice, that could mean owners depositing future spending commitments upfront, or posting a bond that the league can draw on if they walk away. The point of financial regulation should be protecting clubs, which are often more than a century old and central to their towns, from reckless owners, not protecting the established order from new money."
      },
      {
        "type": "p",
        "text": "Under that system, what City did would not have been a breach at all. If one owner can turn City into champions, there is no reason the next one should not try at Villa, Newcastle or Everton, and fans of those clubs would finally have something other than a lucky season to hope for."
      },
      {
        "type": "p",
        "text": "The obvious objection is that this would widen the gap with the rest of Europe, drawing the best players to England and letting English clubs dominate continental competition, though anyone who has watched the transfer market in recent years will notice that this is well under way already. The Premier League is the richest league in the world by some distance, and pretending otherwise through a set of rules that only bind the clubs trying to catch up helps nobody."
      },
      {
        "type": "p",
        "text": "Spending freedom on its own, though, risks simply replacing one aristocracy with another, made up of whichever clubs attract the deepest-pocketed owners. That is where the second part comes in."
      },
      {
        "type": "p",
        "text": "The second is a luxury tax of the sort the NBA uses, in which clubs that spend above a set threshold pay a heavy levy on the excess, and the money goes to the clubs below it. The rate would rise the further a club goes over the line, and rise again for clubs that go over it year after year, so that permanent overspending becomes very expensive."
      },
      {
        "type": "p",
        "text": "The beauty of the system is that it does not tell anyone to stop. Manchester United can still sign whoever they want, but every marquee signing would hand money to a Brentford or a Bournemouth to improve their own squads, keep hold of their best players for another season, or invest in their academies. The richer the elite get, the stronger their competition becomes."
      },
      {
        "type": "quote",
        "text": "“Together, the two measures would let ambitious clubs rise without forcing the big ones down, and make sure the rising tide lifts every boat.”"
      },
      {
        "type": "p",
        "text": "Together, the two measures would let ambitious clubs rise without forcing the big ones down, and make sure the rising tide actually reaches the bottom of the table."
      },
      {
        "type": "p",
        "text": "The result would be a league with fresh rivalries, more opportunities for young players, and some hope for supporters outside the elite. Starting every season knowing your team will likely win nothing is a bleak life."
      }
    ]
  },
  "cpcj-var": {
    "theme": "var",
    "desk": "Premier League · Analysis",
    "kicker": "Premier League · Analysis",
    "headline": "Is VAR ... Perfect?",
    "dek": "Ten official errors, 35 overturned calls, and why football’s most debated technology deserves more credit than it gets.",
    "author": "Vishad Raj Onta",
    "course": "Fall 2026 · GPUB 5001 · CPCJ",
    "readTime": "6 min read",
    "hero": {
      "src": "assets/cpcj-var-hero.jpg?v=17",
      "caption": "A VAR review decision displayed on the stadium screen at the Etihad Stadium.",
      "credit": "Photo: Rlwjones / Wikimedia Commons (CC BY-SA 4.0)",
      "alt": "Stadium screen showing DECISION GOAL NO OFFSIDE with the VAR logo."
    },
    "blocks": [
      {
        "type": "p",
        "text": "In the English Premier League, we are in the midst of yet another fascinating season, perhaps stranger than most that have come before it."
      },
      {
        "type": "p",
        "text": "One-time perennial winners Manchester United are staring at odds of relegation that get shorter and shorter every week as they yet again fail to win. Their neighbourhood rivals in the sky blue, Manchester City, are coping with post-Pep depression while wondering about consequences of their financial foul play - of what punishment and how harsh."
      },
      {
        "type": "p",
        "text": "Stalwarts Chelsea and Liverpool are in transition and have young, expensive squads, and are both headed by brand new Spanish managers with a lot to prove. Both teams will likely finish high in the league but they seem far too inconsistent to win it all."
      },
      {
        "type": "p",
        "text": "Arsenal have been able to take advantage of all this top-tier chaos and look the most probable champions, as they look to repeat last year’s triumph. But while they employ some of the best defensive talent in the league, they have not found a source of regular goals and have been drawing a lot recently, which is not a good predictor of title winning."
      },
      {
        "type": "p",
        "text": "Elsewhere, Arsenal’s North London rivals Tottenham are bouncing back from almost getting relegated last year, while West London club Brentford may be surprised to find themselves in fifth place fifteen games in. Leeds, Villa and Hull have all exceeded expectations. But outside of the regulars, the clear stand-out team have been Brighton, who in third are a point ahead of Liverpool and a point behind Manchester City."
      },
      {
        "type": "p",
        "text": "The league is far from decided and feels more equal and uncertain than ever, as it simmers into a festive period where teams will play five games over two weeks with Christmas and New Years in between."
      },
      {
        "type": "divider"
      },
      {
        "type": "p",
        "text": "In the midst of all of this merriment, there has been the consistent, classic complain of bad officiating. Some of this criticism is that the on-field referee calls soft fouls. But most of the anger is directed at the Video Assistant Referee - VAR."
      },
      {
        "type": "p",
        "text": "Fans are frustrated at how often the VAR has seemingly gotten calls wrong. But has it?"
      },
      {
        "type": "p",
        "text": "In the fifteen gameweeks played yet, there have already been ten official errors made by VAR as ruled by an independent review panel."
      },
      {
        "type": "p",
        "text": "The majority are situations in which VAR failed to step in, mostly fouls that should have been penalties but were not given. It is strange that so many of the mistakes are of this nature. Perhaps these fouls may be obvious penalties when observed objectively and in slow-motion, but in real-time high-pressure game conditions, they were let go by the referee."
      },
      {
        "type": "p",
        "text": "After all, a penalty almost always turns into a goal, and soccer matches are won and lost on single goals. This would explain the hesitancy of referees to call them."
      },
      {
        "type": "p",
        "text": "Another gripe has been that VAR has favored league leaders Arsenal disproportionately. The official stats say that Arsenal may have benefitted from wrong VAR calls thrice, but they have also been wronged twice."
      },
      {
        "type": "figure",
        "src": "assets/cpcj-var-inline.jpg?v=17",
        "caption": "The Emirates Stadium pitch in North London, home of league leaders Arsenal.",
        "credit": "Photo: Arsenal mjh / Wikimedia Commons (Public domain)",
        "alt": "Wide view of the Emirates Stadium pitch and red-and-white stands."
      },
      {
        "type": "p",
        "text": "Perhaps this perception stems from the fact that the decisions that went in favor of Arsenal were more memorable."
      },
      {
        "type": "p",
        "text": "Both the decisions VAR got wrong against Arsenal came in games that Arsenal won anyway. These felt inconsequential. But all three of the decisions that went in favor of Arsenal came against Liverpool (one) and Man City (two) - two of Arsenal’s closest rivals for the title. And all of them, if given correctly, would have resulted in different results."
      },
      {
        "type": "p",
        "text": "Most memorable was when the ball struck Arsenal striker Gyokeres’ hands right at the end of their game against City, which the panel ruled should have resulted in a penalty to City. That decision hurt for City not only because of the points not won, but because of missing out on the sense of momentum that comes from beating a title rival in added time."
      },
      {
        "type": "p",
        "text": "In all of this, particularly strange is that eight of the ten wrong decisions occurred in matches where at least one, and often both, involved Arsenal, Liverpool, Man Utd, Man City, Chelsea of the traditional top 6. Most matches in the premier league statistically do not feature either team. Perhaps players are simply motivated to try harder in these bigger games, which leads to more chaos and more decisions going to VAR?"
      },
      {
        "type": "p",
        "text": "Or maybe there is some cosmic simulation glitch at play where the great amount of attention on the spectacle makes a controversial moment more likely."
      },
      {
        "type": "divider"
      },
      {
        "type": "p",
        "text": "The social-media-podcast-clip era of the premier league has a very short-term memory and favors absolutes over nuance. Pundits and fans treat every failure to win like a disaster, while every victory is proof that the team is finally getting it right and will surely turn it around."
      },
      {
        "type": "p",
        "text": "Opinions about VAR are similarly charged. Ex-players are headlined as ‘furious’ about yet another officiating failing. “Every week is a different apology. They need to really regroup and get rid of it, or fix it,” went a soundbite from ex-Liverpool captain Steven Gerrard following the Arsenal-City handball incident."
      },
      {
        "type": "p",
        "text": "However, an objective look at the stats shows that VAR has gotten it right 35 times, against the ten errors. And the same independent review panel mentioned earlier reviewed 315 incidents and found that 86% of original on-field calls were correct. VAR pushed that percentage up to 96%. VAR clearly makes the league more accurate: from a B letter grade to an A. The problem is that it gets no credit when it gets it right, but gets excoriated when it gets it wrong."
      },
      {
        "type": "quote",
        "text": "“However, an objective look at the stats shows that VAR has gotten it right 35 times, against the ten errors. A 78% success rate.”"
      },
      {
        "type": "p",
        "text": "It is important remember that VAR has been a part of the Premier League for seven years now, since clubs voted unanimously to bring it in, in the 2019-20 season. They then voted 19-1 to keep it in a 2024 vote."
      },
      {
        "type": "p",
        "text": "The main gripe with VAR is that if you are going to interfere with the sacred continuous dyanamism of soccer, of the promise of two non-stop forty-five minute halves of defense flowing into attack, if you are going to mess up the build up and release of emotion after a goal with the drawn out and awkward pause of a VAR check, then the least fans can expect is 100% accuracy in terms of getting the calls right."
      },
      {
        "type": "p",
        "text": "Over all this time, the Premier League has made VAR errors. Sometimes really bad ones. But as a whole, the Premier League has approached VAR with a humble, open approach that is very commendable. They have used errors to learn how to use this somewhat awkward technology better, to get more calls correct and reduce breaks to game flow. After a particularly bad mix-up in 2022, a new communication protocol was adopted within a week."
      },
      {
        "type": "p",
        "text": "In 2020, VAR was being called upon on every small call and offside lines were being drawn by hand. This evolved into more weight given to the Referee’s original call, a pitch-side monitor for the official to check, and semi-automated offside calls. Referees also must now announce review outcomes to the crowd, and the review panel publishes verdicts on decisions every week."
      },
      {
        "type": "p",
        "text": "And at this point, calls to completely get rid of it would be somewhat unrealistic. Fans, and clubs, are clearly willing to make the trade-off of a slightly more interrupted game for a more accurate end result. A great success has been how none of the ten errors this season involved offsides: this is one area of officiating the game that has been largely solved."
      },
      {
        "type": "divider"
      },
      {
        "type": "p",
        "text": "The expectation when VAR was brought in was that this would completely solve referee error. Seven years later, the conclusion to draw seems to be that there will always be dubious incidents in a game of soccer, moments where it is impossible to decide a call objectively even with the luxury of slow-mo replay."
      },
      {
        "type": "quote",
        "text": "“Seven years later, the conclusion to draw seems to be that there will always be dubious incidents in a game of soccer, moments where it is impossible to decide a call objectively even with the luxury of slow-mo replay.”"
      },
      {
        "type": "p",
        "text": "Perhaps there is a final-stage of an AI-powered, borderline omniscient VAR that gets every call right and immediately at that. Before that point is reached, VAR deserves more credit than it gets. It makes for a sport that is quite more accurate, while still letting fans feel wronged and argue and downplay the successes of your friends’ teams as being based only on a corrupt, conspiratorial system. Which is half of the fun of watching the Prem in the first place."
      }
    ]
  }
};

  function buildSportsReader(id) {
    const data = SPORTS_ARTICLES[id];
    const root = el("div", "sports-site sports-site--" + data.theme);

    const bar = el("header", "sports-site__bar");
    const back = el("button", "sports-site__back", "← Fall 2026");
    back.type = "button";
    back.addEventListener("click", leaveNews);

    const mast = el("div", "sports-site__mast");
    mast.appendChild(el("span", "sports-site__mast-dot"));
    mast.appendChild(document.createTextNode(data.desk));

    const metaRight = el("span", "sports-site__meta-right", data.readTime + " · GPUB 5001");
    bar.append(back, mast, metaRight);
    root.appendChild(bar);

    const article = el("article", "sports-article");

    const hero = el("header", "sports-hero");
    hero.appendChild(el("p", "sports-hero__kicker", data.kicker));
    hero.appendChild(el("h1", "sports-hero__hed", data.headline));
    hero.appendChild(el("p", "sports-hero__dek", data.dek));

    const byline = el("div", "sports-byline");
    byline.appendChild(el("span", "sports-byline__author", "By " + data.author));
    byline.appendChild(el("span", "sports-byline__details", data.course + " · " + data.readTime));
    hero.appendChild(byline);
    article.appendChild(hero);

    const heroFig = el("figure", "sports-hero-fig");
    const heroImg = document.createElement("img");
    heroImg.src = data.hero.src;
    heroImg.alt = data.hero.alt;
    const heroCap = document.createElement("figcaption");
    heroCap.appendChild(el("span", "", data.hero.caption));
    heroCap.appendChild(el("span", "sports-fig-credit", data.hero.credit));
    heroFig.append(heroImg, heroCap);
    article.appendChild(heroFig);

    const body = el("div", "sports-body");
    let firstParaDone = false;
    data.blocks.forEach((b) => {
      if (b.type === "p") {
        const p = el("p", !firstParaDone ? "sports-lede" : "", b.text);
        firstParaDone = true;
        body.appendChild(p);
      } else if (b.type === "subhed") {
        body.appendChild(el("h2", "sports-subhed", b.text));
      } else if (b.type === "divider") {
        const d = el("div", "sports-divider", "•••");
        d.setAttribute("aria-hidden", "true");
        body.appendChild(d);
      } else if (b.type === "quote") {
        const q = el("blockquote", "sports-pullquote", b.text);
        body.appendChild(q);
      } else if (b.type === "figure") {
        const fig = el("figure", "sports-inline-fig");
        const im = document.createElement("img");
        im.src = b.src;
        im.alt = b.alt;
        im.loading = "lazy";
        const cap = document.createElement("figcaption");
        cap.appendChild(el("span", "", b.caption));
        cap.appendChild(el("span", "sports-fig-credit", b.credit));
        fig.append(im, cap);
        body.appendChild(fig);
      }
    });
    article.appendChild(body);

    const colophon = el("footer", "sports-colophon");
    colophon.appendChild(el("span", "", "GPUB 5001 · Contemporary Publishing & Critical Journalism · Fall 2026"));
    const backBottom = el("button", "sports-colophon__back", "← Back to Fall 2026");
    backBottom.type = "button";
    backBottom.addEventListener("click", leaveNews);
    colophon.appendChild(backBottom);
    article.appendChild(colophon);

    root.appendChild(article);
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
    lightbox.classList.remove("lightbox--type", "lightbox--sports");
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
    if (id === "cpcj-opinion" || id === "cpcj-var") {
      lightbox.classList.add("lightbox--type", "lightbox--sports");
      bar.hidden = true;
      stage.className = "lightbox__stage nyra-stage";
      stage.appendChild(buildSportsReader(id));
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
          const parts = item.prompt.split(" — ");
          const num = (item.caption || "").split(" · ")[0] || "";
          if (num) {
            overlay.appendChild(el("span", "prompt-overlay__kicker", "Prompt " + num));
          }
          overlay.appendChild(el("span", "prompt-overlay__title", parts[0]));
          if (parts[1]) {
            overlay.appendChild(el("span", "prompt-overlay__sub", parts[1]));
          }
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
