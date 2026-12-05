import "../css/site.css";

const STORAGE_KEY = "mathfunda-pilot-ch13-v1";
const stages = [
  { id: "baseline", label: "Stage 1 – Let's Explore!", questions: [
    { id: "b1", text: "What do you think the equation x + y = 6 means? Can you find two pairs of values for x and y that satisfy it?" },
    { id: "b2", text: "Is (2,4) a solution of x + y = 6? Explain how you know." },
    { id: "b3", text: "Can you think of another pair of values that makes 2x + y = 8 true?" },
    { id: "b4", text: "What do you think happens when we draw a graph of an equation involving x and y?" },
    { id: "b5", text: "If two straight lines cross each other, what do you think their intersection represents?" },
  ]},
  { id: "comprehension", label: "Stage 3 – Show What You Know", questions: [
    { id: "c1", text: "What makes an equation a linear equation in two variables? Can you give an example?" },
    { id: "c2", text: "Why does 2x + 3y = 12 have more than one solution? Can you demonstrate this with three ordered pairs?" },
    { id: "c3", text: "Why do all the solutions of a linear equation lie on the same straight line?" },
    { id: "c4", text: "When two linear equations are represented by two straight lines, what are the possible situations? Explain what each means." },
  ]},
  { id: "application", label: "Stage 4 – Let's Try Something New", questions: [
    { id: "a1", text: "Find three different solutions of 2x + y = 10." },
    { id: "a2", text: "Is (3,5) a solution of 4x − 2y = 2? Show your working." },
    { id: "a3", text: "Convert 3x − 2y = 8 into the standard form ax + by + c = 0. Identify a, b and c." },
    { id: "a4", text: "Solve x + y = 9 and x − y = 3." },
    { id: "a5", text: "A notebook and a pen together cost ₹50. Write a linear equation representing this relationship. Give two possible combinations of prices." },
    { id: "a6", text: "Two lines are represented by x + y = 6 and 2x + 2y = 12. How many solutions do they have? Explain geometrically." },
  ]},
  { id: "error", label: "Stage 5 – Can You Spot the Mistake?", questions: [
    { id: "e1", text: "A student says: \"For x + y = 8, the only solution is (4,4).\" Is this correct? Explain why or why not." },
    { id: "e2", text: "A student substitutes (2,3) into 2x + 3y = 12 and calculates 2(2)+3(3)=4+9=13, then concludes that (2,3) is a solution. Identify the error and explain." },
  ]},
  { id: "retention", label: "Stage 6 – Remember & Try Again", questions: [
    { id: "r1", text: "Find three solutions of 3x + y = 12. Explain how you found them." },
    { id: "r2", text: "Solve x + y = 10 and x − y = 4. Explain what the solution represents geometrically." },
  ]},
];

function defaultState() {
  return { stageIndex: 0, qIndex: 0, answers: {}, parent: {}, startedAt: null, completedStages: {} };
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function sanitizeState(raw) {
  if (!isPlainObject(raw)) return defaultState();

  // Older or partial saves can be missing keys or point past the end of the
  // question bank. Clamp them instead of letting render() throw, which would
  // leave the page blank with dead buttons.
  if (!Number.isInteger(raw.stageIndex) || raw.stageIndex < 0 || raw.stageIndex >= stages.length) raw.stageIndex = 0;
  const questionCount = stages[raw.stageIndex].questions.length;
  if (!Number.isInteger(raw.qIndex) || raw.qIndex < 0 || raw.qIndex >= questionCount) raw.qIndex = 0;

  return {
    ...defaultState(),
    ...raw,
    answers: isPlainObject(raw.answers) ? raw.answers : {},
    parent: isPlainObject(raw.parent) ? raw.parent : {},
    completedStages: isPlainObject(raw.completedStages) ? raw.completedStages : {},
    startedAt: typeof raw.startedAt === "string" ? raw.startedAt : new Date().toISOString(),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return sanitizeState(raw ? JSON.parse(raw) : null);
  } catch {
    return defaultState();
  }
}
function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }
  catch { /* storage may be blocked or full; keep the session working in memory */ }
}

let state = loadState();
if (!state.startedAt) state.startedAt = new Date().toISOString();
saveState(state);

const stageLabel = document.querySelector("#stage-label");
const progressEl = document.querySelector("#progress");
const qEl = document.querySelector("#question");
const ansEl = document.querySelector("#answer");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const saveBtn = document.querySelector("#save");
const parentArea = document.querySelector("#parent-area");
const parentNote = document.querySelector("#parent-note");
const assistSel = document.querySelector("#assist");
const confSel = document.querySelector("#conf");
const exportArea = document.querySelector("#export-area");
const resetBtn = document.querySelector("#reset");
const downloadBtn = document.querySelector("#download-progress");
const importBtn = document.querySelector("#import-progress");
const importFile = document.querySelector("#import-file");
const reviewEl = document.querySelector("#answer-review");
const parentToggle = document.querySelector("#toggle-parent");

function currentStage() { return stages[state.stageIndex]; }
function currentQ() { return currentStage().questions[state.qIndex]; }

function render() {
  renderReview();
  const stage = currentStage();
  const q = currentQ();
  stageLabel.textContent = stage.label;
  progressEl.textContent = `Question ${state.qIndex + 1} of ${stage.questions.length}`;
  qEl.textContent = q.text;
  ansEl.value = state.answers[q.id] || "";
  parentNote.value = (state.parent[q.id] && state.parent[q.id].note) || "";
  assistSel.value = (state.parent[q.id] && state.parent[q.id].assist) || "A";
  confSel.value = (state.parent[q.id] && state.parent[q.id].conf) || "3";
  prevBtn.disabled = state.qIndex === 0 && state.stageIndex === 0;
  nextBtn.textContent = (state.qIndex === stage.questions.length - 1 && state.stageIndex === stages.length - 1) ? "Finish" : "Next";
  ansEl.disabled = false;
  nextBtn.disabled = false;
  // retention gate: stage 6 (index 4) requires 24h after stage 4 completion
  if (stage.id === "retention") {
    const gate = state.completedStages && state.completedStages.application;
    const ready = gate && (Date.now() - new Date(gate).getTime() >= 24*60*60*1000);
    if (!ready) {
      qEl.textContent = "Retention questions will be available 24 hours after you complete the application stage. Please come back later.";
      ansEl.disabled = true;
      nextBtn.disabled = true;
      return;
    }
    ansEl.disabled = false;
    nextBtn.disabled = false;
  }
  // parent area toggle via shift+P
}

function saveCurrent() {
  const q = currentQ();
  state.answers[q.id] = ansEl.value;
  state.parent[q.id] = { note: parentNote.value, assist: assistSel.value, conf: confSel.value, ts: new Date().toISOString() };
  saveState(state);
}

prevBtn.addEventListener("click", () => {
  saveCurrent();
  if (state.qIndex > 0) state.qIndex--;
  else if (state.stageIndex > 0) { state.stageIndex--; state.qIndex = stages[state.stageIndex].questions.length - 1; }
  saveState(state); render();
});
nextBtn.addEventListener("click", () => {
  saveCurrent();
  const stage = currentStage();
  if (state.qIndex < stage.questions.length - 1) {
    state.qIndex++;
  } else if (state.stageIndex < stages.length - 1) {
    state.completedStages[stage.id] = new Date().toISOString();
    state.stageIndex++;
    state.qIndex = 0;
  } else {
    state.completedStages[stage.id] = new Date().toISOString();
    saveState(state);
    renderExport();
    return;
  }
  saveState(state); render();
});
saveBtn.addEventListener("click", () => { saveCurrent(); renderReview(); alert("Progress saved. You can resume later."); });
resetBtn.addEventListener("click", () => {
  if (!confirm("Clear all pilot answers on this device and start again?")) return;
  state = defaultState();
  state.startedAt = new Date().toISOString();
  saveState(state);
  exportArea.innerHTML = "";
  render();
});

function downloadProgress() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);
  a.href = url; a.download = `pilot-ch13-${date}.json`; a.click();
  URL.revokeObjectURL(url);
}
downloadBtn.addEventListener("click", downloadProgress);

importBtn.addEventListener("click", () => importFile.click());
importFile.addEventListener("change", async () => {
  const file = importFile.files && importFile.files[0];
  importFile.value = "";
  if (!file) return;

  let parsed;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    alert("That file is not valid JSON. Nothing was changed.");
    return;
  }

  if (!isPlainObject(parsed) || !isPlainObject(parsed.answers)) {
    alert("That does not look like a pilot progress file. Nothing was changed.");
    return;
  }

  const answered = Object.values(parsed.answers).filter((v) => String(v || "").trim() !== "").length;
  const ok = confirm(
    `Restore ${answered} saved answer(s) from "${file.name}"?\n\n` +
    "This replaces the progress currently stored on this device."
  );
  if (!ok) return;

  state = sanitizeState(parsed);
  saveState(state);
  exportArea.innerHTML = "";
  render();
  alert(`Progress restored. Continuing at ${currentStage().label}, question ${state.qIndex + 1}.`);
});

// Read-only summary of what is actually stored on this device. Shown only in
// the parent area (Shift+P), never in the child's question flow.
function renderReview() {
  if (!reviewEl) return;
  reviewEl.replaceChildren();

  stages.forEach((stage) => {
    const answered = stage.questions.filter((q) => String(state.answers[q.id] || "").trim() !== "");
    const heading = document.createElement("h4");
    heading.textContent = `${stage.label} — ${answered.length}/${stage.questions.length} answered`;
    reviewEl.append(heading);

    if (!answered.length) {
      const empty = document.createElement("p");
      empty.textContent = "No answers saved yet.";
      reviewEl.append(empty);
      return;
    }

    const list = document.createElement("dl");
    answered.forEach((q) => {
      const dt = document.createElement("dt");
      dt.textContent = q.text;
      const dd = document.createElement("dd");
      dd.textContent = state.answers[q.id];
      list.append(dt, dd);
    });
    reviewEl.append(list);
  });
}

function renderExport() {
  exportArea.innerHTML = "<h3>Pilot complete</h3><p>Export your data:</p><button id='export-btn' type='button'>Download JSON</button>";
  document.querySelector("#export-btn").addEventListener("click", downloadProgress);
}

// Parent tools are hidden by default. They can be opened with the visible
// "Parent tools" button or with Shift+P.
function setParentOpen(open) {
  parentArea.hidden = !open;
  if (parentToggle) parentToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    renderReview();
    parentArea.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

if (parentToggle) parentToggle.addEventListener("click", () => setParentOpen(parentArea.hidden));

document.addEventListener("keydown", (e) => {
  if (e.shiftKey && e.key.toLowerCase() === "p") {
    e.preventDefault();
    setParentOpen(parentArea.hidden);
  }
});

render();
