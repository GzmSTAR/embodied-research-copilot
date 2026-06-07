# App Smoke Test

Target:

`C:\Users\GZM31\Desktop\codex tesk 1\embodied-research-copilot-workspace\app\index.html`

Completed checks:

- `node --check app/app.js` passed with no syntax errors.
- A temporary Python static server served `index.html` successfully.
- HTTP check returned status `200`.
- HTML response contained `Embodied Research Copilot`.
- HTML response referenced `./app.js`.

Limit:

- Playwright is not installed in this environment, so browser-level click/type/download automation was not available.
- Manual interaction checklist remains: load example, generate matrix, edit a row, export JSON, export Markdown, export CSV, reload and confirm localStorage persistence.
