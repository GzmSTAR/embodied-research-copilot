# Reproduction Rubric

Use this rubric to judge embodied-AI reproduction feasibility.

## P0 Blockers

- No dataset, simulator, robot platform, checkpoint, or evaluation metric is available.
- The action space or observation interface is undefined.
- The main result depends on inaccessible proprietary hardware or private data.
- The benchmark protocol cannot be reconstructed from the paper or notes.
- Safety-critical physical robot steps are requested without calibration, limits, or fallback.

## P1 Major Risks

- Baselines are weak, missing, or not comparable.
- Ablations do not isolate the claimed contribution.
- The simulator version, scene assets, object set, or task seeds are unspecified.
- The model input/output schema is ambiguous.
- Long-horizon tasks omit reset policy, failure policy, or success definition.
- Sim-to-real transfer omits domain randomization, calibration, latency, or sensing assumptions.

## P2 Improvements

- Add clearer metadata, diagrams, task cards, or launch scripts.
- Add smaller smoke tests before full benchmark runs.
- Add evaluation tables, confidence intervals, or repeated seeds.
- Add bilingual reporting for lab sharing and GitHub publication.

## Minimum Viable Reproduction

1. Select one representative task and one baseline.
2. Use the simplest available simulator or dataset split.
3. Define observation, language instruction, action output, and success metric.
4. Run a smoke test before full training or evaluation.
5. Save logs, config, seeds, and failure examples.
