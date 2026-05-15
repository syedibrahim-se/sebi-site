# SCORES.ai — SEBI AI Triage (Static Demo)

Multi-page static web app demonstrating an AI-powered grievance triage workflow for the SEBI SCORES platform. All data is mocked; the site is fully self-contained and works without any backend.

## Pages
- `index.html` — Overview / landing
- `dashboard.html` — Live triage dashboard with charts & KPIs
- `complaints.html` — Filterable complaints inbox
- `detail.html` — AI triage detail (classification, summary, workflow)
- `assistant.html` — Investigator copilot chat playground
- `analytics.html` — Model performance & SLA analytics
- `settings.html` — Workspace configuration

## Stack
Pure HTML + CSS + vanilla JS. No build step. No dependencies (Google Fonts via CDN only).

## Run locally
Just open `index.html` in a browser, or:
```bash
python3 -m http.server 8080
```

## Deploy
- **GitHub Pages**: push this folder to a repo and enable Pages from the root.
- **Netlify / Vercel**: drag-drop the folder.

## Customise
Mock data lives in `assets/shared.js` (`COMPLAINTS`, `CATEGORIES`, `ROUTES`).
Theme tokens live at the top of `assets/styles.css`.
