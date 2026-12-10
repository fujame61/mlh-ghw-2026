# Code with Codespaces — Tip Calculator

## How to open this project in Codespaces (exact steps)

1. Create the GitHub repo (parent to do via phone browser — repo does not
   exist yet): push the contents of `tip-calculator/` to a new public repo,
   e.g. `fujame61/mlh-tip-calculator`.
2. On GitHub, open the repo page, click the green **Code** button,
   select the **Codespaces** tab, and click **Create codespace on main**.
3. Wait for the codespace to build. It uses
   `.devcontainer/devcontainer.json` (Node 20 image + Python feature),
   installs the recommended extensions from `.vscode/extensions.json`
   (ESLint, Prettier, Live Server), and runs the `postCreateCommand`
   smoke test: `calculateTip(84.50, 15, 3)`.
4. In the codespace terminal, run:
   ```bash
   python3 -m http.server 8000
   ```
   VS Code forwards port 8000 and offers to open the preview — the Tip
   Calculator loads, pre-filled with $84.50 / 15% / 3 people.
5. Edit `app.js` / `index.html` / `style.css`; changes reload in the preview.
   Commit from the Source Control panel as usual.

## What is in the devcontainer

- Base image: `mcr.microsoft.com/devcontainers/javascript-node:20`
- Python feature (for the `http.server` preview)
- Extensions: ESLint, Prettier, Live Server (+ Tailwind CSS IntelliSense)
- Port 8000 forwarded, labelled "Tip Calculator"

## Screenshot note

No screenshot of a live Codespaces session is included: this VM has no
GitHub login and no access to GitHub Codespaces, so a real Codespaces
screenshot cannot be taken here and none was fabricated. The screenshot
in `tip-calculator/screenshot.png` is the app itself running in headless
Chromium on this machine — the same code the codespace runs.
