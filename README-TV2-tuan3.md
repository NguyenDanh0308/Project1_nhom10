# Học Nhẹ — Phần TV2 tuần 3: Nội dung và chức năng học tập

Người thực hiện: TV2 — Dương Hoàng Huy

## Đã làm xong

1. Đưa 3 bài học mẫu tuần 2 vào website, hiển thị đầy đủ: mục tiêu bài học, kiến thức chính, ví dụ minh họa, ý chính cần nhớ và bài tập.
   - Toán: Căn bậc hai và cách tính nhanh
   - Tiếng Anh: Thì hiện tại đơn trong 10 phút
   - Tin học: An toàn khi học và dùng Internet
2. Xây dựng dữ liệu bài học trong `lessons.js`: 12 bài, mỗi bài 3 câu hỏi, tổng 36 câu. Mỗi câu có câu hỏi, 4 phương án, đáp án đúng, gợi ý và giải thích.
3. Chức năng chọn đáp án: mỗi câu chọn 1 phương án A/B/C/D, đáp án đang chọn được lưu nháp trên máy.
4. Nút "Xem gợi ý" riêng từng câu: gợi hướng nghĩ, không lộ đáp án, bấm lại để ẩn.
5. Chấm điểm ngay trên máy khi bấm "Nộp bài và chấm điểm". Nếu còn câu chưa chọn, hệ thống nhắc chọn đủ rồi mới chấm.
6. Hiển thị đúng/sai từng câu ngay dưới câu hỏi: câu sai hiện đáp án đúng, kèm giải thích vì sao đúng.
7. Tính điểm và điều kiện hoàn thành: đúng từ 2/3 câu thì bài được tính hoàn thành, điểm và tiến độ lưu trên máy; chưa đạt thì đọc giải thích, học lại và làm lại.
8. Ký hiệu đại diện hồ sơ tự động kiểu tài khoản Google mặc định: JavaScript tự lấy chữ cái đầu của tên, đặt vào hình tròn màu; màu được chọn cố định theo hồ sơ nên cùng một người luôn ra cùng một màu, người học không cần tự chọn ảnh.
9. Nếu thiết bị chỉ có đúng 1 hồ sơ, hệ thống tự vào thẳng hồ sơ đó khi mở web, không hiện màn hình hỏi chọn nữa. Chưa có hồ sơ thì đi tạo hồ sơ, từ 2 hồ sơ trở lên mới hiện màn hình chọn.

## Cấu trúc dữ liệu bài học (thống nhất cho cả nhóm)

```js
{
  id: "toan-can-bac-hai",
  subject: "Toán",
  title: "Căn bậc hai và cách tính nhanh",
  minutes: 8,
  goal: "Mục tiêu bài học...",
  body: ["Đoạn kiến thức 1", "Đoạn kiến thức 2"],
  examples: ["Ví dụ 1...", "Ví dụ 2..."],
  points: ["Ý chính 1", "Ý chính 2"],
  quiz: [
    {
      q: "Căn bậc hai của 81 là bao nhiêu?",
      options: ["7", "8", "9", "18"],
      answer: 2,
      hint: "Số nào nhân với chính nó bằng 81?",
      explanation: "9 × 9 = 81 nên căn bậc hai của 81 là 9."
    }
  ]
}
```

- `answer` là vị trí phương án đúng, tính từ 0 (0 = A, 1 = B, 2 = C, 3 = D).
- `goal` và `examples` là trường không bắt buộc: bài nào chưa có thì giao diện tự ẩn, không lỗi.

## Điểm nối cho TV1 và TV3 khi ghép code

- TV1 (giao diện): các id/class phần học tập đã đặt sẵn — `lvGoal`, `lvBody`, `lvExamples`, `lvPoints`, `lvQuiz`, `quizSubmit`, `quizResult`, class `quiz-item`, `quiz-opt`, `hint-btn`, `quiz-hint`, `quiz-feedback` (`is-correct` / `is-wrong`), `opt-correct`, `opt-wrong`. Đổi giao diện theo Figma chỉ cần sửa HTML/CSS, giữ nguyên id/class này là JavaScript chạy tiếp.
- TV3 (hồ sơ và lưu trữ): sau mỗi lần chấm, hệ thống gọi `window.onQuizGraded(graded)` nếu TV3 đã khai báo hàm này. `graded` gồm `lessonId`, `correct`, `total`, `passMark`, `passed` và `details` từng câu — TV3 dùng để lưu điểm và tiến độ vào đúng hồ sơ người học đang chọn.
- Hàm chấm dùng chung: `window.HocNheTV2.gradeQuiz(lesson, answers)` trả về điểm, đạt/chưa đạt và chi tiết từng câu. `window.HocNheTV2.lessons` là toàn bộ dữ liệu bài học.
- Avatar hồ sơ: `window.HocNheTV2.createProfileAvatar(profile, size)` trả về phần tử hình tròn chứa chữ cái đầu của tên với màu tự chọn cố định theo hồ sơ, TV1 chỉ cần gắn phần tử này vào giao diện chọn hồ sơ. `window.HocNheTV2.profileAvatar(profile)` trả về `{ initial, color }` nếu TV1 muốn tự dựng giao diện.
- Tự vào hồ sơ duy nhất: khi mở web, hệ thống đọc danh sách hồ sơ ở khóa `hn-accounts` (hoặc `hn-profiles`). Đúng 1 hồ sơ thì tự đặt `hn-current-account`, ẩn vùng chọn hồ sơ (`[data-profile-picker]`, `#profilePicker`, `#profileSelect` nếu có), gọi `window.onProfileSelected(profile)` nếu TV3 đã khai báo và phát sự kiện `hocnhe:profile-selected`. Sau khi TV3 tạo hoặc xóa hồ sơ, gọi lại `window.HocNheTV2.autoEnterSingleProfile()` để áp dụng ngay. `window.HocNheTV2.resolveProfileEntry(profiles)` trả về `create` / `enter` / `choose` để TV3 quyết định hiện màn hình nào.

## Kiểm tra đã chạy

- Mở bài mẫu 1: hiện mục tiêu, 3 ví dụ, bấm Xem gợi ý hiện gợi ý.
- Nộp khi chưa chọn đáp án: hệ thống nhắc còn câu chưa chọn, chưa chấm.
- Làm đúng 2/3 câu: hiện Đúng/Sai + giải thích từng câu, bài tính hoàn thành, tiến độ tăng.
- Làm đúng 0/3 câu: chưa hoàn thành, tiến độ không tăng.
- Hiển thị máy tính 1440px và điện thoại 390px: không tràn ngang, không lỗi console.
- Avatar: hồ sơ tên "Huy" ra chữ "H" trong hình tròn màu, cùng một hồ sơ luôn ra cùng một màu.
- Vào hồ sơ: 0 hồ sơ → tạo mới, đúng 1 hồ sơ → tự vào thẳng và ghi `hn-current-account`, từ 2 hồ sơ → hiện màn hình chọn.
