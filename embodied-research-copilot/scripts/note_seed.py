#!/usr/bin/env python3
"""Create a starter embodied-AI reproduction matrix from free-form notes."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


KEYWORDS = {
    "task": {
        "manipulation / 操作": ["manipulation", "grasp", "pick", "place", "tabletop", "assembly", "tool"],
        "navigation / 导航": ["navigation", "nav", "habitat", "thor", "exploration", "object-goal", "point-goal"],
        "mobile manipulation / 移动操作": ["mobile manip", "mobile robot arm", "base and arm", "fetch"],
        "humanoid control / 人形控制": ["humanoid", "whole-body", "locomotion", "biped"],
    },
    "embodiment": {
        "fixed robot arm / 固定机械臂": ["robot arm", "franka", "ur5", "xarm", "arm", "gripper"],
        "mobile base / 移动底盘": ["mobile base", "turtlebot", "wheeled", "lidar"],
        "mobile manipulator / 移动操作机器人": ["mobile manipulator", "fetch", "tiago", "base and arm"],
        "virtual embodied agent / 虚拟具身体": ["simulator", "virtual", "habitat", "ai2-thor", "genesis", "isaac"],
    },
    "environment": {
        "ROS or ROS 2 / ROS 或 ROS 2": ["ros", "ros2", "gazebo", "nav2", "moveit"],
        "Isaac Sim / Isaac 仿真": ["isaac"],
        "Genesis / Genesis 仿真": ["genesis"],
        "MuJoCo / MuJoCo 仿真": ["mujoco"],
        "Habitat or AI2-THOR / 三维导航环境": ["habitat", "ai2-thor", "thor"],
        "custom simulator / 自定义仿真": ["simulator", "simulation", "benchmark"],
    },
    "model": {
        "VLA policy / 视觉语言动作策略": ["vla", "vision-language-action", "openvla", "rt-2", "pi0"],
        "VLM planner / 视觉语言规划器": ["vlm", "vision-language", "gpt-4v", "planner"],
        "diffusion policy / 扩散策略": ["diffusion policy", "diffusion"],
        "imitation learning / 模仿学习": ["imitation", "behavior cloning", "demonstration", "teleoperation"],
        "reinforcement learning / 强化学习": ["reinforcement", "rl", "reward"],
    },
}


def choose(category: str, text: str, default: str) -> str:
    lower = text.lower()
    for label, words in KEYWORDS[category].items():
        if any(word in lower for word in words):
            return label
    return default


def split_sentences(text: str) -> list[str]:
    parts = re.split(r"(?<=[.!?。！？])\s+|\n+", text.strip())
    return [part.strip() for part in parts if part.strip()]


def extract_title(text: str) -> str:
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    if not lines:
        return "Untitled embodied-AI project / 未命名具身智能项目"
    first = lines[0].strip("#: ")
    return first[:120]


def build_matrix(text: str) -> dict:
    sentences = split_sentences(text)
    title = extract_title(text)
    claim = sentences[1] if len(sentences) > 1 else (sentences[0] if sentences else "Main claim not specified / 研究主张未明确")
    task = choose("task", text, "embodied task unclear / 具身任务不明确")
    embodiment = choose("embodiment", text, "embodiment unclear / 具身形态不明确")
    environment = choose("environment", text, "environment unclear / 环境不明确")
    model = choose("model", text, "model family unclear / 模型族不明确")

    risks = []
    lower = text.lower()
    if not any(word in lower for word in ["dataset", "data", "demo", "trajectory", "数据", "示教"]):
        risks.append("P0 dataset or demonstrations not specified / 数据集或示教未说明")
    if not any(word in lower for word in ["metric", "success", "reward", "score", "指标", "成功率"]):
        risks.append("P0 evaluation metric not specified / 评测指标未说明")
    if "real robot" in lower or "physical" in lower or "真实机器人" in text:
        risks.append("P1 physical robot safety, calibration, and reset protocol needed / 需要真实机器人安全、标定与复位协议")
    if environment.endswith("不明确") or task.endswith("不明确"):
        risks.append("P1 task or environment needs normalization / 任务或环境需要规范化")

    row = {
        "title": title,
        "claim": claim,
        "task": task,
        "embodiment": embodiment,
        "environment": environment,
        "dataset": "to be extracted from notes / 待从材料中确认",
        "model": model,
        "metrics": "success rate plus task-specific metric / 成功率加任务特定指标",
        "baselines": "scripted policy, behavior cloning, or paper baseline / 脚本策略、行为克隆或论文基线",
        "steps": [
            "lock task definition and action schema / 固定任务定义与动作空间",
            "create simulator or dataset smoke test / 建立仿真或数据烟测",
            "run minimal baseline / 运行最小基线",
            "compare against target method / 对比目标方法",
        ],
        "risks": risks or ["P2 add seeds, logs, and failure taxonomy / 补充随机种子、日志与失败分类"],
        "next_actions": [
            "collect exact paper artifacts and links / 收集论文工件与链接",
            "confirm simulator, dataset, and metric / 确认仿真器、数据与指标",
            "write one-page reproduction protocol / 写一页复现协议",
        ],
    }

    return {"version": 1, "language": "zh-en", "items": [row]}


def main() -> int:
    parser = argparse.ArgumentParser(description="Seed an embodied-AI reproduction matrix from notes.")
    parser.add_argument("notes", type=Path, help="Text file with paper or project notes")
    parser.add_argument("--out", type=Path, help="Output JSON path")
    args = parser.parse_args()

    text = args.notes.read_text(encoding="utf-8", errors="ignore")
    matrix = build_matrix(text)
    output = json.dumps(matrix, ensure_ascii=False, indent=2)
    if args.out:
        args.out.write_text(output + "\n", encoding="utf-8")
    else:
        print(output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
