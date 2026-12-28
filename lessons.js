var LESSONS = [
  // =========================================================
  // LỚP 6
  // =========================================================
  {
    "id": "toan-phan-so",
    "subject": "Toán",
    "grade": 6,
    "title": "Phân số: cộng, trừ hai phân số",
    "minutes": 8,
    "goal": "Biết quy đồng mẫu số, cộng trừ hai phân số cùng mẫu hoặc khác mẫu và rút gọn về phân số tối giản.",
    "body": [
      "Phân số gồm tử số ở trên và mẫu số ở dưới, mẫu số phải khác 0. Hai phân số bằng nhau khi ta nhân hoặc chia cả tử và mẫu với cùng một số khác 0. Đây là cơ sở để quy đồng mẫu số trước khi cộng hoặc trừ.",
      "Muốn cộng hoặc trừ hai phân số khác mẫu, ta quy đồng về cùng một mẫu chung rồi cộng hoặc trừ các tử số, giữ nguyên mẫu. Ví dụ 1/2 cộng 1/3 bằng 3/6 cộng 2/6 bằng 5/6. Nếu cùng mẫu thì cộng trừ tử ngay, không cần quy đồng.",
      "Kết quả nên rút gọn về phân số tối giản bằng cách chia cả tử và mẫu cho ước chung lớn nhất. Ví dụ 6/8 rút gọn thành 3/4. Phân số tối giản giúp đáp án gọn và dễ so sánh với các kết quả khác."
    ],
    "examples": [
      "1/2 + 1/3 = 3/6 + 2/6 = 5/6 (quy đồng về mẫu chung 6).",
      "5/7 − 2/7 = 3/7 (cùng mẫu nên trừ thẳng tử số, giữ nguyên mẫu).",
      "6/8 = (6 ÷ 2)/(8 ÷ 2) = 3/4 (rút gọn về phân số tối giản)."
    ],
    "points": [
      "Khác mẫu phải quy đồng trước khi cộng hoặc trừ tử số",
      "Cùng mẫu: cộng trừ tử, giữ nguyên mẫu",
      "Luôn rút gọn kết quả về phân số tối giản"
    ],
    "quiz": [
      {
        "q": "1/2 + 1/4 bằng bao nhiêu?",
        "options": ["2/6", "3/4", "1/2", "2/4"],
        "answer": 1,
        "hint": "Quy đồng mẫu 4: 1/2 bằng mấy phần 4?",
        "explanation": "1/2 = 2/4, cộng 1/4 được 3/4."
      },
      {
        "q": "Phân số 6/8 rút gọn tối giản thành gì?",
        "options": ["3/4", "2/3", "6/4", "3/8"],
        "answer": 0,
        "hint": "6 và 8 cùng chia hết cho số nào?",
        "explanation": "Chia cả tử và mẫu cho 2: 6/8 = 3/4, đã tối giản."
      },
      {
        "q": "Khi cộng hai phân số khác mẫu, bước đầu tiên là gì?",
        "options": [
          "Cộng hai mẫu số",
          "Cộng hai tử số",
          "Quy đồng mẫu số",
          "Rút gọn tử số"
        ],
        "answer": 2,
        "hint": "Hai phân số khác mẫu có cộng trực tiếp tử với nhau được không?",
        "explanation": "Phải quy đồng mẫu số trước, rồi mới cộng các tử số."
      }
    ]
  },
  {
    "id": "anh-hien-tai-don",
    "subject": "Tiếng Anh",
    "grade": 6,
    "title": "Thì hiện tại đơn trong 10 phút",
    "minutes": 10,
    "goal": "Nhận biết và chia đúng động từ ở thì hiện tại đơn, gồm câu khẳng định, phủ định và dấu hiệu nhận biết.",
    "body": [
      "Thì hiện tại đơn dùng để nói về thói quen, việc lặp lại hằng ngày và sự thật hiển nhiên. Ví dụ: The sun rises in the east (Mặt trời mọc ở hướng đông) là sự thật, còn I go to school by bike every day là thói quen.",
      "Với chủ ngữ he, she, it hoặc một người, một vật, động từ thêm s hoặc es. Ví dụ: She watches TV, He goes to work. Với I, you, we, they, động từ giữ nguyên. Câu phủ định dùng do not hoặc does not, câu hỏi bắt đầu bằng Do hoặc Does.",
      "Dấu hiệu nhận biết thường gặp là always, usually, often, every day, every week. Thấy các từ này trong đề, khả năng cao câu cần chia ở thì hiện tại đơn."
    ],
    "examples": [
      "She watches TV every evening. (Chủ ngữ she nên watch thêm es thành watches.)",
      "They do not go to school on Sunday. (Chủ ngữ they nên phủ định dùng do not, động từ go giữ nguyên.)",
      "Does he like football? — Yes, he does. (Câu hỏi với he bắt đầu bằng Does, động từ like giữ nguyên.)"
    ],
    "points": [
      "Dùng cho thói quen và sự thật hiển nhiên",
      "He / She / It: động từ thêm s hoặc es, phủ định dùng does not",
      "Dấu hiệu: always, usually, often, every..."
    ],
    "quiz": [
      {
        "q": "Chọn câu đúng: She ___ to school every day.",
        "options": ["go", "goes", "going", "gone"],
        "answer": 1,
        "hint": "Chủ ngữ là she và có dấu hiệu every day — động từ cần thêm gì?",
        "explanation": "Chủ ngữ she thuộc nhóm he/she/it nên động từ thêm es: go → goes. Going và gone không dùng trong thì hiện tại đơn khẳng định."
      },
      {
        "q": "Câu phủ định đúng của 'He likes coffee' là gì?",
        "options": [
          "He not like coffee",
          "He does not like coffee",
          "He do not likes coffee",
          "He does not likes coffee"
        ],
        "answer": 1,
        "hint": "Khi đã dùng does not, động từ chính còn giữ s nữa không?",
        "explanation": "Phủ định với he dùng does not, động từ chính trở về nguyên mẫu like (bỏ s). Lựa chọn cuối sai vì giữ cả does và likes."
      },
      {
        "q": "Từ nào là dấu hiệu của thì hiện tại đơn?",
        "options": ["yesterday", "now", "usually", "tomorrow"],
        "answer": 2,
        "hint": "Từ nào chỉ thói quen lặp lại, từ nào chỉ quá khứ / hiện tại đang diễn ra / tương lai?",
        "explanation": "Usually (thường thường) chỉ thói quen nên đi với hiện tại đơn. Yesterday là quá khứ, now là hiện tại tiếp diễn, tomorrow là tương lai."
      }
    ]
  },
  {
    "id": "tin-tep-thu-muc",
    "subject": "Tin học",
    "grade": 6,
    "title": "Tệp, thư mục và quản lý dữ liệu học tập",
    "minutes": 7,
    "goal": "Phân biệt được tệp và thư mục qua phần mở rộng, biết cách đặt tên tệp khoa học và bảo vệ dữ liệu trên máy dùng chung.",
    "body": [
      "Tệp (file) là một đơn vị dữ liệu có tên và phần mở rộng cho biết loại tệp, ví dụ baitap.docx là văn bản, anh.png là hình ảnh. Thư mục (folder) dùng để chứa và nhóm các tệp liên quan, giống ngăn kéo chứa hồ sơ.",
      "Quản lý tốt giúp không mất bài khi cần nộp: đặt tên tệp rõ ràng gồm môn, tên bài và ngày, ví dụ Toan_PhanSo_12-05. Tạo thư mục riêng cho từng môn học và không lưu mọi thứ chung ở màn hình chính.",
      "Khi học trên máy dùng chung, hãy lưu thêm một bản dự phòng vào USB hoặc thư mục riêng của mình và đăng xuất tài khoản sau khi dùng. Không xóa tệp của người khác và không mở tệp lạ tải từ Internet vì có thể chứa mã độc."
    ],
    "examples": [
      "Cấu trúc thư mục gọn: HocTap / Lop6 / Toan / Toan_PhanSo_12-05.docx.",
      "Đuôi .docx là văn bản Word, .xlsx là bảng tính Excel, .png/.jpg là hình ảnh, .mp3 là âm thanh.",
      "Trước khi rời phòng máy trường: lưu bài vào thư mục cá nhân và đăng xuất mọi tài khoản."
    ],
    "points": [
      "Phần mở rộng cho biết loại tệp: .docx văn bản, .png hình ảnh",
      "Đặt tên tệp rõ ràng: Môn_Bài_Ngày, thư mục riêng từng môn",
      "Máy dùng chung: lưu dự phòng, đăng xuất, không xóa tệp của người khác"
    ],
    "quiz": [
      {
        "q": "Phần mở rộng .png thường là loại tệp nào?",
        "options": ["Văn bản", "Hình ảnh", "Âm thanh", "Bảng tính"],
        "answer": 1,
        "hint": ".docx là văn bản, .mp3 là âm thanh, còn .png thì sao?",
        "explanation": "Phần mở rộng .png là tệp hình ảnh."
      },
      {
        "q": "Cách đặt tên tệp nào rõ ràng nhất cho bài nộp?",
        "options": [
          "bai1.docx",
          "moi.docx",
          "Toan_PhanSo_12-05.docx",
          "aaaa.docx"
        ],
        "answer": 2,
        "hint": "Tên tệp nên cho biết môn, bài và ngày nộp.",
        "explanation": "Toan_PhanSo_12-05.docx rõ môn, rõ bài, rõ ngày nên dễ tìm và không nhầm."
      },
      {
        "q": "Dùng máy chung ở trường xong, việc nên làm là gì?",
        "options": [
          "Để nguyên tài khoản",
          "Đăng xuất và giữ bản dự phòng của mình",
          "Xóa tệp của bạn khác",
          "Tắt máy ngay khi chưa lưu"
        ],
        "answer": 1,
        "hint": "Máy dùng chung, tài khoản của mình thì phải làm gì trước khi rời máy?",
        "explanation": "Đăng xuất để bảo vệ tài khoản và giữ bản dự phòng của riêng mình."
      }
    ]
  },
  {
    "id": "van-ke-chuyen-tuong-tuong",
    "subject": "Ngữ văn",
    "grade": 6,
    "title": "Kể chuyện đời thường và miêu tả chi tiết",
    "minutes": 8,
    "goal": "Biết xây dựng cốt truyện có mở đầu, diễn biến, kết thúc và lồng ghép chi tiết miêu tả sinh động.",
    "body": [
      "Bài văn kể chuyện đời thường kể lại một kỷ niệm có thật hoặc gần gũi với em, như một ngày đầu tiên đi học hoặc một lần giúp đỡ người thân. Để bài viết không bị khô khan như bản liệt kê, cần có trình tự thời gian rõ ràng: mở đầu giới thiệu hoàn cảnh, thân bài kể diễn biến sự việc, kết bài nêu cảm xúc.",
      "Điểm làm bài văn hay là chi tiết miêu tả: tả nét mặt, giọng nói, âm thanh, màu sắc và cảm giác của nhân vật. Thay vì chỉ viết 'Trời rất nóng', hãy tả 'Nắng trưa gay gắt khiến mặt đường nhựa như bốc hơi, ve kêu râm ran trên tán phượng'.",
      "Khi viết xong, hãy đọc lại để kiểm tra ngôi kể nhất quán (ngôi thứ nhất xưng 'tôi' hoặc 'em'), sửa lỗi lặp từ và đảm bảo câu chuyện truyền tải được một ý nghĩa hoặc bài học nhỏ."
    ],
    "examples": [
      "Mở bài hấp dẫn: 'Chiếc cặp sách màu xanh đã sờn quai ấy nhắc tôi nhớ mãi buổi sáng đầu tiên bước vào lớp 6.'",
      "Thay 'Em rất vui' bằng 'Tim tôi đập rộn ràng, bước chân nhẹ bỗng như muốn chạy ngay vào lớp'.",
      "Giữ thống nhất ngôi kể 'tôi' hoặc 'em' từ đầu đến cuối bài."
    ],
    "points": [
      "Bố cục 3 phần rõ ràng: mở đầu, diễn biến, kết thúc",
      "Kết hợp kể sự việc với tả cảnh, tả tâm trạng cụ thể",
      "Giữ nhất quán ngôi kể xuyên suốt bài viết"
    ],
    "quiz": [
      {
        "q": "Cách nào giúp bài văn kể chuyện sinh động hơn thay vì liệt kê sự việc?",
        "options": [
          "Lặp lại nhiều lần từ 'rất vui'",
          "Thêm chi tiết miêu tả cảnh vật, âm thanh, tâm trạng",
          "Bỏ qua phần mở bài",
          "Đổi ngôi kể liên tục"
        ],
        "answer": 1,
        "hint": "Để người đọc hình dung được câu chuyện như đang diễn ra trước mắt, cần thêm yếu tố gì?",
        "explanation": "Chi tiết miêu tả cụ thể về cảnh vật, âm thanh và cảm xúc giúp câu chuyện sống động và giàu sức gợi."
      },
      {
        "q": "Khi kể kỷ niệm của chính bản thân, ta thường dùng ngôi kể nào?",
        "options": [
          "Ngôi thứ nhất (xưng tôi/em)",
          "Ngôi thứ ba (gọi tên nhân vật)",
          "Không cần ngôi kể",
          "Trộn cả ngôi thứ nhất và ngôi thứ hai"
        ],
        "answer": 0,
        "hint": "Người trực tiếp tham gia câu chuyện sẽ xưng hô thế nào?",
        "explanation": "Kể trải nghiệm bản thân thường dùng ngôi thứ nhất (tôi/em) để bộc lộ cảm xúc chân thật."
      },
      {
        "q": "Phần kết bài của văn kể chuyện nên có nội dung gì?",
        "options": [
          "Giới thiệu nhân vật mới",
          "Nêu cảm xúc, suy nghĩ hoặc bài học rút ra",
          "Kể lại y hệt mở bài",
          "Liệt kê tên các đồ vật"
        ],
        "answer": 1,
        "hint": "Sau khi sự việc kết thúc, người kể thường đọng lại điều gì?",
        "explanation": "Kết bài nêu cảm nghĩ, ấn tượng sâu sắc hoặc bài học ý nghĩa từ câu chuyện."
      }
    ]
  },
  {
    "id": "khoa-vong-tuan-hoan-nuoc",
    "subject": "Khoa học",
    "grade": 6,
    "title": "Vòng tuần hoàn của nước trong tự nhiên",
    "minutes": 8,
    "goal": "Mô tả được các giai đoạn bốc hơi, ngưng tụ, mưa rơi, dòng chảy trong vòng tuần hoàn nước và vai trò của Mặt trời.",
    "body": [
      "Nước trên Trái Đất luôn vận động theo một vòng khép kín. Mặt trời làm nước ở biển, sông, hồ bốc hơi thành hơi nước. Hơi nước lên cao gặp lạnh ngưng tụ thành mây, rồi rơi xuống thành mưa hoặc tuyết.",
      "Nước mưa một phần chảy trên mặt đất thành sông suối về biển, một phần thấm xuống đất thành nước ngầm. Cây cối cũng thoát hơi nước qua lá, góp phần đưa nước trở lại không khí. Nhờ vòng tuần hoàn này, lượng nước trên Trái Đất gần như không đổi.",
      "Con người phụ thuộc vào vòng tuần hoàn nước để có nước sinh hoạt và tưới tiêu. Ô nhiễm nguồn nước hoặc phá rừng làm vòng tuần hoàn bị ảnh hưởng, gây hạn hán, lũ lụt bất thường ở nhiều nơi, trong đó có các vùng nông thôn và miền núi nước ta."
    ],
    "examples": [
      "Nước phơi quần áo khô nhanh dưới nắng là ví dụ trực quan của sự bốc hơi.",
      "Nắp nồi cơm nóng có giọt nước đọng bên dưới là ví dụ của sự ngưng tụ khi hơi gặp lạnh.",
      "Rừng đầu nguồn giữ nước mưa thấm xuống đất thành nước ngầm, giảm lũ quét."
    ],
    "points": [
      "Ba giai đoạn chính: bốc hơi, ngưng tụ, mưa rơi xuống",
      "Nước mặt và nước ngầm đều nằm trong cùng một vòng tuần hoàn",
      "Phá rừng và ô nhiễm làm vòng tuần hoàn nước rối loạn"
    ],
    "quiz": [
      {
        "q": "Hơi nước gặp lạnh ở trên cao sẽ xảy ra hiện tượng gì?",
        "options": [
          "Bốc hơi",
          "Ngưng tụ thành mây",
          "Thấm xuống đất",
          "Đóng băng ngay"
        ],
        "answer": 1,
        "hint": "Hơi nước lên cao, gặp lạnh thì biến thành gì?",
        "explanation": "Hơi nước ngưng tụ thành các giọt nhỏ tạo thành mây."
      },
      {
        "q": "Nguồn năng lượng chính thúc đẩy vòng tuần hoàn nước là gì?",
        "options": ["Gió", "Mặt trăng", "Mặt trời", "Địa nhiệt"],
        "answer": 2,
        "hint": "Điều gì làm nước ở biển, sông, hồ bốc hơi?",
        "explanation": "Nhiệt từ Mặt trời là nguồn năng lượng chính của vòng tuần hoàn nước."
      },
      {
        "q": "Nước mưa thấm xuống đất được gọi là gì?",
        "options": ["Nước mặt", "Nước ngầm", "Hơi nước", "Nước biển"],
        "answer": 1,
        "hint": "Nước thấm xuống lòng đất được gọi là nước gì?",
        "explanation": "Nước thấm xuống đất tạo thành nước ngầm."
      }
    ]
  },

  // =========================================================
  // LỚP 7
  // =========================================================
  {
    "id": "toan-so-huu-ti",
    "subject": "Toán",
    "grade": 7,
    "title": "Số hữu tỉ và các phép tính cơ bản",
    "minutes": 9,
    "goal": "Nhận biết số hữu tỉ dưới dạng phân số a/b, biểu diễn trên trục số và thực hiện cộng trừ nhân chia số hữu tỉ.",
    "body": [
      "Số hữu tỉ là số viết được dưới dạng phân số a/b với a, b là số nguyên và b khác 0. Tập hợp các số hữu tỉ ký hiệu là Q. Mọi số nguyên, số thập phân hữu hạn hay hỗn số đều là số hữu tỉ, ví dụ 3 = 3/1, -0,5 = -1/2.",
      "Để cộng, trừ, nhân, chia hai số hữu tỉ, ta viết chúng dưới dạng phân số rồi áp dụng quy tắc như với phân số, chú ý dấu âm dương. Khi nhân hoặc chia hai số cùng dấu, kết quả mang dấu dương; khác dấu mang dấu âm.",
      "Thứ tự thực hiện phép tính vẫn tuân theo quy tắc: trong ngoặc trước, ngoài ngoặc sau; nhân chia trước, cộng trừ sau. Rút gọn trước khi nhân giúp tính nhanh và ít sai sót."
    ],
    "examples": [
      "Số -1,5 = -3/2 là số hữu tỉ vì viết được dưới dạng a/b với a = -3, b = 2.",
      "(-1/2) + (3/4) = (-2/4) + (3/4) = 1/4.",
      "(-2/3) × (-3/5) = +2/5 (hai số âm nhân nhau ra dương, rút gọn 3)."
    ],
    "points": [
      "Số hữu tỉ viết được dạng a/b (a, b ∈ Z, b ≠ 0), ký hiệu tập hợp Q",
      "Cùng dấu nhân/chia ra dương; khác dấu ra âm",
      "Tuân thủ thứ tự ngoặc → nhân chia → cộng trừ"
    ],
    "quiz": [
      {
        "q": "Số nào sau đây KHÔNG phải số hữu tỉ?",
        "options": ["0,25", "-3", "1/0", "2 1/3"],
        "answer": 2,
        "hint": "Điều kiện mẫu số của phân số a/b là gì?",
        "explanation": "1/0 có mẫu số bằng 0 nên không xác định, không phải số hữu tỉ."
      },
      {
        "q": "Kết quả của (-1/2) + (1/4) là bao nhiêu?",
        "options": ["1/4", "-1/4", "-3/4", "0"],
        "answer": 1,
        "hint": "Quy đồng -1/2 = -2/4 rồi cộng với 1/4.",
        "explanation": "-2/4 + 1/4 = -1/4."
      },
      {
        "q": "Tích của hai số hữu tỉ trái dấu luôn mang dấu gì?",
        "options": ["Dấu dương", "Dấu âm", "Bằng 0", "Không xác định"],
        "answer": 1,
        "hint": "Số dương nhân số âm thì kết quả thế nào?",
        "explanation": "Hai số trái dấu nhân nhau luôn cho kết quả mang dấu âm."
      }
    ]
  },
  {
    "id": "anh-qua-khu-don",
    "subject": "Tiếng Anh",
    "grade": 7,
    "title": "Thì quá khứ đơn trong 10 phút",
    "minutes": 10,
    "goal": "Chia đúng động từ có quy tắc và bất quy tắc ở thì quá khứ đơn, dùng đúng did/did not trong câu hỏi và phủ định.",
    "body": [
      "Thì quá khứ đơn dùng để nói về việc đã xảy ra và đã kết thúc tại một thời điểm rõ ràng trong quá khứ. Ví dụ: I visited Hue last year. Dấu hiệu thường gặp là yesterday, last week, last year và ago như two days ago.",
      "Động từ có quy tắc thêm ed ở cuối, ví dụ watch thành watched, play thành played. Động từ bất quy tắc đổi hẳn dạng, cần học thuộc: go thành went, see thành saw, have thành had, buy thành bought. Đây là phần hay ra trong bài kiểm tra nhất.",
      "Câu phủ định dùng did not cộng động từ nguyên mẫu, câu hỏi bắt đầu bằng Did. Lưu ý sau did, động từ luôn trở về dạng gốc, không thêm ed nữa. Ví dụ đúng: She did not go, không phải did not went."
    ],
    "examples": [
      "We watched a great movie last night. (watch có quy tắc nên thêm -ed).",
      "She went to Hanoi two days ago. (go bất quy tắc chuyển thành went).",
      "Did you see Lan yesterday? — No, I did not see her. (sau did/did not dùng nguyên mẫu see)."
    ],
    "points": [
      "Dùng cho việc đã kết thúc trong quá khứ, dấu hiệu: yesterday, last..., ago",
      "Có quy tắc thêm ed; bất quy tắc phải học thuộc: go-went, see-saw",
      "Sau did / did not, động từ về nguyên mẫu"
    ],
    "quiz": [
      {
        "q": "Dạng quá khứ của 'go' là gì?",
        "options": ["goed", "went", "gone to", "going"],
        "answer": 1,
        "hint": "Go là động từ bất quy tắc, không thêm ed.",
        "explanation": "Dạng quá khứ của go là went; goed không tồn tại."
      },
      {
        "q": "Chọn câu đúng: Yesterday, we ___ football.",
        "options": ["play", "plays", "played", "playing now"],
        "answer": 2,
        "hint": "Yesterday là dấu hiệu của thì nào?",
        "explanation": "Yesterday chỉ quá khứ nên dùng played."
      },
      {
        "q": "Câu phủ định đúng của 'He bought a book' là gì?",
        "options": [
          "He did not bought a book",
          "He not buy a book",
          "He did not buy a book",
          "He does not bought a book"
        ],
        "answer": 2,
        "hint": "Sau did not, động từ chính ở dạng nào?",
        "explanation": "Sau did not, động từ về nguyên mẫu buy, không giữ dạng bought."
      }
    ]
  },
  {
    "id": "tin-an-toan-mang",
    "subject": "Tin học",
    "grade": 7,
    "title": "An toàn khi học và dùng Internet",
    "minutes": 7,
    "goal": "Đặt mật khẩu mạnh, nhận biết trang đăng nhập giả mạo và xử lý đúng khi nhận yêu cầu cung cấp thông tin cá nhân.",
    "body": [
      "Mật khẩu mạnh cần dài, có chữ hoa, chữ thường, số và ký tự đặc biệt, và không dùng chung cho nhiều tài khoản. Tuyệt đối không chia sẻ mật khẩu hay mã xác thực cho bất kỳ ai, kể cả người tự xưng là nhà trường hay ngân hàng.",
      "Trước khi bấm vào một đường link lạ, hãy nhìn kỹ tên miền. Trang giả mạo thường chỉ khác trang thật một vài ký tự. Khi học online, chỉ đăng nhập trên trang chính thức của trường hoặc nền tảng học tập đã được giáo viên giới thiệu.",
      "Nếu nhận tin nhắn yêu cầu chuyển tiền, nạp thẻ hoặc cung cấp thông tin cá nhân với lý do khẩn cấp, hãy dừng lại và kiểm chứng qua kênh khác. Đây là dấu hiệu điển hình của lừa đảo trực tuyến."
    ],
    "examples": [
      "Mật khẩu “123456” hoặc ngày sinh bị đoán trong vài giây; mật khẩu kiểu “Hoc@2026!Tot” khó đoán hơn nhiều vì dài và đủ loại ký tự.",
      "Link “truonghoc-dangnhap.xyz” tự xưng là nhà trường nhưng tên miền lạ, không phải trang chính thức — không đăng nhập, hỏi lại giáo viên trước.",
      "Tin nhắn “Tài khoản sắp bị khóa, gửi mã OTP ngay” là lừa đảo — mã OTP chỉ dùng cho chính mình, không gửi cho bất kỳ ai."
    ],
    "points": [
      "Mật khẩu mạnh, riêng cho từng tài khoản, không chia sẻ mã xác thực",
      "Kiểm tra kỹ tên miền trước khi đăng nhập",
      "Tin nhắn khẩn cấp đòi tiền hoặc thông tin cá nhân thường là lừa đảo"
    ],
    "quiz": [
      {
        "q": "Mật khẩu nào mạnh nhất?",
        "options": ["123456", "ngaysinh2009", "Hoc@2026!Tot", "matkhau"],
        "answer": 2,
        "hint": "Mật khẩu mạnh cần đủ dài và gồm nhiều loại ký tự khác nhau.",
        "explanation": "Mật khẩu này có chữ hoa, chữ thường, số và ký tự đặc biệt, lại không phải thông tin cá nhân dễ đoán như ngày sinh."
      },
      {
        "q": "Khi nhận link lạ tự xưng là nhà trường yêu cầu đăng nhập, bạn nên làm gì trước?",
        "options": [
          "Đăng nhập ngay",
          "Chia sẻ cho bạn bè",
          "Kiểm tra kỹ tên miền và hỏi lại giáo viên",
          "Gửi mật khẩu để xác minh"
        ],
        "answer": 2,
        "hint": "Trang giả mạo thường khác trang thật ở điểm nào?",
        "explanation": "Tên miền là dấu hiệu phân biệt trang thật — giả. Tuyệt đối không gửi mật khẩu để “xác minh”, nhà trường thật không bao giờ hỏi như vậy."
      },
      {
        "q": "Mã xác thực OTP nên được xử lý thế nào?",
        "options": [
          "Gửi cho người yêu cầu qua tin nhắn",
          "Không chia sẻ cho bất kỳ ai",
          "Đăng lên mạng xã hội",
          "Dùng chung với bạn"
        ],
        "answer": 1,
        "hint": "OTP là chìa khóa cuối cùng của tài khoản — ai cầm OTP thì vào được tài khoản.",
        "explanation": "Bất kỳ ai xin mã OTP, kể cả tự xưng là ngân hàng hay nhà trường, đều là dấu hiệu lừa đảo."
      }
    ]
  },
  {
    "id": "van-tu-ghep-tu-lay",
    "subject": "Ngữ văn",
    "grade": 7,
    "title": "Từ ghép và từ láy — cách phân biệt nhanh",
    "minutes": 8,
    "goal": "Phân biệt chính xác từ ghép và từ láy dựa vào nghĩa của các tiếng và sự lặp lại âm thanh.",
    "body": [
      "Từ ghép gồm hai tiếng trở lên có quan hệ về nghĩa, mỗi tiếng thường có nghĩa rõ ràng, ví dụ nhà cửa, học tập, thầy cô. Trong từ ghép, các tiếng ghép lại tạo thành một nghĩa chung rộng hơn hoặc cụ thể hơn từng tiếng riêng lẻ.",
      "Từ láy gồm hai tiếng có sự lặp lại về âm, ở âm đầu, vần hoặc cả tiếng, ví dụ long lanh, xinh xắn, bập bềnh. Các tiếng trong từ láy thường không tách ra dùng độc lập với nghĩa gốc như trong từ ghép.",
      "Mẹo phân biệt nhanh: thử tách hai tiếng ra, nếu cả hai đều có nghĩa rõ và đứng độc lập được thì nghiêng về từ ghép; nếu có sự lặp âm và một tiếng mờ nghĩa thì nghiêng về từ láy. Ví dụ mặt mũi là từ ghép, mênh mông là từ láy."
    ],
    "examples": [
      "Từ ghép: 'bánh chưng', 'quần áo', 'mặt mũi' (cả hai tiếng đều có nghĩa rõ).",
      "Từ láy: 'lung linh' (lặp âm đầu l), 'bồn chồn' (lặp vần ôn).",
      "Lưu ý từ dễ nhầm: 'mặt mũi', 'tươi tốt' tuy có âm đầu giống nhau nhưng cả hai tiếng đều có nghĩa nên là từ ghép."
    ],
    "points": [
      "Từ ghép: các tiếng đều có nghĩa, quan hệ về nghĩa",
      "Từ láy: lặp lại âm đầu, vần hoặc cả tiếng",
      "Mẹo: tách tiếng ra còn nghĩa rõ thì là từ ghép"
    ],
    "quiz": [
      {
        "q": "Từ nào sau đây là từ láy?",
        "options": ["nhà cửa", "long lanh", "thầy cô", "học tập"],
        "answer": 1,
        "hint": "Từ nào có hai tiếng lặp lại âm với nhau?",
        "explanation": "Long lanh lặp âm đầu l nên là từ láy; các từ còn lại đều là từ ghép."
      },
      {
        "q": "Từ nào sau đây là từ ghép?",
        "options": ["xinh xắn", "bập bềnh", "mặt mũi", "lung linh"],
        "answer": 2,
        "hint": "Thử tách hai tiếng: cả hai còn nghĩa rõ không?",
        "explanation": "Mặt và mũi đều có nghĩa rõ, đứng độc lập được nên mặt mũi là từ ghép."
      },
      {
        "q": "Dấu hiệu âm thanh đặc trưng của từ láy là gì?",
        "options": [
          "Lặp lại âm đầu hoặc vần",
          "Có dấu câu đi kèm",
          "Viết hoa chữ đầu",
          "Có số lượng tiếng lẻ"
        ],
        "answer": 0,
        "hint": "Từ láy được tạo ra bằng cách lặp lại điều gì?",
        "explanation": "Từ láy lặp lại âm đầu, vần hoặc cả tiếng, ví dụ long lanh, xinh xắn."
      }
    ]
  },
  {
    "id": "khoa-quang-hop",
    "subject": "Khoa học",
    "grade": 7,
    "title": "Quang hợp ở cây xanh",
    "minutes": 8,
    "goal": "Nắm được nguyên liệu, sản phẩm, nơi diễn ra quang hợp ở cây xanh và các yếu tố ảnh hưởng đến quá trình này.",
    "body": [
      "Quang hợp là quá trình lá cây dùng ánh sáng mặt trời, nước và khí carbon dioxide để tạo ra chất hữu cơ và giải phóng khí oxygen. Quá trình này diễn ra chủ yếu ở lá, nơi có nhiều lục lạp chứa chất diệp lục màu xanh.",
      "Quang hợp có hai vai trò lớn. Với cây, đây là cách tạo thức ăn để sinh trưởng. Với con người và động vật, quang hợp cung cấp gần như toàn bộ oxygen trong không khí và là khởi đầu của hầu hết chuỗi thức ăn trên Trái Đất.",
      "Cường độ quang hợp phụ thuộc vào ánh sáng, lượng nước và nồng độ carbon dioxide. Thiếu một trong các yếu tố này, cây quang hợp yếu đi, sinh trưởng chậm và năng suất giảm, điều này giải thích vì sao cây trồng cần đủ nắng và đủ nước."
    ],
    "examples": [
      "Phương trình chữ: Nước + Carbon dioxide —(Ánh sáng, Diệp lục)→ Chất hữu cơ + Oxygen.",
      "Cây đặt trong bóng tối lâu ngày lá bị vàng và còi cọc vì không đủ ánh sáng quang hợp.",
      "Trồng nhiều cây xanh giúp điều hòa không khí nhờ hấp thụ CO2 và nhả O2."
    ],
    "points": [
      "Nguyên liệu: ánh sáng, nước, CO2 — Sản phẩm: chất hữu cơ và O2",
      "Diễn ra chủ yếu ở lá nhờ chất diệp lục",
      "Phụ thuộc vào ánh sáng, nước và nồng độ CO2"
    ],
    "quiz": [
      {
        "q": "Quang hợp giải phóng khí nào?",
        "options": ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
        "answer": 2,
        "hint": "Cây lấy CO2 vào thì thải khí gì ra?",
        "explanation": "Quang hợp giải phóng khí oxygen, nguồn oxygen chính trong không khí."
      },
      {
        "q": "Bộ phận nào của cây quang hợp chủ yếu?",
        "options": ["Rễ", "Thân", "Hoa", "Lá"],
        "answer": 3,
        "hint": "Bộ phận nào của cây chứa nhiều chất diệp lục màu xanh nhất?",
        "explanation": "Lá là nơi diễn ra quang hợp chủ yếu nhờ lục lạp chứa chất diệp lục."
      },
      {
        "q": "Yếu tố nào sau đây không phải nguyên liệu trực tiếp của quang hợp?",
        "options": ["Ánh sáng", "Nước", "Đất màu", "Carbon dioxide"],
        "answer": 2,
        "hint": "Nguyên liệu của quang hợp gồm ánh sáng, nước và khí gì?",
        "explanation": "Đất màu không phải nguyên liệu trực tiếp; nguyên liệu là ánh sáng, nước và carbon dioxide."
      }
    ]
  },

  // =========================================================
  // LỚP 8
  // =========================================================
  {
    "id": "toan-hang-dang-thuc",
    "subject": "Toán",
    "grade": 8,
    "title": "Bảy hằng đẳng thức đáng nhớ — phần cơ bản",
    "minutes": 10,
    "goal": "Thuộc và vận dụng ba hằng đẳng thức cơ bản: bình phương của tổng, bình phương của hiệu và hiệu hai bình phương.",
    "body": [
      "Ba hằng đẳng thức cơ bản nhất là bình phương của một tổng, bình phương của một hiệu và hiệu hai bình phương. Bình phương của một tổng (a + b)² bằng a² cộng 2ab cộng b². Nhiều học sinh hay quên số hạng 2ab ở giữa, đây là lỗi phổ biến nhất.",
      "Hiệu hai bình phương a² trừ b² bằng (a trừ b) nhân (a cộng b). Hằng đẳng thức này giúp tính nhẩm rất nhanh, ví dụ 101 nhân 99 bằng 100² trừ 1² bằng 9999 mà không cần đặt phép nhân dài.",
      "Cách học hiệu quả là làm nhiều bài biến đổi hai chiều: khai triển từ tích thành tổng và phân tích ngược lại. Khi nhìn thấy dạng a² cộng 2ab cộng b², hãy nghĩ ngay đến (a + b)²."
    ],
    "examples": [
      "(x + 3)² = x² + 2·x·3 + 3² = x² + 6x + 9.",
      "(2a − 1)² = 4a² − 4a + 1.",
      "101 × 99 = (100 + 1)(100 − 1) = 100² − 1² = 10000 − 1 = 9999."
    ],
    "points": [
      "(a + b)² = a² + 2ab + b² — đừng quên 2ab",
      "(a − b)² = a² − 2ab + b²",
      "a² − b² = (a − b)(a + b), dùng để tính nhẩm nhanh"
    ],
    "quiz": [
      {
        "q": "Khai triển (x + 3)² bằng gì?",
        "options": [
          "x² + 9",
          "x² + 3x + 9",
          "x² + 6x + 9",
          "x² − 6x + 9"
        ],
        "answer": 2,
        "hint": "(a + b)² = a² + 2ab + b², thay a = x, b = 3.",
        "explanation": "(x + 3)² = x² + 2·x·3 + 3² = x² + 6x + 9."
      },
      {
        "q": "101 × 99 tính nhanh bằng hằng đẳng thức nào?",
        "options": [
          "Bình phương của một tổng",
          "Hiệu hai bình phương: 100² − 1²",
          "Lập phương của một tổng",
          "Không dùng được"
        ],
        "answer": 1,
        "hint": "101 và 99 đều cách 100 bao nhiêu đơn vị?",
        "explanation": "101 × 99 = (100 + 1)(100 − 1) = 100² − 1² = 9999, đúng dạng hiệu hai bình phương."
      },
      {
        "q": "Lỗi thường gặp nhất khi khai triển (a + b)² là gì?",
        "options": [
          "Quên số hạng 2ab",
          "Quên bình phương a",
          "Quên dấu cộng",
          "Quên bình phương b"
        ],
        "answer": 0,
        "hint": "Khi khai triển (a + b)², số hạng ở giữa là gì?",
        "explanation": "Lỗi phổ biến nhất là quên số hạng 2ab ở giữa, viết thành a² + b²."
      }
    ]
  },
  {
    "id": "anh-so-sanh-tinh-tu",
    "subject": "Tiếng Anh",
    "grade": 8,
    "title": "So sánh hơn và so sánh nhất của tính từ",
    "minutes": 9,
    "goal": "Phân biệt tính từ ngắn và tính từ dài để chia đúng dạng so sánh hơn (-er / more) và so sánh nhất (-est / the most).",
    "body": [
      "Khi so sánh 2 đối tượng, ta dùng so sánh hơn kèm từ 'than'. Với tính từ ngắn (1 âm tiết như tall, fast), ta thêm -er: taller than, faster than. Với tính từ dài (2 âm tiết trở lên như beautiful, expensive), ta dùng more + tính từ: more beautiful than.",
      "Khi so sánh từ 3 đối tượng trở lên để tìm ra mức cao nhất, ta dùng so sánh nhất kèm mạo từ 'the' ở trước. Tính từ ngắn thêm -est (the tallest, the fastest); tính từ dài dùng the most + tính từ (the most interesting).",
      "Một số tính từ bất quy tắc phải học thuộc: good → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest. Không bao giờ dùng 'more' kèm '-er' cùng lúc."
    ],
    "examples": [
      "Nam is taller than Minh. (tall là tính từ ngắn → taller).",
      "This book is more interesting than that one. (interesting là tính từ dài → more interesting).",
      "Lan is the best student in my class. (good bất quy tắc → better → the best)."
    ],
    "points": [
      "So sánh hơn (2 vật): ngắn + er + than; dài: more + adj + than",
      "So sánh nhất (≥ 3 vật): the + ngắn + est; dài: the most + adj",
      "Bất quy tắc: good - better - best; bad - worse - worst"
    ],
    "quiz": [
      {
        "q": "Chọn câu đúng: My house is ___ than yours.",
        "options": ["big", "biger", "bigger", "more big"],
        "answer": 2,
        "hint": "Big là tính từ ngắn kết thúc bằng 1 nguyên âm + 1 phụ âm nên gấp đôi phụ âm cuối.",
        "explanation": "Big → bigger than. Không dùng more big."
      },
      {
        "q": "Dạng so sánh nhất của 'good' là gì?",
        "options": ["the goodest", "the better", "the most good", "the best"],
        "answer": 3,
        "hint": "Good là tính từ bất quy tắc.",
        "explanation": "Good → better → the best."
      },
      {
        "q": "Chọn đáp án đúng: English is ___ subject for me.",
        "options": [
          "the most interesting",
          "more interesting",
          "the interestingest",
          "most interesting than"
        ],
        "answer": 0,
        "hint": "So sánh nhất với tính từ dài 'interesting' cần thêm gì phía trước?",
        "explanation": "Tính từ dài ở dạng so sánh nhất dùng 'the most + tính từ'."
      }
    ]
  },
  {
    "id": "tin-bang-tinh-co-ban",
    "subject": "Tin học",
    "grade": 8,
    "title": "Bảng tính và hàm SUM, AVERAGE cơ bản",
    "minutes": 8,
    "goal": "Biết cách viết công thức bắt đầu bằng dấu = và sử dụng hàm SUM, AVERAGE, MAX, MIN trên vùng dữ liệu.",
    "body": [
      "Phần mềm bảng tính (như Excel hay Google Sheets) quản lý dữ liệu theo hàng (1, 2, 3...) và cột (A, B, C...). Giao điểm của một cột và một hàng là một ô, có địa chỉ như A1, B5. Một vùng dữ liệu liên tiếp được viết dạng A1:A10.",
      "Mọi công thức hoặc hàm trong bảng tính đều phải bắt đầu bằng dấu bằng (=). Hai hàm phổ biến nhất khi tính điểm học tập là =SUM(A1:A5) để tính tổng và =AVERAGE(A1:A5) để tính trung bình cộng.",
      "Ngoài ra còn có =MAX(...) tìm giá trị lớn nhất và =MIN(...) tìm giá trị nhỏ nhất. Khi dùng địa chỉ ô trong công thức thay vì gõ số cứng, nếu điểm số thay đổi thì kết quả tổng và trung bình sẽ tự động cập nhật theo."
    ],
    "examples": [
      "Tính tổng điểm Toán, Văn, Anh ở các ô B2, C2, D2: =SUM(B2:D2).",
      "Tính điểm trung bình 3 môn đó: =AVERAGE(B2:D2).",
      "Tìm điểm cao nhất lớp trong cột E từ E2 đến E35: =MAX(E2:E35)."
    ],
    "points": [
      "Công thức bảng tính luôn bắt đầu bằng dấu =",
      "=SUM(vùng) tính tổng; =AVERAGE(vùng) tính trung bình",
      "Dùng địa chỉ ô để kết quả tự cập nhật khi sửa dữ liệu"
    ],
    "quiz": [
      {
        "q": "Ký tự nào bắt buộc đứng đầu mọi công thức trong bảng tính?",
        "options": ["Dấu +", "Dấu =", "Dấu @", "Dấu #"],
        "answer": 1,
        "hint": "Không có ký tự này thì bảng tính hiểu là văn bản bình thường.",
        "explanation": "Mọi công thức và hàm đều bắt đầu bằng dấu bằng (=)."
      },
      {
        "q": "Hàm nào dùng để tính điểm trung bình của các ô từ B2 đến B6?",
        "options": [
          "=SUM(B2:B6)",
          "=MAX(B2:B6)",
          "=AVERAGE(B2:B6)",
          "=COUNT(B2:B6)"
        ],
        "answer": 2,
        "hint": "Từ tiếng Anh nào có nghĩa là trung bình?",
        "explanation": "=AVERAGE(B2:B6) tính trung bình cộng của vùng B2:B6."
      },
      {
        "q": "Ký hiệu B2:B10 trong công thức có ý nghĩa gì?",
        "options": [
          "Chỉ lấy 2 ô B2 và B10",
          "Chia B2 cho B10",
          "Vùng các ô liên tiếp từ B2 đến B10",
          "Lỗi cú pháp"
        ],
        "answer": 2,
        "hint": "Dấu hai chấm (:) nối ô đầu và ô cuối của một khối ô.",
        "explanation": "Dấu : biểu diễn một vùng dữ liệu liên tiếp từ ô B2 đến ô B10."
      }
    ]
  },
  {
    "id": "van-doan-nghi-luan",
    "subject": "Ngữ văn",
    "grade": 8,
    "title": "Viết đoạn văn nghị luận ngắn 200 chữ",
    "minutes": 9,
    "goal": "Viết được đoạn văn nghị luận đúng cấu trúc gồm câu chủ đề, lý lẽ kèm dẫn chứng và câu kết khẳng định lại ý kiến.",
    "body": [
      "Một đoạn văn nghị luận ngắn cần có câu chủ đề nêu rõ ý kiến ngay từ đầu. Ví dụ khi bàn về việc học trực tuyến, câu chủ đề có thể là: Học trực tuyến chỉ hiệu quả khi học sinh có tính tự giác. Câu mở đầu rõ ràng giúp người chấm nắm ý ngay.",
      "Phần thân đoạn triển khai bằng lý lẽ và dẫn chứng. Mỗi lý lẽ nên đi kèm một ví dụ cụ thể, có thật hoặc tiêu biểu, tránh nói chung chung. Nên sắp xếp lý lẽ từ quan trọng nhất đến bổ sung để đoạn văn chặt chẽ.",
      "Câu kết đoạn khẳng định lại ý kiến và có thể mở ra hướng suy nghĩ hoặc hành động. Viết xong cần đọc lại để sửa lỗi chính tả, cắt câu thừa và kiểm tra đoạn văn có đúng một ý chính duy nhất hay không."
    ],
    "examples": [
      "Câu chủ đề rõ: 'Đọc sách mỗi ngày giúp học sinh mở rộng vốn từ và rèn tư duy mạch lạc.'",
      "Lý lẽ + dẫn chứng: 'Nhờ đọc 15 phút sách văn học trước khi ngủ, nhiều bạn viết văn trôi chảy và ít sai chính tả hơn.'",
      "Câu kết: 'Vì vậy, hãy bắt đầu thói quen đọc sách từ những trang ngắn gọn nhất ngay hôm nay.'"
    ],
    "points": [
      "Mở đoạn bằng câu chủ đề nêu rõ ý kiến",
      "Thân đoạn: lý lẽ đi kèm dẫn chứng cụ thể",
      "Kết đoạn khẳng định lại ý kiến, một đoạn chỉ có một ý chính"
    ],
    "quiz": [
      {
        "q": "Câu chủ đề trong đoạn nghị luận có vai trò gì?",
        "options": [
          "Trang trí cho đoạn văn",
          "Nêu rõ ý kiến chính ngay từ đầu",
          "Kể một câu chuyện dài",
          "Liệt kê mọi ý phụ"
        ],
        "answer": 1,
        "hint": "Câu đầu tiên của đoạn phải cho người đọc biết ngay điều gì?",
        "explanation": "Câu chủ đề nêu rõ ý kiến chính ngay từ đầu, giúp người đọc nắm được đoạn văn bàn về điều gì."
      },
      {
        "q": "Điều gì làm lý lẽ trong đoạn văn thuyết phục hơn?",
        "options": [
          "Nói càng chung chung càng tốt",
          "Có dẫn chứng cụ thể đi kèm",
          "Viết thật dài",
          "Lặp lại câu chủ đề nhiều lần"
        ],
        "answer": 1,
        "hint": "Lý lẽ suông và lý lẽ có ví dụ thật, cái nào thuyết phục hơn?",
        "explanation": "Dẫn chứng cụ thể làm lý lẽ có căn cứ, tránh nói chung chung."
      },
      {
        "q": "Một đoạn văn nghị luận chuẩn nên có mấy ý chính?",
        "options": [
          "Càng nhiều càng tốt",
          "Ba ý chính",
          "Một ý chính duy nhất",
          "Không cần ý chính"
        ],
        "answer": 2,
        "hint": "Đoạn văn khác bài văn ở số ý chính như thế nào?",
        "explanation": "Một đoạn văn nghị luận chuẩn chỉ tập trung vào một ý chính duy nhất."
      }
    ]
  },
  {
    "id": "khoa-luc-chuyen-dong",
    "subject": "Khoa học",
    "grade": 8,
    "title": "Lực và chuyển động quanh em",
    "minutes": 9,
    "goal": "Nhận biết tác dụng của lực, vai trò của lực ma sát trong đời sống và hiểu bản chất của trọng lực.",
    "body": [
      "Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác. Lực có thể làm vật đang đứng yên bắt đầu chuyển động, vật đang chuyển động nhanh hơn, chậm lại, đổi hướng hoặc biến dạng. Ví dụ chân cầu thủ tác dụng lực làm quả bóng bay đi và đổi hướng.",
      "Lực ma sát xuất hiện khi hai bề mặt tiếp xúc và trượt lên nhau, thường cản trở chuyển động. Ma sát giúp ta đi không bị trượt và xe phanh lại được, nhưng cũng làm mòn đế giày và lốp xe. Bề mặt càng nhám, ma sát càng lớn.",
      "Trọng lực là lực hút của Trái Đất kéo mọi vật về phía mặt đất, khiến vật thả ra luôn rơi xuống. Nhờ hiểu trọng lực và ma sát, con người thiết kế được giày chống trượt, phanh xe và các dụng cụ lao động an toàn hơn cho đời sống hằng ngày."
    ],
    "examples": [
      "Đẩy cánh cửa đang đứng yên làm cửa mở ra: lực làm vật thay đổi trạng thái chuyển động.",
      "Tra dầu vào xích xe đạp để giảm ma sát, giúp đạp nhẹ hơn.",
      "Quả táo chín rụng xuống đất theo phương thẳng đứng do trọng lực của Trái Đất."
    ],
    "points": [
      "Lực làm vật thay đổi chuyển động hoặc biến dạng",
      "Ma sát cản chuyển động nhưng giúp đi lại và phanh xe",
      "Trọng lực kéo mọi vật về phía Trái Đất"
    ],
    "quiz": [
      {
        "q": "Lực có thể gây ra tác dụng nào sau đây?",
        "options": [
          "Làm vật đổi hướng chuyển động",
          "Làm vật tự phát sáng",
          "Làm vật biến mất",
          "Làm vật đổi màu ngay"
        ],
        "answer": 0,
        "hint": "Chân cầu thủ đá vào bóng làm bóng thay đổi điều gì?",
        "explanation": "Lực làm vật thay đổi chuyển động: nhanh hơn, chậm lại, đổi hướng hoặc biến dạng."
      },
      {
        "q": "Vì sao đế giày thường làm nhám?",
        "options": [
          "Để đẹp hơn",
          "Để tăng ma sát, chống trượt",
          "Để nhẹ hơn",
          "Để rẻ hơn"
        ],
        "answer": 1,
        "hint": "Đế giày nhám giúp chân bám mặt đất nhờ lực nào?",
        "explanation": "Bề mặt nhám làm tăng ma sát, giúp chống trượt khi đi lại."
      },
      {
        "q": "Vật thả từ trên cao luôn rơi xuống do lực nào?",
        "options": [
          "Lực ma sát",
          "Lực đẩy của gió",
          "Trọng lực",
          "Lực đàn hồi"
        ],
        "answer": 2,
        "hint": "Lực nào của Trái Đất kéo mọi vật xuống mặt đất?",
        "explanation": "Trọng lực hút mọi vật về phía Trái Đất nên vật thả ra luôn rơi xuống."
      }
    ]
  },

  // =========================================================
  // LỚP 9
  // =========================================================
  {
    "id": "toan-can-bac-hai",
    "subject": "Toán",
    "grade": 9,
    "title": "Căn bậc hai và cách tính nhanh",
    "minutes": 8,
    "goal": "Hiểu khái niệm căn bậc hai, tính nhẩm căn bậc hai của số chính phương và so sánh hai căn bậc hai không cần máy tính.",
    "body": [
      "Căn bậc hai của một số a không âm là số x sao cho x nhân x bằng a. Ví dụ căn bậc hai của 9 là 3 vì 3 nhân 3 bằng 9. Số âm không có căn bậc hai trong tập số thực vì bình phương của mọi số đều không âm.",
      "Để tính nhanh, hãy học thuộc bình phương của các số từ 1 đến 20. Khi gặp một số như 144, ta nhận ra 12 nhân 12 bằng 144 nên căn bậc hai của 144 là 12. Với số lớn hơn, ta phân tích thành thừa số rồi gom từng cặp thừa số giống nhau.",
      "Khi so sánh hai căn bậc hai, số nằm dưới dấu căn lớn hơn thì căn bậc hai lớn hơn. Tính chất này giúp ta sắp xếp và ước lượng kết quả mà không cần máy tính, rất hữu ích khi làm bài kiểm tra trên giấy."
    ],
    "examples": [
      "Căn bậc hai của 49 là 7, vì 7 × 7 = 49.",
      "Căn bậc hai của 225 là 15, vì 15 × 15 = 225 (nhớ bảng bình phương 11²–20² sẽ nhận ra ngay).",
      "So sánh căn 30 và căn 25: vì 30 > 25 nên căn 30 > căn 25 = 5."
    ],
    "points": [
      "Căn bậc hai của a (a không âm) là số x không âm sao cho x² = a",
      "Thuộc bình phương từ 1² đến 20² để tính nhẩm nhanh",
      "a lớn hơn b thì căn a lớn hơn căn b (với a, b không âm)"
    ],
    "quiz": [
      {
        "q": "Căn bậc hai của 81 là bao nhiêu?",
        "options": ["7", "8", "9", "18"],
        "answer": 2,
        "hint": "Số nào nhân với chính nó bằng 81? Nhớ bảng bình phương quanh 8² = 64 và 10² = 100.",
        "explanation": "9 × 9 = 81 nên căn bậc hai của 81 là 9. Chọn 18 là lỗi thường gặp do lấy 81 chia 2 rồi làm tròn."
      },
      {
        "q": "Số nào sau đây không có căn bậc hai trong tập số thực?",
        "options": ["0", "-4", "16", "25"],
        "answer": 1,
        "hint": "Bình phương của một số thực có bao giờ âm không?",
        "explanation": "Mọi số thực bình phương đều không âm, nên số âm như -4 không có căn bậc hai trong tập số thực. Căn bậc hai của 0 là 0, của 16 là 4, của 25 là 5."
      },
      {
        "q": "So sánh đúng là gì?",
        "options": [
          "Căn 15 nhỏ hơn căn 10",
          "Căn 20 bằng căn 25",
          "Căn 30 lớn hơn căn 25",
          "Căn 8 lớn hơn căn 16"
        ],
        "answer": 2,
        "hint": "Chỉ cần so sánh hai số nằm dưới dấu căn với nhau.",
        "explanation": "Vì 30 > 25 nên căn 30 > căn 25. Các lựa chọn còn lại đều ngược với tính chất này."
      }
    ]
  },
  {
    "id": "anh-cau-dieu-kien",
    "subject": "Tiếng Anh",
    "grade": 9,
    "title": "Câu điều kiện loại 1 và loại 2",
    "minutes": 10,
    "goal": "Phân biệt câu điều kiện có thật ở hiện tại/tương lai (loại 1) và câu điều kiện không có thật ở hiện tại (loại 2).",
    "body": [
      "Câu điều kiện loại 1 diễn tả sự việc có thể xảy ra ở hiện tại hoặc tương lai. Cấu trúc gồm: If + thì hiện tại đơn, S + will + V nguyên mẫu. Ví dụ: If it rains tomorrow, we will stay at home.",
      "Câu điều kiện loại 2 diễn tả giả định trái với thực tế ở hiện tại hoặc khó xảy ra. Cấu trúc: If + thì quá khứ đơn, S + would + V nguyên mẫu. Lưu ý: động từ 'to be' ở mệnh đề If thường dùng 'were' cho mọi ngôi (If I were you...).",
      "Mẹo phân biệt nhanh khi làm bài: nếu tình huống có thể xảy ra (như ôn bài thì sẽ đỗ), chọn loại 1; nếu tình huống giả tưởng trái ngược hiện tại (như nếu tôi là chim, nếu tôi có 1 triệu đô lúc này), chọn loại 2."
    ],
    "examples": [
      "Loại 1: If you study hard, you will pass the exam. (Có thật nếu chăm chỉ.)",
      "Loại 2: If I were you, I would join the English club. (Giả định không có thật: tôi không phải bạn.)",
      "Loại 2: If she had more time, she would learn to play the guitar."
    ],
    "points": [
      "Loại 1 (có thể xảy ra): If + V(hiện tại đơn), will + V",
      "Loại 2 (trái thực tế hiện tại): If + V(quá khứ đơn / were), would + V",
      "Mệnh đề If không dùng will hoặc would"
    ],
    "quiz": [
      {
        "q": "Chọn đáp án đúng (Loại 1): If it ___ sunny, we will go camping.",
        "options": ["is", "was", "will be", "were"],
        "answer": 0,
        "hint": "Mệnh đề chính dùng 'will go' — mệnh đề If chia thì gì?",
        "explanation": "Câu điều kiện loại 1 dùng thì hiện tại đơn ở mệnh đề If: If it is sunny."
      },
      {
        "q": "Chọn đáp án đúng (Loại 2): If I ___ you, I would apologize.",
        "options": ["am", "will be", "were", "have been"],
        "answer": 2,
        "hint": "Giả định 'Nếu tôi là bạn' trái với thực tế nên dùng loại 2.",
        "explanation": "Trong câu điều kiện loại 2, động từ to be dùng 'were' cho mọi ngôi."
      },
      {
        "q": "Lỗi sai trong câu 'If he will come, I will tell him' là gì?",
        "options": [
          "Dùng 'will' trong mệnh đề If",
          "Dùng 'tell' ở mệnh đề chính",
          "Thiếu dấu phẩy",
          "Sai chủ ngữ"
        ],
        "answer": 0,
        "hint": "Mệnh đề có chứa 'If' có được dùng thì tương lai 'will' không?",
        "explanation": "Mệnh đề If trong câu điều kiện loại 1 chia thì hiện tại đơn (comes), không dùng will."
      }
    ]
  },
  {
    "id": "tin-tim-kiem-thong-tin",
    "subject": "Tin học",
    "grade": 9,
    "title": "Tìm kiếm và đánh giá thông tin trên Internet",
    "minutes": 7,
    "goal": "Biết đặt từ khóa tìm kiếm chính xác và kiểm tra độ tin cậy của nguồn tin trước khi trích dẫn hoặc chia sẻ.",
    "body": [
      "Khi tìm kiếm tài liệu học tập trên công cụ tìm kiếm, nên dùng từ khóa ngắn gọn, đúng trọng tâm thay vì gõ cả câu hỏi dài. Đặt cụm từ trong dấu ngoặc kép \"...\" giúp tìm chính xác cụm từ đó, còn dấu trừ (-) giúp loại bỏ từ không mong muốn.",
      "Không phải thông tin nào trên mạng cũng đúng. Cần kiểm tra 3 yếu tố: nguồn đăng tải (trang chính thức của Bộ Giáo dục, trường học, báo uy tín hay trang cá nhân vô danh), thời điểm cập nhật và xem có nguồn khác kiểm chứng hay không.",
      "Khi dùng tài liệu cho bài thuyết trình hoặc báo cáo, hãy ghi rõ nguồn trích dẫn, không sao chép nguyên văn bài của người khác làm bài của mình."
    ],
    "examples": [
      "Gõ \"ôn thi vào 10 môn Toán\" thay vì 'cho mình hỏi cách ôn thi vào lớp 10 môn Toán năm nay với'.",
      "Tin tức về lịch thi chỉ nên tin từ website chính thức của Sở Giáo dục hoặc nhà trường.",
      "Luôn đối chiếu số liệu từ ít nhất 2 nguồn uy tín trước khi đưa vào bài báo cáo."
    ],
    "points": [
      "Dùng từ khóa trọng tâm, ngoặc kép \"...\" để tìm chính xác",
      "Kiểm tra tác giả, tên miền uy tín và ngày đăng",
      "Đối chiếu nhiều nguồn và ghi trích dẫn khi sử dụng"
    ],
    "quiz": [
      {
        "q": "Khi muốn tìm chính xác một cụm từ trên công cụ tìm kiếm, ta dùng ký hiệu nào?",
        "options": ["Dấu ngoặc kép \"...\"", "Dấu chấm hỏi ?", "Dấu sao *", "Dấu thăng #"],
        "answer": 0,
        "hint": "Ký hiệu nào bao quanh một câu trích dẫn nguyên văn?",
        "explanation": "Đặt cụm từ trong dấu ngoặc kép \"...\" yêu cầu công cụ tìm đúng thứ tự từ đó."
      },
      {
        "q": "Cách nào giúp đánh giá một bài viết trên mạng có đáng tin cậy không?",
        "options": [
          "Xem bài có nhiều màu sắc đẹp không",
          "Kiểm tra nguồn trang web, ngày đăng và đối chiếu nguồn uy tín khác",
          "Tin ngay nếu có nhiều lượt thích",
          "Chỉ đọc tiêu đề"
        ],
        "answer": 1,
        "hint": "Lượt thích nhiều chưa chắc đã đúng sự thật; cần kiểm tra điều gì?",
        "explanation": "Độ tin cậy dựa trên uy tín nguồn phát hành, thời gian cập nhật và sự kiểm chứng từ nhiều nguồn."
      },
      {
        "q": "Khi lấy số liệu từ Internet đưa vào bài báo cáo, em nên làm gì?",
        "options": [
          "Xóa tên tác giả đi",
          "Ghi rõ nguồn trích dẫn",
          "Sửa số liệu cho đẹp",
          "Không cần kiểm tra lại"
        ],
        "answer": 1,
        "hint": "Tôn trọng bản quyền và sự trung thực học thuật nghĩa là gì?",
        "explanation": "Ghi rõ nguồn trích dẫn thể hiện sự trung thực học thuật và giúp người đọc kiểm chứng."
      }
    ]
  },
  {
    "id": "van-phan-tich-tho",
    "subject": "Ngữ văn",
    "grade": 9,
    "title": "Đọc hiểu và phân tích hình ảnh trong thơ",
    "minutes": 9,
    "goal": "Biết nhận diện biện pháp tu từ trong câu thơ và phân tích tác dụng biểu đạt cảm xúc của hình ảnh thơ.",
    "body": [
      "Thơ bộc lộ tình cảm, cảm xúc thông qua ngôn từ cô đọng, nhịp điệu và hình ảnh giàu sức gợi. Khi đọc hiểu một đoạn thơ, bước đầu tiên là xác định nhân vật trữ tình (ai đang nói, cảm xúc chủ đạo là gì) và hoàn cảnh ra đời nếu có.",
      "Để phân tích một câu thơ hay, không chỉ dịch lại nghĩa đen mà cần chỉ ra từ ngữ đặc sắc (động từ mạnh, tính từ gợi cảm) và biện pháp tu từ (so sánh, nhân hóa, ẩn dụ, điệp ngữ). Sau đó nêu rõ: chi tiết đó gợi lên hình ảnh gì và thể hiện tình cảm nào của tác giả.",
      "Khi viết đoạn văn cảm nhận thơ, hãy trích dẫn ngắn gọn câu thơ cần phân tích, bám sát vào chữ nghĩa trong văn bản thay vì suy diễn xa rời câu thơ."
    ],
    "examples": [
      "Nhân hóa: 'Sông được lúc dềnh dàng / Chim bắt đầu vội vã' gợi cảm giác giao mùa chậm rãi, tinh tế.",
      "Ẩn dụ: 'Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ' — 'mặt trời trong lăng' ẩn dụ cho Bác Hồ vĩ đại.",
      "Công thức phân tích: Chỉ ra từ ngữ/biện pháp → Tác dụng gợi hình → Ý nghĩa biểu cảm."
    ],
    "points": [
      "Xác định cảm xúc chủ đạo và nhân vật trữ tình",
      "Tìm từ ngữ đắt giá và biện pháp tu từ (so sánh, nhân hóa, ẩn dụ)",
      "Phân tích gắn chặt với câu chữ, nêu rõ giá trị gợi hình và gợi cảm"
    ],
    "quiz": [
      {
        "q": "Khi phân tích một câu thơ, điều gì giúp bài viết sâu sắc thay vì chỉ kể lại nội dung?",
        "options": [
          "Chép lại cả bài thơ cho dài",
          "Chỉ ra từ ngữ đặc sắc, biện pháp tu từ và nêu cảm xúc gợi ra",
          "Chỉ nêu năm sinh tác giả",
          "Không cần trích dẫn câu thơ"
        ],
        "answer": 1,
        "hint": "Cần kết hợp cả nghệ thuật (từ ngữ, tu từ) và nội dung (cảm xúc).",
        "explanation": "Phân tích thơ hiệu quả là chỉ ra tín hiệu nghệ thuật (từ ngữ, tu từ) và lý giải ý nghĩa, cảm xúc mà chúng tạo nên."
      },
      {
        "q": "Câu thơ 'Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ em nằm trên lưng' sử dụng biện pháp gì ở cụm 'Mặt trời của mẹ'?",
        "options": ["Nói quá", "Ẩn dụ", "Đảo ngữ", "Chơi chữ"],
        "answer": 1,
        "hint": "Em bé được ví ngầm với mặt trời mà không dùng từ 'như'.",
        "explanation": "Gọi em bé là 'mặt trời của mẹ' là phép ẩn dụ, thể hiện em bé là nguồn sống, niềm hy vọng ấm áp của người mẹ."
      },
      {
        "q": "Lỗi thường gặp khi viết đoạn cảm nhận thơ là gì?",
        "options": [
          "Chỉ diễn xuôi lại câu thơ mà không phân tích nghệ thuật",
          "Nêu tên biện pháp tu từ",
          "Trích dẫn chính xác câu thơ",
          "Nêu cảm xúc chủ đạo"
        ],
        "answer": 0,
        "hint": "Viết lại câu thơ thành văn xuôi có phải là phân tích không?",
        "explanation": "Diễn xuôi đơn thuần làm mất đi chiều sâu nghệ thuật; cần phân tích từ ngữ, hình ảnh và cảm xúc."
      }
    ]
  },
  {
    "id": "khoa-dien-nang-cong-suat",
    "subject": "Khoa học",
    "grade": 9,
    "title": "Mạch điện nối tiếp, song song và an toàn điện",
    "minutes": 9,
    "goal": "Phân biệt mạch mắc nối tiếp và song song, áp dụng quy tắc an toàn điện trong gia đình.",
    "body": [
      "Trong mạch điện mắc nối tiếp, các thiết bị mắc liên tiếp nhau trên một đường dẫn duy nhất: nếu một bóng đèn bị hỏng hoặc tháo ra, cả mạch bị hở và các đèn còn lại đều tắt. Cường độ dòng điện ở mọi điểm trong mạch nối tiếp là như nhau.",
      "Trong mạch điện mắc song song, các thiết bị có nhánh rẽ riêng nối cùng hai điểm đầu cuối: nếu một đèn hỏng, các đèn ở nhánh khác vẫn sáng bình thường. Mạng điện trong gia đình được mắc song song để mỗi thiết bị hoạt động độc lập và nhận đúng hiệu điện thế định mức (220V).",
      "Để sử dụng điện an toàn, không chạm tay ướt vào công tắc hay ổ cắm, không cắm quá nhiều thiết bị công suất lớn vào một ổ điện và ngắt cầu dao trước khi sửa chữa điện."
    ],
    "examples": [
      "Đèn trang trí cây thông ngày xưa mắc nối tiếp: cháy 1 bóng là tắt cả dây.",
      "Đèn, quạt, tivi trong nhà mắc song song: tắt quạt thì đèn vẫn sáng bình thường.",
      "Cầu chì hoặc aptomat tự ngắt mạch khi dòng điện quá tải để phòng cháy nổ."
    ],
    "points": [
      "Mắc nối tiếp: chung một đường, hỏng 1 thiết bị thì cả mạch ngắt",
      "Mắc song song: các nhánh độc lập, dùng trong mạng điện gia đình",
      "An toàn điện: tay khô, không quá tải ổ cắm, ngắt nguồn khi sửa"
    ],
    "quiz": [
      {
        "q": "Các thiết bị điện trong gia đình (đèn, quạt, tivi) thường được mắc theo cách nào?",
        "options": [
          "Mắc nối tiếp",
          "Mắc song song",
          "Mắc ngẫu nhiên",
          "Chỉ dùng 1 thiết bị mỗi lần"
        ],
        "answer": 1,
        "hint": "Khi tắt đèn phòng khách, tủ lạnh ở bếp vẫn chạy bình thường — đó là kiểu mắc nào?",
        "explanation": "Mạng điện gia đình mắc song song để các thiết bị hoạt động độc lập."
      },
      {
        "q": "Trong mạch gồm 2 bóng đèn mắc nối tiếp, nếu 1 bóng bị đứt dây tóc thì bóng còn lại sẽ thế nào?",
        "options": [
          "Sáng mạnh hơn",
          "Vẫn sáng bình thường",
          "Tắt theo vì mạch bị hở",
          "Nhấp nháy liên tục"
        ],
        "answer": 2,
        "hint": "Mạch nối tiếp chỉ có một đường dẫn dòng điện đi qua cả hai bóng.",
        "explanation": "Một bóng đứt làm mạch hở, dòng điện không đi qua được nên bóng còn lại cũng tắt."
      },
      {
        "q": "Hành động nào sau đây mất an toàn điện?",
        "options": [
          "Ngắt aptomat trước khi thay bóng đèn",
          "Lau khô tay trước khi bật công tắc",
          "Cắm nhiều thiết bị công suất lớn chung một ổ điện mỏng",
          "Dùng dây điện có vỏ bọc cách điện nguyên vẹn"
        ],
        "answer": 2,
        "hint": "Cắm quá nhiều thiết bị công suất lớn vào một ổ gây hiện tượng gì?",
        "explanation": "Cắm quá nhiều thiết bị công suất lớn dễ gây quá tải, nóng dây và chập cháy."
      }
    ]
  }
];
