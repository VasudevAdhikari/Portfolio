# Moe Thiha (Vasudev Adhikari) Portfolio

This repository contains my static portfolio website. It showcases my AI and software projects, experience, leadership work, and contact details.

---

## Run locally

Serve the repository root over HTTP:

```bash
python3 -m http.server 8002
```

Then open <http://localhost:8002>. Don't open `index.html` directly with `file://`: browser security restrictions prevent the site's JavaScript modules and data fetches from working correctly.

## Deploy with GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select `redesign-portfolio` and the `/(root)` folder. The site is static and needs no build step. Its expected URL is <https://vasudevadhikari.github.io/portfolio/>.

The root `index.html`, `assets/`, `data/`, and `.nojekyll` file are the Pages deployment files. `dist/` contains the matching generated site copy.

---

## Portfolio highlights

- Responsive portfolio with animated hero and About sections.
- Six selected projects presented in a scroll-driven, three-stage showcase with image lightboxes.
- Public GitHub repository archive, backed by `data/github.json` if the GitHub API is unavailable.
- Leadership activities, embedded videos, and a personal-details section with a dynamically calculated age.
- A “Currently building” note for an upcoming retail operations platform.

Featured projects: EGILS, Burmese Text-to-Image Adaptor Distillation, Manomyr, Sar Myat Nhar, University Management System, and Pan Myo Daw.

## Technology

Built with HTML, CSS, and JavaScript ES modules. Animation and scrolling use GSAP, ScrollTrigger, and Lenis. No package installation is required to serve the published static site.

## Contact

- **Email:** [artsvasudev@gmail.com](mailto:artsvasudev@gmail.com)
- **Phone:** +959 989377380 · +959 258388001
- **GitHub:** [VasudevAdhikari](https://github.com/VasudevAdhikari)
- **YouTube:** [MM Logic Gallery](https://www.youtube.com/@mmlogicgallery)
- **Telegram:** [@vasudevMoethiha](https://t.me/vasudevMoethiha)
- **Kaggle:** [vasudevadkarts](https://www.kaggle.com/vasudevadkarts)
