# Toán vui lớp 3

Website luyện tập Toán lớp 3 dạng trắc nghiệm tương tác, lấy cảm hứng từ đề ôn tập học kì I trong ảnh tham khảo.

## Chạy thử
Mở `index.html` bằng trình duyệt. Không cần cài đặt hay máy chủ.

## Đưa lên GitHub Pages
1. Tạo một repository GitHub mới, ví dụ `toan-vui-lop-3`.
2. Tải toàn bộ file trong thư mục này lên repo.
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi Save.
5. Chờ GitHub Pages triển khai và mở đường dẫn được cung cấp.

## Nội dung hiện có
- 10 câu hỏi mẫu: số có ba chữ số, phân số bằng hình, nhân chia, hình tròn, đại lượng và toán có lời văn.
- Chọn đáp án A/B/C, phản hồi đúng/sai ngay.
- Tính điểm, thanh tiến độ, tổng kết và xem lại câu trả lời.
- Giao diện responsive cho điện thoại và máy tính.

## Tuỳ chỉnh
Sửa danh sách `questions` trong `app.js` để thêm câu hỏi. Mỗi câu gồm `topic`, `title`, `opts`, `correct`, `why` và `visual` (tuỳ chọn).
