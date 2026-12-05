/**
 * Teaching Mode — MathsFunda
 *
 * Parent-led teaching delivery for the approved 40-session teaching programme.
 *
 * Features:
 * - Session browser (chronological, with status)
 * - Session player (7-section lesson delivery)
 * - Progress recorder (Introduced / Practised / Reasonably Secure)
 * - Coverage tracker (scheduled vs actual)
 * - Resume functionality (last session, section, progress, notes)
 * - Local persistence only (localStorage), no accounts, no tracking
 */

import { getAllSessions, getSessionById, TEACHING_PATH_INFO } from "./teaching-content.js";

const STORAGE_KEY = "mathfunda-teaching-v1";

const EMPTY_STATE = () => ({
  version: 1,
  sessions: {},        // sessionId -> { status, note, updatedAt, sectionsVisited }
  lastSessionId: null,
  lastSection: null,
  createdAt: Date.now(),
});

let state = EMPTY_STATE();
const listeners = new Set();

function read() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (stored && typeof stored === "object" && stored.sessions) {
      return { ...EMPTY_STATE(), ...stored };
    }
  } catch {
    /* corrupt or unavailable storage */
  }
  return EMPTY_STATE();
}

function commit() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage may be full or blocked */
  }
  listeners.forEach((l) => l(state));
}

state = read();

export function onTeachingChange(listener) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function getSessionStatus(sessionId) {
  return state.sessions[sessionId]?.status || null;
}

export function getSessionNote(sessionId) {
  return state.sessions[sessionId]?.note || "";
}

export function setSessionStatus(sessionId, status, note = "") {
  const existing = state.sessions[sessionId] || {};
  state.sessions[sessionId] = {
    ...existing,
    status,
    note: note || existing.note || "",
    updatedAt: Date.now(),
  };
  state.lastSessionId = sessionId;
  commit();
}

export function setSessionNote(sessionId, note) {
  if (!state.sessions[sessionId]) {
    state.sessions[sessionId] = { status: null, note: "", updatedAt: Date.now(), sectionsVisited: [] };
  }
  state.sessions[sessionId].note = note;
  state.sessions[sessionId].updatedAt = Date.now();
  commit();
}

export function recordSectionVisit(sessionId, section) {
  if (!state.sessions[sessionId]) {
    state.sessions[sessionId] = { status: null, note: "", updatedAt: Date.now(), sectionsVisited: [] };
  }
  const visited = state.sessions[sessionId].sectionsVisited || [];
  if (!visited.includes(section)) {
    visited.push(section);
  }
  state.sessions[sessionId].sectionsVisited = visited;
  state.lastSessionId = sessionId;
  state.lastSection = section;
  commit();
}

export function getLastSession() {
  return state.lastSessionId;
}

export function getLastSection() {
  return state.lastSection;
}

export function getAllSessionsWithStatus() {
  return getAllSessions().map((s) => ({
    ...s,
    status: getSessionStatus(s.id),
    note: getSessionNote(s.id),
  }));
}

export function getCoverageStats() {
  const all = getAllSessions();
  const teachingSessions = all.filter((s) => s.id !== "s21"); // exclude rest day
  const total = teachingSessions.length;

  let completed = 0;
  let inProgress = 0;
  let pending = 0;
  let introduced = 0;
  let practised = 0;
  let secure = 0;

  teachingSessions.forEach((s) => {
    const st = getSessionStatus(s.id);
    if (st === "Reasonably Secure" || st === "Practised") {
      completed += 1;
      if (st === "Practised") practised += 1;
      if (st === "Reasonably Secure") secure += 1;
    } else if (st === "Introduced") {
      inProgress += 1;
      introduced += 1;
    } else {
      pending += 1;
    }
  });

  return {
    total,
    completed,
    inProgress,
    pending,
    introduced,
    practised,
    secure,
    percent: total ? Math.round((completed / total) * 100) : 0,
    restDay: "s21",
  };
}

export function isRestDay(sessionId) {
  return sessionId === "s21";
}

export function getPathInfo() {
  return TEACHING_PATH_INFO;
}

/* --------------------------------------------------------------- KaTeX rendering */

let katex = null;
let katexAutoRender = null;

async function loadKaTeX() {
  if (katex) return katex;
  const mod = await import("katex");
  katex = mod;
  return katex;
}

export async function renderMath(element) {
  if (!element) return;
  try {
    const k = await loadKaTeX();
    const text = element.textContent;
    if (/\\\\([a-zA-Z]|\[|\{|\\d|\\alpha|\\beta|\\gamma|\\theta|\\pi|\\sigma|\\mu|\\lambda|\\Delta|\\sum|\\int|\\sqrt|\\frac|\\times|\\div|\\neq|\\leq|\\geq|\\infty|\\pi)/.test(text)) {
      element.innerHTML = "";
      k.render(text, element, { throwOnError: false, trust: true });
    }
  } catch {
    /* KaTeX load failed; leave text as-is */
  }
}

export async function renderMathInContainer(container) {
  if (!container) return;
  const k = await loadKaTeX();
  const textNodes = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      const t = node.textContent || "";
      if (/\\\\([a-zA-Z]|\[|\{|\\d|\\alpha|\\beta|\\gamma|\\theta|\\pi|\\sigma|\\mu|\\lambda|\\Delta|\\sum|\\int|\\sqrt|\\frac|\\times|\\div|\\neq|\\leq|\\geq|\\infty|\\pi)/.test(t)) {
        return NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_SKIP;
    },
  });
  let node;
  while ((node = walker.nextNode())) textNodes.push(node);
  for (const tn of textNodes) {
    try {
      const mathHtml = k.renderToString(tn.textContent, { throwOnError: false, trust: true });
      const span = document.createElement("span");
      span.innerHTML = mathHtml;
      tn.parentNode.replaceChild(span, tn);
    } catch {
      /* leave as text */
    }
  }
}

/* --------------------------------------------------------------- UI: Session Browser */

export function renderSessionBrowser(container, onSessionClick) {
  if (!container) return;
  const sessions = getAllSessionsWithStatus();
  const stats = getCoverageStats();

  container.innerHTML = `
    <div class="tm-coverage">
      <div class="tm-stat-row">
        <div class="tm-stat"><strong>${stats.completed}</strong><span>completed</span></div>
        <div class="tm-stat"><strong>${stats.inProgress}</strong><span>in progress</span></div>
        <div class="tm-stat"><strong>${stats.pending}</strong><span>pending</span></div>
        <div class="tm-stat"><strong>${stats.percent}%</strong><span>of ${stats.total} sessions</span></div>
      </div>
    </div>
    <div class="tm-session-list" id="tm-session-list"></div>
  `;

  const list = container.querySelector("#tm-session-list");
  list.innerHTML = sessions.map((s) => {
    const isRest = s.id === "s21";
    const status = s.status || "pending";
    const statusClass = `tm-status-${status}`;
    const statusLabel = status === "pending" ? "Not started" : status.charAt(0).toUpperCase() + status.slice(1);
    return `
      <div class="tm-session-card ${isRest ? "tm-rest-day" : ""} ${statusClass}" data-id="${s.id}">
        <div class="tm-session-header">
          <span class="tm-session-day">${s.day}</span>
          <span class="tm-session-date">${s.date}</span>
          <span class="tm-status-badge ${statusClass}">${statusLabel}</span>
        </div>
        <div class="tm-session-body">
          <div class="tm-session-title">${s.chapter} · ${s.topic}</div>
          <div class="tm-session-unit">${s.unit} · ${s.weightage}</div>
          <div class="tm-session-objective">${s.objective}</div>
          ${isRest ? `<div class="tm-rest-note">Rest day — no teaching session.</div>` : ""}
        </div>
        <div class="tm-session-actions">
          ${isRest ? `<button class="tm-btn tm-btn-quiet tm-disabled" disabled>Rest day</button>` : `<button class="tm-btn tm-btn-primary" data-action="open">Open session</button>`}
        </div>
      </div>
    `;
  }).join("");

  list.querySelectorAll("[data-action='open']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".tm-session-card");
      const id = card.dataset.id;
      onSessionClick(id);
    });
  });
}

/* --------------------------------------------------------------- UI: Session Player */

const SECTION_ORDER = [
  { id: "introduction", title: "Lesson introduction" },
  { id: "explanation", title: "Concept explanation" },
  { id: "worked", title: "Worked examples" },
  { id: "guided", title: "Guided practice" },
  { id: "independent", title: "Independent practice" },
  { id: "review", title: "Review and consolidation" },
  { id: "progress", title: "Progress recording" },
];

export function renderSessionPlayer(container, session, onStatusChange, onNoteChange) {
  if (!container || !session) return;

  const currentStatus = getSessionStatus(session.id) || "Introduced";
  const currentNote = getSessionNote(session.id) || "";

  container.innerHTML = `
    <div class="tm-player">
      <header class="tm-player-header">
        <div class="tm-session-meta">
          <span class="tm-session-day">${session.day}</span>
          <span class="tm-session-date">${session.date}</span>
          <span class="tm-session-duration">${session.duration}</span>
        </div>
        <h1 class="tm-session-title">${session.chapter} · ${session.topic}</h1>
        <p class="tm-session-unit">${session.unit} · ${session.weightage}</p>
      </header>

      <div class="tm-player-body">
        <nav class="tm-section-nav" aria-label="Lesson sections">
          ${SECTION_ORDER.map((s) => `
            <button class="tm-section-btn ${s.id === 'introduction' ? 'tm-active' : ''}" data-section="${s.id}">
              <span class="tm-section-number">${SECTION_ORDER.indexOf(s) + 1}</span>
              <span class="tm-section-label">${s.title}</span>
            </button>
          `).join("")}
        </nav>

        <main class="tm-section-content" id="tm-section-content">
          <!-- Section content rendered here -->
        </main>
      </div>

      <footer class="tm-player-footer">
        <div class="tm-footer-status">
          <span class="tm-status-label">Status:</span>
          <select class="tm-status-select" id="tm-status-select">
            <option value="Introduced" ${currentStatus === "Introduced" ? "selected" : ""}>Introduced</option>
            <option value="Practised" ${currentStatus === "Practised" ? "selected" : ""}>Practised</option>
            <option value="Reasonably Secure" ${currentStatus === "Reasonably Secure" ? "selected" : ""}>Reasonably Secure</option>
          </select>
        </div>
        <div class="tm-footer-note">
          <label for="tm-note-text">Note (optional):</label>
          <textarea id="tm-note-text" rows="2" placeholder="Note what needs revisiting...">${currentNote}</textarea>
        </div>
        <button class="tm-btn tm-btn-save" id="tm-save-progress">Save progress</button>
      </footer>
    </div>
  `;

  // Render initial section
  renderSection(container.querySelector("#tm-section-content"), session, "introduction");

  // Section navigation
  container.querySelectorAll(".tm-section-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.section;
      container.querySelectorAll(".tm-section-btn").forEach((b) => b.classList.remove("tm-active"));
      btn.classList.add("tm-active");
      recordSectionVisit(session.id, section);
      renderSection(container.querySelector("#tm-section-content"), session, section);
    });
  });

  // Status change
  const statusSelect = container.querySelector("#tm-status-select");
  statusSelect.addEventListener("change", (e) => {
    setSessionStatus(session.id, e.target.value, currentNote);
    onStatusChange && onStatusChange(e.target.value);
  });

  // Note change
  const noteText = container.querySelector("#tm-note-text");
  noteText.addEventListener("input", (e) => {
    setSessionNote(session.id, e.target.value);
    onNoteChange && onNoteChange(e.target.value);
  });

  // Save button
  const saveBtn = container.querySelector("#tm-save-progress");
  saveBtn.addEventListener("click", () => {
    setSessionStatus(session.id, statusSelect.value, noteText.value);
    const toast = document.getElementById("tm-toast");
    if (toast) {
      toast.textContent = "Progress saved.";
      toast.classList.add("tm-show");
      setTimeout(() => toast.classList.remove("tm-show"), 2000);
    }
  });
}

function renderSection(container, session, sectionId) {
  if (!container || !session) return;
  container.innerHTML = "";

  const section = SECTION_ORDER.find((s) => s.id === sectionId);
  if (!section) return;

  const sectionEl = document.createElement("div");
  sectionEl.className = `tm-section tm-section-${sectionId}`;

  const heading = document.createElement("h2");
  heading.className = "tm-section-heading";
  heading.textContent = `${SECTION_ORDER.indexOf(section) + 1}. ${section.title}`;
  sectionEl.appendChild(heading);

  switch (sectionId) {
    case "introduction":
      renderIntroduction(sectionEl, session);
      break;
    case "explanation":
      renderExplanation(sectionEl, session);
      break;
    case "worked":
      renderWorkedExamples(sectionEl, session);
      break;
    case "guided":
      renderGuidedPractice(sectionEl, session);
      break;
    case "independent":
      renderIndependentPractice(sectionEl, session);
      break;
    case "review":
      renderReview(sectionEl, session);
      break;
    case "progress":
      renderProgressRecording(sectionEl, session);
      break;
  }

  container.appendChild(sectionEl);
}

function renderIntroduction(container, session) {
  const p = document.createElement("p");
  p.className = "tm-intro-text";
  p.textContent = `Today you'll learn: ${session.objective}`;
  container.appendChild(p);
}

function renderExplanation(container, session) {
  const div = document.createElement("div");
  div.className = "tm-explanation";
  div.innerHTML = session.explanation;
  container.appendChild(div);
  renderMathInContainer(div);
}

function renderWorkedExamples(container, session) {
  session.workedExamples.forEach((ex, i) => {
    const div = document.createElement("div");
    div.className = "tm-worked-example";
    const h = document.createElement("h3");
    h.textContent = `Worked example ${i + 1}: ${ex.title}`;
    div.appendChild(h);
    ex.steps.forEach((step) => {
      const stepDiv = document.createElement("div");
      stepDiv.className = "tm-worked-step";
      const stepText = document.createElement("p");
      stepText.innerHTML = step.text;
      stepDiv.appendChild(stepText);
      if (step.expected) {
        const expected = document.createElement("span");
        expected.className = "tm-expected";
        expected.textContent = `→ ${step.expected}`;
        stepDiv.appendChild(expected);
      }
      div.appendChild(stepDiv);
    });
    container.appendChild(div);
  });
  renderMathInContainer(container);
}

function renderGuidedPractice(container, session) {
  const intro = document.createElement("p");
  intro.textContent = "Work through these together. Use the hints if needed.";
  intro.className = "tm-practice-intro";
  container.appendChild(intro);

  session.guidedPractice.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "tm-guided-question";
    const qText = document.createElement("p");
    qText.className = "tm-question-text";
    qText.textContent = `Q${i + 1}: ${q.question}`;
    div.appendChild(qText);

    const hintBtn = document.createElement("button");
    hintBtn.className = "tm-btn tm-btn-hint";
    hintBtn.textContent = "Show hint";
    hintBtn.dataset.hint = q.hint;
    div.appendChild(hintBtn);

    const hintDiv = document.createElement("div");
    hintDiv.className = "tm-hint";
    hintDiv.hidden = true;
    hintDiv.textContent = `Hint: ${q.hint}`;
    div.appendChild(hintDiv);

    const ansDiv = document.createElement("div");
    ansDiv.className = "tm-answer";
    ansDiv.hidden = true;
    ansDiv.textContent = `Answer: ${q.answer}`;
    div.appendChild(ansDiv);

    const ansBtn = document.createElement("button");
    ansBtn.className = "tm-btn tm-btn-answer";
    ansBtn.textContent = "Show answer";
    div.appendChild(ansBtn);

    hintBtn.addEventListener("click", () => {
      hintDiv.hidden = !hintDiv.hidden;
      hintBtn.textContent = hintDiv.hidden ? "Show hint" : "Hide hint";
    });

    ansBtn.addEventListener("click", () => {
      ansDiv.hidden = !ansDiv.hidden;
      ansBtn.textContent = ansDiv.hidden ? "Show answer" : "Hide answer";
    });

    container.appendChild(div);
  });
}

function renderIndependentPractice(container, session) {
  const intro = document.createElement("p");
  intro.textContent = "Try these on your own. Answers are below — reveal only when you're ready.";
  intro.className = "tm-practice-intro";
  container.appendChild(intro);

  session.independentQuestions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "tm-independent-question";
    const qText = document.createElement("p");
    qText.className = "tm-question-text";
    qText.textContent = `Q${i + 1}: ${q}`;
    div.appendChild(qText);

    const ansDiv = document.createElement("div");
    ansDiv.className = "tm-answer";
    ansDiv.hidden = true;
    ansDiv.textContent = `Answer: ${session.answers[i] || ""}`;
    div.appendChild(ansDiv);

    const ansBtn = document.createElement("button");
    ansBtn.className = "tm-btn tm-btn-answer";
    ansBtn.textContent = "Show answer";
    div.appendChild(ansBtn);

    ansBtn.addEventListener("click", () => {
      ansDiv.hidden = !ansDiv.hidden;
      ansBtn.textContent = ansDiv.hidden ? "Show answer" : "Hide answer";
    });

    container.appendChild(div);
  });
}

function renderReview(container, session) {
  const div = document.createElement("div");
  div.className = "tm-review";
  const h = document.createElement("h3");
  h.textContent = "Key points to remember";
  div.appendChild(h);
  const p = document.createElement("p");
  p.textContent = session.revisionSummary;
  div.appendChild(p);
  const h2 = document.createElement("h3");
  h2.textContent = "What to revisit next time";
  div.appendChild(h2);
  const p2 = document.createElement("p");
  p2.textContent = "Note any difficulties below in the progress section.";
  div.appendChild(p2);
  container.appendChild(div);
}

function renderProgressRecording(container, session) {
  const div = document.createElement("div");
  div.className = "tm-progress-recording";

  const info = document.createElement("p");
  info.textContent = "Record how well the learner understood this session. This is not a grade — it helps you track where to revisit.";
  info.className = "tm-progress-info";
  div.appendChild(info);

  const statusSelect = document.createElement("select");
  statusSelect.className = "tm-status-select";
  ["Introduced", "Practised", "Reasonably Secure"].forEach((val) => {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = val;
    if (val === (getSessionStatus(session.id) || "Introduced")) opt.selected = true;
    statusSelect.appendChild(opt);
  });
  div.appendChild(statusSelect);

  const noteLabel = document.createElement("label");
  noteLabel.textContent = "Note (optional):";
  noteLabel.className = "tm-note-label";
  div.appendChild(noteLabel);

  const noteText = document.createElement("textarea");
  noteText.className = "tm-note-text";
  noteText.rows = 3;
  noteText.placeholder = "What needs revisiting? Where did the learner struggle?";
  noteText.value = getSessionNote(session.id) || "";
  div.appendChild(noteText);

  const saveBtn = document.createElement("button");
  saveBtn.className = "tm-btn tm-btn-save";
  saveBtn.textContent = "Save progress";
  div.appendChild(saveBtn);

  const toast = document.createElement("div");
  toast.className = "tm-toast";
  toast.textContent = "Progress saved.";
  div.appendChild(toast);

  saveBtn.addEventListener("click", () => {
    setSessionStatus(session.id, statusSelect.value, noteText.value);
    toast.classList.add("tm-show");
    setTimeout(() => toast.classList.remove("tm-show"), 2000);
  });

  container.appendChild(div);
}

/* --------------------------------------------------------------- UI: Coverage Tracker */

export function renderCoverageTracker(container) {
  if (!container) return;
  const stats = getCoverageStats();
  const sessions = getAllSessionsWithStatus();

  container.innerHTML = `
    <div class="tm-coverage-tracker">
      <div class="tm-coverage-stats">
        <div class="tm-stat"><strong>${stats.total}</strong><span>sessions scheduled</span></div>
        <div class="tm-stat"><strong>${stats.completed}</strong><span>completed</span></div>
        <div class="tm-stat"><strong>${stats.inProgress}</strong><span>in progress</span></div>
        <div class="tm-stat"><strong>${stats.pending}</strong><span>pending</span></div>
        <div class="tm-stat"><strong>${stats.percent}%</strong><span>coverage</span></div>
      </div>
      <div class="tm-coverage-chart">
        ${sessions.map((s) => {
          const isRest = s.id === "s21";
          const status = s.status || "pending";
          return `<div class="tm-session-dot ${isRest ? "tm-rest" : ""} ${status}" title="${s.date} · ${s.topic}" data-id="${s.id}"></div>`;
        }).join("")}
      </div>
    </div>
  `;
}

