# Embodied AI Taxonomy

Use this reference to normalize research notes into consistent matrix language.

## Task Families

- Manipulation / 操作: grasping, pushing, pick-and-place, tool use, assembly, deformable objects.
- Navigation / 导航: point-goal navigation, object-goal navigation, semantic navigation, exploration.
- Mobile manipulation / 移动操作: navigation plus manipulation with base, arm, gripper, or mobile manipulator.
- Human-robot interaction / 人机交互: instruction following, shared autonomy, dialogue-grounded control.
- Multi-agent embodied AI / 多智能体具身智能: coordination, communication, collaborative manipulation, social navigation.
- Sim-to-real / 仿真到现实: transfer from simulator to physical robot or real-world deployment.

## Embodiment Types

- Fixed arm / 固定机械臂: tabletop manipulation, high repeatability, limited workspace.
- Mobile base / 移动底盘: navigation, mapping, exploration, sensing constraints.
- Mobile manipulator / 移动操作机器人: base plus arm, long-horizon manipulation.
- Humanoid / 人形机器人: whole-body control, locomotion, high hardware risk.
- Drone / 无人机: aerial navigation, safety and dynamics constraints.
- Digital embodied agent / 虚拟具身体: simulator-only agent in 3D scenes.

## Model Families

- VLA / Vision-Language-Action: maps visual observations and language instructions to robot actions.
- VLM policy / 视觉语言策略: uses a vision-language model for planning, grounding, or action selection.
- Diffusion policy / 扩散策略: predicts action trajectories with diffusion-style generation.
- Imitation learning / 模仿学习: behavior cloning, offline demonstrations, dataset-driven policy.
- Reinforcement learning / 强化学习: online or simulator reward optimization.
- Hierarchical planning / 分层规划: high-level language plan plus low-level controller.
- World model / 世界模型: predictive dynamics or latent planning for embodied tasks.

## Environment And Tooling

- ROS or ROS 2 for robot middleware and integration.
- MuJoCo, Isaac Sim, Genesis, Habitat, AI2-THOR, ManiSkill, RLBench, MetaWorld, or custom simulators.
- RealSense, RGB-D, LiDAR, motion capture, force-torque, tactile, and proprioception sensors.
- Dataset formats may include demonstrations, trajectories, RGB-D streams, language annotations, state-action logs, and success labels.

## Common Metrics

- Success rate, completion rate, SPL, collision rate, grasp success, task reward, normalized score.
- Trajectory length, time to completion, intervention count, recovery rate, sim-to-real gap.
- Generalization across objects, scenes, instructions, embodiments, or held-out tasks.
