E-Voca là ứng dụng web hiện đại giúp bạn học từ vựng tiếng Anh hiệu quả thông qua các phương pháp học tập thông minh và tương tác.

✨ Tính năng nổi bật
📋 Quản lý từ vựng thông minh
https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Vocabulary+Management+-+Import+Export+Edit+Delete

Import/Export Excel: Dễ dàng nhập xuất dữ liệu từ file Excel

Thêm/Sửa/Xóa: Quản lý từ vựng linh hoạt

Tìm kiếm thông minh: Tìm kiếm theo từ vựng, nghĩa, loại từ

Phân trang: Hỗ trợ xem nhiều từ vựng với phân trang

🎴 Học với Flashcard
https://via.placeholder.com/800x400/10B981/FFFFFF?text=Flashcard+Learning+-+Flip+Cards+with+Pronunciation

Thẻ học tương tác: Click để lật thẻ xem nghĩa

Phát âm tích hợp: Nghe phát âm chuẩn với Web Speech API

Hiệu ứng 3D: Trải nghiệm lật thẻ chân thực

Tự động chuyển thẻ: Điều hướng dễ dàng

🎯 Kiểm tra đa dạng
https://via.placeholder.com/800x400/F59E0B/FFFFFF?text=Interactive+Quizzes+-+Multiple+Choice+Writing+Tests

📝 Quiz Trắc nghiệm
Tự động phát âm: Nghe từ vựng khi hiển thị câu hỏi

Tự động chuyển câu: Sau 2 giây khi trả lời

Đáp án tức thì: Biết kết quả ngay lập tức

Theo dõi điểm số: Xem tiến độ học tập

✍️ Quiz Viết
Hai chế độ: EN→VI và VI→EN

Gợi ý thông minh: Hỗ trợ khi gặp khó khăn

Kiểm tra tự động: Tự động chấm điểm và chuyển câu

Nhập liệu nhanh: Hỗ trợ phím Enter

cấu trúc chính: 
e-voca/
├── src/
│   ├── components/
│   │   ├── sections/          # Các trang chính
│   │   │   ├── VocabularyManager.jsx
│   │   │   ├── FlashcardSection.jsx
│   │   │   ├── QuizSection.jsx
│   │   │   ├── WritingQuiz.jsx
│   │   │   └── DictionarySection.jsx
│   │   └── common/           # Component tái sử dụng
│   │       ├── VocabularyForm.jsx
│   │       ├── VocabularyTable.jsx
│   │       └── FileImportExport.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── vite.config.js

cài đặt:
1. git clone https://github.com/quochoi2/e-voca.git
2. npm i
3. npm run dev


👨‍💻 Tác giả:
Hoi Nguyen
Email: nguyenquochoibacninh@gmail.com