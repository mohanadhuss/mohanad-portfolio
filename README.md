# Mohanad Hussein — Portfolio

Personal portfolio for a junior frontend developer / AI automation profile, built with **plain HTML, CSS and JavaScript** — no frameworks, no build step.

Live: https://mohanadhuss.github.io/mohanad-portfolio/

## Structure

```
mohanad-portfolio/
├── index.html      # Structure & content (EN default)
├── styles.css      # Design, responsive layout, RTL support
├── script.js       # EN/AR toggle, nav, scroll-spy, lightbox, reveal, copy email
├── assets/         # CVs, screenshots, icons, profile photo, OG image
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
- Skills are grouped into five cards (Programming Languages, Frontend Development, AI & Automation, Backend & Databases, Development Tools). There are no percentage bars or self-assigned levels by design.

## Sections

| Section | Purpose |
|---|---|
| Hero | Name, role, short bio, focus areas, primary CTAs (projects + CV), social links |
| About | Background, project summary, location, languages, availability, both CVs |
| Projects | N-Pulse AI and Taskora as problem → solution → features → contribution → tech → links |
| Skills | Scannable, categorized stack used in the two projects |
| Education | Degree and certifications |
| Contact | Email with copy button, location, availability, social links, CVs |

## Project media

- Workflow screenshots for N-Pulse AI: `assets/npulse-1.png` … `npulse-3.png`, shown in the `.flow` tab viewer.
- Taskora screenshots: `assets/taskora-dark.png`, `assets/taskora-light.png`.
- Every screenshot opens in a keyboard-accessible lightbox (Enter/Space, Escape, focus returns to the image).
- **Before uploading:** hide names, phone numbers, emails, API keys, tokens and live project URLs.

## CV files

Two ATS-friendly CV variants live in `assets/` (DOCX + PDF from the same content):

| Variant | Files | Linked from |
|---|---|---|
| Junior Frontend Developer | `Mohanad_Hussein_CV_Frontend.docx` / `.pdf` | Nav, hero, About, Contact |
| AI Automation / n8n | `Mohanad_Hussein_CV_Automation.docx` / `.pdf` | About, Contact |

Keep the file names when updating so links keep working. The PDFs are the files visitors download; regenerate them whenever the DOCX content changes (currently needs Word or LibreOffice).

## Accessibility & behavior

- Skip link to `#main`, visible focus styles, `prefers-reduced-motion` support.
- Mobile menu closes on Escape, outside click, link click, or resize to desktop; `aria-expanded` and `aria-controls` are wired.
- Sticky header offset handled with `scroll-padding-top` and `scroll-margin-top`.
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
- [ ] Both CVs are up to date and the PDFs match the DOCX wording.
- [ ] `assets/og-image.png` matches the current headline.
- [ ] Proofread both English and Arabic (toggle the language button, check RTL layout).
- [ ] Test at ~360px, ~768px and desktop widths; check keyboard tab order and the lightbox.
