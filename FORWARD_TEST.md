# Forward Test: Embodied Research Copilot

## Prompt 1

Use $embodied-research-copilot to turn this VLA paper into a reproduction plan.

Input artifact:

`samples/vla-paper-notes.txt`

Expected output shape:

- Bilingual reproduction matrix.
- VLA model family identified.
- Fixed robot arm embodiment identified.
- Simulation-first plus ROS bridge environment identified.
- Success rate and held-out instruction evaluation included.
- Behavior cloning and scripted policy baselines included.
- Risks mention action schema and simulator-to-ROS bridge.

Result:

`reports/vla-matrix.json`, `reports/vla-matrix.md`, and `reports/vla-matrix.csv` were generated successfully.

## Prompt 2

Audit this robotics benchmark idea for reproducibility risks.

Input artifact:

`samples/simulation-benchmark-notes.txt`

Expected output shape:

- Mobile manipulation task identified.
- Genesis simulator environment identified.
- Metrics include completion, collision, time, and recovery.
- Risks highlight benchmark asset fixation, reset policy, and failure policy.

Result:

`reports/simulation-matrix.json`, `reports/simulation-matrix.md`, and `reports/simulation-matrix.csv` were generated successfully.

## Prompt 3

Build a bilingual experiment matrix for a ROS/simulation embodied-AI project.

Expected behavior:

- Skill should normalize task, embodiment, simulator/ROS dependency, model family, metrics, baselines, risks, and next actions.
- If ROS or physical robot deployment is present, safety, calibration, sensing, reset, and sim-to-real assumptions should be explicit.

Result:

The current skill instructions and references cover the expected workflow. The static app provides an interactive matrix editor for the same fields.
