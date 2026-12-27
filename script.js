
function loadSet(key) {
    try {
        return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch (e) {
        return new Set();
    }
}

function saveSet(key, set) {
    try {
        localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
}

function loadObj(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || "{}");
    } catch (e) {
        return {};
    }
}

function lessonSize(lesson) {
    var text = JSON.stringify(lesson);
    return Math.max(1, Math.round(text.length / 1024 * 10) / 10);
}

function gradeQuiz(lesson, answers) {
    var details = lesson.quiz.map(function (item, qi) {
        var chosen = answers[qi];
        return {
            questionIndex: qi,
            chosen: chosen === undefined ? null : chosen,
            correctAnswer: item.answer,
            isCorrect: chosen === item.answer,
            hint: item.hint || "",
            explanation: item.explanation || ""
        };
    });

    var correct = details.filter(function (d) {
        return d.isCorrect;
    }).length;

    var total = lesson.quiz.length;
    var passMark = Math.ceil(total * 2 / 3);

    return {
        lessonId: lesson.id,
        correct: correct,
        total: total,
        passMark: passMark,
        passed: correct >= passMark,
        details: details
    };
}

window.HocNheTV2 = {
    lessons: LESSONS,
    gradeQuiz: gradeQuiz
};

var downloaded = loadSet("hn-downloaded");
var activeUserId = null;

function userStorageKey(key) {
    var userPart = activeUserId === null ? "guest" : String(activeUserId);
    return "hn-user-" + userPart + "-" + key;
}

var completed = loadSet(userStorageKey("completed"));
var scores = loadObj(userStorageKey("scores"));
var currentFilter = "all";
var currentLesson = null;

var grid = document.getElementById("lessonGrid");
var emptyText = document.getElementById("emptyText");
var searchInput = document.getElementById("searchInput");
var offlineOnly = document.getElementById("offlineOnly");
var lessonView = document.getElementById("lessonView");
var listSection = document.getElementById("bai-hoc");
var filtersContainer = document.getElementById("filters");
var subjects = ["all"];

LESSONS.forEach(function (lesson) {
    if (!subjects.includes(lesson.subject)) {
        subjects.push(lesson.subject);
    }
});

filtersContainer.innerHTML = subjects.map(function (subject) {
    var label = subject === "all" ? "Tất cả" : subject;

    return '<button type="button" class="filter-btn' +
        (subject === "all" ? " active" : "") +
        '" data-filter="' + subject + '">' +
        label +
        '</button>';
}).join("");

function updateProgress() {
    var total = LESSONS.length;
    var done = completed.size;

    document.getElementById("progressPill").textContent =
        done + " / " + total + " bài xong";

    document.getElementById("progressFill").value =
        total ? done / total * 100 : 0;

    document.getElementById("progressText").textContent =
        done === 0
            ? "Bạn chưa hoàn thành bài nào."
            : "Đã hoàn thành " + done + " / " + total + " bài học.";

    var size = 0;

    downloaded.forEach(function (id) {
        var l = LESSONS.find(function (x) {
            return x.id === id;
        });

        if (l) {
            size += lessonSize(l);
        }
    });

    document.getElementById("storageText").textContent =
        downloaded.size === 0
            ? "Chưa tải bài nào về máy."
            : "Đã tải " + downloaded.size +
              " bài về máy, tổng khoảng " +
              (Math.round(size * 10) / 10) +
              " KB — học được khi mất mạng.";

    var remaining = 0;
    var remainingSize = 0;

    LESSONS.forEach(function (l) {
        if (!downloaded.has(l.id)) {
            remaining++;
            remainingSize += lessonSize(l);
        }
    });

    var packBtn = document.getElementById("downloadAllBtn");

    packBtn.disabled = remaining === 0;

    packBtn.textContent =
        remaining === 0
            ? "Đã tải đủ tất cả bài"
            : "Tải tất cả bài còn lại (" + remaining + " bài)";

    document.getElementById("clearDownloadsBtn").disabled =
        downloaded.size === 0;

    document.getElementById("packText").textContent =
        remaining === 0
            ? "Bạn đã có đủ bài để học offline hoàn toàn."
            : "Tải 1 lần khi có mạng tốt (ví dụ ở trường) hết khoảng " +
              (Math.round(remainingSize * 10) / 10) +
              " KB cho " + remaining +
              " bài còn lại, về nhà học không cần mạng nữa.";

    updateResumeBox();
}

function updateResumeBox() {
    var box = document.getElementById("resumeBox");
    var lastId = null;

    try {
        lastId = localStorage.getItem(userStorageKey("last"));
    } catch (e) {}

    if (!lastId || completed.has(lastId)) {
        box.hidden = true;
        return;
    }

    var lesson = LESSONS.find(function (x) {
        return x.id === lastId;
    });

    if (!lesson) {
        box.hidden = true;
        return;
    }

    document.getElementById("resumeText").textContent =
        "Bạn đang học dở bài: " + lesson.title +
        " (" + lesson.subject +
        "). Đáp án quiz đã chọn được lưu nháp trên máy.";

    box.hidden = false;
}

function downloadAll() {
    if (!navigator.onLine) {
        alert("Đang mất mạng nên chưa tải được bài mới. Hãy bấm tải gói khi có mạng, sau đó học offline.");
        return;
    }

    LESSONS.forEach(function (lesson) {
        if (!downloaded.has(lesson.id)) {
            downloaded.add(lesson.id);

            try {
                localStorage.setItem(
                    "hn-lesson-" + lesson.id,
                    JSON.stringify(lesson)
                );
            } catch (e) {}
        }
    });

    saveSet("hn-downloaded", downloaded);
    updateProgress();
    renderGrid();
}

function clearDownloads() {
    downloaded.forEach(function (id) {
        try {
            localStorage.removeItem("hn-lesson-" + id);
        } catch (e) {}
    });

    downloaded.clear();
    saveSet("hn-downloaded", downloaded);
    updateProgress();
    renderGrid();

    if (currentLesson) {
        syncLessonDownloadUI();
    }
}

function renderGrid() {
    var keyword = searchInput.value.trim().toLowerCase();

    grid.innerHTML = "";

    var visible = 0;

    LESSONS.forEach(function (lesson) {
        if (currentFilter !== "all" &&
            lesson.subject !== currentFilter) {
            return;
        }

        if (offlineOnly.checked && !downloaded.has(lesson.id)) {
            return;
        }

        if (
            keyword &&
            (lesson.title + " " + lesson.subject)
                .toLowerCase()
                .indexOf(keyword) === -1
        ) {
            return;
        }

        visible++;

        var card = document.createElement("article");
        card.className = "card lesson-card";

        var isDown = downloaded.has(lesson.id);
        var isDone = completed.has(lesson.id);

        var scoreText =
            scores[lesson.id] !== undefined
                ? "Điểm quiz gần nhất: " +
                  scores[lesson.id] + " / " +
                  lesson.quiz.length
                : "";

        card.innerHTML =
            '<p class="card-subject">' + lesson.subject + "</p>" +
            "<h3>" + lesson.title + "</h3>" +
            '<p class="card-meta">' +
            lesson.minutes + " phút · khoảng " +
            lessonSize(lesson) + " KB · " +
            lesson.quiz.length + " câu quiz</p>" +
            '<p class="card-status">' +
            (isDone ? "Đã hoàn thành. " : "") +
            (isDown ? "Đã tải offline." : "Chưa tải offline.") +
            (scoreText ? " " + scoreText : "") +
            "</p>" +
            '<div class="card-actions">' +
            '<button class="btn btn-primary btn-small" type="button" data-open="' +
            lesson.id + '">Học bài này</button>' +
            '<button class="btn btn-outline btn-small" type="button" data-download="' +
            lesson.id + '">' +
            (isDown ? "Đã tải — bấm để xóa" : "Tải offline") +
            "</button></div>";

        grid.appendChild(card);
    });

    emptyText.hidden = visible !== 0;

    grid.querySelectorAll("[data-open]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openLesson(btn.getAttribute("data-open"));
        });
    });

    grid.querySelectorAll("[data-download]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            toggleDownload(btn.getAttribute("data-download"));
        });
    });
}

function toggleDownload(id) {
    var lesson = LESSONS.find(function (x) {
        return x.id === id;
    });

    if (!lesson) {
        return;
    }

    if (downloaded.has(id)) {
        downloaded.delete(id);

        try {
            localStorage.removeItem("hn-lesson-" + id);
        } catch (e) {}
    } else {
        if (!navigator.onLine) {
            alert("Đang mất mạng nên chưa tải được bài mới. Hãy tải bài khi có mạng, sau đó học offline.");
            return;
        }

        downloaded.add(id);

        try {
            localStorage.setItem(
                "hn-lesson-" + id,
                JSON.stringify(lesson)
            );
        } catch (e) {}
    }

    saveSet("hn-downloaded", downloaded);
    updateProgress();
    renderGrid();

    if (currentLesson && currentLesson.id === id) {
        syncLessonDownloadUI();
    }
}

function syncLessonDownloadUI() {
    var isDown = downloaded.has(currentLesson.id);

    document.getElementById("lvDownloadBtn").textContent =
        isDown ? "Xóa bản tải offline" : "Tải bài này để học offline";

    document.getElementById("lvDownloadedNote").hidden = !isDown;
}

function openLesson(id) {
    var lesson = null;

    if (!navigator.onLine && !downloaded.has(id)) {
        try {
            var cached = localStorage.getItem("hn-lesson-" + id);

            if (cached) {
                lesson = JSON.parse(cached);
            }
        } catch (e) {}

        if (!lesson) {
            alert("Bài này chưa được tải về máy nên không mở được khi mất mạng. Bài đã tải offline vẫn mở bình thường.");
            return;
        }
    }

    if (!lesson) {
        lesson = LESSONS.find(function (x) {
            return x.id === id;
        });
    }

    if (!lesson) {
        return;
    }

    currentLesson = lesson;

    try {
        localStorage.setItem(userStorageKey("last"), lesson.id);
    } catch (e) {}

    document.getElementById("lvSubject").textContent = lesson.subject;
    document.getElementById("lvTitle").textContent = lesson.title;

    document.getElementById("lvMeta").textContent =
        lesson.minutes + " phút · khoảng " +
        lessonSize(lesson) +
        " KB · Học và làm quiz được ngay cả khi mất mạng nếu đã tải bài";

    var goal = document.getElementById("lvGoal");

    goal.hidden = !lesson.goal;
    goal.textContent =
        lesson.goal ? "Mục tiêu bài học: " + lesson.goal : "";

    var exampleBox = document.getElementById("lvExampleBox");
    var examples = document.getElementById("lvExamples");

    examples.innerHTML = "";

    (lesson.examples || []).forEach(function (example) {
        var li = document.createElement("li");
        li.textContent = example;
        examples.appendChild(li);
    });

    exampleBox.hidden =
        !lesson.examples || lesson.examples.length === 0;

    var body = document.getElementById("lvBody");
    body.innerHTML = "";

    lesson.body.forEach(function (para) {
        var p = document.createElement("p");
        p.textContent = para;
        body.appendChild(p);
    });

    var points = document.getElementById("lvPoints");
    points.innerHTML = "";

    lesson.points.forEach(function (point) {
        var li = document.createElement("li");
        li.textContent = point;
        points.appendChild(li);
    });

    var quiz = document.getElementById("lvQuiz");
    quiz.innerHTML = "";

    lesson.quiz.forEach(function (item, qi) {
        var box = document.createElement("div");
        box.className = "quiz-item";

        var q = document.createElement("p");
        q.className = "quiz-q";
        q.textContent = "Câu " + (qi + 1) + ": " + item.q;
        box.appendChild(q);

        item.options.forEach(function (opt, oi) {
            var label = document.createElement("label");
            label.className = "quiz-opt";
            label.setAttribute("data-option", oi);

            var input = document.createElement("input");
            input.type = "radio";
            input.name = "q" + qi;
            input.value = oi;

            label.appendChild(input);
            label.appendChild(
                document.createTextNode(" " + "ABCD"[oi] + ". " + opt)
            );

            box.appendChild(label);
        });

        if (item.hint) {
            var hintBtn = document.createElement("button");
            hintBtn.className = "btn btn-outline btn-small hint-btn";
            hintBtn.type = "button";
            hintBtn.textContent = "Xem gợi ý";

            var hintText = document.createElement("p");
            hintText.className = "quiz-hint";
            hintText.hidden = true;
            hintText.textContent = "Gợi ý: " + item.hint;

            hintBtn.addEventListener("click", function () {
                hintText.hidden = !hintText.hidden;
                hintBtn.textContent =
                    hintText.hidden ? "Xem gợi ý" : "Ẩn gợi ý";
            });

            box.appendChild(hintBtn);
            box.appendChild(hintText);
        }

        var feedback = document.createElement("p");
        feedback.className = "quiz-feedback";
        feedback.id = "quizFeedback" + qi;
        feedback.hidden = true;

        box.appendChild(feedback);
        quiz.appendChild(box);
    });

    var draft = loadObj(userStorageKey("draft-" + lesson.id));

    lesson.quiz.forEach(function (item, qi) {
        if (draft[qi] !== undefined) {
            var saved = quiz.querySelector(
                'input[name="q' + qi + '"][value="' + draft[qi] + '"]'
            );

            if (saved) {
                saved.checked = true;
            }
        }
    });

    document.getElementById("quizResult").textContent =
        scores[lesson.id] !== undefined
            ? "Điểm lần làm gần nhất: " +
              scores[lesson.id] + " / " + lesson.quiz.length
            : "";

    syncLessonDownloadUI();

    listSection.hidden = true;
    lessonView.hidden = false;

    window.scrollTo(0, 0);
}

document.getElementById("backBtn").addEventListener("click", function () {
    lessonView.hidden = true;
    listSection.hidden = false;
    currentLesson = null;
    renderGrid();
    updateProgress();
});

document.getElementById("lvDownloadBtn").addEventListener("click", function () {
    if (currentLesson) {
        toggleDownload(currentLesson.id);
    }
});

document.getElementById("quizSubmit").addEventListener("click", function () {
    if (!currentLesson) {
        return;
    }

    var answers = currentLesson.quiz.map(function (item, qi) {
        var chosen = document.querySelector(
            'input[name="q' + qi + '"]:checked'
        );

        return chosen ? Number(chosen.value) : undefined;
    });

    var result = document.getElementById("quizResult");

    var unanswered = answers.filter(function (a) {
        return a === undefined;
    }).length;

    if (unanswered > 0) {
        result.textContent =
            "Bạn còn " + unanswered +
            " câu chưa chọn đáp án. Chọn đủ " +
            currentLesson.quiz.length +
            " câu rồi nộp lại nhé, bí thì bấm Xem gợi ý.";

        return;
    }

    var graded = gradeQuiz(currentLesson, answers);

    graded.details.forEach(function (detail, qi) {
        var item = currentLesson.quiz[qi];
        var feedback = document.getElementById("quizFeedback" + qi);

        feedback.hidden = false;

        feedback.className =
            "quiz-feedback " +
            (detail.isCorrect ? "is-correct" : "is-wrong");

        feedback.textContent =
            (detail.isCorrect
                ? "Đúng. "
                : "Sai. Đáp án đúng là " +
                  "ABCD"[detail.correctAnswer] + ". " +
                  item.options[detail.correctAnswer] + ". ") +
            (detail.explanation
                ? "Giải thích: " + detail.explanation
                : "");

        var options = document.querySelectorAll(
            '#lvQuiz .quiz-item:nth-child(' +
            (qi + 1) + ') .quiz-opt'
        );

        options.forEach(function (label) {
            var oi = Number(label.getAttribute("data-option"));

            label.classList.toggle(
                "opt-correct",
                oi === detail.correctAnswer
            );

            label.classList.toggle(
                "opt-wrong",
                oi === detail.chosen && !detail.isCorrect
            );
        });
    });

    scores[currentLesson.id] = graded.correct;

    try {
        localStorage.setItem(userStorageKey("scores"), JSON.stringify(scores));
    } catch (e) {}

    if (graded.passed) {
        completed.add(currentLesson.id);
        saveSet(userStorageKey("completed"), completed);

        try {
            localStorage.removeItem(userStorageKey("draft-" + currentLesson.id));

            if (localStorage.getItem(userStorageKey("last")) === currentLesson.id) {
                localStorage.removeItem(userStorageKey("last"));
            }
        } catch (e) {}

        result.textContent =
            "Kết quả: " + graded.correct + " / " + graded.total +
            " câu đúng. Đã tính là hoàn thành bài này (cần đúng từ " +
            graded.passMark + " câu), kết quả đã lưu trên máy.";
    } else {
        result.textContent =
            "Kết quả: " + graded.correct + " / " + graded.total +
            " câu đúng. Đọc giải thích từng câu ở trên, học lại rồi làm lại để hoàn thành bài (cần đúng từ " +
            graded.passMark + " câu).";
    }

    if (typeof window.onQuizGraded === "function") {
        window.onQuizGraded(graded);
    }

    updateProgress();
});

document.getElementById("filters")
    .querySelectorAll(".filter-btn")
    .forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll(".filter-btn").forEach(function (b) {
                b.classList.remove("active");
            });

            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            renderGrid();
        });
    });

searchInput.addEventListener("input", renderGrid);
offlineOnly.addEventListener("change", renderGrid);

document.getElementById("downloadAllBtn")
    .addEventListener("click", downloadAll);

document.getElementById("clearDownloadsBtn")
    .addEventListener("click", clearDownloads);

document.getElementById("resumeBtn").addEventListener("click", function () {
    var lastId = null;

    try {
        lastId = localStorage.getItem(userStorageKey("last"));
    } catch (e) {}

    if (lastId) {
        openLesson(lastId);
    }
});

document.getElementById("lvQuiz").addEventListener("change", function () {
    if (!currentLesson) {
        return;
    }

    var draft = {};

    currentLesson.quiz.forEach(function (item, qi) {
        var chosen = document.querySelector(
            'input[name="q' + qi + '"]:checked'
        );

        if (chosen) {
            draft[qi] = Number(chosen.value);
        }
    });

    try {
        localStorage.setItem(
            userStorageKey("draft-" + currentLesson.id),
            JSON.stringify(draft)
        );
    } catch (e) {}
});

function checkWeakNet() {
    var banner = document.getElementById("weakNetBanner");
    var conn = navigator.connection;
    var weak = false;

    if (conn) {
        if (conn.saveData) {
            weak = true;
        }

        if (
            conn.effectiveType === "slow-2g" ||
            conn.effectiveType === "2g" ||
            conn.effectiveType === "3g"
        ) {
            weak = true;
        }
    }

    if (!navigator.onLine) {
        weak = true;
    }

    banner.hidden = !weak;
}

if (navigator.connection && navigator.connection.addEventListener) {
    navigator.connection.addEventListener("change", checkWeakNet);
}

function updateNetStatus() {
    var pill = document.getElementById("netStatus");

    if (navigator.onLine) {
        pill.textContent = "Đang trực tuyến";
        pill.classList.remove("offline");
    } else {
        pill.textContent =
            "Đang ngoại tuyến — vẫn học được bài đã tải";

        pill.classList.add("offline");
    }
}

window.addEventListener("online", function () {
    updateNetStatus();
    checkWeakNet();
});

window.addEventListener("offline", function () {
    updateNetStatus();
    checkWeakNet();
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {});
    });
}

window.HocNheTV2.setUser = function (userId) {
    activeUserId = userId === null ? null : Number(userId);
    completed = loadSet(userStorageKey("completed"));
    scores = loadObj(userStorageKey("scores"));

    if (currentLesson) {
        currentLesson = null;
        lessonView.hidden = true;
        listSection.hidden = false;
    }

    updateProgress();
    renderGrid();
    updateResumeBox();
};

updateNetStatus();
checkWeakNet();
updateProgress();
renderGrid();
