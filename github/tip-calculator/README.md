# Tip Calculator — MLH GHW Open Source Week

A simple, working tip calculator web app, built as the submission for
**"Use GitHub Copilot to Build a Simple Application"** (and reused for
"Use GitHub Copilot to complete any of this week's challenges").

## What it does

- Enter a bill amount, pick a tip percentage (10 / 15 / 18 / 20 / 25% or custom), and split the bill between 1–20 people.
- Shows tip per person, total per person, and total bill including tip — all updating live as you type.
- Rounds to cents, guards against empty / negative / non-numeric input, and shows a friendly error instead of `NaN`.

## Run it

No build step, no dependencies. Open `index.html` in any browser, or serve it:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

- `index.html` — page structure
- `style.css` — styling
- `app.js` — calculation logic (`calculateTip` is a pure function, so it is easy to test)
- `screenshot.png` — real screenshot of the app running (taken with headless Chromium on this machine)

## Open in Codespaces

This project is also the Codespaces demo (see "Code with Codespaces"):
`.devcontainer/devcontainer.json` sets up a Node/Python environment and
recommends the HTML / CSS / JS extensions. Open the repo in GitHub Codespaces
and the app runs the same way — no local setup needed.

## Tech

HTML, CSS, vanilla JavaScript. No frameworks, no build step.
