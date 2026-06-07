const STORAGE_KEY = "embodied-research-copilot:v1";

const fields = [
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
];

const labels = {
  title: "题目 / Title",
  claim: "研究主张 / Claim",
  task: "任务 / Task",
  embodiment: "具身形态 / Embodiment",
  environment: "环境 / Environment",
  dataset: "数据 / Dataset",
  model: "模型 / Model",
  metrics: "指标 / Metrics",
  baselines: "基线 / Baselines",
  steps: "复现步骤 / Steps",
  risks: "风险 / Risks",
  next_actions: "下一步 / Next actions",
};

const examples = [
  {
    title: "OpenVLA-style tabletop manipulation reproduction",
    claim: "VLA policy improves instruction-conditioned pick-and-place.",
    task: "manipulation / 操作",
    embodiment: "fixed robot arm / 固定机械臂",
    environment: "simulation first, ROS bridge later / 先仿真后 ROS",
    dataset: "robot arm demonstrations / 机械臂示教数据",
    model: "VLA policy / 视觉语言动作策略",
    metrics: "success rate, held-out instruction performance / 成功率、未见指令表现",
    baselines: "behavior cloning, scripted pick-place policy / 行为克隆、脚本抓放策略",
    steps: "1. define action schema; 2. create simulation smoke test; 3. run baseline; 4. compare VLA policy",
    risks: "P1 action representation unclear; P1 simulator-to-ROS bridge needed",
    next_actions: "Lock simulator, collect exact dataset protocol, write evaluation script",
  },
  {
    title: "Genesis mobile manipulation benchmark idea",
    claim: "Simulator-first benchmark can evaluate language-conditioned mobile manipulation.",
    task: "mobile manipulation / 移动操作",
    embodiment: "mobile manipulator / 移动操作机器人",
    environment: "Genesis simulator / Genesis 仿真",
    dataset: "generated cluttered-room tasks / 生成式杂乱房间任务",
    model: "VLM planner plus low-level controller / VLM 规划器加低层控制器",
    metrics: "completion, collision, time, recovery / 完成率、碰撞率、耗时、恢复率",
    baselines: "scripted navigation + scripted grasp / 脚本导航加脚本抓取",
    steps: "1. define scene seeds; 2. create success labels; 3. run scripted baseline; 4. add language goals",
    risks: "P0 benchmark assets not fixed; P1 reset and failure policy needed",
    next_actions: "Freeze task card schema, define five smoke-test scenes, export benchmark table",
  },
];

let state = {
  notes: "",
  selected: 0,
  items: structuredClone(examples),
};

const notesInput = document.querySelector("#notesInput");
const matrixBody = document.querySelector("#matrixBody");
const detailEditor = document.querySelector("#detailEditor");
const saveStatus = document.querySelector("#saveStatus");

function structuredClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.items)) {
      state = { ...state, ...parsed };
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveState() {
  state.notes = notesInput.value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  saveStatus.textContent = "已保存 / Saved";
}

function detect(text, options, fallback) {
  const lower = text.toLowerCase();
  for (const [label, words] of options) {
    if (words.some((word) => lower.includes(word))) return label;
  }
  return fallback;
}

function generateFromNotes(text) {
  const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const title = lines[0] || "Untitled embodied-AI project / 未命名具身智能项目";
  const task = detect(text, [
    ["manipulation / 操作", ["manipulation", "grasp", "pick", "place", "assembly"]],
    ["navigation / 导航", ["navigation", "habitat", "exploration", "object-goal"]],
    ["mobile manipulation / 移动操作", ["mobile manip", "mobile robot", "base and arm"]],
    ["humanoid control / 人形控制", ["humanoid", "whole-body", "locomotion"]],
  ], "embodied task unclear / 具身任务不明确");
  const embodiment = detect(text, [
    ["fixed robot arm / 固定机械臂", ["robot arm", "franka", "ur5", "xarm", "gripper"]],
    ["mobile manipulator / 移动操作机器人", ["mobile manipulator", "fetch", "tiago"]],
    ["virtual embodied agent / 虚拟具身体", ["simulator", "genesis", "isaac", "habitat"]],
  ], "embodiment unclear / 具身形态不明确");
  const environment = detect(text, [
    ["ROS or ROS 2 / ROS 或 ROS 2", ["ros", "ros2", "moveit", "gazebo"]],
    ["Genesis / Genesis 仿真", ["genesis"]],
    ["Isaac Sim / Isaac 仿真", ["isaac"]],
    ["custom simulator / 自定义仿真", ["simulator", "simulation", "benchmark"]],
  ], "environment unclear / 环境不明确");
  const model = detect(text, [
    ["VLA policy / 视觉语言动作策略", ["vla", "vision-language-action", "openvla", "rt-2"]],
    ["VLM planner / 视觉语言规划器", ["vlm", "vision-language", "planner"]],
    ["diffusion policy / 扩散策略", ["diffusion"]],
    ["imitation learning / 模仿学习", ["imitation", "behavior cloning", "demonstration"]],
  ], "model family unclear / 模型族不明确");
  const risks = [];
  if (!/dataset|data|demo|trajectory|数据|示教/i.test(text)) risks.push("P0 dataset not specified / 数据未说明");
  if (!/metric|success|reward|score|指标|成功率/i.test(text)) risks.push("P0 metric not specified / 指标未说明");
  if (/real robot|physical|真实机器人/i.test(text)) risks.push("P1 safety and calibration protocol needed / 需要安全与标定协议");

  return {
    title,
    claim: lines[1] || "Main claim not specified / 研究主张未明确",
    task,
    embodiment,
    environment,
    dataset: "to be confirmed from notes / 待确认",
    model,
    metrics: "success rate plus task-specific metric / 成功率加任务指标",
    baselines: "scripted policy, behavior cloning, or paper baseline / 脚本策略、行为克隆或论文基线",
    steps: "1. lock task definition; 2. create smoke test; 3. run baseline; 4. compare target method",
    risks: risks.join("; ") || "P2 add seeds, logs, and failure taxonomy / 补充随机种子、日志与失败分类",
    next_actions: "confirm simulator, dataset, metric, and one-page protocol / 确认仿真器、数据、指标与一页协议",
  };
}

function renderMatrix() {
  matrixBody.innerHTML = "";
  if (!state.items.length) {
    matrixBody.innerHTML = `<tr><td class="empty" colspan="8">暂无矩阵行 / No matrix rows</td></tr>`;
    renderDetail();
    return;
  }
  state.items.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td contenteditable="true" data-field="title">${escapeHtml(item.title)}</td>
      <td contenteditable="true" data-field="task">${escapeHtml(item.task)}</td>
      <td contenteditable="true" data-field="embodiment">${escapeHtml(item.embodiment)}</td>
      <td contenteditable="true" data-field="environment">${escapeHtml(item.environment)}</td>
      <td contenteditable="true" data-field="model">${escapeHtml(item.model)}</td>
      <td contenteditable="true" data-field="risks" class="${riskClass(item.risks)}">${escapeHtml(item.risks)}</td>
      <td contenteditable="true" data-field="next_actions">${escapeHtml(item.next_actions)}</td>
      <td><button data-action="select">编辑</button> <button data-action="delete">删除</button></td>
    `;
    row.querySelectorAll("[contenteditable]").forEach((cell) => {
      cell.addEventListener("input", () => {
        item[cell.dataset.field] = cell.textContent.trim();
        saveState();
        renderDetail();
      });
      cell.addEventListener("focus", () => {
        state.selected = index;
        renderDetail();
        saveState();
      });
    });
    row.querySelector('[data-action="select"]').addEventListener("click", () => {
      state.selected = index;
      renderDetail();
      saveState();
    });
    row.querySelector('[data-action="delete"]').addEventListener("click", () => {
      state.items.splice(index, 1);
      state.selected = Math.max(0, Math.min(state.selected, state.items.length - 1));
      renderAll();
      saveState();
    });
    matrixBody.appendChild(row);
  });
}

function renderDetail() {
  const item = state.items[state.selected];
  if (!item) {
    detailEditor.innerHTML = `<div class="empty">选择或新增一行 / Select or add a row</div>`;
    return;
  }
  detailEditor.innerHTML = fields.slice(1).map((field) => `
    <div class="field">
      <label for="field-${field}">${labels[field]}</label>
      <textarea id="field-${field}" data-field="${field}">${escapeHtml(item[field] || "")}</textarea>
    </div>
  `).join("");
  detailEditor.querySelectorAll("textarea").forEach((control) => {
    control.addEventListener("input", () => {
      item[control.dataset.field] = control.value;
      saveState();
      renderMatrix();
    });
  });
}

function renderAll() {
  notesInput.value = state.notes || "";
  renderMatrix();
  renderDetail();
}

function riskClass(value = "") {
  if (value.includes("P0")) return "risk-p0";
  if (value.includes("P1")) return "risk-p1";
  return "";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function matrixPayload() {
  return { version: 1, language: "zh-en", items: state.items };
}

function toMarkdown() {
  return state.items.map((item, index) => {
    const lines = [`## ${index + 1}. ${item.title || "Untitled"}`, ""];
    fields.slice(1).forEach((field) => {
      lines.push(`**${labels[field]}:** ${item[field] || ""}`, "");
    });
    return lines.join("\n");
  }).join("\n");
}

function toCsv() {
  const quote = (value) => `"${String(value || "").replaceAll('"', '""')}"`;
  const header = fields.map(quote).join(",");
  const rows = state.items.map((item) => fields.map((field) => quote(item[field])).join(","));
  return [header, ...rows].join("\n");
}

function download(name, type, content) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

document.querySelector("#loadExampleBtn").addEventListener("click", () => {
  state.items = structuredClone(examples);
  state.notes = "OpenVLA-style tabletop manipulation reproduction\n\nThe paper studies a vision-language-action policy for instruction-conditioned tabletop pick and place with robot arm demonstrations and success-rate evaluation.";
  renderAll();
  saveState();
});

document.querySelector("#generateBtn").addEventListener("click", () => {
  const row = generateFromNotes(notesInput.value);
  state.items.unshift(row);
  state.selected = 0;
  renderAll();
  saveState();
});

document.querySelector("#addRowBtn").addEventListener("click", () => {
  state.items.unshift(generateFromNotes("Untitled embodied-AI project / 未命名具身智能项目"));
  state.selected = 0;
  renderAll();
  saveState();
});

document.querySelector("#clearBtn").addEventListener("click", () => {
  state = { notes: "", selected: 0, items: [] };
  localStorage.removeItem(STORAGE_KEY);
  renderAll();
  saveStatus.textContent = "已清空 / Cleared";
});

document.querySelector("#exportJsonBtn").addEventListener("click", () => {
  download("embodied-research-matrix.json", "application/json", JSON.stringify(matrixPayload(), null, 2));
});

document.querySelector("#exportMdBtn").addEventListener("click", () => {
  download("embodied-research-matrix.md", "text/markdown", toMarkdown());
});

document.querySelector("#exportCsvBtn").addEventListener("click", () => {
  download("embodied-research-matrix.csv", "text/csv", toCsv());
});

notesInput.addEventListener("input", () => {
  saveStatus.textContent = "编辑中 / Editing";
  saveState();
});

loadState();
renderAll();
saveStatus.textContent = "已加载 / Loaded";
