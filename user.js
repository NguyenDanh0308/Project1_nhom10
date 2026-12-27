
let users = [];
let currentUserId = null;
let progress = [];
let sessions = [];
let currentSessionId = null;

function readData(key, fallback) {
    try {
        let data = localStorage.getItem(key);
        return data === null ? fallback : JSON.parse(data);
    } catch (e) {
        return fallback;
    }
}

function writeData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        alert("Không thể lưu dữ liệu. Bộ nhớ trình duyệt có thể đã đầy.");
    }
}

function saveUsers() {
    writeData("project1_users", users);
}

function loadUsers() {
    let data = readData("project1_users", []);
    users = Array.isArray(data) ? data : [];
}

function createProfile() {
    let name = document.getElementById("nameInput").value.trim();
    let grade = document.getElementById("gradeInput").value;
    let avatar = document.getElementById("avatarInput").value.trim();

    if (name === "" || grade === "") {
        alert("Vui lòng nhập tên và chọn lớp!");
        return;
    }

    let newUser = {
        id: Date.now(),
        name: name,
        grade: Number(grade),
        avatar: avatar,
        completedLessons: [],
        scores: [],
        currentLesson: ""
    };

    users.push(newUser);
    saveUsers();
    showProfiles();

    document.getElementById("nameInput").value = "";
    document.getElementById("gradeInput").value = "";
    document.getElementById("avatarInput").value = "";

    alert("Tạo hồ sơ thành công!");
}

function showProfiles() {
    let profileList = document.getElementById("profileList");
    profileList.innerHTML = "";

    if (users.length === 0) {
        let message = document.createElement("p");
        message.textContent = "Chưa có hồ sơ nào. Vui lòng tạo hồ sơ!";
        profileList.appendChild(message);
        return;
    }

    for (let i = 0; i < users.length; i++) {
        let row = document.createElement("p");
        let name = document.createElement("span");
        let button = document.createElement("button");

        name.textContent = (users[i].avatar ? users[i].avatar + " " : "") +
            users[i].name + " - Lớp " + users[i].grade + " ";

        button.type = "button";
        button.textContent = "Chọn";
        button.addEventListener("click", function () {
            selectProfile(users[i].id);
        });

        row.appendChild(name);
        row.appendChild(button);
        profileList.appendChild(row);
    }
}

function selectProfile(id) {
    currentUserId = Number(id);
    currentSessionId = null;

    let user = getCurrentUser();

    if (user === null) {
        alert("Không tìm thấy hồ sơ!");
        currentUserId = null;
        return;
    }

    for (let i = 0; i < sessions.length; i++) {
        if (sessions[i].userId === currentUserId && sessions[i].endAt === null) {
            currentSessionId = sessions[i].sessionId;
            break;
        }
    }

    document.getElementById("profileSection").hidden = true;
    document.getElementById("learningApp").hidden = false;
    document.getElementById("currentProfile").textContent =
        "Đang sử dụng: " + user.name + " - Lớp " + user.grade;

    if (window.HocNheTV2 && typeof window.HocNheTV2.setUser === "function") {
        window.HocNheTV2.setUser(currentUserId);
    }

    showProgress();
    showSessionStatus();
    showSessions();
}

function getCurrentUser() {
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === currentUserId) {
            return users[i];
        }
    }

    return null;
}

function switchProfile() {
    currentUserId = null;
    currentSessionId = null;

    if (window.HocNheTV2 && typeof window.HocNheTV2.setUser === "function") {
        window.HocNheTV2.setUser(null);
    }

    document.getElementById("profileSection").hidden = false;
    document.getElementById("learningApp").hidden = true;
    document.getElementById("currentProfile").textContent = "Chưa chọn hồ sơ";

    showProfiles();
    showProgress();
    showSessionStatus();
    showSessions();
}

function saveProgress() {
    writeData("project1_progress", progress);
}

function loadProgress() {
    let data = readData("project1_progress", []);
    progress = Array.isArray(data) ? data : [];
}

function getLessonTitle(lessonId) {
    if (window.HocNheTV2 && Array.isArray(window.HocNheTV2.lessons)) {
        for (let i = 0; i < window.HocNheTV2.lessons.length; i++) {
            if (window.HocNheTV2.lessons[i].id === lessonId) {
                return window.HocNheTV2.lessons[i].title;
            }
        }
    }

    return lessonId;
}

function saveLessonProgress(lessonId, score, completed, totalQuestions) {
    if (currentUserId === null) {
        return;
    }

    score = Number(score);
    let found = false;

    for (let i = 0; i < progress.length; i++) {
        if (progress[i].userId === currentUserId && progress[i].lessonId === lessonId) {
            progress[i].score = score;
            progress[i].totalQuestions = totalQuestions;
            progress[i].completed = completed;
            progress[i].updatedAt = new Date().toISOString();
            found = true;
            break;
        }
    }

    if (found === false) {
        progress.push({
            userId: currentUserId,
            lessonId: lessonId,
            score: score,
            totalQuestions: totalQuestions,
            completed: completed,
            updatedAt: new Date().toISOString()
        });
    }

    let user = getCurrentUser();

    if (user !== null) {
        if (!Array.isArray(user.completedLessons)) {
            user.completedLessons = [];
        }

        if (!Array.isArray(user.scores)) {
            user.scores = [];
        }

        if (completed && !user.completedLessons.includes(lessonId)) {
            user.completedLessons.push(lessonId);
        }

        let userScoreFound = false;

        for (let i = 0; i < user.scores.length; i++) {
            if (user.scores[i].lessonId === lessonId) {
                user.scores[i].score = score;
                user.scores[i].totalQuestions = totalQuestions;
                userScoreFound = true;
                break;
            }
        }

        if (!userScoreFound) {
            user.scores.push({
                lessonId: lessonId,
                score: score,
                totalQuestions: totalQuestions
            });
        }

        saveUsers();
    }

    if (currentSessionId !== null) {
        for (let i = 0; i < sessions.length; i++) {
            if (sessions[i].sessionId === currentSessionId && sessions[i].userId === currentUserId) {
                let scoreFound = false;

                for (let j = 0; j < sessions[i].lessonScores.length; j++) {
                    if (sessions[i].lessonScores[j].lessonId === lessonId) {
                        sessions[i].lessonScores[j].score = score;
                        scoreFound = true;
                        break;
                    }
                }

                if (scoreFound === false) {
                    sessions[i].lessonScores.push({
                        lessonId: lessonId,
                        score: score
                    });
                }

                if (completed && !sessions[i].lessonsCompleted.includes(lessonId)) {
                    sessions[i].lessonsCompleted.push(lessonId);
                }

                let total = 0;

                for (let j = 0; j < sessions[i].lessonScores.length; j++) {
                    total += sessions[i].lessonScores[j].score;
                }

                sessions[i].totalScore = total;
                break;
            }
        }

        saveSessions();
        showSessions();
    }

    saveProgress();
    showProgress();
}

function showProgress() {
    let progressList = document.getElementById("progressList");
    progressList.innerHTML = "";

    if (currentUserId === null) {
        progressList.textContent = "Vui lòng chọn hồ sơ để xem tiến độ!";
        return;
    }

    let userProgress = [];
    let completedCount = 0;

    for (let i = 0; i < progress.length; i++) {
        if (progress[i].userId === currentUserId) {
            userProgress.push(progress[i]);

            if (progress[i].completed === true) {
                completedCount++;
            }
        }
    }

    if (userProgress.length === 0) {
        progressList.textContent = "Chưa có tiến độ học tập!";
        return;
    }

    let summary = document.createElement("p");
    summary.textContent = "Đã hoàn thành " + completedCount + " / " + userProgress.length + " bài đã học.";
    progressList.appendChild(summary);

    for (let i = 0; i < userProgress.length; i++) {
        let item = document.createElement("p");
        let scoreText = userProgress[i].score + "/" + userProgress[i].totalQuestions + " câu đúng";

        item.textContent = getLessonTitle(userProgress[i].lessonId) +
            " - " + scoreText +
            " - " + (userProgress[i].completed ? "Đã hoàn thành" : "Chưa hoàn thành");

        progressList.appendChild(item);
    }
}

function saveSessions() {
    writeData("project1_sessions", sessions);
}

function loadSessions() {
    let data = readData("project1_sessions", []);
    sessions = Array.isArray(data) ? data : [];

    for (let i = 0; i < sessions.length; i++) {
        if (!Array.isArray(sessions[i].lessonsCompleted)) {
            sessions[i].lessonsCompleted = [];
        }

        if (!Array.isArray(sessions[i].lessonScores)) {
            sessions[i].lessonScores = [];
        }

        if (sessions[i].totalScore === undefined) {
            sessions[i].totalScore = 0;
        }
    }
}

function showSessionStatus() {
    let status = document.getElementById("sessionStatus");

    if (currentUserId === null) {
        status.textContent = "Vui lòng chọn hồ sơ trước!";
    } else if (currentSessionId !== null) {
        status.textContent = "Đang diễn ra phiên học";
    } else {
        status.textContent = "Chưa có phiên học đang diễn ra";
    }
}

function startSession() {
    if (currentUserId === null) {
        alert("Vui lòng chọn hồ sơ trước!");
        return;
    }

    if (currentSessionId !== null) {
        alert("Bạn đang có phiên học!");
        return;
    }

    for (let i = 0; i < sessions.length; i++) {
        if (sessions[i].userId === currentUserId && sessions[i].endAt === null) {
            currentSessionId = sessions[i].sessionId;
            showSessionStatus();
            showSessions();
            alert("Bạn đã có phiên học đang mở!");
            return;
        }
    }

    let newSession = {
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

    saveSessions();
    showSessionStatus();
    showSessions();
    alert("Bắt đầu phiên học thành công!");
}

function endSession() {
    if (currentSessionId === null) {
        alert("Chưa có phiên học nào!");
        return;
    }

    for (let i = 0; i < sessions.length; i++) {
        if (sessions[i].sessionId === currentSessionId && sessions[i].userId === currentUserId) {
            sessions[i].endAt = new Date().toISOString();
            break;
        }
    }

    currentSessionId = null;
    saveSessions();
    showSessionStatus();
    showSessions();
    alert("Đã kết thúc phiên học!");
}

function showSessions() {
    let sessionList = document.getElementById("sessionList");
    sessionList.innerHTML = "";

    if (currentUserId === null) {
        sessionList.textContent = "Vui lòng chọn hồ sơ để xem lịch sử phiên học!";
        return;
    }

    let userSessions = [];

    for (let i = 0; i < sessions.length; i++) {
        if (sessions[i].userId === currentUserId) {
            userSessions.push(sessions[i]);
        }
    }

    if (userSessions.length === 0) {
        sessionList.textContent = "Chưa có phiên học nào!";
        return;
    }

    for (let i = 0; i < userSessions.length; i++) {
        let item = document.createElement("p");
        let start = new Date(userSessions[i].startAt).toLocaleString("vi-VN");
        let end = userSessions[i].endAt === null
            ? "Chưa kết thúc"
            : new Date(userSessions[i].endAt).toLocaleString("vi-VN");

        item.textContent = "Phiên học " + (i + 1) +
            " | Bắt đầu: " + start +
            " | Kết thúc: " + end +
            " | Số bài hoàn thành: " + userSessions[i].lessonsCompleted.length +
            " | Tổng điểm: " + userSessions[i].totalScore;

        sessionList.appendChild(item);
    }
}

window.onQuizGraded = function (graded) {
    saveLessonProgress(
        graded.lessonId,
        graded.correct,
        graded.passed,
        graded.total
    );
};

loadUsers();
loadProgress();
loadSessions();

showProfiles();
showProgress();
showSessionStatus();
showSessions();

document.getElementById("createBtn").addEventListener("click", createProfile);
document.getElementById("switchBtn").addEventListener("click", switchProfile);
document.getElementById("startSessionBtn").addEventListener("click", startSession);
document.getElementById("endSessionBtn").addEventListener("click", endSession);
