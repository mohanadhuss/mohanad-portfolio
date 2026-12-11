# Mohanad Hussein — Portfolio

Personal portfolio for a junior front-end developer / AI automation profile, built with **plain HTML, CSS and JavaScript** — no frameworks, no build step.

Live: https://mohanadhuss.github.io/mohanad-portfolio/

## Structure

```
mohanad-portfolio/
├── index.html      # Structure & content (EN default)
├── styles.css      # Design, responsive layout, RTL support
├── script.js       # EN/AR toggle, nav, scroll-spy, lightbox, reveal, copy email
├── cv/
│   └── general.html  # Printable source of the general CV
├── assets/         # CV PDF, screenshots, icons, profile photo, OG image
└── README.md
```

## Run locally

Open `index.html` in a browser — no server required. A local static server also works:

```bash
python -m http.server 8000
```

## Content model

- All visible text lives in `index.html` with `data-i18n="key"` (text) or `data-i18n-aria-label="key"` (accessible names).
- English and Arabic strings live in `script.js` inside `translations.en` and `translations.ar`.
- To change a sentence, update the **same key in both** language objects.
- Jobs, project capabilities and technologies are described only where they exist in the linked repositories. Do not add skills, metrics or achievements that cannot be shown.
- Skills are grouped into five cards (Frontend Development, Programming Languages, AI & Automation, Backend & Databases, Development Tools). There are no percentage bars or self-assigned levels by design.

## Sections

| Section | Purpose |
|---|---|
| Hero | Name, role, short bio, focus areas, primary CTAs (projects + CV), social links |
| About | Background, project summary, location, languages, availability, CV link |
| Projects | N-Pulse AI and Taskora as problem → solution → features → contribution → tech → links |
| Skills | Scannable, categorized stack used in the two projects |
| Education | Degree and certifications |
| Contact | Email with copy button, location, availability, social links, CVs |

## Project media

- Workflow screenshots for N-Pulse AI: `assets/npulse-1.png` … `npulse-3.png`, shown in the `.flow` tab viewer.
- Taskora screenshots: `assets/taskora-dark.png`, `assets/taskora-light.png`.
- Every screenshot opens in a keyboard-accessible lightbox (Enter/Space, Escape, focus returns to the image).
- **Before uploading:** hide names, phone numbers, emails, API keys, tokens and live project URLs.

## CV file

One general ATS-friendly CV is linked from the nav, hero, About and Contact:

| File | Source | Linked from |
|---|---|---|
| `assets/Mohanad_Hussein_CV_General.pdf` | `cv/general.html` | Nav, hero, About, Contact |

- Title: **Junior Front-End Developer & AI Automation Developer**. N-Pulse AI comes first because it is the most recent project.
- To update the PDF, edit `cv/general.html` and print it to A4 PDF with browser headers/footers disabled. Example with Chrome:

```powershell
chrome --headless=new --no-pdf-header-footer `
  --print-to-pdf="assets\Mohanad_Hussein_CV_General.pdf" `
  "file:///.../mohanad-portfolio/cv/general.html"
```

- Keep the page to **one A4 page**. Bump the `?v=` query on the CV links after replacing the PDF so browsers fetch the new file.
- The older tailored CVs (`Mohanad_Hussein_CV_Frontend.*`, `Mohanad_Hussein_CV_Automation.*`) remain in `assets/` as an archive but are no longer linked.

## Accessibility & behavior

- Skip link to `#main`, visible focus styles, `prefers-reduced-motion` support.
- Mobile menu closes on Escape, outside click, link click, or resize to desktop; `aria-expanded` and `aria-controls` are wired.
- Sticky header offset handled with `scroll-margin-top` on each section.
- Lightbox traps Tab on its close button and restores focus on close.
- Scroll-spy marks the current section with `aria-current="location"`.
- Copy-email button has a fallback for browsers without the Clipboard API and announces the result via `role="status"`.

## Publish on GitHub Pages

1. Push to the `main` branch of `mohanadhuss/mohanad-portfolio`.
2. Repository **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. Site: `https://mohanadhuss.github.io/mohanad-portfolio/`.

## Checklist before publishing

- [ ] LinkedIn URL (`linkedin.com/in/mohanadhussein`) opens the correct profile — replace if it changes.
- [ ] Taskora URL is correct (`github.com/mohanadhuss/TASKORA`) and the live demo loads.
- [ ] N-Pulse AI screenshots are sanitized (no citizen data, no keys, no live URLs).
- [ ] CV PDF is one page and matches `cv/general.html`.
- [ ] `assets/og-image.png` matches the current headline (rendered from `assets/og-card.html` at 1200×630).
- [ ] Proofread both English and Arabic (toggle the language button, check RTL layout).
- [ ] Test at ~360px, ~768px and desktop widths; check keyboard tab order and the lightbox.
