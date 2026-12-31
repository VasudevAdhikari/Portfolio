const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const aboutScroll = document.querySelector("[data-about-scroll]");
const aboutStory = document.querySelector("[data-about-story]");
const aboutWords = [...document.querySelectorAll("[data-about-word]")];
const aboutPhoto = aboutStory?.querySelector(".about-tech-photo");
const aboutTitle = aboutStory?.querySelector(".about-neon-title");
let frame = 0;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function updateAbout() {
  frame = 0;
  if (!aboutScroll || !aboutStory) return;

  if (reducedMotion.matches) {
    aboutStory.style.setProperty("--about-left-shift", "0vw");
    aboutStory.style.setProperty("--about-right-shift", "0vw");
    aboutStory.style.setProperty("--about-image-shift", "0px");
    aboutStory.style.setProperty("--about-scale", "1");
    aboutStory.style.setProperty("--about-photo-final", "1");
    aboutStory.style.setProperty("--about-digital-opacity", "0");
    aboutStory.style.setProperty("--about-title-opacity", "1");
    aboutStory.style.setProperty("--about-copy-opacity", "1");
    aboutStory.style.setProperty("--about-copy-y", "0px");
    aboutWords.forEach((word) => word.classList.add("is-lit"));
    return;
  }

  const distance = Math.max(1, aboutScroll.offsetHeight - window.innerHeight);
  const progress = clamp(-aboutScroll.getBoundingClientRect().top / distance, 0, 1);
  const reveal = clamp((progress - 0.2) / 0.25, 0, 1);
  const wordProgress = clamp((progress - 0.34) / 0.54, 0, 1);
  const litCount = Math.ceil(wordProgress * aboutWords.length);
  const width = window.innerWidth;
  const photoProgress = clamp((progress - 0.2) / 0.34, 0, 1);
  const scale = 1 - 0.14 * photoProgress;
  const maxPhotoShift = Math.max(0, width / 2 - ((aboutPhoto?.offsetWidth ?? 0) * scale) / 2 - 14);
  const maxTitleShift = Math.max(0, width / 2 - (aboutTitle?.offsetWidth ?? 0) / 2 - 8);
  const imageShift = Math.min(width * 0.32 * photoProgress, maxPhotoShift);
  const titleShift = Math.min(width * 0.32 * photoProgress, maxTitleShift);

  aboutStory.style.setProperty("--about-progress", progress.toFixed(4));
  aboutStory.style.setProperty("--about-image-shift", `${(-imageShift).toFixed(2)}px`);
  aboutStory.style.setProperty("--about-photo-final", photoProgress.toFixed(3));
  aboutStory.style.setProperty("--about-digital-opacity", (1 - photoProgress).toFixed(3));
  aboutStory.style.setProperty("--about-left-shift", `${(-titleShift).toFixed(2)}px`);
  aboutStory.style.setProperty("--about-right-shift", `${titleShift.toFixed(2)}px`);
  aboutStory.style.setProperty("--about-scale", scale.toFixed(3));
  aboutStory.style.setProperty("--about-title-opacity", (1 - photoProgress).toFixed(3));
  aboutStory.style.setProperty("--about-copy-opacity", reveal.toFixed(3));
  aboutStory.style.setProperty("--about-copy-y", `${((1 - reveal) * 24).toFixed(2)}px`);
  aboutWords.forEach((word, index) => word.classList.toggle("is-lit", index < litCount));
}

function scheduleAboutUpdate() {
  if (frame) return;
  frame = window.requestAnimationFrame(updateAbout);
}

window.addEventListener("scroll", scheduleAboutUpdate, { passive: true });
window.addEventListener("resize", scheduleAboutUpdate, { passive: true });
reducedMotion.addEventListener?.("change", scheduleAboutUpdate);
updateAbout();

const revealObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("is-in");
    observer.unobserve(entry.target);
  }
}, { threshold: 0.12 });

document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
