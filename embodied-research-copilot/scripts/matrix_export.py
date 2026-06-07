#!/usr/bin/env python3
"""Export an embodied-AI reproduction matrix JSON file to Markdown and CSV."""

from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path

FIELDS = [
    "title",
    "claim",
    "task",
    "embodiment",
    "environment",
    "dataset",
    "model",
    "metrics",
    "baselines",
    "steps",
    "risks",
    "next_actions",
]

LABELS = {
    "title": "题目 / Title",
    "claim": "研究主张 / Claim",
    "task": "任务 / Task",
    "embodiment": "具身形态 / Embodiment",
    "environment": "环境 / Environment",
    "dataset": "数据 / Dataset",
    "model": "模型 / Model",
    "metrics": "指标 / Metrics",
    "baselines": "基线 / Baselines",
    "steps": "复现步骤 / Steps",
    "risks": "风险 / Risks",
    "next_actions": "下一步 / Next actions",
}


def as_text(value) -> str:
    if isinstance(value, list):
        return "; ".join(str(item) for item in value)
    if value is None:
        return ""
    return str(value)


def load_items(path: Path) -> list[dict]:
    data = json.loads(path.read_text(encoding="utf-8"))
    items = data.get("items", data if isinstance(data, list) else [])
    if not isinstance(items, list):
        raise ValueError("Matrix JSON must contain an items list.")
    return [item for item in items if isinstance(item, dict)]


def to_markdown(items: list[dict]) -> str:
    lines = ["# Embodied Research Reproduction Matrix", ""]
    for index, item in enumerate(items, start=1):
        title = as_text(item.get("title")) or f"Item {index}"
        lines.extend([f"## {index}. {title}", ""])
        for field in FIELDS[1:]:
            lines.append(f"**{LABELS[field]}:** {as_text(item.get(field))}")
            lines.append("")
    return "\n".join(lines).strip() + "\n"


def write_csv(items: list[dict], path: Path) -> None:
    with path.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS)
        writer.writeheader()
        for item in items:
            writer.writerow({field: as_text(item.get(field)) for field in FIELDS})


def main() -> int:
    parser = argparse.ArgumentParser(description="Export embodied-AI reproduction matrix.")
    parser.add_argument("matrix", type=Path, help="Input JSON matrix")
    parser.add_argument("--markdown", type=Path, help="Markdown output path")
    parser.add_argument("--csv", dest="csv_path", type=Path, help="CSV output path")
    args = parser.parse_args()

    items = load_items(args.matrix)
    if args.markdown:
        args.markdown.write_text(to_markdown(items), encoding="utf-8")
    if args.csv_path:
        write_csv(items, args.csv_path)
    if not args.markdown and not args.csv_path:
        print(to_markdown(items))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
