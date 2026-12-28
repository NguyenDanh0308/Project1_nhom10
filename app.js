/* =========================================================
   Học Nhẹ - Object-Oriented Architecture (OOP)
   Modules:
   - TextUtils
   - StorageService
   - ToastNotifier
   - NetworkMonitor
   - LessonRepository
   - ProfileStore
   - QuizEngine
   - HocNheApp
   ========================================================= */

class TextUtils {
  static normalize(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  static escapeHtml(str) {
    return String(str || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  static formatDateLabel(isoStr) {
    if (!isoStr) return "Hôm nay";
    try {
      const date = new Date(isoStr);
      const now = new Date();
      if (date.toDateString() === now.toDateString()) return "Hôm nay";
      return date.toLocaleDateString("vi-VN");
    } catch {
      return "Hôm nay";
    }
  }

  static getInitials(name, chosen) {
    if (chosen && chosen !== "AUTO") return chosen;
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return String(name || "").trim().slice(0, 2).toUpperCase() || "HV";
  }

  static getSubjectClass(subject) {
    const map = {
      "Toán": "subj-toan",
      "Tiếng Anh": "subj-anh",
      "Tin học": "subj-tin",
      "Ngữ văn": "subj-van",
      "Khoa học": "subj-khoa"
    };
    return map[subject] || "subj-default";
  }

  static getSubjectDotHtml(subject) {
    return `<span class="subject-dot ${TextUtils.getSubjectClass(subject)}" aria-hidden="true"></span>`;
  }
}

class StorageService {
  constructor(onError) {
    this.onError = typeof onError === "function" ? onError : null;
  }

  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      if (this.onError) {
        this.onError("Không thể lưu dữ liệu. Bộ nhớ trình duyệt có thể đã đầy.");
      }
      return false;
    }
  }

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors on delete
    }
  }

  readRaw(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  writeRaw(key, value) {
    try {
      localStorage.setItem(key, String(value));
      return true;
    } catch {
      return false;
    }
  }

  readSet(key) {
    const arr = this.read(key, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  writeSet(key, set) {
    return this.write(key, Array.from(set));
  }

  readObject(key) {
    const obj = this.read(key, {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
}

class ToastNotifier {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  show(message, type = "info", duration = 3400) {
    if (!this.container) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    this.container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("is-visible"));

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 250);
    }, duration);
  }
}

class NetworkMonitor {
  constructor(onChange) {
    this.simulatedOffline = false;
    this.onChange = typeof onChange === "function" ? onChange : () => {};
    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener("online", () => this.onChange(this.getStatus()));
    window.addEventListener("offline", () => this.onChange(this.getStatus()));
    if (navigator.connection && navigator.connection.addEventListener) {
      navigator.connection.addEventListener("change", () => this.onChange(this.getStatus()));
    }
  }

  isOffline() {
    return !navigator.onLine || this.simulatedOffline;
  }

  toggleSimulatedOffline() {
    this.simulatedOffline = !this.simulatedOffline;
    this.onChange(this.getStatus());
    return this.simulatedOffline;
  }

  getStatus() {
    const conn = navigator.connection;
    let isWeak = this.isOffline();
    if (conn) {
      if (conn.saveData) isWeak = true;
      if (["slow-2g", "2g", "3g"].includes(conn.effectiveType)) isWeak = true;
    }
    return {
      isOnline: navigator.onLine,
      simulatedOffline: this.simulatedOffline,
      isEffectivelyOffline: this.isOffline(),
      isWeak
    };
  }
}

class LessonRepository {
  static STORAGE_DOWNLOADED = "hn-downloaded";

  constructor(lessons, storage) {
    this.lessons = Array.isArray(lessons) ? lessons : [];
    this.storage = storage;
    this.downloaded = this.storage.readSet(LessonRepository.STORAGE_DOWNLOADED);
  }

  getAll() {
    return this.lessons;
  }

  findById(id) {
    return this.lessons.find((lesson) => lesson.id === id) || null;
  }

  getByGrade(grade) {
    if (!grade || grade === "all") return this.lessons;
    return this.lessons.filter((lesson) => Number(lesson.grade) === Number(grade));
  }

  getSubjects(grade) {
    const subjects = ["all"];
    this.getByGrade(grade).forEach((lesson) => {
      if (!subjects.includes(lesson.subject)) {
        subjects.push(lesson.subject);
      }
    });
    return subjects;
  }

  filter({ grade = "all", subject = "all", keyword = "", offlineOnly = false }) {
    const normalizedKeyword = TextUtils.normalize(String(keyword).trim());
    return this.getByGrade(grade).filter((lesson) => {
      if (subject !== "all" && lesson.subject !== subject) return false;
      if (offlineOnly && !this.isDownloaded(lesson.id)) return false;
      if (normalizedKeyword) {
        const haystack = TextUtils.normalize(`${lesson.title} ${lesson.subject} lop ${lesson.grade}`);
        if (!haystack.includes(normalizedKeyword)) return false;
      }
      return true;
    });
  }

  estimateSizeKB(lesson) {
    const text = JSON.stringify(lesson);
    return Math.max(1, Math.round((text.length / 1024) * 10) / 10);
  }

  isDownloaded(id) {
    return this.downloaded.has(id);
  }

  getLessonForReading(id, isOffline) {
    if (isOffline) {
      if (!this.isDownloaded(id)) return null;
      return this.storage.read(`hn-lesson-${id}`, null) || this.findById(id);
    }
    return this.findById(id) || this.storage.read(`hn-lesson-${id}`, null);
  }

  downloadLesson(id) {
    const lesson = this.findById(id);
    if (!lesson) return null;
    this.downloaded.add(id);
    this.storage.write(`hn-lesson-${id}`, lesson);
    this.storage.writeSet(LessonRepository.STORAGE_DOWNLOADED, this.downloaded);
    return lesson;
  }

  removeDownload(id) {
    const lesson = this.findById(id);
    this.downloaded.delete(id);
    this.storage.remove(`hn-lesson-${id}`);
    this.storage.writeSet(LessonRepository.STORAGE_DOWNLOADED, this.downloaded);
    return lesson;
  }

  downloadByGrade(grade) {
    let count = 0;
    this.getByGrade(grade).forEach((lesson) => {
      if (!this.downloaded.has(lesson.id)) {
        this.downloaded.add(lesson.id);
        this.storage.write(`hn-lesson-${lesson.id}`, lesson);
        count++;
      }
    });
    this.storage.writeSet(LessonRepository.STORAGE_DOWNLOADED, this.downloaded);
    return count;
  }

  clearAllDownloads() {
    this.downloaded.forEach((id) => this.storage.remove(`hn-lesson-${id}`));
    this.downloaded.clear();
    this.storage.writeSet(LessonRepository.STORAGE_DOWNLOADED, this.downloaded);
  }

  getStorageStats(grade) {
    const scopedLessons = this.getByGrade(grade);
    let downloadedSize = 0;
    let remainingScoped = 0;
    let remainingSize = 0;

    this.lessons.forEach((lesson) => {
      if (this.downloaded.has(lesson.id)) {
        downloadedSize += this.estimateSizeKB(lesson);
      }
    });

    scopedLessons.forEach((lesson) => {
      if (!this.downloaded.has(lesson.id)) {
        remainingScoped++;
        remainingSize += this.estimateSizeKB(lesson);
      }
    });

    return {
      downloadedCount: this.downloaded.size,
      totalCount: this.lessons.length,
      downloadedSize: Math.round(downloadedSize * 10) / 10,
      remainingScoped,
      remainingSize: Math.round(remainingSize * 10) / 10
    };
  }
}

class ProfileStore {
  static STORAGE_USERS = "project1_users";
  static STORAGE_PROGRESS = "project1_progress";
  static STORAGE_SESSIONS = "project1_sessions";

  constructor(storage, lessonRepo) {
    this.storage = storage;
    this.lessonRepo = lessonRepo;

    const users = this.storage.read(ProfileStore.STORAGE_USERS, []);
    const progress = this.storage.read(ProfileStore.STORAGE_PROGRESS, []);
    const sessions = this.storage.read(ProfileStore.STORAGE_SESSIONS, []);

    this.users = Array.isArray(users) ? users : [];
    this.progressList = Array.isArray(progress) ? progress : [];
    this.sessions = Array.isArray(sessions) ? sessions : [];

    this.currentUserId = null;
    this.currentSessionId = null;
  }

  getAllUsers() {
    return this.users;
  }

  getCurrentUser() {
    return this.users.find((u) => u.id === this.currentUserId) || null;
  }

  getCurrentSession() {
    return this.sessions.find(
      (s) => s.sessionId === this.currentSessionId && s.userId === this.currentUserId
    ) || null;
  }

  userKey(suffix) {
    const id = this.currentUserId === null ? "guest" : String(this.currentUserId);
    return `hn-user-${id}-${suffix}`;
  }

  createUser({ name, grade, avatarChoice }) {
    const trimmedName = String(name || "").trim();
    if (!trimmedName) {
      return { error: "Vui lòng nhập tên học sinh.", field: "name" };
    }
    if (!grade) {
      return { error: "Vui lòng chọn lớp học.", field: "grade" };
    }
    const isDuplicate = this.users.some(
      (u) => TextUtils.normalize(u.name) === TextUtils.normalize(trimmedName)
    );
    if (isDuplicate) {
      return {
        error: `Hồ sơ "${trimmedName}" đã tồn tại trên thiết bị này. Vui lòng dùng tên khác hoặc quay lại chọn hồ sơ.`,
        field: "name"
      };
    }

    const nowIso = new Date().toISOString();
    const newUser = {
      id: Date.now(),
      name: trimmedName,
      grade: Number(grade),
      avatar: TextUtils.getInitials(trimmedName, avatarChoice),
      createdAt: nowIso,
      lastActiveAt: nowIso,
      completedLessons: [],
      scores: [],
      currentLesson: ""
    };

    this.users.push(newUser);
    if (!this.storage.write(ProfileStore.STORAGE_USERS, this.users)) {
      this.users.pop();
      return { error: "Không thể lưu hồ sơ mới.", field: null };
    }

    return { user: newUser };
  }

  activateUser(userId) {
    this.currentUserId = Number(userId);
    const user = this.getCurrentUser();
    if (!user) return null;

    user.lastActiveAt = new Date().toISOString();
    this.storage.write(ProfileStore.STORAGE_USERS, this.users);

    const openSession = this.sessions.find(
      (s) => s.userId === this.currentUserId && s.endAt === null
    );
    if (openSession) {
      this.currentSessionId = openSession.sessionId;
    } else {
      const newSession = {
        sessionId: Date.now(),
        userId: this.currentUserId,
        startAt: new Date().toISOString(),
        endAt: null,
        lessonsCompleted: [],
        lessonScores: [],
        totalScore: 0
      };
      this.sessions.push(newSession);
      this.currentSessionId = newSession.sessionId;
      this.storage.write(ProfileStore.STORAGE_SESSIONS, this.sessions);
    }

    return { user, attempts };
  }

  endCurrentSession() {
    const session = this.getCurrentSession();
    if (session && session.endAt === null) {
      session.endAt = new Date().toISOString();
      this.storage.write(ProfileStore.STORAGE_SESSIONS, this.sessions);
    }
    this.currentSessionId = null;
    return session;
  }

  clearCurrentUser() {
    this.currentUserId = null;
    this.currentSessionId = null;
  }

  getUserGradeStats(user) {
    if (!user) return { done: 0, total: 0, pct: 0 };
    const gradeLessons = this.lessonRepo.getByGrade(user.grade);
    const total = gradeLessons.length;
    if (total === 0) return { done: 0, total: 0, pct: 0 };
    const completed = Array.isArray(user.completedLessons) ? user.completedLessons : [];
    const done = gradeLessons.filter((l) => completed.includes(l.id)).length;
    return {
      done,
      total,
      pct: Math.min(100, Math.round((done / total) * 100))
    };
  }

  setLastLesson(lessonId) {
    const user = this.getCurrentUser();
    if (!user) return;
    user.currentLesson = lessonId;
    this.storage.write(ProfileStore.STORAGE_USERS, this.users);
    this.storage.writeRaw(this.userKey("last"), lessonId);
  }

  getResumeLesson() {
    const user = this.getCurrentUser();
    if (!user) return null;
    const lastId = this.storage.readRaw(this.userKey("last"));
    if (!lastId || (user.completedLessons || []).includes(lastId)) return null;
    return this.lessonRepo.findById(lastId);
  }

  getLessonProgress(lessonId) {
    return this.progressList.find(
      (p) => p.userId === this.currentUserId && p.lessonId === lessonId
    ) || null;
  }

  getDraftAnswers(lesson) {
    const saved = this.storage.readObject(this.userKey(`draft-${lesson.id}`));
    return lesson.quiz.map((_, qi) =>
      saved[qi] !== undefined ? Number(saved[qi]) : undefined
    );
  }

  saveDraftAnswers(lessonId, answers) {
    const draft = {};
    answers.forEach((val, idx) => {
      if (val !== undefined) draft[idx] = val;
    });
    this.storage.write(this.userKey(`draft-${lessonId}`), draft);
  }

  recordQuizResult(lesson, answers, graded) {
    const user = this.getCurrentUser();
    if (!user) return null;

    if (!Array.isArray(user.scores)) user.scores = [];
    if (!Array.isArray(user.completedLessons)) user.completedLessons = [];

    const existingScore = user.scores.find((s) => s.lessonId === lesson.id);
    const bestScore = existingScore ? Math.max(existingScore.score, graded.correct) : graded.correct;

    if (existingScore) {
      existingScore.score = bestScore;
      existingScore.totalQuestions = graded.total;
    } else {
      user.scores.push({
        lessonId: lesson.id,
        score: bestScore,
        totalQuestions: graded.total
      });
    }

    if (graded.passed && !user.completedLessons.includes(lesson.id)) {
      user.completedLessons.push(lesson.id);
    }
    user.lastActiveAt = new Date().toISOString();
    this.storage.write(ProfileStore.STORAGE_USERS, this.users);

    let attempts = 1;
    const progEntry = this.progressList.find(
      (p) => p.userId === this.currentUserId && p.lessonId === lesson.id
    );
    if (progEntry) {
      attempts = (progEntry.attempts || 1) + 1;
      progEntry.score = bestScore;
      progEntry.totalQuestions = graded.total;
      progEntry.completed = progEntry.completed || graded.passed;
      progEntry.currentQuestion = graded.total;
      progEntry.answers = answers.slice();
      progEntry.attempts = attempts;
      progEntry.updatedAt = new Date().toISOString();
    } else {
      this.progressList.push({
        userId: this.currentUserId,
        lessonId: lesson.id,
        score: bestScore,
        totalQuestions: graded.total,
        completed: graded.passed,
        currentQuestion: graded.total,
        answers: answers.slice(),
        attempts: 1,
        updatedAt: new Date().toISOString()
      });
    }
    this.storage.write(ProfileStore.STORAGE_PROGRESS, this.progressList);

    const session = this.getCurrentSession();
    if (session) {
      const sScore = session.lessonScores.find((x) => x.lessonId === lesson.id);
      if (sScore) sScore.score = graded.correct;
      else session.lessonScores.push({ lessonId: lesson.id, score: graded.correct });

      if (graded.passed && !session.lessonsCompleted.includes(lesson.id)) {
        session.lessonsCompleted.push(lesson.id);
      }
      session.totalScore = session.lessonScores.reduce((sum, x) => sum + x.score, 0);
      this.storage.write(ProfileStore.STORAGE_SESSIONS, this.sessions);
    }

    if (graded.passed) {
      this.storage.remove(this.userKey(`draft-${lesson.id}`));
      if (this.storage.readRaw(this.userKey("last")) === lesson.id) {
        this.storage.remove(this.userKey("last"));
      }
    }

    return { user, attempts };
  }

  exportBackup() {
    return {
      exportedAt: new Date().toISOString(),
      users: this.users,
      progress: this.progressList,
      sessions: this.sessions
    };
  }

  importBackup(data) {
    if (!data || !Array.isArray(data.users)) {
      return false;
    }
    this.users = data.users;
    this.progressList = Array.isArray(data.progress) ? data.progress : [];
    this.sessions = Array.isArray(data.sessions) ? data.sessions : [];
    this.storage.write(ProfileStore.STORAGE_USERS, this.users);
    this.storage.write(ProfileStore.STORAGE_PROGRESS, this.progressList);
    this.storage.write(ProfileStore.STORAGE_SESSIONS, this.sessions);
    return true;
  }
}

class QuizEngine {
  constructor(lesson, initialAnswers = []) {
    this.lesson = lesson;
    this.answers = initialAnswers.slice();
    this.currentIndex = 0;
    this.isChecked = false;
  }

  get total() {
    return this.lesson.quiz.length;
  }

  get currentQuestion() {
    return this.lesson.quiz[this.currentIndex] || null;
  }

  get isLastQuestion() {
    return this.currentIndex >= this.total - 1;
  }

  selectOption(optionIndex) {
    if (this.isChecked) return false;
    this.answers[this.currentIndex] = optionIndex;
    return true;
  }

  checkCurrent() {
    const chosen = this.answers[this.currentIndex];
    if (chosen === undefined) {
      return { missing: true };
    }
    this.isChecked = true;
    const item = this.currentQuestion;
    const isCorrect = chosen === item.answer;
    return {
      missing: false,
      isCorrect,
      correctAnswerIndex: item.answer,
      correctAnswerText: item.options[item.answer],
      explanation: item.explanation || ""
    };
  }

  advance() {
    if (this.isLastQuestion) return false;
    this.currentIndex++;
    this.isChecked = false;
    return true;
  }

  grade() {
    const details = this.lesson.quiz.map((item, qi) => {
      const chosen = this.answers[qi];
      return {
        questionIndex: qi,
        chosen: chosen === undefined ? null : chosen,
        correctAnswer: item.answer,
        isCorrect: chosen === item.answer,
        hint: item.hint || "",
        explanation: item.explanation || ""
      };
    });
    const correct = details.filter((d) => d.isCorrect).length;
    const total = this.total;
    const passMark = Math.ceil((total * 2) / 3);
    return {
      lessonId: this.lesson.id,
      correct,
      total,
      passMark,
      passed: correct >= passMark,
      details
    };
  }
}

class HocNheApp {
  constructor() {
    this.toast = new ToastNotifier("toast-container");
    this.storage = new StorageService((msg) => this.toast.show(msg, "error"));
    this.lessonRepo = new LessonRepository(typeof LESSONS !== "undefined" ? LESSONS : [], this.storage);
    this.profileStore = new ProfileStore(this.storage, this.lessonRepo);
    this.network = new NetworkMonitor((status) => this.renderNetworkStatus(status));

    this.currentFilter = "all";
    this.currentGradeFilter = "all";
    this.currentLesson = null;
    this.quizEngine = null;
    this.selectedAvatar = "AUTO";

    this._cacheElements();
    this._bindEvents();
    this._registerServiceWorker();
  }

  _cacheElements() {
    this.screens = {
      create: document.getElementById("screen-create-profile"),
      choose: document.getElementById("screen-choose-profile"),
      workspace: document.getElementById("screen-workspace"),
      summary: document.getElementById("screen-session-summary")
    };
    this.modalContinue = document.getElementById("modal-continue-activity");
    this.createForm = document.getElementById("create-profile-form");
    this.profileNameInput = document.getElementById("profile-name");
    this.gradeSelect = document.getElementById("grade-level");
    this.createErrorMsg = document.getElementById("create-error-msg");
    this.avatarButtons = document.querySelectorAll(".avatar-option");
    this.avatarAutoBtn = document.getElementById("avatar-auto-btn");
    this.customAvatarInput = document.getElementById("custom-avatar-input");
    this.backToChooseBtn = document.getElementById("back-to-choose-btn");
    this.profileCardsGrid = document.getElementById("profile-cards-grid");

    this.catalogView = document.getElementById("catalog-view");
    this.lessonView = document.getElementById("lesson-view");
    this.searchInput = document.getElementById("searchInput");
    this.offlineOnlyCheckbox = document.getElementById("offlineOnly");
    this.lessonGrid = document.getElementById("lessonGrid");
    this.emptyText = document.getElementById("emptyText");
    this.importFileInput = document.getElementById("import-backup-file");
  }

  _bindEvents() {
    // Screen 01: Create Profile
    this.profileNameInput.addEventListener("input", () => {
      const val = this.profileNameInput.value.trim();
      this.avatarAutoBtn.textContent = val ? TextUtils.getInitials(val, "AUTO") : "?";
    });

    this.avatarButtons.forEach((btn) => {
      btn.addEventListener("click", () => this.handleAvatarSelect(btn));
    });

    this.customAvatarInput.addEventListener("input", () => {
      document.getElementById("avatar-custom-btn").textContent =
        this.customAvatarInput.value.trim() || "+";
    });

    this.gradeSelect.addEventListener("change", () => {
      this.gradeSelect.classList.toggle("is-placeholder", this.gradeSelect.value === "");
    });

    this.backToChooseBtn.addEventListener("click", () => {
      this.renderChooseProfile();
      this.showScreen("choose");
    });

    this.createForm.addEventListener("submit", (e) => this.handleCreateProfile(e));

    // Screen 02: Backup / Restore
    document.getElementById("export-backup-btn").addEventListener("click", () => this.handleExportBackup());
    document.getElementById("import-backup-btn").addEventListener("click", () => this.importFileInput.click());
    this.importFileInput.addEventListener("change", (e) => this.handleImportBackup(e));

    // Screen 03: Workspace
    document.getElementById("backBtn").addEventListener("click", () => this.showCatalogView());
    document.getElementById("lvDownloadBtn").addEventListener("click", () => {
      if (this.currentLesson) this.toggleDownload(this.currentLesson.id);
    });
    document.getElementById("downloadAllBtn").addEventListener("click", () => this.handleDownloadAll());
    document.getElementById("clearDownloadsBtn").addEventListener("click", () => this.handleClearDownloads());
    document.getElementById("resumeBtn").addEventListener("click", () => {
      const lesson = this.profileStore.getResumeLesson();
      if (lesson) this.openLesson(lesson.id);
    });
    this.searchInput.addEventListener("input", () => this.renderLessonGrid());
    this.offlineOnlyCheckbox.addEventListener("change", () => this.renderLessonGrid());

    document.getElementById("workspace-profile-switcher").addEventListener("click", () => {
      this.renderChooseProfile();
      this.showScreen("choose");
    });
    document.getElementById("end-session-sidebar-btn").addEventListener("click", () => this.endSession());

    // Quiz
    document.getElementById("hint-btn").addEventListener("click", () => this.handleToggleHint());
    document.getElementById("check-answer-btn").addEventListener("click", () => this.handleCheckAnswer());
    document.getElementById("next-question-btn").addEventListener("click", () => this.handleNextQuestion());
    document.getElementById("toggle-last-review-btn").addEventListener("click", () => this.handleToggleLastReview());

    // Screen 04: Modal
    document.getElementById("modal-close-btn").addEventListener("click", () => {
      this.modalContinue.classList.add("is-hidden");
    });
    document.getElementById("modal-continue-btn").addEventListener("click", () => {
      this.modalContinue.classList.add("is-hidden");
      this.showCatalogView();
    });
    document.getElementById("modal-switch-profile-btn").addEventListener("click", () => {
      this.modalContinue.classList.add("is-hidden");
      this.renderChooseProfile();
      this.showScreen("choose");
    });
    document.getElementById("modal-end-session-btn").addEventListener("click", () => {
      this.modalContinue.classList.add("is-hidden");
      this.endSession();
    });

    // Screen 05: Summary
    document.getElementById("summary-continue-btn").addEventListener("click", () => {
      this.selectProfile(this.profileStore.currentUserId);
    });
    document.getElementById("summary-switch-btn").addEventListener("click", () => {
      this.profileStore.clearCurrentUser();
      this.renderChooseProfile();
      this.showScreen("choose");
    });

    // Offline Simulation Toggle
    document.getElementById("simOfflineToggleBtn").addEventListener("click", () => {
      const sim = this.network.toggleSimulatedOffline();
      this.toast.show(
        sim
          ? "Đã bật chế độ mô phỏng Offline. Chỉ các bài đã tải mới mở được."
          : "Đã quay lại chế độ Trực tuyến.",
        sim ? "warn" : "success"
      );
    });
  }

  _registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  start() {
    this.renderNetworkStatus(this.network.getStatus());
    this.renderChooseProfile();
    this.showScreen("choose");
  }

  showScreen(name) {
    Object.entries(this.screens).forEach(([key, el]) => {
      el.classList.toggle("is-hidden", key !== name);
    });
    this.modalContinue.classList.add("is-hidden");
  }

  handleAvatarSelect(btn) {
    this.avatarButtons.forEach((b) => {
      b.classList.remove("is-selected");
      b.setAttribute("aria-checked", "false");
    });
    btn.classList.add("is-selected");
    btn.setAttribute("aria-checked", "true");
    this.selectedAvatar = btn.dataset.avatar || "AUTO";

    if (this.selectedAvatar === "CUSTOM") {
      this.customAvatarInput.classList.remove("is-hidden");
      this.customAvatarInput.focus();
    } else {
      this.customAvatarInput.classList.add("is-hidden");
    }
  }

  handleCreateProfile(e) {
    e.preventDefault();
    this.createErrorMsg.classList.add("is-hidden");

    const avatarChoice =
      this.selectedAvatar === "CUSTOM"
        ? (this.customAvatarInput.value.trim() || "AUTO")
        : this.selectedAvatar;

    const result = this.profileStore.createUser({
      name: this.profileNameInput.value,
      grade: this.gradeSelect.value,
      avatarChoice
    });

    if (result.error) {
      this.createErrorMsg.textContent = result.error;
      this.createErrorMsg.classList.remove("is-hidden");
      if (result.field === "name") this.profileNameInput.focus();
      if (result.field === "grade") this.gradeSelect.focus();
      return;
    }

    this.resetCreateForm();
    this.selectProfile(result.user.id);
    this.toast.show(`Đã tạo hồ sơ ${result.user.name} (Lớp ${result.user.grade})`, "success");
  }

  resetCreateForm() {
    this.createForm.reset();
    this.gradeSelect.classList.add("is-placeholder");
    this.selectedAvatar = "AUTO";
    this.avatarAutoBtn.textContent = "?";
    document.getElementById("avatar-custom-btn").textContent = "+";
    this.customAvatarInput.value = "";
    this.customAvatarInput.classList.add("is-hidden");
    this.avatarButtons.forEach((b) => {
      const isAuto = b.dataset.avatar === "AUTO";
      b.classList.toggle("is-selected", isAuto);
      b.setAttribute("aria-checked", String(isAuto));
    });
  }

  handleExportBackup() {
    const payload = this.profileStore.exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hoc-nhe-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    this.toast.show("Đã xuất file sao lưu hoc-nhe-backup.json", "success");
  }

  handleImportBackup(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!this.profileStore.importBackup(data)) {
          this.toast.show("File sao lưu không hợp lệ.", "error");
          return;
        }
        this.renderChooseProfile();
        this.toast.show("Khôi phục dữ liệu thành công!", "success");
      } catch {
        this.toast.show("Không đọc được file sao lưu.", "error");
      }
    };
    reader.readAsText(file);
    this.importFileInput.value = "";
  }

  renderChooseProfile() {
    this.profileCardsGrid.innerHTML = "";

    this.profileStore.getAllUsers().forEach((user) => {
      const stats = this.profileStore.getUserGradeStats(user);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "choose-profile-card";
      card.innerHTML = `
        <div class="choose-card-identity">
          <div class="choose-avatar">${TextUtils.escapeHtml(user.avatar || TextUtils.getInitials(user.name, "AUTO"))}</div>
          <div class="choose-card-meta">
            <div class="choose-card-name">${TextUtils.escapeHtml(user.name)}</div>
            <div class="choose-card-date">Hoạt động gần nhất: ${TextUtils.escapeHtml(TextUtils.formatDateLabel(user.lastActiveAt))}</div>
          </div>
        </div>
        <div class="choose-card-progress-row">
          <span class="choose-card-progress-label">Tiến độ Lớp ${TextUtils.escapeHtml(user.grade)}: ${stats.pct}%</span>
          <span class="choose-card-count">${stats.done}/${stats.total} bài</span>
        </div>
        <div class="choose-progress-bar">
          <div class="choose-progress-fill" style="width: ${stats.pct}%"></div>
        </div>
        <div class="choose-card-tag">Lớp ${TextUtils.escapeHtml(user.grade)} • Học tập cá nhân</div>
      `;
      card.addEventListener("click", () => this.selectProfile(user.id));
      this.profileCardsGrid.appendChild(card);
    });

    const addCard = document.createElement("button");
    addCard.type = "button";
    addCard.className = "add-profile-card";
    addCard.innerHTML = `
      <div class="add-profile-icon">+</div>
      <div class="add-profile-title">Thêm hồ sơ mới</div>
      <div class="add-profile-desc">Tạo hồ sơ theo lớp học riêng trên thiết bị này</div>
    `;
    addCard.addEventListener("click", () => {
      this.createErrorMsg.classList.add("is-hidden");
      this.backToChooseBtn.classList.remove("is-hidden");
      this.showScreen("create");
    });
    this.profileCardsGrid.appendChild(addCard);
  }

  selectProfile(userId) {
    const user = this.profileStore.activateUser(userId);
    if (!user) return;

    this.currentGradeFilter = String(user.grade || "all");
    this.currentFilter = "all";
    this.currentLesson = null;
    this.quizEngine = null;

    this.catalogView.classList.remove("is-hidden");
    this.lessonView.classList.add("is-hidden");

    this.renderWorkspaceHeader();
    this.renderGradeFilters();
    this.renderSubjectsAndFilters();
    this.updateWorkspaceProgress();
    this.renderLessonGrid();
    this.showScreen("workspace");
  }

  showCatalogView() {
    this.currentLesson = null;
    this.quizEngine = null;
    this.lessonView.classList.add("is-hidden");
    this.catalogView.classList.remove("is-hidden");
    this.renderWorkspaceHeader();
    this.updateWorkspaceProgress();
    this.renderLessonGrid();
  }

  renderWorkspaceHeader() {
    const user = this.profileStore.getCurrentUser();
    if (!user) return;
    document.getElementById("workspace-avatar").textContent = user.avatar || "HV";
    document.getElementById("workspace-profile-name").textContent = user.name;
    document.getElementById("workspace-profile-grade").textContent = `Lớp ${user.grade} · Đổi hồ sơ`;
    document.getElementById("sidebar-grade-badge").textContent = `Lớp ${user.grade}`;
    document.getElementById("autosave-text-catalog").textContent = `Đã lưu tiến độ vào hồ sơ ${user.name}`;
    document.getElementById("autosave-text").textContent = `Đã lưu tiến độ vào hồ sơ ${user.name}`;
    document.getElementById("workspace-nav-lesson").textContent = this.currentLesson
      ? `${this.currentLesson.subject} (Lớp ${this.currentLesson.grade}) · ${this.currentLesson.title}`
      : `Chương trình Lớp ${user.grade}`;
  }

  renderGradeFilters() {
    const user = this.profileStore.getCurrentUser();
    const userGrade = user ? String(user.grade) : "6";
    const gradeFiltersEl = document.getElementById("grade-filters");
    if (!gradeFiltersEl) return;

    const options = [
      { value: userGrade, label: `Lớp của tôi (Lớp ${userGrade})` },
      { value: "all", label: "Tất cả lớp (6–9)" }
    ];
    [6, 7, 8, 9].forEach((g) => {
      if (String(g) !== userGrade) {
        options.push({ value: String(g), label: `Lớp ${g}` });
      }
    });

    gradeFiltersEl.innerHTML = options
      .map(
        (opt) =>
          `<button type="button" class="grade-chip${this.currentGradeFilter === opt.value ? " active" : ""}" data-grade="${TextUtils.escapeHtml(opt.value)}">${TextUtils.escapeHtml(opt.label)}</button>`
      )
      .join("");

    gradeFiltersEl.querySelectorAll(".grade-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.currentGradeFilter = btn.dataset.grade;
        this.currentFilter = "all";
        this.renderGradeFilters();
        this.renderSubjectsAndFilters();
        this.updateWorkspaceProgress();
        this.renderLessonGrid();
      });
    });

    const headingEl = document.getElementById("catalog-heading");
    if (headingEl) {
      headingEl.textContent =
        this.currentGradeFilter === "all"
          ? "Tất cả bài học (Lớp 6 – 9)"
          : `Bài học Lớp ${this.currentGradeFilter}`;
    }
  }

  renderSubjectsAndFilters() {
    const subjects = this.lessonRepo.getSubjects(this.currentGradeFilter);
    const gradeScoped = this.lessonRepo.getByGrade(this.currentGradeFilter);
    if (!subjects.includes(this.currentFilter)) {
      this.currentFilter = "all";
    }

    const filtersEl = document.getElementById("filters");
    const sidebarSubjectsEl = document.getElementById("sidebar-subjects");

    filtersEl.innerHTML = subjects
      .map((s) => {
        const dot = s === "all" ? "" : TextUtils.getSubjectDotHtml(s);
        const label = s === "all" ? "Tất cả môn" : s;
        return `<button type="button" class="filter-btn${this.currentFilter === s ? " active" : ""}" data-filter="${TextUtils.escapeHtml(s)}">${dot}${TextUtils.escapeHtml(label)}</button>`;
      })
      .join("");

    sidebarSubjectsEl.innerHTML = subjects
      .map((s) => {
        const count = s === "all"
          ? gradeScoped.length
          : gradeScoped.filter((l) => l.subject === s).length;
        const dot = s === "all" ? "" : TextUtils.getSubjectDotHtml(s);
        const label = s === "all" ? "Tất cả môn học" : s;
        return `<button type="button" class="curriculum-item${this.currentFilter === s ? " is-active" : ""}" data-filter="${TextUtils.escapeHtml(s)}">
          <span class="curriculum-label-group">${dot}<span class="curriculum-label">${TextUtils.escapeHtml(label)}</span></span>
          <span class="curriculum-count">${count}</span>
        </button>`;
      })
      .join("");

    const handleFilterClick = (subject) => {
      this.currentFilter = subject;
      if (this.currentLesson) {
        this.showCatalogView();
      }
      this.renderSubjectsAndFilters();
      this.renderLessonGrid();
    };

    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleFilterClick(btn.dataset.filter));
    });
    sidebarSubjectsEl.querySelectorAll(".curriculum-item").forEach((btn) => {
      btn.addEventListener("click", () => handleFilterClick(btn.dataset.filter));
    });
  }

  updateWorkspaceProgress() {
    const user = this.profileStore.getCurrentUser();
    if (!user) return;

    const gradeStats = this.profileStore.getUserGradeStats(user);
    document.getElementById("sidebar-progress-text").textContent =
      `${gradeStats.pct}% hoàn thành (${gradeStats.done}/${gradeStats.total} bài Lớp ${user.grade})`;
    document.getElementById("sidebar-progress-meter").setAttribute("aria-valuenow", String(gradeStats.pct));
    document.getElementById("sidebar-progress-fill").style.width = `${gradeStats.pct}%`;

    const storageStats = this.lessonRepo.getStorageStats(this.currentGradeFilter);
    document.getElementById("sidebar-offline-stat").textContent =
      `Đã tải ${storageStats.downloadedCount}/${storageStats.totalCount} bài học offline`;

    const scopeLabel = this.currentGradeFilter === "all" ? "tất cả lớp" : `Lớp ${this.currentGradeFilter}`;
    document.getElementById("storageText").textContent =
      storageStats.downloadedCount === 0
        ? "Chưa tải bài nào về máy."
        : `Đã lưu ${storageStats.downloadedCount} bài offline (~${storageStats.downloadedSize} KB) — mở học ngay cả khi mất mạng.`;

    const packBtn = document.getElementById("downloadAllBtn");
    packBtn.disabled = storageStats.remainingScoped === 0;
    packBtn.textContent =
      storageStats.remainingScoped === 0
        ? `Đã tải đủ bài ${scopeLabel}`
        : `Tải gói ${scopeLabel} (${storageStats.remainingScoped} bài)`;

    document.getElementById("clearDownloadsBtn").disabled = storageStats.downloadedCount === 0;

    document.getElementById("packText").textContent =
      storageStats.remainingScoped === 0
        ? `Toàn bộ bài ${scopeLabel} đã sẵn sàng để học ngoại tuyến.`
        : `Tải 1 lần khi có mạng (~${storageStats.remainingSize} KB cho ${storageStats.remainingScoped} bài ${scopeLabel}) để học không cần Internet.`;

    this.updateResumeBox();
  }

  updateResumeBox() {
    const box = document.getElementById("resumeBox");
    const lesson = this.profileStore.getResumeLesson();
    if (!lesson) {
      box.classList.add("is-hidden");
      return;
    }
    document.getElementById("resumeText").textContent =
      `Bạn đang học dở: ${lesson.title} (${lesson.subject} · Lớp ${lesson.grade}). Tiến độ đã được lưu nháp.`;
    box.classList.remove("is-hidden");
  }

  renderLessonGrid() {
    const user = this.profileStore.getCurrentUser();
    const offlineMode = this.network.isOffline();
    const lessons = this.lessonRepo.filter({
      grade: this.currentGradeFilter,
      subject: this.currentFilter,
      keyword: this.searchInput.value,
      offlineOnly: this.offlineOnlyCheckbox.checked
    });

    this.lessonGrid.innerHTML = "";

    lessons.forEach((lesson) => {
      const isDown = this.lessonRepo.isDownloaded(lesson.id);
      const isDone = user && (user.completedLessons || []).includes(lesson.id);
      const scoreObj = user && (user.scores || []).find((s) => s.lessonId === lesson.id);
      const progEntry = this.profileStore.getLessonProgress(lesson.id);
      const attemptsCount = progEntry && progEntry.attempts ? progEntry.attempts : 0;
      const lockedOffline = offlineMode && !isDown;

      const card = document.createElement("article");
      card.className = `catalog-lesson-card${isDone ? " is-done" : ""}${lockedOffline ? " is-offline-locked" : ""}`;
      card.innerHTML = `
        <div class="lesson-card-top">
          <span class="lesson-subject-tag">${TextUtils.getSubjectDotHtml(lesson.subject)}${TextUtils.escapeHtml(lesson.subject)}</span>
          <span class="lesson-grade-tag">Lớp ${TextUtils.escapeHtml(lesson.grade)}</span>
        </div>
        <h3 class="catalog-lesson-title">${TextUtils.escapeHtml(lesson.title)}</h3>
        <p class="catalog-lesson-meta">${lesson.minutes} phút · ${this.lessonRepo.estimateSizeKB(lesson)} KB · ${lesson.quiz.length} câu</p>
        <div class="catalog-lesson-badges">
          ${isDone ? `<span class="status-chip chip-done">Hoàn thành</span>` : ""}
          ${isDown
            ? `<span class="status-chip chip-offline">Đã tải offline</span>`
            : `<span class="status-chip chip-online-only">${offlineMode ? "Cần mạng" : "Chưa tải"}</span>`}
          ${scoreObj ? `<span class="status-chip chip-score">${scoreObj.score}/${scoreObj.totalQuestions}</span>` : ""}
          ${attemptsCount > 0 ? `<span class="status-chip chip-score">${attemptsCount} lần</span>` : ""}
        </div>
        <div class="catalog-card-actions">
          <button type="button" class="btn-primary btn-compact" data-open="${TextUtils.escapeHtml(lesson.id)}">
            ${lockedOffline ? "Cần tải trước" : "Mở bài học"}
          </button>
          <button type="button" class="btn-secondary btn-compact" data-download="${TextUtils.escapeHtml(lesson.id)}">${isDown ? "Xóa tải" : "Tải offline"}</button>
        </div>
      `;
      this.lessonGrid.appendChild(card);
    });

    this.emptyText.classList.toggle("is-hidden", lessons.length !== 0);

    this.lessonGrid.querySelectorAll("[data-open]").forEach((btn) => {
      btn.addEventListener("click", () => this.openLesson(btn.dataset.open));
    });
    this.lessonGrid.querySelectorAll("[data-download]").forEach((btn) => {
      btn.addEventListener("click", () => this.toggleDownload(btn.dataset.download));
    });
  }

  toggleDownload(id) {
    if (this.lessonRepo.isDownloaded(id)) {
      const lesson = this.lessonRepo.removeDownload(id);
      if (lesson) this.toast.show(`Đã xóa bản offline của "${lesson.title}"`, "info");
    } else {
      if (this.network.isOffline()) {
        this.toast.show("Đang ngoại tuyến nên chưa tải được bài mới", "warn");
        return;
      }
      const lesson = this.lessonRepo.downloadLesson(id);
      if (lesson) this.toast.show(`Đã tải "${lesson.title}" để học offline`, "success");
    }

    this.updateWorkspaceProgress();
    this.renderLessonGrid();
    this.syncLessonDownloadButton();
  }

  handleDownloadAll() {
    if (this.network.isOffline()) {
      this.toast.show("Đang ngoại tuyến nên chưa tải được bài mới. Hãy kết nối mạng trước khi tải gói bài học.", "warn");
      return;
    }
    const count = this.lessonRepo.downloadByGrade(this.currentGradeFilter);
    this.updateWorkspaceProgress();
    this.renderLessonGrid();
    if (count > 0) {
      this.toast.show(`Đã tải ${count} bài học để học offline`, "success");
    }
  }

  handleClearDownloads() {
    this.lessonRepo.clearAllDownloads();
    this.updateWorkspaceProgress();
    this.renderLessonGrid();
    this.syncLessonDownloadButton();
    this.toast.show("Đã xóa toàn bộ bài học đã tải offline.", "info");
  }

  syncLessonDownloadButton() {
    if (!this.currentLesson) return;
    const isDown = this.lessonRepo.isDownloaded(this.currentLesson.id);
    document.getElementById("lvDownloadBtn").textContent =
      isDown ? "Đã tải offline" : "Tải offline";
  }

  openLesson(id) {
    const lesson = this.lessonRepo.getLessonForReading(id, this.network.isOffline());
    if (!lesson) {
      this.toast.show(
        "Bài này chưa được tải về máy nên không mở được khi mất mạng. Hãy chọn bài có nhãn 'Sẵn sàng Offline'.",
        "warn"
      );
      return;
    }

    this.currentLesson = lesson;
    this.profileStore.setLastLesson(lesson.id);
    const initialAnswers = this.profileStore.getDraftAnswers(lesson);
    this.quizEngine = new QuizEngine(lesson, initialAnswers);

    const subjTag = document.getElementById("lvSubject");
    subjTag.innerHTML = `${TextUtils.getSubjectDotHtml(lesson.subject)}${TextUtils.escapeHtml(lesson.subject)}`;
    subjTag.className = "lesson-subject-tag";
    document.getElementById("lvGrade").textContent = `Lớp ${lesson.grade}`;
    document.getElementById("lvTitle").textContent = lesson.title;
    document.getElementById("lvMeta").textContent =
      `${lesson.minutes} phút · ${this.lessonRepo.estimateSizeKB(lesson)} KB`;

    document.getElementById("lvGoalBox").classList.toggle("is-hidden", !lesson.goal);
    document.getElementById("lvGoal").textContent = lesson.goal || "";

    document.getElementById("lvBody").innerHTML = (lesson.body || [])
      .map((p) => `<p>${TextUtils.escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("lvExampleBox").classList.toggle(
      "is-hidden",
      !lesson.examples || lesson.examples.length === 0
    );
    document.getElementById("lvExamples").innerHTML = (lesson.examples || [])
      .map((ex) => `<li>${TextUtils.escapeHtml(ex)}</li>`)
      .join("");

    document.getElementById("lvPointsBox").classList.toggle(
      "is-hidden",
      !lesson.points || lesson.points.length === 0
    );
    document.getElementById("lvPoints").innerHTML = (lesson.points || [])
      .map((pt) => `<li>${TextUtils.escapeHtml(pt)}</li>`)
      .join("");

    this.syncLessonDownloadButton();
    this.renderWorkspaceHeader();
    this.renderLastAttemptReview(lesson);
    this.renderCurrentQuestion();

    this.catalogView.classList.add("is-hidden");
    this.lessonView.classList.remove("is-hidden");
    window.scrollTo(0, 0);
  }

  renderQuizStepDots() {
    const dotsEl = document.getElementById("quiz-step-dots");
    if (!dotsEl || !this.quizEngine) return;
    dotsEl.innerHTML = this.quizEngine.lesson.quiz
      .map((_, idx) => {
        const isActive = idx === this.quizEngine.currentIndex;
        const isAnswered = this.quizEngine.answers[idx] !== undefined;
        return `<span class="quiz-dot${isActive ? " is-active" : ""}${isAnswered ? " is-answered" : ""}"></span>`;
      })
      .join("");
  }

  renderCurrentQuestion() {
    if (!this.quizEngine) return;
    const item = this.quizEngine.currentQuestion;
    if (!item) return;

    document.getElementById("exercise-counter").textContent =
      `Câu ${this.quizEngine.currentIndex + 1} / ${this.quizEngine.total}`;
    document.getElementById("exercise-question").textContent = item.q;
    this.renderQuizStepDots();

    const hintBtn = document.getElementById("hint-btn");
    const hintText = document.getElementById("hint-text");
    hintBtn.classList.toggle("is-hidden", !item.hint);
    hintBtn.textContent = "Xem gợi ý";
    hintText.classList.add("is-hidden");
    hintText.textContent = item.hint ? `Gợi ý: ${item.hint}` : "";

    const feedbackEl = document.getElementById("quiz-feedback");
    feedbackEl.className = "quiz-feedback is-hidden";

    document.getElementById("check-answer-btn").classList.remove("is-hidden");
    document.getElementById("next-question-btn").classList.add("is-hidden");

    this.renderQuestionOptions(item);
  }

  renderQuestionOptions(item) {
    const container = document.getElementById("answer-options");
    const chosenIdx = this.quizEngine.answers[this.quizEngine.currentIndex];
    container.innerHTML = "";

    item.options.forEach((optText, oi) => {
      const isSelected = chosenIdx === oi;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `answer-option${isSelected ? " is-selected" : ""}`;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.disabled = this.quizEngine.isChecked;

      if (this.quizEngine.isChecked) {
        if (oi === item.answer) btn.classList.add("opt-correct");
        else if (isSelected && oi !== item.answer) btn.classList.add("opt-wrong");
      }

      btn.innerHTML = `
        <span class="option-badge">${"ABCD"[oi]}</span>
        <span class="option-text">${TextUtils.escapeHtml(optText)}</span>
      `;
      btn.addEventListener("click", () => {
        if (!this.quizEngine.selectOption(oi)) return;
        this.profileStore.saveDraftAnswers(this.currentLesson.id, this.quizEngine.answers);
        this.renderQuestionOptions(item);
        this.renderQuizStepDots();
      });
      container.appendChild(btn);
    });
  }

  handleToggleHint() {
    const hintText = document.getElementById("hint-text");
    const hintBtn = document.getElementById("hint-btn");
    const hidden = hintText.classList.toggle("is-hidden");
    hintBtn.textContent = hidden ? "Xem gợi ý" : "Ẩn gợi ý";
  }

  handleCheckAnswer() {
    if (!this.quizEngine) return;
    const result = this.quizEngine.checkCurrent();
    const feedbackEl = document.getElementById("quiz-feedback");

    if (result.missing) {
      feedbackEl.className = "quiz-feedback is-wrong";
      feedbackEl.textContent = "Bạn hãy chọn một đáp án trước khi kiểm tra nhé.";
      return;
    }

    this.renderQuestionOptions(this.quizEngine.currentQuestion);
    feedbackEl.className = `quiz-feedback ${result.isCorrect ? "is-correct" : "is-wrong"}`;
    feedbackEl.textContent =
      (result.isCorrect
        ? "Chính xác. "
        : `Chưa đúng. Đáp án đúng là ${"ABCD"[result.correctAnswerIndex]}. ${result.correctAnswerText}. `) +
      (result.explanation ? result.explanation : "");

    document.getElementById("check-answer-btn").classList.add("is-hidden");
    const nextBtn = document.getElementById("next-question-btn");
    nextBtn.textContent = this.quizEngine.isLastQuestion ? "Hoàn thành bài tập" : "Câu tiếp theo";
    nextBtn.classList.remove("is-hidden");
  }

  handleNextQuestion() {
    if (!this.quizEngine) return;
    if (this.quizEngine.advance()) {
      this.renderCurrentQuestion();
    } else {
      this.finishQuiz();
    }
  }

  renderReviewListHtml(lesson, answers) {
    const safeAnswers = Array.isArray(answers) ? answers : [];
    return lesson.quiz
      .map((item, idx) => {
        const chosen = safeAnswers[idx];
        const isCorrect = chosen === item.answer;
        const chosenText =
          chosen !== undefined && chosen !== null && item.options[chosen] !== undefined
            ? `${"ABCD"[chosen]}. ${item.options[chosen]}`
            : "Chưa chọn";
        const correctText = `${"ABCD"[item.answer]}. ${item.options[item.answer]}`;
        const detailHtml = isCorrect
          ? `<p class="review-item-detail">Đáp án: ${TextUtils.escapeHtml(correctText)}</p>`
          : `<p class="review-item-detail">Bạn chọn: ${TextUtils.escapeHtml(chosenText)} · Đúng: ${TextUtils.escapeHtml(correctText)}</p>${item.explanation ? `<p class="review-item-explain">${TextUtils.escapeHtml(item.explanation)}</p>` : ""}`;

        return `
          <div class="review-item ${isCorrect ? "is-correct" : "is-wrong"}">
            <div class="review-item-header">
              <span class="review-item-title">Câu ${idx + 1}: ${TextUtils.escapeHtml(item.q)}</span>
              <span class="review-item-badge">${isCorrect ? "Đúng" : "Sai"}</span>
            </div>
            ${detailHtml}
          </div>
        `;
      })
      .join("");
  }

  renderLastAttemptReview(lesson) {
    const bar = document.getElementById("last-attempt-bar");
    const meta = document.getElementById("last-attempt-meta");
    const list = document.getElementById("last-attempt-review");
    const toggleBtn = document.getElementById("toggle-last-review-btn");
    const prog = this.profileStore.getLessonProgress(lesson.id);

    if (!prog || !prog.attempts) {
      bar.classList.add("is-hidden");
      list.classList.add("is-hidden");
      list.innerHTML = "";
      return;
    }

    meta.textContent = `Đã làm ${prog.attempts} lần · Điểm cao nhất ${prog.score}/${prog.totalQuestions}`;
    list.innerHTML = this.renderReviewListHtml(lesson, prog.answers);
    list.classList.add("is-hidden");
    toggleBtn.textContent = "Xem lại lần trước";
    bar.classList.remove("is-hidden");
  }

  handleToggleLastReview() {
    const list = document.getElementById("last-attempt-review");
    const toggleBtn = document.getElementById("toggle-last-review-btn");
    const hidden = list.classList.toggle("is-hidden");
    toggleBtn.textContent = hidden ? "Xem lại lần trước" : "Ẩn xem lại";
  }

  finishQuiz() {
    const graded = this.quizEngine.grade();
    const result = this.profileStore.recordQuizResult(
      this.currentLesson,
      this.quizEngine.answers,
      graded
    );
    if (!result || !result.user) return;

    this.updateWorkspaceProgress();
    this.renderLessonGrid();
    this.renderLastAttemptReview(this.currentLesson);

    document.getElementById("modal-continue-title").textContent = graded.passed
      ? "Hoàn thành bài tập"
      : `Đạt ${graded.correct}/${graded.total} câu (cần từ ${graded.passMark} câu)`;
    document.getElementById("modal-xp-badge").textContent =
      `${graded.correct}/${graded.total} câu đúng · Lần làm thứ ${result.attempts} · Đã lưu vào hồ sơ ${result.user.name}`;
    document.getElementById("modal-review-list").innerHTML =
      this.renderReviewListHtml(this.currentLesson, this.quizEngine.answers);
    this.modalContinue.classList.remove("is-hidden");
  }

  endSession() {
    const session = this.profileStore.endCurrentSession();
    this.renderSessionSummary(session);
    this.showScreen("summary");
  }

  renderSessionSummary(session) {
    const user = this.profileStore.getCurrentUser();
    if (!user) return;
    const stats = this.profileStore.getUserGradeStats(user);
    const completedInSession = session ? session.lessonsCompleted.length : 0;
    const totalScore = session ? session.totalScore : 0;

    document.getElementById("summary-avatar").textContent = user.avatar || "HV";
    document.getElementById("summary-profile-name").textContent = user.name;
    document.getElementById("summary-profile-grade").textContent = `Lớp ${user.grade}`;
    document.getElementById("summary-subtitle").textContent =
      `Tiến độ học tập Lớp ${user.grade} của ${user.name} đã được cập nhật trên thiết bị này.`;
    document.getElementById("summary-xp-badge").textContent =
      `${totalScore} câu trả lời đúng trong phiên học`;
    document.getElementById("summary-lesson-name").textContent =
      this.currentLesson
        ? `${this.currentLesson.subject} (Lớp ${this.currentLesson.grade}) · ${this.currentLesson.title}`
        : "Chưa mở bài học";
    document.getElementById("summary-exercises-count").textContent = `${completedInSession} bài học`;
    document.getElementById("summary-progress-status").textContent =
      `${stats.pct}% hoàn thành (${stats.done}/${stats.total} bài Lớp ${user.grade})`;
    document.getElementById("summary-save-text").textContent = `Đã lưu cục bộ vào hồ sơ ${user.name}`;
  }

  renderNetworkStatus(status) {
    const pill = document.getElementById("netStatus");
    const pillText = document.getElementById("netStatusText");
    const banner = document.getElementById("weakNetBanner");
    const bannerText = document.getElementById("weakNetBannerText");
    const simBtn = document.getElementById("simOfflineToggleBtn");
    const simText = document.getElementById("simOfflineToggleText");

    if (!status.isOnline) {
      pillText.textContent = "Ngoại tuyến";
      pill.classList.add("offline");
      bannerText.textContent =
        "Thiết bị đang ngoại tuyến. Bạn vẫn học và làm bài tập được với các bài đã tải về máy.";
    } else if (status.simulatedOffline) {
      pillText.textContent = "Ngoại tuyến (mô phỏng)";
      pill.classList.add("offline");
      bannerText.textContent =
        "Đang bật chế độ mô phỏng offline. Chỉ các bài đã tải mới mở được.";
    } else {
      pillText.textContent = "Trực tuyến";
      pill.classList.remove("offline");
      bannerText.textContent = "Kết nối yếu. Bạn vẫn có thể học các bài đã tải về máy.";
    }

    if (simBtn && simText) {
      simBtn.classList.toggle("is-active", status.simulatedOffline);
      simText.textContent = status.simulatedOffline ? "Tắt mô phỏng" : "Thử offline";
    }

    banner.classList.toggle("is-hidden", !status.isWeak);

    if (this.profileStore.currentUserId !== null && !this.catalogView.classList.contains("is-hidden")) {
      this.renderLessonGrid();
    }
  }
}

// =========================================================
// Bootstrap
// =========================================================
const app = new HocNheApp();
app.start();
