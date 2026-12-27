/* =========================================================
   Học Nhẹ - Combined Logic (Danh + Huy + Figma Flow + Notion Feedback)
   ========================================================= */

const STORAGE_USERS = "project1_users";
const STORAGE_PROGRESS = "project1_progress";
const STORAGE_SESSIONS = "project1_sessions";
const STORAGE_DOWNLOADED = "hn-downloaded";

// Safe localStorage helpers
function readData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function writeData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    alert("Không thể lưu dữ liệu. Bộ nhớ trình duyệt có thể đã đầy.");
    return false;
  }
}

function loadSet(key) {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch (e) {
    return new Set();
  }
}

function saveSet(key, set) {
  return writeData(key, Array.from(set));
}

function loadObj(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch (e) {
    return {};
  }
}

function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function lessonSize(lesson) {
  const text = JSON.stringify(lesson);
  return Math.max(1, Math.round((text.length / 1024) * 10) / 10);
}

function gradeQuiz(lesson, answers) {
  const details = lesson.quiz.map(function (item, qi) {
    const chosen = answers[qi];
    return {
      questionIndex: qi,
      chosen: chosen === undefined ? null : chosen,
      correctAnswer: item.answer,
      isCorrect: chosen === item.answer,
      hint: item.hint || "",
      explanation: item.explanation || ""
    };
  });
  const correct = details.filter(function (d) { return d.isCorrect; }).length;
  const total = lesson.quiz.length;
  const passMark = Math.ceil((total * 2) / 3);
  return {
    lessonId: lesson.id,
    correct: correct,
    total: total,
    passMark: passMark,
    passed: correct >= passMark,
    details: details
  };
}

function formatDateLabel(isoStr) {
  if (!isoStr) return "Hôm nay";
  try {
    const d = new Date(isoStr);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) return "Hôm nay";
    return d.toLocaleDateString("vi-VN");
  } catch {
    return "Hôm nay";
  }
}

// =========================================================
// Application State
// =========================================================
let users = readData(STORAGE_USERS, []);
if (!Array.isArray(users)) users = [];

let progressList = readData(STORAGE_PROGRESS, []);
if (!Array.isArray(progressList)) progressList = [];

let sessions = readData(STORAGE_SESSIONS, []);
if (!Array.isArray(sessions)) sessions = [];

let downloaded = loadSet(STORAGE_DOWNLOADED);
let currentUserId = null;
let currentSessionId = null;
let currentFilter = "all";
let currentLesson = null;
let currentQuestionIndex = 0;
let currentLessonAnswers = [];
let questionChecked = false;
let selectedAvatar = "AUTO";

// =========================================================
// DOM Elements
// =========================================================
const screens = {
  create: document.getElementById("screen-create-profile"),
  choose: document.getElementById("screen-choose-profile"),
  workspace: document.getElementById("screen-workspace"),
  summary: document.getElementById("screen-session-summary")
};
const modalContinue = document.getElementById("modal-continue-activity");

const createForm = document.getElementById("create-profile-form");
const profileNameInput = document.getElementById("profile-name");
const gradeSelect = document.getElementById("grade-level");
const createErrorMsg = document.getElementById("create-error-msg");
const avatarButtons = document.querySelectorAll(".avatar-option");
const backToChooseBtn = document.getElementById("back-to-choose-btn");
const profileCardsGrid = document.getElementById("profile-cards-grid");

const catalogView = document.getElementById("catalog-view");
const lessonView = document.getElementById("lesson-view");
const searchInput = document.getElementById("searchInput");
const offlineOnlyCheckbox = document.getElementById("offlineOnly");
const lessonGrid = document.getElementById("lessonGrid");
const emptyText = document.getElementById("emptyText");

// =========================================================
// Navigation & Helpers
// =========================================================
function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle("is-hidden", key !== name);
  });
  modalContinue.classList.add("is-hidden");
}

function getCurrentUser() {
  return users.find((u) => u.id === currentUserId) || null;
}

function userStorageKey(key) {
  return "hn-user-" + (currentUserId === null ? "guest" : String(currentUserId)) + "-" + key;
}

function getUserProgressPercent(user) {
  if (!user || !Array.isArray(LESSONS) || LESSONS.length === 0) return 0;
  const doneCount = Array.isArray(user.completedLessons) ? user.completedLessons.length : 0;
  return Math.min(100, Math.round((doneCount / LESSONS.length) * 100));
}

function getInitials(name, chosen) {
  if (chosen && chosen !== "AUTO") return chosen;
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase() || "HV";
}

// =========================================================
// Screen 01: Create Profile (with validation)
// =========================================================
const avatarAutoBtn = document.getElementById("avatar-auto-btn");
const customAvatarInput = document.getElementById("custom-avatar-input");

profileNameInput.addEventListener("input", () => {
  const val = profileNameInput.value.trim();
  avatarAutoBtn.textContent = val ? getInitials(val, "AUTO") : "?";
});

avatarButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    avatarButtons.forEach((b) => {
      b.classList.remove("is-selected");
      b.setAttribute("aria-checked", "false");
    });
    btn.classList.add("is-selected");
    btn.setAttribute("aria-checked", "true");
    selectedAvatar = btn.dataset.avatar || "AUTO";

    if (selectedAvatar === "CUSTOM") {
      customAvatarInput.classList.remove("is-hidden");
      customAvatarInput.focus();
    } else {
      customAvatarInput.classList.add("is-hidden");
    }
  });
});

customAvatarInput.addEventListener("input", () => {
  const val = customAvatarInput.value.trim();
  document.getElementById("avatar-custom-btn").textContent = val || "+";
});

gradeSelect.addEventListener("change", () => {
  gradeSelect.classList.toggle("is-placeholder", gradeSelect.value === "");
});

backToChooseBtn.addEventListener("click", () => {
  renderChooseProfile();
  showScreen("choose");
});

createForm.addEventListener("submit", (e) => {
  e.preventDefault();
  createErrorMsg.classList.add("is-hidden");

  const name = profileNameInput.value.trim();
  const grade = gradeSelect.value;

  if (!name) {
    createErrorMsg.textContent = "Vui lòng nhập tên học sinh.";
    createErrorMsg.classList.remove("is-hidden");
    profileNameInput.focus();
    return;
  }

  if (!grade) {
    createErrorMsg.textContent = "Vui lòng chọn lớp học.";
    createErrorMsg.classList.remove("is-hidden");
    gradeSelect.focus();
    return;
  }

  const isDuplicate = users.some(
    (u) => normalizeText(u.name) === normalizeText(name)
  );
  if (isDuplicate) {
    createErrorMsg.textContent = `Hồ sơ "${name}" đã tồn tại trên thiết bị này. Vui lòng dùng tên khác hoặc quay lại chọn hồ sơ.`;
    createErrorMsg.classList.remove("is-hidden");
    profileNameInput.focus();
    return;
  }

  const chosenAvatar =
    selectedAvatar === "CUSTOM"
      ? (customAvatarInput.value.trim() || "AUTO")
      : selectedAvatar;

  const nowIso = new Date().toISOString();
  const newUser = {
    id: Date.now(),
    name: name,
    grade: Number(grade),
    avatar: getInitials(name, chosenAvatar),
    createdAt: nowIso,
    lastActiveAt: nowIso,
    completedLessons: [],
    scores: [],
    currentLesson: ""
  };

  users.push(newUser);
  if (!writeData(STORAGE_USERS, users)) {
    users.pop();
    return;
  }

  createForm.reset();
  gradeSelect.classList.add("is-placeholder");
  selectedAvatar = "AUTO";
  avatarAutoBtn.textContent = "?";
  document.getElementById("avatar-custom-btn").textContent = "+";
  customAvatarInput.value = "";
  customAvatarInput.classList.add("is-hidden");
  avatarButtons.forEach((b) => {
    const isAuto = b.dataset.avatar === "AUTO";
    b.classList.toggle("is-selected", isAuto);
    b.setAttribute("aria-checked", String(isAuto));
  });
  selectProfile(newUser.id);
});

// =========================================================
// Screen 02: Choose Profile + Backup/Restore
// =========================================================
function renderChooseProfile() {
  profileCardsGrid.innerHTML = "";

  users.forEach((user) => {
    const pct = getUserProgressPercent(user);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "choose-profile-card";
    card.innerHTML = `
      <div class="choose-card-identity">
        <div class="choose-avatar">${escapeHtml(user.avatar || getInitials(user.name, "AUTO"))}</div>
        <div class="choose-card-meta">
          <div class="choose-card-name">${escapeHtml(user.name)}</div>
          <div class="choose-card-date">Hoạt động gần nhất: ${escapeHtml(formatDateLabel(user.lastActiveAt))}</div>
        </div>
      </div>
      <div class="choose-card-progress-label">Tiến độ: ${pct}%</div>
      <div class="choose-progress-bar">
        <div class="choose-progress-fill" style="width: ${pct}%"></div>
      </div>
      <div class="choose-card-tag">Lớp ${escapeHtml(user.grade)} • Học tập cá nhân</div>
    `;
    card.addEventListener("click", () => selectProfile(user.id));
    profileCardsGrid.appendChild(card);
  });

  const addCard = document.createElement("button");
  addCard.type = "button";
  addCard.className = "add-profile-card";
  addCard.innerHTML = `
    <div class="add-profile-dots">┄ ┄ ┄ ┄ ┄ ┄</div>
    <div class="add-profile-icon">+</div>
    <div class="add-profile-title">+ Thêm hồ sơ mới</div>
    <div class="add-profile-desc">Tạo hồ sơ học tập khác trên thiết bị này</div>
  `;
  addCard.addEventListener("click", () => {
    createErrorMsg.classList.add("is-hidden");
    backToChooseBtn.classList.toggle("is-hidden", users.length === 0);
    showScreen("create");
  });
  profileCardsGrid.appendChild(addCard);
}

// Export / Import Backup
document.getElementById("export-backup-btn").addEventListener("click", () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    users: users,
    progress: progressList,
    sessions: sessions
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "hoc-nhe-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

const importFileInput = document.getElementById("import-backup-file");
document.getElementById("import-backup-btn").addEventListener("click", () => {
  importFileInput.click();
});

importFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function () {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.users)) {
        alert("File sao lưu không hợp lệ.");
        return;
      }
      users = data.users;
      progressList = Array.isArray(data.progress) ? data.progress : [];
      sessions = Array.isArray(data.sessions) ? data.sessions : [];
      writeData(STORAGE_USERS, users);
      writeData(STORAGE_PROGRESS, progressList);
      writeData(STORAGE_SESSIONS, sessions);
      renderChooseProfile();
      alert("Khôi phục dữ liệu thành công!");
    } catch {
      alert("Không đọc được file sao lưu.");
    }
  };
  reader.readAsText(file);
  importFileInput.value = "";
});

// =========================================================
// Profile Selection & Session Management
// =========================================================
function selectProfile(id) {
  currentUserId = Number(id);
  const user = getCurrentUser();
  if (!user) return;

  user.lastActiveAt = new Date().toISOString();
  writeData(STORAGE_USERS, users);

  // Resume open session or create a new one
  const openSession = sessions.find(
    (s) => s.userId === currentUserId && s.endAt === null
  );
  if (openSession) {
    currentSessionId = openSession.sessionId;
  } else {
    const newSession = {
      sessionId: Date.now(),
      userId: currentUserId,
      startAt: new Date().toISOString(),
      endAt: null,
      lessonsCompleted: [],
      lessonScores: [],
      totalScore: 0
    };
    sessions.push(newSession);
    currentSessionId = newSession.sessionId;
    writeData(STORAGE_SESSIONS, sessions);
  }

  currentLesson = null;
  catalogView.classList.remove("is-hidden");
  lessonView.classList.add("is-hidden");

  renderWorkspaceHeader();
  renderSubjectsAndFilters();
  updateWorkspaceProgress();
  renderLessonGrid();
  showScreen("workspace");
}

function endCurrentSessionAndShowSummary() {
  const session = sessions.find(
    (s) => s.sessionId === currentSessionId && s.userId === currentUserId
  );
  if (session && session.endAt === null) {
    session.endAt = new Date().toISOString();
    writeData(STORAGE_SESSIONS, sessions);
  }
  renderSessionSummary(session);
  currentSessionId = null;
  showScreen("summary");
}

// =========================================================
// Screen 03: Learning Workspace (Catalog + Lesson + Offline)
// =========================================================
function renderWorkspaceHeader() {
  const user = getCurrentUser();
  if (!user) return;
  document.getElementById("workspace-avatar").textContent = user.avatar || "HV";
  document.getElementById("workspace-profile-name").textContent = user.name;
  document.getElementById("autosave-text-catalog").textContent = `Đã lưu tiến độ vào hồ sơ ${user.name}`;
  document.getElementById("autosave-text").textContent = `Đã lưu tiến độ vào hồ sơ ${user.name}`;
  document.getElementById("workspace-nav-lesson").textContent = currentLesson
    ? `${currentLesson.subject} · ${currentLesson.title}`
    : "Chọn môn & Bài học";
}

function renderSubjectsAndFilters() {
  const subjects = ["all"];
  LESSONS.forEach((l) => {
    if (!subjects.includes(l.subject)) subjects.push(l.subject);
  });

  const filtersEl = document.getElementById("filters");
  const sidebarSubjectsEl = document.getElementById("sidebar-subjects");

  filtersEl.innerHTML = subjects
    .map((s) => {
      const label = s === "all" ? "Tất cả môn" : s;
      return `<button type="button" class="filter-btn${currentFilter === s ? " active" : ""}" data-filter="${escapeHtml(s)}">${escapeHtml(label)}</button>`;
    })
    .join("");

  sidebarSubjectsEl.innerHTML = subjects
    .map((s) => {
      const label = s === "all" ? "Tất cả môn học" : s;
      return `<button type="button" class="curriculum-item${currentFilter === s ? " is-active" : ""}" data-filter="${escapeHtml(s)}">
        <span class="curriculum-label">${escapeHtml(label)}</span>
      </button>`;
    })
    .join("");

  const handleFilterClick = (subject) => {
    currentFilter = subject;
    if (currentLesson) {
      currentLesson = null;
      lessonView.classList.add("is-hidden");
      catalogView.classList.remove("is-hidden");
      renderWorkspaceHeader();
    }
    renderSubjectsAndFilters();
    renderLessonGrid();
  };

  filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleFilterClick(btn.dataset.filter));
  });
  sidebarSubjectsEl.querySelectorAll(".curriculum-item").forEach((btn) => {
    btn.addEventListener("click", () => handleFilterClick(btn.dataset.filter));
  });
}

function updateWorkspaceProgress() {
  const user = getCurrentUser();
  if (!user) return;
  const pct = getUserProgressPercent(user);
  const doneCount = (user.completedLessons || []).length;

  document.getElementById("sidebar-progress-text").textContent =
    `${pct}% hoàn thành (${doneCount}/${LESSONS.length} bài)`;
  document.getElementById("sidebar-progress-meter").setAttribute("aria-valuenow", String(pct));
  document.getElementById("sidebar-progress-fill").style.width = `${pct}%`;
  document.getElementById("sidebar-offline-stat").textContent =
    `Đã tải ${downloaded.size}/${LESSONS.length} bài học offline`;

  let downloadedSize = 0;
  let remaining = 0;
  let remainingSize = 0;
  LESSONS.forEach((l) => {
    if (downloaded.has(l.id)) {
      downloadedSize += lessonSize(l);
    } else {
      remaining++;
      remainingSize += lessonSize(l);
    }
  });

  document.getElementById("storageText").textContent =
    downloaded.size === 0
      ? "Chưa tải bài nào về máy."
      : `Đã tải ${downloaded.size} bài về máy (~${Math.round(downloadedSize * 10) / 10} KB) — học được khi mất mạng.`;

  const packBtn = document.getElementById("downloadAllBtn");
  packBtn.disabled = remaining === 0;
  packBtn.textContent =
    remaining === 0 ? "Đã tải đủ tất cả bài" : `Tải tất cả bài còn lại (${remaining} bài)`;

  document.getElementById("clearDownloadsBtn").disabled = downloaded.size === 0;

  document.getElementById("packText").textContent =
    remaining === 0
      ? "Bạn đã có đủ bài để học offline hoàn toàn."
      : `Tải 1 lần khi có mạng (~${Math.round(remainingSize * 10) / 10} KB cho ${remaining} bài) để về nhà học không cần mạng.`;

  updateResumeBox();
}

function updateResumeBox() {
  const box = document.getElementById("resumeBox");
  const user = getCurrentUser();
  if (!user) {
    box.classList.add("is-hidden");
    return;
  }
  const lastId = localStorage.getItem(userStorageKey("last"));
  if (!lastId || (user.completedLessons || []).includes(lastId)) {
    box.classList.add("is-hidden");
    return;
  }
  const lesson = LESSONS.find((l) => l.id === lastId);
  if (!lesson) {
    box.classList.add("is-hidden");
    return;
  }
  document.getElementById("resumeText").textContent =
    `Bạn đang học dở: ${lesson.title} (${lesson.subject}). Tiến độ đã được lưu nháp.`;
  box.classList.remove("is-hidden");
}

function renderLessonGrid() {
  const user = getCurrentUser();
  const keyword = normalizeText(searchInput.value.trim());
  lessonGrid.innerHTML = "";

  let visible = 0;
  LESSONS.forEach((lesson) => {
    if (currentFilter !== "all" && lesson.subject !== currentFilter) return;
    if (offlineOnlyCheckbox.checked && !downloaded.has(lesson.id)) return;
    if (
      keyword &&
      !normalizeText(lesson.title + " " + lesson.subject).includes(keyword)
    ) {
      return;
    }

    visible++;
    const isDown = downloaded.has(lesson.id);
    const isDone = user && (user.completedLessons || []).includes(lesson.id);
    const scoreObj = user && (user.scores || []).find((s) => s.lessonId === lesson.id);

    const card = document.createElement("article");
    card.className = "catalog-lesson-card";
    card.innerHTML = `
      <span class="lesson-subject-tag">${escapeHtml(lesson.subject)}</span>
      <h3 class="catalog-lesson-title">${escapeHtml(lesson.title)}</h3>
      <p class="catalog-lesson-meta">${lesson.minutes} phút · ~${lessonSize(lesson)} KB · ${lesson.quiz.length} câu hỏi</p>
      <p class="catalog-lesson-status">
        ${isDone ? "✓ Đã hoàn thành · " : ""}${isDown ? "Đã tải offline" : "Chưa tải offline"}${scoreObj ? ` · Điểm cao nhất: ${scoreObj.score}/${scoreObj.totalQuestions}` : ""}
      </p>
      <div class="catalog-card-actions">
        <button type="button" class="btn-primary btn-compact" data-open="${escapeHtml(lesson.id)}">Học bài này</button>
        <button type="button" class="btn-secondary btn-compact" data-download="${escapeHtml(lesson.id)}">${isDown ? "Xóa tải" : "Tải offline"}</button>
      </div>
    `;
    lessonGrid.appendChild(card);
  });

  emptyText.classList.toggle("is-hidden", visible !== 0);

  lessonGrid.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openLesson(btn.dataset.open));
  });
  lessonGrid.querySelectorAll("[data-download]").forEach((btn) => {
    btn.addEventListener("click", () => toggleDownload(btn.dataset.download));
  });
}

function toggleDownload(id) {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) return;

  if (downloaded.has(id)) {
    downloaded.delete(id);
    try { localStorage.removeItem("hn-lesson-" + id); } catch {}
  } else {
    if (!navigator.onLine) {
      alert("Đang mất mạng nên chưa tải được bài mới. Hãy tải bài khi có mạng, sau đó học offline.");
      return;
    }
    downloaded.add(id);
    writeData("hn-lesson-" + id, lesson);
  }

  saveSet(STORAGE_DOWNLOADED, downloaded);
  updateWorkspaceProgress();
  renderLessonGrid();
  if (currentLesson && currentLesson.id === id) {
    syncLessonDownloadButton();
  }
}

function syncLessonDownloadButton() {
  if (!currentLesson) return;
  const isDown = downloaded.has(currentLesson.id);
  document.getElementById("lvDownloadBtn").textContent =
    isDown ? "✓ Đã tải offline (bấm để xóa)" : "Tải bài để học offline";
}

function openLesson(id) {
  let lesson = null;
  if (!navigator.onLine && !downloaded.has(id)) {
    const cached = readData("hn-lesson-" + id, null);
    if (cached) {
      lesson = cached;
    } else {
      alert("Bài này chưa được tải về máy nên không mở được khi mất mạng. Hãy chọn bài đã tải offline.");
      return;
    }
  } else {
    lesson = LESSONS.find((l) => l.id === id) || readData("hn-lesson-" + id, null);
  }

  if (!lesson) return;

  currentLesson = lesson;
  const user = getCurrentUser();
  if (user) {
    user.currentLesson = lesson.id;
    writeData(STORAGE_USERS, users);
    try { localStorage.setItem(userStorageKey("last"), lesson.id); } catch {}
  }

  // Restore saved progress/draft for this lesson
  const savedDraft = loadObj(userStorageKey("draft-" + lesson.id));
  currentLessonAnswers = lesson.quiz.map((_, qi) =>
    savedDraft[qi] !== undefined ? Number(savedDraft[qi]) : undefined
  );
  currentQuestionIndex = 0;
  questionChecked = false;

  // Render lightweight text content
  document.getElementById("lvSubject").textContent = lesson.subject;
  document.getElementById("lvTitle").textContent = lesson.title;
  document.getElementById("lvMeta").textContent = `${lesson.minutes} phút · ~${lessonSize(lesson)} KB`;

  const goalBox = document.getElementById("lvGoalBox");
  goalBox.classList.toggle("is-hidden", !lesson.goal);
  document.getElementById("lvGoal").textContent = lesson.goal || "";

  const bodyEl = document.getElementById("lvBody");
  bodyEl.innerHTML = (lesson.body || [])
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  const exampleBox = document.getElementById("lvExampleBox");
  exampleBox.classList.toggle("is-hidden", !lesson.examples || lesson.examples.length === 0);
  document.getElementById("lvExamples").innerHTML = (lesson.examples || [])
    .map((ex) => `<li>${escapeHtml(ex)}</li>`)
    .join("");

  const pointsBox = document.getElementById("lvPointsBox");
  pointsBox.classList.toggle("is-hidden", !lesson.points || lesson.points.length === 0);
  document.getElementById("lvPoints").innerHTML = (lesson.points || [])
    .map((pt) => `<li>${escapeHtml(pt)}</li>`)
    .join("");

  syncLessonDownloadButton();
  renderWorkspaceHeader();
  renderCurrentQuestion();

  catalogView.classList.add("is-hidden");
  lessonView.classList.remove("is-hidden");
  window.scrollTo(0, 0);
}

// Step-by-step Quiz Flow: Đọc bài -> Trả lời -> Đúng/Sai -> Giải thích -> Câu tiếp theo
function renderCurrentQuestion() {
  if (!currentLesson) return;
  const quiz = currentLesson.quiz;
  const item = quiz[currentQuestionIndex];
  if (!item) return;

  questionChecked = false;
  document.getElementById("exercise-counter").textContent =
    `Câu hỏi 0${currentQuestionIndex + 1} / 0${quiz.length}`;
  document.getElementById("exercise-question").textContent = item.q;

  const hintBtn = document.getElementById("hint-btn");
  const hintText = document.getElementById("hint-text");
  hintBtn.classList.toggle("is-hidden", !item.hint);
  hintBtn.textContent = "Xem gợi ý";
  hintText.classList.add("is-hidden");
  hintText.textContent = item.hint ? `Gợi ý: ${item.hint}` : "";

  const feedbackEl = document.getElementById("quiz-feedback");
  feedbackEl.classList.add("is-hidden");
  feedbackEl.className = "quiz-feedback is-hidden";

  document.getElementById("check-answer-btn").classList.remove("is-hidden");
  document.getElementById("next-question-btn").classList.add("is-hidden");

  renderQuestionOptions(item);
}

function renderQuestionOptions(item) {
  const container = document.getElementById("answer-options");
  const chosenIdx = currentLessonAnswers[currentQuestionIndex];
  container.innerHTML = "";

  item.options.forEach((optText, oi) => {
    const isSelected = chosenIdx === oi;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `answer-option${isSelected ? " is-selected" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(isSelected));
    btn.disabled = questionChecked;

    if (questionChecked) {
      if (oi === item.answer) btn.classList.add("opt-correct");
      else if (isSelected && oi !== item.answer) btn.classList.add("opt-wrong");
    }

    btn.innerHTML = `
      <span class="option-radio">${isSelected ? "◉" : "○"}</span>
      <span>${"ABCD"[oi]}. ${escapeHtml(optText)}</span>
    `;
    btn.addEventListener("click", () => {
      if (questionChecked) return;
      currentLessonAnswers[currentQuestionIndex] = oi;
      saveDraftAnswers();
      renderQuestionOptions(item);
    });
    container.appendChild(btn);
  });
}

function saveDraftAnswers() {
  if (!currentLesson) return;
  const draft = {};
  currentLessonAnswers.forEach((val, idx) => {
    if (val !== undefined) draft[idx] = val;
  });
  writeData(userStorageKey("draft-" + currentLesson.id), draft);
}

document.getElementById("hint-btn").addEventListener("click", () => {
  const hintText = document.getElementById("hint-text");
  const hintBtn = document.getElementById("hint-btn");
  const hidden = hintText.classList.toggle("is-hidden");
  hintBtn.textContent = hidden ? "Xem gợi ý" : "Ẩn gợi ý";
});

document.getElementById("check-answer-btn").addEventListener("click", () => {
  if (!currentLesson) return;
  const item = currentLesson.quiz[currentQuestionIndex];
  const chosen = currentLessonAnswers[currentQuestionIndex];
  const feedbackEl = document.getElementById("quiz-feedback");

  if (chosen === undefined) {
    feedbackEl.className = "quiz-feedback is-wrong";
    feedbackEl.textContent = "Bạn hãy chọn một đáp án trước khi kiểm tra nhé.";
    feedbackEl.classList.remove("is-hidden");
    return;
  }

  questionChecked = true;
  renderQuestionOptions(item);

  const isCorrect = chosen === item.answer;
  feedbackEl.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
  feedbackEl.textContent =
    (isCorrect
      ? "Chính xác! "
      : `Chưa đúng. Đáp án đúng là ${"ABCD"[item.answer]}. ${item.options[item.answer]}. `) +
    (item.explanation ? `Giải thích: ${item.explanation}` : "");
  feedbackEl.classList.remove("is-hidden");

  document.getElementById("check-answer-btn").classList.add("is-hidden");
  const nextBtn = document.getElementById("next-question-btn");
  const isLast = currentQuestionIndex >= currentLesson.quiz.length - 1;
  nextBtn.textContent = isLast ? "Hoàn thành bài tập →" : "Câu tiếp theo →";
  nextBtn.classList.remove("is-hidden");
});

document.getElementById("next-question-btn").addEventListener("click", () => {
  if (!currentLesson) return;
  if (currentQuestionIndex < currentLesson.quiz.length - 1) {
    currentQuestionIndex++;
    renderCurrentQuestion();
  } else {
    finishLessonQuiz();
  }
});

function finishLessonQuiz() {
  const graded = gradeQuiz(currentLesson, currentLessonAnswers);
  const user = getCurrentUser();
  if (!user) return;

  // Keep highest score rule
  const existingScore = (user.scores || []).find((s) => s.lessonId === currentLesson.id);
  const bestScore = existingScore ? Math.max(existingScore.score, graded.correct) : graded.correct;

  if (existingScore) {
    existingScore.score = bestScore;
    existingScore.totalQuestions = graded.total;
  } else {
    user.scores.push({
      lessonId: currentLesson.id,
      score: bestScore,
      totalQuestions: graded.total
    });
  }

  if (graded.passed && !user.completedLessons.includes(currentLesson.id)) {
    user.completedLessons.push(currentLesson.id);
  }
  user.lastActiveAt = new Date().toISOString();
  writeData(STORAGE_USERS, users);

  // Update progressList table
  const progEntry = progressList.find(
    (p) => p.userId === currentUserId && p.lessonId === currentLesson.id
  );
  if (progEntry) {
    progEntry.score = bestScore;
    progEntry.totalQuestions = graded.total;
    progEntry.completed = progEntry.completed || graded.passed;
    progEntry.currentQuestion = graded.total;
    progEntry.answers = currentLessonAnswers.slice();
    progEntry.attempts = (progEntry.attempts || 1) + 1;
    progEntry.updatedAt = new Date().toISOString();
  } else {
    progressList.push({
      userId: currentUserId,
      lessonId: currentLesson.id,
      score: bestScore,
      totalQuestions: graded.total,
      completed: graded.passed,
      currentQuestion: graded.total,
      answers: currentLessonAnswers.slice(),
      attempts: 1,
      updatedAt: new Date().toISOString()
    });
  }
  writeData(STORAGE_PROGRESS, progressList);

  // Update active session
  const session = sessions.find(
    (s) => s.sessionId === currentSessionId && s.userId === currentUserId
  );
  if (session) {
    const sScore = session.lessonScores.find((x) => x.lessonId === currentLesson.id);
    if (sScore) sScore.score = graded.correct;
    else session.lessonScores.push({ lessonId: currentLesson.id, score: graded.correct });

    if (graded.passed && !session.lessonsCompleted.includes(currentLesson.id)) {
      session.lessonsCompleted.push(currentLesson.id);
    }
    session.totalScore = session.lessonScores.reduce((sum, x) => sum + x.score, 0);
    writeData(STORAGE_SESSIONS, sessions);
  }

  if (graded.passed) {
    try {
      localStorage.removeItem(userStorageKey("draft-" + currentLesson.id));
      if (localStorage.getItem(userStorageKey("last")) === currentLesson.id) {
        localStorage.removeItem(userStorageKey("last"));
      }
    } catch {}
  }

  updateWorkspaceProgress();
  renderLessonGrid();

  // Open Screen 04 Modal
  document.getElementById("modal-continue-title").textContent = graded.passed
    ? "Hoàn thành bài tập! Bạn muốn tiếp tục hoạt động?"
    : `Bạn đúng ${graded.correct}/${graded.total} câu (cần từ ${graded.passMark} câu để đạt).`;
  document.getElementById("modal-xp-badge").textContent =
    `Kết quả: ${graded.correct}/${graded.total} câu đúng • Tiến độ đã được lưu vào hồ sơ ${user.name}`;
  modalContinue.classList.remove("is-hidden");
}

// Workspace Event Listeners
document.getElementById("backBtn").addEventListener("click", () => {
  currentLesson = null;
  lessonView.classList.add("is-hidden");
  catalogView.classList.remove("is-hidden");
  renderWorkspaceHeader();
  updateWorkspaceProgress();
  renderLessonGrid();
});

document.getElementById("lvDownloadBtn").addEventListener("click", () => {
  if (currentLesson) toggleDownload(currentLesson.id);
});

document.getElementById("downloadAllBtn").addEventListener("click", () => {
  if (!navigator.onLine) {
    alert("Đang mất mạng nên chưa tải được bài mới. Hãy tải gói khi có mạng, sau đó học offline.");
    return;
  }
  LESSONS.forEach((l) => {
    if (!downloaded.has(l.id)) {
      downloaded.add(l.id);
      writeData("hn-lesson-" + l.id, l);
    }
  });
  saveSet(STORAGE_DOWNLOADED, downloaded);
  updateWorkspaceProgress();
  renderLessonGrid();
});

document.getElementById("clearDownloadsBtn").addEventListener("click", () => {
  downloaded.forEach((id) => {
    try { localStorage.removeItem("hn-lesson-" + id); } catch {}
  });
  downloaded.clear();
  saveSet(STORAGE_DOWNLOADED, downloaded);
  updateWorkspaceProgress();
  renderLessonGrid();
  syncLessonDownloadButton();
});

document.getElementById("resumeBtn").addEventListener("click", () => {
  const lastId = localStorage.getItem(userStorageKey("last"));
  if (lastId) openLesson(lastId);
});

searchInput.addEventListener("input", renderLessonGrid);
offlineOnlyCheckbox.addEventListener("change", renderLessonGrid);

document.getElementById("workspace-profile-switcher").addEventListener("click", () => {
  renderChooseProfile();
  showScreen("choose");
});

document.getElementById("end-session-sidebar-btn").addEventListener("click", () => {
  endCurrentSessionAndShowSummary();
});

// =========================================================
// Screen 04: Continue Activity Modal
// =========================================================
document.getElementById("modal-close-btn").addEventListener("click", () => {
  modalContinue.classList.add("is-hidden");
});

document.getElementById("modal-continue-btn").addEventListener("click", () => {
  modalContinue.classList.add("is-hidden");
  currentLesson = null;
  lessonView.classList.add("is-hidden");
  catalogView.classList.remove("is-hidden");
  renderWorkspaceHeader();
  updateWorkspaceProgress();
  renderLessonGrid();
});

document.getElementById("modal-switch-profile-btn").addEventListener("click", () => {
  modalContinue.classList.add("is-hidden");
  renderChooseProfile();
  showScreen("choose");
});

document.getElementById("modal-end-session-btn").addEventListener("click", () => {
  modalContinue.classList.add("is-hidden");
  endCurrentSessionAndShowSummary();
});

// =========================================================
// Screen 05: Session Summary
// =========================================================
function renderSessionSummary(session) {
  const user = getCurrentUser();
  if (!user) return;

  const pct = getUserProgressPercent(user);
  const completedInSession = session ? session.lessonsCompleted.length : 0;
  const totalScore = session ? session.totalScore : 0;

  document.getElementById("summary-avatar").textContent = user.avatar || "HV";
  document.getElementById("summary-profile-name").textContent = user.name;
  document.getElementById("summary-subtitle").textContent =
    `Tiến độ học tập của ${user.name} đã được cập nhật trên thiết bị này.`;
  document.getElementById("summary-xp-badge").textContent =
    `${totalScore} câu trả lời đúng trong phiên học`;
  document.getElementById("summary-lesson-name").textContent =
    currentLesson ? `${currentLesson.subject} · ${currentLesson.title}` : "Chưa mở bài học";
  document.getElementById("summary-exercises-count").textContent =
    `${completedInSession} bài học`;
  document.getElementById("summary-progress-status").textContent = `${pct}% hoàn thành`;
  document.getElementById("summary-save-text").textContent =
    `Đã lưu cục bộ vào hồ sơ ${user.name}`;
}

document.getElementById("summary-continue-btn").addEventListener("click", () => {
  selectProfile(currentUserId);
});

document.getElementById("summary-switch-btn").addEventListener("click", () => {
  currentUserId = null;
  renderChooseProfile();
  showScreen("choose");
});

// =========================================================
// Network & Offline Status + Service Worker
// =========================================================
function updateNetworkUI() {
  const pill = document.getElementById("netStatus");
  const banner = document.getElementById("weakNetBanner");
  const conn = navigator.connection;
  let weak = !navigator.onLine;

  if (conn) {
    if (conn.saveData) weak = true;
    if (["slow-2g", "2g", "3g"].includes(conn.effectiveType)) weak = true;
  }

  if (navigator.onLine) {
    pill.textContent = "Đang trực tuyến";
    pill.classList.remove("offline");
  } else {
    pill.textContent = "Đang ngoại tuyến";
    pill.classList.add("offline");
  }

  banner.classList.toggle("is-hidden", !weak);
}

window.addEventListener("online", updateNetworkUI);
window.addEventListener("offline", updateNetworkUI);
if (navigator.connection && navigator.connection.addEventListener) {
  navigator.connection.addEventListener("change", updateNetworkUI);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// =========================================================
// Initial Route
// =========================================================
updateNetworkUI();
if (users.length > 0) {
  renderChooseProfile();
  showScreen("choose");
} else {
  showScreen("create");
}
