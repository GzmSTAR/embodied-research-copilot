# Benchmark Matrix Template

Use these fields for bilingual reproduction planning.

| Field | Chinese Label | Purpose |
| --- | --- | --- |
| title | 题目 | Paper, project, or benchmark name |
| claim | 研究主张 | Main contribution or hypothesis |
| task | 任务 | Manipulation, navigation, mobile manipulation, etc. |
| embodiment | 具身形态 | Robot or virtual agent type |
| environment | 环境 | Simulator, real robot, ROS stack, or dataset environment |
| dataset | 数据 | Demonstrations, trajectories, scenes, or logs |
| model | 模型 | VLA, diffusion policy, RL, VLM planner, etc. |
| metrics | 指标 | Success rate, SPL, reward, completion time, etc. |
| baselines | 基线 | Comparable methods or minimal baseline |
| steps | 复现步骤 | Ordered reproduction steps |
| risks | 风险 | P0/P1/P2 issues |
| next_actions | 下一步 | Immediate tasks for the researcher |

## Example Row

```json
{
  "title": "VLA tabletop manipulation reproduction",
  "claim": "Vision-language-action policy improves instruction-conditioned pick-and-place.",
  "task": "manipulation / 操作",
  "embodiment": "fixed robot arm / 固定机械臂",
  "environment": "simulation first, ROS bridge later / 先仿真后 ROS",
  "dataset": "teleoperation demonstrations / 遥操作示教数据",
  "model": "VLA policy / 视觉语言动作策略",
  "metrics": "success rate, failure categories / 成功率、失败类别",
  "baselines": "behavior cloning, scripted policy / 行为克隆、脚本策略",
  "steps": ["define action schema", "create smoke task", "run baseline"],
  "risks": ["P1 action representation unclear"],
  "next_actions": ["lock simulator", "write evaluation protocol"]
}
```
