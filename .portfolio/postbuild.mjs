#!/usr/bin/env node

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((out, value, index, all) => {
    if (value.startsWith("--")) out.push([value.slice(2), all[index + 1]]);
    return out;
  }, []),
);
if (!args.site || !args.config) {
  throw new Error("Usage: node .portfolio/postbuild.mjs --site dist --config .portfolio/portfolio.json");
}

const root = process.cwd();
const site = resolve(root, args.site);
const config = JSON.parse(readFileSync(resolve(root, args.config), "utf8"));
const htmlPath = resolve(site, "index.html");
let html = readFileSync(htmlPath, "utf8");

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
})[char]);
const externalLink = (url, label, className = "") => {
  const isExternal = /^https?:\/\//i.test(url);
  return `<a${className ? ` class="${escape(className)}"` : ""} href="${escape(url)}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escape(label)}</a>`;
};
const lines = (items) => items.map((item) => `<li data-reveal>${escape(item)}</li>`).join("");
const paragraphs = (items) => items.map((item) => `<p data-reveal>${escape(item)}</p>`).join("");
const revealLinks = (items) => items.map((item) => externalLink(item.url, item.label, "arrow-link arrow-link--accent")).join("");
const wordSpans = (text) => text.trim().split(/\s+/).map((word, index) =>
  `<span class="about-word" data-about-word="${index}">${escape(word)}</span>`,
).join(" ");

function renderAbout() {
  const photo = config.person.photos.about;
  const copy = config.about.paragraphs;
  const words = config.about.statement.trim().split(/\s+/).length;
  return `
    <section class="section about" id="about" data-scene="terrain" aria-label="About me">
      <div class="about-scroll" data-about-scroll>
        <div class="about-story" data-about-story>
          <div class="about-stage" aria-hidden="true">
            <div class="about-tech-photo"><img src="${escape(photo)}" alt="" decoding="async" /></div>
            <div class="about-neon-title"><span class="about-neon-title__left">ABOUT</span><span class="about-neon-title__right">ME</span></div>
          </div>
          <div class="about-copy-stage">
            <p class="label">About</p>
            <p class="about-statement" data-about-count="${words}">${wordSpans(config.about.statement)}</p>
            <div class="about_copy">${paragraphs(copy)}<p class="about__sign" data-reveal>${escape(config.about.sign)}</p></div>
          </div>
          <span class="about-scroll-cue" aria-hidden="true">SCROLL TO EXPLORE <i></i></span>
        </div>
      </div>
      <div class="wrap about-details">
        <section class="profile-block" id="languages" aria-labelledby="languages-title">
          <header class="section-head">
            <p class="label">Languages</p>
            <h2 class="h2" id="languages-title" data-reveal>Four languages, every day.</h2>
          </header>
          <div class="language-grid">
            ${config.languagesProficiency.map((language) => `
              <article class="language-card" data-reveal>
                <div class="language-card__head"><h3>${escape(language.name)}</h3><span>${escape(language.level)}</span></div>
                <div class="language-meter" role="img" aria-label="${escape(language.name)}: ${escape(language.level)}">
                  <span class="language-meter__fill" style="--level:${Number(language.progress)}"></span>
                </div>
              </article>`).join("")}
          </div>
        </section>
        <section class="profile-block education-block" id="education" aria-labelledby="education-title">
          <header class="section-head">
            <p class="label">Education</p>
            <h2 class="h2" id="education-title" data-reveal>Learning, by design.</h2>
          </header>
          <div class="education-list">
            ${config.education.map((item, index) => `
              <article class="education-item" data-reveal>
                <span class="education-item__index">0${index + 1}</span>
                <div><p class="education-item__date">${escape(item.date)}</p><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p></div>
              </article>`).join("")}
          </div>
        </section>
      </div>
    </section>`;
}

function renderInterests() {
  return `
    <section class="section build interest-section" id="interests" data-scene="terrain" aria-labelledby="interests-title">
      <div class="wrap">
        <header class="section-head">
          <p class="label">Interests</p>
          <h2 id="interests-title" class="h2" data-reveal>Five Things That Excite Me.</h2>
          <p class="section-head__aside" data-reveal>Five things I keep coming back to, from model weights to working products.</p>
        </header>
        <div class="interest-list">
          ${config.interests.map((item) => `
            <article class="interest-item" data-reveal>
              <span class="interest-item__index">${escape(item.index)}</span>
              <h3>${escape(item.title)}</h3>
              <p>${escape(item.description)}</p>
              <span class="interest-item__mark" aria-hidden="true">↗</span>
            </article>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderCaseStudy() {
  const study = config.egilsCaseStudy;
  const firstProject = config.work.projects[0];
  return `
    <section class="egils-case" id="egils-case" aria-labelledby="egils-title">
      <header class="egils-case__head">
        <div><p class="label">Featured case study · September 2026</p><h3 id="egils-title">EGILS</h3><p class="egils-case__subtitle">${escape(study.subtitle)}</p></div>
        <p class="egils-case__role">Gen AI Engineer<br />&amp; Full-Stack</p>
      </header>
      <p class="egils-case__summary" data-reveal>${escape(study.summary)}</p>
      <div class="memory-gallery egils-gallery" aria-label="EGILS award and team photos">
        ${firstProject.media.map((image, index) => `
          <figure class="memory-frame" data-reveal style="--frame-index:${index}">
            <img src="${escape(image.src.replace(/^work\//, "assets/work/"))}" alt="${escape(image.alt)}" loading="lazy" decoding="async" />
            <figcaption>${escape(image.label)}</figcaption>
          </figure>`).join("")}
      </div>
      <section class="case-subsection" aria-labelledby="egils-repos">
        <h4 id="egils-repos">Six connected repositories</h4>
        <div class="repo-cards">${study.repositories.map((repo) => `
          ${externalLink(repo.url, `${repo.name} — ${repo.description}`, "repo-card")}
        `).join("")}</div>
      </section>
      <section class="case-subsection" aria-labelledby="egils-architecture">
        <h4 id="egils-architecture">Architecture &amp; capabilities</h4>
        <div class="capability-grid">${study.capabilities.map((item, index) => `
          <article class="capability-card" data-reveal><span>0${index + 1}</span><p>${escape(item)}</p></article>`).join("")}</div>
      </section>
      <section class="case-subsection" aria-labelledby="egils-ai">
        <h4 id="egils-ai">Grounded AI workflow</h4>
        <ol class="pipeline-list">${lines(study.aiFeatures)}</ol>
      </section>
      <div class="case-columns">
        <section class="case-subsection" aria-labelledby="egils-keywords">
          <h4 id="egils-keywords">Technical keywords</h4>
          <ul class="chip-list">${study.recruiterKeywords.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
        </section>
        <section class="case-subsection" aria-labelledby="egils-outcomes">
          <h4 id="egils-outcomes">What it is built to enable</h4>
          <ul class="chip-list chip-list--quiet">${study.designGoals.map((item) => `<li>${escape(item)}</li>`).join("")}${study.outcomes.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
        </section>
      </div>
    </section>`;
}

function renderProjectIndex() {
  return `
    <section class="project-index" aria-labelledby="project-index-title">
      <header class="project-index__head"><p class="label">More work</p><h3 id="project-index-title">Project notes</h3></header>
      <div class="project-index__table-wrap">
        <table class="project-index__table">
          <thead><tr><th>Project</th><th>When</th><th>What it does</th><th>Link</th></tr></thead>
          <tbody>${config.projectIndex.map((item) => `
            <tr>
              <th scope="row">${escape(item.title)}</th>
              <td data-label="When">${escape(item.date)}</td>
              <td data-label="What it does">${escape(item.description)}</td>
              <td data-label="Link">${item.repo ? externalLink(item.repo, "Repository") : '<span class="no-repo">No public repository</span>'}</td>
            </tr>`).join("")}</tbody>
        </table>
      </div>
    </section>`;
}

function renderLeadership() {
  return `
    <section class="section leadership-section" id="leadership" data-scene="deep" aria-labelledby="leadership-title">
      <div class="wrap">
        <header class="section-head">
          <p class="label">Leadership &amp; Activities</p>
          <h2 class="h2" id="leadership-title" data-reveal>Building with people, sharing what I learn.</h2>
          <p class="section-head__aside" data-reveal>Competitions, teaching, storytelling, and service beyond the screen.</p>
        </header>
        <div class="leadership-list">
          ${config.leadership.map((item, index) => `
            <article class="leadership-item" data-reveal>
              <div class="leadership-item__meta"><span>0${index + 1}</span><time>${escape(item.date)}</time></div>
              <div class="leadership-item__content">
                <h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>
                ${item.images?.length ? `<div class="memory-gallery leadership-gallery${item.images.length === 1 ? " leadership-gallery--single" : ""}">${item.images.map((image, imageIndex) => `
                  <figure class="memory-frame" data-reveal style="--frame-index:${imageIndex}"><img src="${escape(image.src.replace(/^work\//, "assets/work/"))}" alt="${escape(image.alt)}" loading="lazy" decoding="async" /><figcaption>Competition memory</figcaption></figure>`).join("")}</div>` : ""}
                ${item.links?.length ? `<div class="activity-links">${revealLinks(item.links)}</div>` : ""}
              </div>
            </article>`).join("")}
        </div>
      </div>
    </section>`;
}

const replacements = [
  [/<!-- About -->[\s\S]*?<!-- What I build -->/, `${renderAbout()}\n\n      <!-- What I build -->`],
  [/<!-- What I build -->[\s\S]*?<!-- Work -->/, `${renderInterests()}\n\n      <!-- Work -->`],
];
for (const [pattern, content] of replacements) {
  if (!pattern.test(html)) throw new Error(`Could not locate build marker ${pattern}`);
  html = html.replace(pattern, content);
}

const archiveMarker = '          <div class="archive" data-archive>';
if (!html.includes(archiveMarker)) throw new Error("Could not locate the repository archive insertion point");
html = html.replace(archiveMarker, `${renderCaseStudy()}\n${renderProjectIndex()}\n${archiveMarker}`);

const contactMarker = '      <section class="section contact"';
if (!html.includes(contactMarker)) throw new Error("Could not locate the contact section insertion point");
html = html.replace(contactMarker, `${renderLeadership()}\n\n${contactMarker}`);

html = html
  .replace('<span class="preloader__word">Vasudev</span>', '<span class="preloader__word">Vasudev Adhikari</span>')
  .replace('aria-label="Vasudev, back to top"><span aria-hidden="true">&copy;</span> Vasudev', 'aria-label="Moe Thiha, back to top"><span aria-hidden="true">&copy;</span> Moe Thiha')
  .replace(/<h1 class="hero__name">[\s\S]*?<\/h1>/, `<h1 class="hero__name" aria-label="Moe Thiha (Vasudev Adhikari)">
              <span class="hero__line" aria-hidden="true"><span class="hero__word" data-name>Moe Thiha</span></span>
              <span class="hero__line" aria-hidden="true"><span class="hero__word" data-name>(Vasudev Adhikari)</span></span>
              <span class="sr-only">Moe Thiha (Vasudev Adhikari)</span>
            </h1>`)
  .replaceAll('<span class="marquee__word">Vasudev</span>', '<span class="marquee__word">Vasudev Adhikari</span>')
  .replaceAll('<span class="marquee__word marquee__word--ghost">Vasudev</span>', '<span class="marquee__word marquee__word--ghost">Vasudev Adhikari</span>')
  .replace('>ID · Vasudev</span>', '>ID · Vasudev Adhikari</span>')
  .replace('<a href="#work" data-nav="work">', '<a href="#interests" data-nav="interests">')
  .replace('<span data-roll>Work</span>', '<span data-roll>Interests</span>')
  .replace('<a href="#stack" data-nav="stack">', '<a href="#work" data-nav="work"><span data-roll>Work</span></a>\n        <a href="#stack" data-nav="stack">')
  .replace('<a href="#contact" data-nav="contact">', '<a href="#leadership" data-nav="leadership"><span data-roll>Leadership</span></a>\n        <a href="#contact" data-nav="contact">')
  .replace('<a href="#stack" data-nav="stack">', '<a href="#stack" data-nav="stack">')
  .replace('<a href="#work"><span>02</span>Work</a>', '<a href="#interests"><span>02</span>Interests</a>')
  .replace('<a href="#stack"><span>03</span>Stack</a>', '<a href="#work"><span>03</span>Work</a>\n        <a href="#leadership"><span>04</span>Leadership</a>\n        <a href="#stack"><span>05</span>Stack</a>')
  .replace('<a href="#contact"><span>04</span>Contact</a>', '<a href="#contact"><span>06</span>Contact</a>');

const firstProjectTitle = config.work.projects[0].name;
const caseCard = html.indexOf('<article class="project"');
if (caseCard < 0 || !html.includes(escape(firstProjectTitle))) {
  throw new Error("The generated project list is missing its first featured project");
}
const ums = config.work.projects.find((project) => project.keywords?.length);
if (ums) {
  const description = `<p class="project__desc">${escape(ums.description)}</p>`;
  if (!html.includes(description)) throw new Error("Could not locate the University Management System description");
  html = html.replace(description, `${description}\n                  <ul class="project-keywords" aria-label="University Management System features">${ums.keywords.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`);
}

const customCssSource = resolve(root, ".portfolio/custom.css");
const customJsSource = resolve(root, ".portfolio/custom.js");
const customCssPath = resolve(site, "assets/css/custom.css");
const customJsPath = resolve(site, "assets/js/custom.js");
mkdirSync(dirname(customCssPath), { recursive: true });
mkdirSync(dirname(customJsPath), { recursive: true });
copyFileSync(customCssSource, customCssPath);
copyFileSync(customJsSource, customJsPath);

const pdfDir = resolve(site, "assets/work");
mkdirSync(pdfDir, { recursive: true });
for (const file of ["SystemArchitectureAndWorkflow.pdf", "ProposedSolution.pdf", "fitp1.JPG"]) {
  copyFileSync(resolve(root, ".portfolio/work", file), resolve(pdfDir, file));
}

const snapshot = JSON.parse(readFileSync(resolve(root, ".portfolio/public-repositories.json"), "utf8"));
mkdirSync(resolve(site, "data"), { recursive: true });
writeFileSync(resolve(site, "data/github.json"), `${JSON.stringify(snapshot, null, 2)}\n`);

html = html.replace("</head>", '    <link rel="stylesheet" href="assets/css/custom.css" />\n  </head>');
html = html.replace("</body>", '    <script type="module" src="assets/js/custom.js"></script>\n  </body>');
writeFileSync(htmlPath, html);
console.log("Applied local portfolio sections, motion layer, documents, and curated public-repository snapshot.");
