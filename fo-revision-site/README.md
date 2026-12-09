# Revise · Futures & Options (BUST10023)

A static revision site: no build step, no server, no accounts. Progress is saved in each visitor's own browser. It uses the same engine, look and pomodoro timer as the M&A site.

## Put it live on GitHub Pages
**Option 1 — same repository as M&A (like `ma/ma-revision-site`)**
1. Upload this whole `fo-revision-site` folder into your repository, keeping its structure (`index.html`, `css/`, `js/`, `assets/`).
2. It will be live at `https://<your-username>.github.io/<repository>/fo-revision-site/`.

**Option 2 — its own repository**
1. Create a **public** repository (for example `fo`).
2. Upload everything in this folder. `index.html` must be at the top level of the repository (or inside a folder you link to).
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save.**
4. After a minute or two it's live at `https://<your-username>.github.io/<repository>/`.

## What's inside
- **Home**: exam countdown (set the date on the page), format, what's likely to come up, red/amber/green self-ratings.
- **Past papers**: answer guides for 2024 and 2025. The 2025 guide sits behind a warning so you can keep it for your final mock.
- **Section A · Essay**: 5 essay plans, question bank (2025 past essays + predicted), timed 500-word essay, paragraph drill, flashcards, active recall, rearrange, quiz.
- **Section B · Numerical**: 14 topic pages (method, worked example, 'why' answers, traps), variations, formula sheet + A4 PDF, flashcards, active recall, rearrange (with hard mode), quiz, 'why' drill, unlimited practice questions across 13 question types with answer checking and worked solutions, a 96-minute mock Section B, a binomial tree calculator and a payoff diagram builder.
- **Pomodoro** timer, always at the top right.

## Editing content
- `js/data-num.js`: Section B topics, predictions, variations, formulas, flashcards, rearrange sets, quiz, past-paper guides, exam date.
- `js/data-essay.js`: Section A essay plans, questions, key studies, paragraph drills, flashcards, rearrange sets, quiz.
- `js/practice.js`: the question generators.

## Viewing the past papers on the site (optional)
The papers aren't included. To show them, add your copies to a `papers/` folder (e.g. `papers/2024.html`) and set `file:"papers/2024.html"` for that paper in `js/data-num.js`. Only do this if you're happy for them to be public: GitHub Pages sites are visible to anyone with the link.
