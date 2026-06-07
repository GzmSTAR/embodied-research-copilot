# Embodied Research Copilot

`embodied-research-copilot` is a Codex skill plus a zero-dependency static web app for embodied-AI research planning. It converts papers, project notes, and benchmark ideas into bilingual reproduction matrices for VLA, robotics, ROS, simulation, datasets, metrics, risks, and next actions.

## What It Includes

- `embodied-research-copilot/`: Codex skill source.
- `app/`: static local matrix planner, no npm or backend required.
- `samples/`: sample VLA paper notes and simulation benchmark notes.
- `FORWARD_TEST.md`: skill forward-test scenarios.
- `APP_SMOKE_TEST.md`: static app smoke-test notes.

## Use The Skill

Copy the skill folder into your Codex skills directory:

```powershell
Copy-Item -Recurse .\embodied-research-copilot "$env:USERPROFILE\.codex\skills\embodied-research-copilot"
```

Then start a new Codex session and invoke:

```text
Use $embodied-research-copilot to turn this embodied-AI paper into a bilingual reproduction matrix.
```

## Use The App

Open:

```text
app/index.html
```

The app stores data in browser `localStorage` and exports JSON, Markdown, and CSV.

## Validate

```powershell
python "$env:USERPROFILE\.codex\skills\.system\skill-creator\scripts\quick_validate.py" .\embodied-research-copilot
python .\embodied-research-copilot\scripts\note_seed.py .\samples\vla-paper-notes.txt --out .\matrix.json
python .\embodied-research-copilot\scripts\matrix_export.py .\matrix.json --markdown .\matrix.md --csv .\matrix.csv
```

On Windows, set `PYTHONUTF8=1` if the validator reads UTF-8 Chinese text under a legacy code page.
