# PHÂN TÍCH WEB ĐỐI THỦ & WIREFRAME

## 1. HOCMAI

- Điểm mạnh :
    - **Lộ trình phân cấp cực kỳ bài bản:** Xây dựng khóa học rõ ràng từ Tiểu học đến THPT và luyện thi Đại học (PEN-C, PEN-I, PEN-M), chia theo từng mục tiêu: học cơ bản, nâng cao, và tổng ôn luyện đề.
    - **Đội ngũ giáo viên uy tín:** Tập hợp nhiều giáo viên nổi tiếng, có kinh nghiệm luyện thi lâu năm, phương pháp truyền đạt dễ hiểu và bám sát cấu trúc đề thi của Bộ GD&ĐT.
    - **Hệ thống luyện đề phong phú:** Ngân hàng câu hỏi trắc nghiệm lớn, có phòng luyện thi trực tuyến giúp học sinh làm quen với áp lực thời gian thi thật.
- Điểm yếu :
    - **Tính tương tác trực tiếp chưa cao:** Mô hình chủ yếu là video quay sẵn một chiều; khi gặp bài khó, học sinh phải đặt câu hỏi dưới phần bình luận và chờ trợ giảng giải đáp chứ chưa có phản hồi tức thì theo từng bước làm bài.
    - **Giao diện và trải nghiệm khá truyền thống:** Thiết kế thiên về cổng thông tin khóa học đồ sộ, dễ gây rối mắt cho người mới sử dụng.
    - **Chi phí cao nếu học nhiều môn:** Học phí tính theo từng khóa/từng môn riêng lẻ nên tổng chi phí sẽ khá lớn nếu học sinh cần ôn thi tổ hợp nhiều môn.
    
    **Cơ chế & Phạm vi hỗ trợ offline:**
    
    - **Nền tảng Web:** Hoàn toàn **không hỗ trợ** học offline. Toàn bộ video bài giảng đều chạy qua giao thức streaming được mã hóa (bảo vệ bản quyền DRM) để chống tải lậu, không cho phép cache (lưu đệm) cục bộ để xem lại khi mất mạng. Người dùng chỉ có thể tải về các file tài liệu đính kèm dạng tĩnh (PDF, Word đề thi/tóm tắt lý thuyết) trước khi ngắt kết nối.
    - **Ứng dụng di động (App HOCMAI / HOCMAI Tiểu học):** Có tích hợp tính năng tải video bài giảng và tài liệu về bộ nhớ trong của ứng dụng để xem khi không có Internet (dành cho các khóa học đã đăng ký bản quyền).
    
    **Hạn chế kỹ thuật & Rào cản trải nghiệm:**
    
    - **Không đồng bộ tiến độ tự động khi offline:** Các bài tập tự luyện, phòng luyện thi online và hệ thống tính điểm/xếp hạng bắt buộc phải gửi request trực tiếp lên server để kiểm tra đáp án và ghi nhận kết quả. Nếu mất mạng giữa chừng khi đang làm đề, phiên làm bài thường bị gián đoạn hoặc mất dữ liệu.
    - **Giới hạn quản lý bản quyền (DRM) & Dung lượng:** Video tải về trên app bị khóa trong sandbox (hộp cát) riêng của ứng dụng (không xuất ra thư viện máy được) và tự động vô hiệu hóa ngay khi gói khóa học hết hạn. Ngoài ra, dung lượng video bài giảng dài (30–45 phút/bài) chiếm rất nhiều bộ nhớ thiết bị nếu tải hàng loạt.
    - **Mất hoàn toàn tính năng tương tác:** Các buổi Livestream, khu vực hỏi đáp (Q&A) dưới bài giảng hay thông báo lịch học đều không thể truy cập cục bộ.

## 2. Quizzlet

- **Điểm mạnh:**
    - **Tối ưu hóa khả năng ghi nhớ chủ động:** Áp dụng hiệu quả phương pháp Active Recall (gợi nhớ chủ động) và Spaced Repetition (lặp lại ngắt quãng) thông qua thẻ ghi nhớ (Flashcards).
    - **Đa dạng chế độ tự kiểm tra:** Cho phép chuyển đổi linh hoạt cùng một bộ dữ liệu sang nhiều hình thức như Học (Learn), Kiểm tra (Test), Ghép thẻ (Match) hoặc thi đấu nhóm (Quizlet Live).
    - **Kho học liệu cộng đồng khổng lồ:** Người dùng có thể tìm thấy hàng triệu bộ thẻ có sẵn cho hầu hết mọi môn học, từ ngoại ngữ đến thuật ngữ chuyên ngành đại học, đồng thời tự tạo bộ thẻ cá nhân rất nhanh.
- **Điểm yếu:**
    - **Độ chính xác nội dung không đồng đều:** Do cho phép cộng đồng tự tạo và chia sẻ công khai, nhiều bộ thẻ có sẵn chứa lỗi sai kiến thức hoặc định nghĩa thiếu chuẩn xác.
    - **Chỉ phù hợp cho việc ghi nhớ, không phù hợp học tư duy sâu:** Rất mạnh để học từ vựng, khái niệm, công thức nhưng không giải quyết được các bài toán tư duy logic phức tạp hay tự luận.
    - **Giới hạn tính năng ở bản miễn phí:** Các chế độ học thông minh như Learn hay Test bị giới hạn số lần dùng miễn phí và xuất hiện nhiều quảng cáo gây xao nhãng.
- **Cơ chế & Phạm vi hỗ trợ:**
    - **Ứng dụng di động (iOS & Android):** Hỗ trợ đầy đủ việc học và tạo nội dung khi mất mạng.
        - *Tự động lưu đệm (Auto-caching):* Ứng dụng tự động tải ngầm về máy **8 học phần (sets) được sử dụng gần nhất** nếu người dùng bật tùy chọn *Save sets for offline studying*.
        - *Tải thủ công (Manual Download):* Người dùng có thể nhấn biểu tượng tải xuống trên từng học phần bất kỳ để lưu trữ lâu dài trong mục *Downloaded* trên thiết bị.
        - *Tạo và chỉnh sửa offline:* Cho phép tạo mới hoặc sửa thẻ ghi nhớ ngay cả khi không có kết nối mạng; dữ liệu được lưu vào hàng đợi cục bộ (local queue) và tự động đồng bộ/xuất bản lên đám mây ngay khi có mạng trở lại.
    
    - **Nền tảng Web (Trình duyệt):** Gần như không hỗ trợ offline cho tài khoản miễn phí; tính năng truy cập offline trên trình duyệt bị giới hạn và chỉ khả dụng một phần cho gói trả phí (Quizlet Plus).

- **Cơ chế đồng bộ tiến độ (Offline Sync):**
    - Toàn bộ lịch sử lật thẻ, đánh dấu từ đã thuộc/chưa thuộc khi học offline đều được ghi nhận vào cơ sở dữ liệu cục bộ trên điện thoại. Khi thiết bị kết nối lại Internet và làm mới ứng dụng, hệ thống tự động đối chiếu và đồng bộ tiến độ lên tài khoản chính.
    
- **Hạn chế kỹ thuật & Rào cản trải nghiệm:**
    - **Cắt giảm các chế độ học thông minh & AI:** Khi ở chế độ offline, ứng dụng chỉ cho phép sử dụng 2 chế độ cơ bản là **Flashcards** (Thẻ ghi nhớ) và **Match** (Ghép thẻ). Các chế độ đòi hỏi thuật toán xử lý phức tạp hoặc kết nối server như **Learn** (Học thích ứng), **Test** (Kiểm tra), **Quizlet Live** và gia sư AI (**Q-Chat / Magic Notes**) đều bị khóa.
    - **Giới hạn tính năng âm thanh (Text-to-Speech):** Giọng đọc phát âm tự động (TTS) của các ngôn ngữ chỉ hoạt động offline nếu gói ngôn ngữ đó đã được tải sẵn trong hệ điều hành hoặc đã được cache từ trước; các thẻ mới tạo offline sẽ không có phát âm chuẩn cho đến khi đồng bộ lại.
    - **Rủi ro xung đột dữ liệu (Sync Conflict):** Nếu người dùng chỉnh sửa cùng một bộ thẻ trên cả web lẫn app trong lúc app đang mất mạng, khi kết nối lại dễ xảy ra tình trạng ghi đè phiên bản.

## 3. WIREFRAME

https://www.figma.com/design/iN1T6O6xQvGTZribAx0cKD/Untitled?node-id=9-2&t=eJqXA6CK8XsYB9EF-1