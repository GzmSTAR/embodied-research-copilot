---
name: embodied-research-copilot
description: Plan embodied-AI and robotics research reproduction workflows from papers, project notes, benchmark ideas, or experiment drafts. Use when Codex is asked about embodied intelligence, VLA or vision-language-action models, robot foundation models, ROS, robot simulation, manipulation or navigation benchmarks, paper-to-experiment planning, reproducibility audits, academic experiment design, bilingual research matrices, or GitHub-ready embodied-AI project reports.
---

# Embodied Research Copilot

Use this skill to convert embodied-AI research material into an actionable bilingual reproduction matrix and experiment plan. Prefer concrete experiment interfaces, embodiment assumptions, datasets, metrics, baselines, and reproducibility risks over broad paper summaries.

## Workflow

1. Identify the input type: paper, abstract, benchmark proposal, ROS project, simulation task, lab notes, or review comments.
2. Extract the core claim, embodiment, task family, data source, model family, action space, evaluation metric, and hardware or simulator dependency.
3. Read `references/embodied-ai-taxonomy.md` when terminology, model families, or embodiment categories need normalization.
4. Read `references/reproduction-rubric.md` when judging feasibility, missing evidence, or reproduction risk severity.
5. Use `references/benchmark-template.md` for matrix fields and output examples.
6. Run helper scripts when local text or JSON artifacts are available:
   - `scripts/note_seed.py <notes.txt> --out matrix.json` to create a starter matrix from notes.
   - `scripts/matrix_export.py matrix.json --markdown report.md --csv matrix.csv` to export final artifacts.
7. Produce a bilingual Chinese-primary output with English companion labels unless the user asks otherwise.

## Output Standards

For paper-to-experiment tasks, include:

- Research claim / 研究主张
- Embodiment and task / 具身形态与任务
- Simulator, robot, or environment / 仿真器、机器人或环境
- Dataset and data collection / 数据集与采集方式
- Model family and inputs/actions / 模型族、输入与动作空间
- Metrics and baselines / 指标与基线
- Reproduction steps / 复现步骤
- Risks and blockers / 风险与阻塞点
- Next experiment / 下一步实验

For audits, lead with risks ordered by severity:

- `P0`: missing core artifact, impossible reproduction path, inaccessible data, unavailable simulator/hardware, or undefined metric.
- `P1`: underspecified action space, weak baseline, missing ablation, ambiguous embodiment, or fragile environment setup.
- `P2`: polish, reporting, metadata, visualization, or documentation improvement.

## Research Discipline

- Distinguish confirmed facts from inferred plan elements.
- Do not invent benchmark scores, citations, datasets, robot hardware, or model checkpoints.
- Mark assumptions explicitly when notes are incomplete.
- Prefer minimum viable reproduction first, then extensions and ablations.
- For ROS or physical robots, include safety, calibration, sensing, and sim-to-real risks.
- For VLA models, check observation modality, instruction format, action representation, temporal horizon, and evaluation protocol.

## App Companion

If the user asks for an interactive planner or matrix editor, use the bundled static app from the repository root `app/`. It stores matrices in browser `localStorage` and exports Markdown, CSV, and JSON without npm or a backend.
