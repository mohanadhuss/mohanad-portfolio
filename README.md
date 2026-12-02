# Mohanad Hussein — Portfolio

Personal portfolio website built with **plain HTML, CSS and JavaScript** — no frameworks, no build step.

## Structure

```
mohanad-portfolio/
├── index.html      # Site structure & content (EN default)
├── styles.css      # Design, responsive layout, RTL support
├── script.js       # Language toggle (EN/AR), mobile nav, scroll effects
├── assets/         # CV & images (photo, screenshots)
└── README.md
```

## Run locally

Just open `index.html` in a browser — no server required.

## Edit content

- All visible text lives in `index.html` via `data-i18n="key"` attributes.
- The English and Arabic strings for each key live in `script.js` inside `translations.en` and `translations.ar`.
- To change any sentence: update it in **both** language objects (search for the same key).
- Skill levels are set inline in `index.html` (e.g. `style="--level:60%"`) with a matching label (`Basic / Intermediate / Strong`).

## Add your photo

1. Put the image in `assets/profile.jpg`.
2. In `index.html`, inside `<div class="avatar">`, replace the `<span>MH</span>` placeholder with:
   ```html
   <img src="assets/profile.jpg" alt="Mohanad Hussein">
   ```

## Add project screenshots

- N-Pulse AI diagrams live in `assets/npulse-1.png` … `npulse-3.png` and are shown through the `.flow` viewer (CSS-only tabs) inside the N-Pulse project block.
- To swap an image, keep the same file name or update the `<img src>` inside the matching `.flow-pane`.
- **Before uploading:** hide names, phone numbers, emails, API keys, tokens and project URLs.

## CV files

Two ATS-friendly CV variants live in `assets/` (DOCX + PDF, generated from the same content):

| Variant | Files | Linked from |
|---|---|---|
| Junior Frontend Developer | `Mohanad_Hussein_CV_Frontend.docx` / `.pdf` | Hero button “CV — Frontend” |
| AI Automation / n8n | `Mohanad_Hussein_CV_Automation.docx` / `.pdf` | Hero button “CV — Automation” |

Keep the same file names when updating so the buttons keep working. Both CVs are single-column, use standard headings and contain no tables, images or text boxes (ATS-safe).

## Publish on GitHub Pages

1. Create a new repository (e.g. `mohanad-portfolio`) on github.com/mohanadhuss.
2. Upload all files from this folder and commit.
3. Repository **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save.
4. The site will be live at `https://mohanadhuss.github.io/mohanad-portfolio/`.

## Checklist before publishing

- [ ] Taskora repository URL is correct (`github.com/mohanadhuss/TASKORA` — verify it opens).
- [ ] University name matches your official documents: *Al-Zarqa Private University*.
- [ ] Personal photo added (replace MH placeholder).
- [ ] N-Pulse AI screenshots sanitized (no citizen data, no keys, no live URLs).
- [ ] Both CVs updated (content + PDF export) and links verified.
- [ ] Open Graph image (`assets/og-image.png`) matches the current headline.
- [ ] Proofread both English and Arabic versions (toggle the language button).
