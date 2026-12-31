const projects = [
  {
    id: "egils",
    title: "EGILS",
    tagline: "A connected learning system, built for trust.",
    userDescription: "An integrated digital-learning platform that helps educational institutions and training providers deliver curriculum-grounded AI tutoring, manage courses and certifications, protect mentor intellectual property, automate revenue sharing and resource costs, and engage learners across web and mobile—all through a modular system designed to build trust, improve operational efficiency, and create new opportunities for sustainable growth.",
    technicalDescription: "Modular FastAPI services with PostgreSQL/pgvector serve React and React Native clients. LangGraph retrieval grounds AI responses in course sources; Docker Compose, JWT/OTP, ECDSA signatures, and face/liveness checks support delivery and trust.",
    techStack: ["FastAPI", "React", "React Native", "PostgreSQL", "LangGraph", "Docker"],
    context: "Gen AI Engineer & Full-Stack · UCSY Product Show 2026 winner",
    bannerImage: "assets/work/egils1.jpg",
    bannerAlt: "EGILS award at the UCSY Product Show and Job Fair",
    liveUrl: null,
    sourceUrl: null,
    links: [
      ["EGILS-infra", "https://github.com/VasudevAdhikari/EGILS-infra"],
      ["EGILS-api", "https://github.com/VasudevAdhikari/EGILS-api"],
      ["EGILS-mobile", "https://github.com/VasudevAdhikari/EGILS-mobile"],
      ["EGILS-web", "https://github.com/VasudevAdhikari/EGILS-web"],
      ["EGILS-ai", "https://github.com/VasudevAdhikari/EGILS-ai"],
      ["EGILS-mock-bank", "https://github.com/VasudevAdhikari/EGILS-mock-bank"],
    ],
  },
  {
    id: "burmese-adapter",
    title: "Text-to-Image Adaptor Distillation",
    tagline: "Native Burmese prompts for image generation.",
    userDescription: "Burmese speakers can describe an image in their own language instead of translating prompts first.",
    technicalDescription: "A 20.75M-parameter LaBSE-to-CLIP adapter maps Burmese text embeddings into frozen Stable Diffusion 1.5, using a compact cross-modal bridge rather than retraining the full generator.",
    techStack: ["PyTorch", "LaBSE", "CLIP", "Stable Diffusion 1.5", "Hugging Face"],
    context: "Machine learning · 20.75M-parameter adapter",
    bannerImage: "assets/work/real-distillation-architecture.jpg",
    bannerAlt: "Architecture diagram for the Burmese text-to-image adapter",
    liveUrl: null,
    sourceUrl: null,
    links: [
      ["Workflow architecture PDF", "assets/work/SystemArchitectureAndWorkflow.pdf"],
      ["Proposed solution PDF", "assets/work/ProposedSolution.pdf"],
    ],
  },
  {
    id: "manomyr",
    title: "Manomyr",
    tagline: "Multimodal signals for depression-risk assessment.",
    userDescription: "The system brings speech, written language, and facial-expression signals together to support depression-risk assessment.",
    technicalDescription: "An LSTM-based multimodal research pipeline analyzes feature streams from text, speech, and facial-expression inputs.",
    techStack: ["Multimodal AI", "Speech", "NLP", "Computer Vision", "LSTM"],
    context: "Depression detection · Research system",
    bannerImage: "assets/work/manomyr.svg",
    bannerAlt: "Abstract multimodal Manomyr project visualization",
    liveUrl: null,
    sourceUrl: null,
    links: [],
  },
  {
    id: "sar-myat-nhar",
    title: "Sar Myat Nhar",
    tagline: "A digital library for readers and authors.",
    userDescription: "Readers discover books, authors publish their work, and administrators keep the shared digital library organized.",
    technicalDescription: "An Android product structures the library around distinct reader, author, and administrator roles and their publishing workflows.",
    techStack: ["Android", "Digital library", "Reader–author workflows"],
    context: "Sar Myat Nhar · The Sarpay Sphere",
    bannerImage: "assets/work/sar-myat-nhar.svg",
    bannerAlt: "Sar Myat Nhar digital library interface concept",
    liveUrl: null,
    sourceUrl: "https://github.com/VasudevAdhikari/SarMyatNhar-TheSarPaySphere",
    links: [],
  },
  {
    id: "university-management",
    title: "University Management System",
    tagline: "University operations, in one place.",
    userDescription: "Students and instructors access courses, results, assignments, and enrollment while administrators coordinate university operations.",
    technicalDescription: "A Django web application with JavaScript, HTML, and CSS centralizes role-based administration, course workflows, and shared academic records.",
    techStack: ["Django", "JavaScript", "Python", "HTML", "CSS"],
    context: "First Runner-Up · UCSY Product Show & Job Fair 2025",
    bannerImage: "assets/work/ums1.jpg",
    bannerAlt: "University Management System presentation at UCSY",
    liveUrl: null,
    sourceUrl: "https://github.com/VasudevAdhikari/ums",
    links: [],
  },
  {
    id: "pan-myo-daw",
    title: "Pan Myo Daw",
    tagline: "A digital storefront for a yogurt business.",
    userDescription: "Customers browse yogurt products and place orders while staff and administrators manage the catalog and day-to-day operations.",
    technicalDescription: "A Java-based web application separates customer ordering from employee and administrator product-management workflows.",
    techStack: ["Java", "HTML", "CSS", "E-commerce"],
    context: "Panmyodaw Yogurt",
    bannerImage: "assets/work/panmyodaw.svg",
    bannerAlt: "Pan Myo Daw yogurt storefront and order flow",
    liveUrl: null,
    sourceUrl: "https://github.com/VasudevAdhikari/panmyodaw",
    links: [],
  },
];

const visuals = [
  `<svg viewBox="0 0 180 100"><path class="v-line" d="M35 50 83 26l55 24-55 25zM35 50v25l48 16V75m55-25v25L83 91" /><path class="v-line v-line--soft" d="m83 26 1 49" /><circle class="v-node v-node--a" cx="35" cy="50" r="5" /><circle class="v-node v-node--b" cx="83" cy="26" r="5" /><circle class="v-node v-node--c" cx="138" cy="50" r="5" /><circle class="v-node v-node--d" cx="83" cy="75" r="5" /></svg>`,
  `<svg viewBox="0 0 180 100"><path class="v-line" d="M38 50h104M70 42l8 8-8 8m32-16 8 8-8 8" /><rect class="v-box" x="18" y="34" width="38" height="32" rx="8" /><rect class="v-box v-box--active" x="71" y="34" width="38" height="32" rx="8" /><rect class="v-box" x="124" y="34" width="38" height="32" rx="8" /><circle class="v-node" cx="37" cy="50" r="3" /><circle class="v-node" cx="90" cy="50" r="3" /><circle class="v-node" cx="143" cy="50" r="3" /></svg>`,
  `<svg viewBox="0 0 180 100"><rect class="v-frame" x="29" y="15" width="122" height="70" rx="7" /><path class="v-line" d="M45 31h90M45 43h38M45 58h25m12 0h20m10 0h18M45 72h70" /><circle class="v-node" cx="133" cy="72" r="4" /></svg>`,
  `<svg viewBox="0 0 180 100"><rect class="v-frame" x="30" y="17" width="120" height="66" rx="8" /><path class="v-line" d="M30 33h120" /><circle class="v-dot" cx="40" cy="25" r="2" /><circle class="v-dot" cx="48" cy="25" r="2" /><rect class="v-box" x="43" y="43" width="34" height="26" rx="4" /><rect class="v-box v-box--active" x="86" y="43" width="51" height="8" rx="3" /><rect class="v-box" x="86" y="57" width="42" height="5" rx="2" /><rect class="v-box" x="86" y="66" width="33" height="5" rx="2" /></svg>`,
  `<svg viewBox="0 0 180 100"><path class="v-line" d="M90 23 132 48 112 77 68 77 48 48z" /><path class="v-line v-line--soft" d="M90 23v27m42-2-26 29m6-29H68m-20 0 26 29m16-2V50" /><circle class="v-node v-node--a" cx="90" cy="23" r="6" /><circle class="v-node v-node--b" cx="132" cy="48" r="5" /><circle class="v-node v-node--c" cx="112" cy="77" r="5" /><circle class="v-node v-node--d" cx="68" cy="77" r="5" /><circle class="v-node v-node--e" cx="48" cy="48" r="5" /></svg>`,
];

function initInterestPreviews() {
  document.querySelectorAll(".interest-item").forEach((item, index) => {
    item.tabIndex = 0;
    const preview = document.createElement("div");
    preview.className = "interest-preview";
    preview.setAttribute("aria-hidden", "true");
    preview.innerHTML = `<span class="interest-preview__label">FIELD NOTE · ${String(index + 1).padStart(2, "0")}</span>${visuals[index % visuals.length]}`;
    item.querySelector("h3")?.after(preview);

    const activate = () => item.classList.add("is-preview-active");
    const deactivate = () => {
      if (!item.matches(":focus-within")) item.classList.remove("is-preview-active");
    };
    item.addEventListener("pointerenter", activate);
    item.addEventListener("pointerleave", deactivate);
    item.addEventListener("focusin", activate);
    item.addEventListener("focusout", (event) => {
      if (!item.contains(event.relatedTarget)) item.classList.remove("is-preview-active");
    });
    item.addEventListener("click", activate);
  });
}

function initSelectedProjects() {
  const work = document.querySelector("#work");
  const wrap = work?.querySelector(":scope > .wrap");
  const oldProjects = wrap?.querySelector("[data-projects]");
  if (!work || !wrap || !oldProjects) return;

  const showcase = document.createElement("section");
  showcase.className = "selected-journey";
  showcase.id = "selected-projects";
  showcase.setAttribute("aria-label", "Selected projects");
  showcase.innerHTML = `
    <div class="sj__scroll-track" data-sj-track>
    <div class="sj__pin" data-sj-pin data-stage="ribbon">
      <div class="sj__stars" aria-hidden="true"></div>
      <div class="sj__watermark" aria-hidden="true"><span>ACCOMPLISHED</span><span>PROJECTS</span></div>
      <div class="sj__status"><i aria-hidden="true"></i><span data-sj-status>SELECTED WORK&nbsp; 01 / 06</span></div>
      <header class="sj__head">
        <div><p class="sj__eyebrow">Selected projects</p><h2>Stuff I've built.</h2></div>
        <p>Models, platforms, and products shaped around real people and real workflows.</p>
      </header>
      <div class="sj__stage">
        <div class="sj__ribbon-stage" data-sj-ribbon>
          <div class="sj__ribbon" data-sj-ribbon-cards aria-label="Drag to browse selected projects"></div>
          <div class="sj__ribbon-meta" data-sj-ribbon-meta></div>
          <span class="sj__drag-cue" aria-hidden="true">Drag</span>
        </div>
        <div class="sj__ring-stage" data-sj-ring>
          <div class="sj__ring-cards" data-sj-ring-cards></div>
          <div class="sj__ring-center">
            <svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="sj-ring-path" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs><text><textPath href="#sj-ring-path">SELECTED WORK · BUILT TO SHIP · </textPath></text></svg>
            <strong>Accomplished<br />'26</strong>
          </div>
        </div>
        <div class="sj__detail-stage" data-sj-detail>
          <article class="sj__story">
            <p class="sj__counter" data-sj-counter>01 / 06</p>
            <h3 data-sj-title></h3>
            <p class="sj__tagline" data-sj-tagline></p>
            <p class="sj__description sj__description--user" data-label="FROM THE USER'S SIDE" data-sj-user-description></p>
            <p class="sj__description sj__description--technical" data-label="FROM THE BUILD SIDE" data-sj-technical-description></p>
          </article>
          <div class="sj__reel-wrap">
            <div class="sj__reel" data-sj-reel aria-label="Drag vertically to browse project previews"></div>
            <span class="sj__drag-cue" aria-hidden="true">Drag</span>
          </div>
          <aside class="sj__meta">
            <ol class="sj__index" data-sj-index aria-label="Choose a project"></ol>
            <div class="sj__meta-copy" data-sj-meta></div>
          </aside>
        </div>
      </div>
      <p class="sj__hint" data-sj-hint>DRAG THE RIBBON, OR KEEP SCROLLING</p>
    </div>
    </div>
    <aside class="sj__coming" aria-label="Currently building"><span>NOW BUILDING</span><p>A widespan retail operations platform to make day-to-day business easier. <b>Coming soon.</b></p></aside>
  `;

  wrap.insertBefore(showcase, oldProjects);
  wrap.querySelector(":scope > .section-head")?.setAttribute("hidden", "");
  oldProjects.setAttribute("hidden", "");
  document.querySelector("#egils-case")?.setAttribute("hidden", "");

  const pin = showcase.querySelector("[data-sj-pin]");
  const track = showcase.querySelector("[data-sj-track]");
  const ribbon = showcase.querySelector("[data-sj-ribbon-cards]");
  const ring = showcase.querySelector("[data-sj-ring-cards]");
  const reel = showcase.querySelector("[data-sj-reel]");
  const indexList = showcase.querySelector("[data-sj-index]");
  const ribbonStage = showcase.querySelector(".sj__ribbon-stage");
  const ringStage = showcase.querySelector(".sj__ring-stage");
  const detailStage = showcase.querySelector(".sj__detail-stage");
  const total = projects.length;
  const timelineScrollVh = 1888;
  const ribbonEnd = 272 / timelineScrollVh;
  const burstEnd = 528 / timelineScrollVh;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileLayout = window.matchMedia("(max-width: 760px)");
  let activeIndex = 0;
  let hasActiveProject = false;
  let suppressClick = false;
  let currentStage = "";
  let previousFocus = null;
  const lightbox = document.createElement("dialog");
  lightbox.className = "sj-lightbox";
  lightbox.setAttribute("aria-label", "Project image preview");
  lightbox.innerHTML = `<button class="sj-lightbox__close" type="button" aria-label="Close image preview"><span aria-hidden="true">×</span></button><img class="sj-lightbox__image" alt="" />`;
  document.body.append(lightbox);
  const lightboxImage = lightbox.querySelector(".sj-lightbox__image");
  const lightboxClose = lightbox.querySelector(".sj-lightbox__close");

  function closeLightbox() {
    if (lightbox.open) lightbox.close();
  }

  lightbox.addEventListener("click", (event) => {
    if (!lightboxImage.contains(event.target)) closeLightbox();
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("close", () => {
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  });

  function openImagePreview(source, alt, title, focusTarget) {
    previousFocus = focusTarget;
    lightboxImage.src = source;
    lightboxImage.alt = alt;
    lightbox.setAttribute("aria-label", `${title} image preview`);
    if (!lightbox.open) lightbox.showModal();
    lightboxClose.focus();
  }

  document.querySelectorAll('.leadership-gallery img[src$="fitp1.JPG"]').forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", "Open full-size FITP competition image");
    image.addEventListener("click", () => {
      openImagePreview(image.src, image.alt, "FITP competition", image);
    });
    image.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openImagePreview(image.src, image.alt, "FITP competition", image);
    });
  });

  function setStage(stage) {
    if (currentStage === stage) return;
    currentStage = stage;
    pin.dataset.stage = stage;
    const mobile = mobileLayout.matches;
    [
      [ribbonStage, mobile || stage === "ribbon"],
      [ringStage, !mobile && stage === "burst"],
      [detailStage, mobile || stage === "detail"],
    ].forEach(([element, visible]) => {
      element.inert = !visible;
      element.setAttribute("aria-hidden", String(!visible));
    });
  }
  let frame = 0;
  let drag = null;

  function makeCard(project, index, mode) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `sj-card sj-card--${mode}`;
    card.dataset.index = String(index);
    card.setAttribute("aria-label", `Open image preview: ${project.title}`);
    const image = document.createElement("img");
    image.src = project.bannerImage;
    image.alt = project.bannerAlt;
    image.loading = "lazy";
    image.decoding = "async";
    image.draggable = false;
    const label = document.createElement("span");
    label.className = "sj-card__label";
    label.textContent = `${String(index + 1).padStart(2, "0")} / 06`;
    card.append(image, label);
    card.addEventListener("click", () => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      setActive(index);
      openImagePreview(project.bannerImage, project.bannerAlt, project.title, card);
    });
    return card;
  }

  projects.forEach((project, index) => {
    ribbon.append(makeCard(project, index, "ribbon"));
    ring.append(makeCard(project, index, "ring"));
    reel.append(makeCard(project, index, "reel"));

    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span class="sj__index-number">${String(index + 1).padStart(2, "0")}</span><span>${project.title}</span>`;
    button.addEventListener("click", () => {
      setActive(index);
      if (!mobileLayout.matches) jumpToProgress(detailProgress(index));
    });
    item.append(button);
    indexList.append(item);
  });

  function setActive(index) {
    const nextIndex = Math.max(0, Math.min(total - 1, index));
    if (hasActiveProject && nextIndex === activeIndex) return;
    activeIndex = nextIndex;
    hasActiveProject = true;
    const project = projects[activeIndex];
    const counter = `${String(activeIndex + 1).padStart(2, "0")} / 06`;
    const story = showcase.querySelector(".sj__story");
    story.classList.add("is-updating");
    requestAnimationFrame(() => requestAnimationFrame(() => story.classList.remove("is-updating")));
    showcase.querySelector("[data-sj-status]").textContent = `SELECTED WORK  ${counter}`;
    showcase.querySelector("[data-sj-counter]").textContent = counter;
    showcase.querySelector("[data-sj-title]").textContent = project.title;
    showcase.querySelector("[data-sj-tagline]").textContent = project.tagline;
    showcase.querySelector("[data-sj-user-description]").textContent = project.userDescription;
    showcase.querySelector("[data-sj-technical-description]").textContent = project.technicalDescription;
    showcase.querySelector("[data-sj-ribbon-meta]").innerHTML = `<span>${counter}</span><strong>${project.title}</strong><p>${project.tagline}</p>`;
    showcase.querySelectorAll(".sj__index button").forEach((button, index) => {
      button.classList.toggle("is-active", index === activeIndex);
      button.setAttribute("aria-current", index === activeIndex ? "true" : "false");
    });

    const meta = showcase.querySelector("[data-sj-meta]");
    meta.replaceChildren();
    const stack = document.createElement("p");
    stack.className = "sj__stack";
    stack.textContent = project.techStack.join(" / ");
    const context = document.createElement("p");
    context.className = "sj__context";
    context.textContent = project.context;
    const links = document.createElement("div");
    links.className = "sj__links";
    if (project.liveUrl) addLink(links, project.liveUrl, "Live demo ↗");
    if (project.sourceUrl) addLink(links, project.sourceUrl, "Source ↗");
    project.links.forEach(([label, url]) => addLink(links, url, `${label} ↗`));
    meta.append(stack, context, links);
    updateCards();
  }

  function addLink(parent, url, label) {
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    if (/^https?:/i.test(url)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    parent.append(link);
  }

  function updateCards(progress = currentProgress()) {
    const stage = pin.dataset.stage;
    showcase.querySelectorAll(".sj-card--ribbon").forEach((card, index) => {
      const offset = index - activeIndex;
      const width = Math.min(window.innerWidth * 0.53, 680);
      card.style.transform = `translate3d(calc(-50% + ${offset * width * 0.64}px), ${Math.abs(offset) * 15}px, 0) rotateY(${offset * -11}deg) scale(${Math.max(0.72, 1 - Math.abs(offset) * 0.085)})`;
      card.style.opacity = String(Math.max(0.18, 1 - Math.abs(offset) * 0.27));
      card.style.zIndex = String(total - Math.abs(offset));
      card.classList.toggle("is-active", index === activeIndex);
    });
    const ringProgress = Math.max(0, Math.min(1, (progress - ribbonEnd) / (burstEnd - ribbonEnd)));
    showcase.querySelectorAll(".sj-card--ring").forEach((card, index) => {
      const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
      const radius = Math.min(window.innerWidth * 0.29, 330) * ringProgress;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotate(${angle + Math.PI / 2}rad) scale(${0.68 + ringProgress * 0.32})`;
      card.style.opacity = String(0.26 + ringProgress * 0.74);
      card.classList.toggle("is-active", index === activeIndex);
    });
    showcase.querySelectorAll(".sj-card--reel").forEach((card, index) => {
      const offset = index - activeIndex;
      card.style.transform = `translate3d(-50%, calc(-50% + ${offset * 75}px), 0) rotateX(${offset * -8}deg) scale(${Math.max(0.72, 1 - Math.abs(offset) * 0.08)})`;
      card.style.opacity = String(Math.max(0.12, 1 - Math.abs(offset) * 0.34));
      card.style.zIndex = String(total - Math.abs(offset));
      card.classList.toggle("is-active", index === activeIndex);
    });
  }

  function currentProgress() {
    const range = Math.max(1, track.offsetHeight - window.innerHeight);
    const top = track.getBoundingClientRect().top;
    return Math.max(0, Math.min(1, -top / range));
  }

  function ribbonProgress(index) {
    const stageProgress = 0.025 / 0.34 + (index / (total - 1)) * (0.29 / 0.34);
    return ribbonEnd * stageProgress;
  }

  function detailProgress(index) {
    const stageProgress = 0.02 / 0.34 + (index / (total - 1)) * (0.29 / 0.34);
    return burstEnd + (1 - burstEnd) * stageProgress;
  }

  function jumpToProgress(progress) {
    if (mobileLayout.matches) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const range = Math.max(1, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + range * progress, behavior: reducedMotion.matches ? "auto" : "smooth" });
  }

  function updateScroll() {
    frame = 0;
    if (mobileLayout.matches) {
      setStage("detail");
      const cards = [...ribbon.querySelectorAll(".sj-card--ribbon")];
      const center = ribbon.scrollLeft + ribbon.clientWidth / 2;
      const index = cards.reduce((best, card, candidate) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        return Math.abs(cardCenter - center) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - center) ? candidate : best;
      }, 0);
      setActive(index);
      showcase.querySelector("[data-sj-hint]").textContent = "SWIPE THE PROJECTS, THEN EXPLORE THE DETAILS";
      return;
    }
    const progress = currentProgress();
    const stage = progress < ribbonEnd ? "ribbon" : progress < burstEnd ? "burst" : "detail";
    setStage(stage);
    const stageProgress = stage === "ribbon"
      ? progress / ribbonEnd
      : stage === "burst"
        ? (progress - ribbonEnd) / (burstEnd - ribbonEnd)
        : (progress - burstEnd) / (1 - burstEnd);
    setActive(Math.round(Math.max(0, Math.min(1, stageProgress)) * (total - 1)));
    showcase.querySelector("[data-sj-hint]").textContent = stage === "ribbon"
      ? "DRAG THE RIBBON, OR KEEP SCROLLING"
      : stage === "burst"
        ? "KEEP SCROLLING"
        : "SCROLL OR DRAG THE REEL";
    updateCards(progress);
  }

  function scheduleScroll() {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  }

  function initDrag(element, axis, stepSize, targetProgress) {
    element.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (mobileLayout.matches && axis === "x" && event.pointerType !== "mouse") return;
      drag = { start: axis === "x" ? event.clientX : event.clientY, index: activeIndex, axis, stepSize, targetProgress, pointerId: event.pointerId, element, didMove: false };
    });
    window.addEventListener("pointermove", (event) => {
      if (!drag || drag.axis !== axis || drag.pointerId !== event.pointerId) return;
      const current = axis === "x" ? event.clientX : event.clientY;
      const delta = current - drag.start;
      if (Math.abs(delta) > 8) {
        drag.didMove = true;
        drag.element.classList.add("is-dragging");
      }
      setActive(drag.index + Math.round((axis === "x" ? -delta : -delta) / stepSize));
    });
    const end = (event) => {
      if (!drag || drag.axis !== axis || drag.pointerId !== event.pointerId) return;
      const index = activeIndex;
      const didMove = drag.didMove;
      drag.element.classList.remove("is-dragging");
      drag = null;
      if (didMove) {
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 300);
      }
      if (didMove) jumpToProgress(targetProgress(index));
    };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  }

  initDrag(showcase.querySelector("[data-sj-ribbon]"), "x", 260, ribbonProgress);
  initDrag(reel, "y", 360, detailProgress);
  ribbon.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll, { passive: true });
  setActive(0);
  updateScroll();
}

initInterestPreviews();
initSelectedProjects();
