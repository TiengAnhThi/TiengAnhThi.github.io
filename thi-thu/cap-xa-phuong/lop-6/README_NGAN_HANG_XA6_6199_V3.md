# TAT – Ôn tập cấp xã/phường lớp 6 – V3 (02/12/2026)

- Thay toàn bộ ngân hàng cũ của bản TAT đầu vào.
- Tổng 6.199 bản ghi: 199 câu liên kết ảnh nguồn (170 chuyển nội dung, 6 tái tạo lời nghe TTS, 23 chuyển thể) + 6.000 câu luyện tập bổ sung.
- Bộ nguồn lần này khớp từng byte với 199 ảnh đã xử lý trước đó. Tái sử dụng phần chuyển nội dung và 5.801 câu biên soạn đã có, bổ sung 199 câu luyện tập mới theo chủ điểm/dạng bài.
- 199 ảnh PNG giữ nguyên, có trang đối chiếu; không có âm thanh gốc trong ZIP nguồn. Không gọi 23 câu chuyển thể là nguyên văn.
- 200 câu/lượt, 24 câu nghe/lượt, 24 dạng. Nhãn V3 xuất hiện ở trang chủ, chọn cấp, màn hình ôn tập và kết quả.
- Tên hai file JSON cũ được giữ để tương thích; dữ liệu trong chúng và dữ liệu nhúng HTML đã thay bằng ngân hàng 6.199 câu. Các phần khác giữ nguyên, ngoại trừ thông báo ở trang chủ chung.
- Chưa kiểm thử đăng nhập Firebase trực tuyến, chưa thẩm định từng câu bởi giáo viên.

Kiểm thử Chromium: 100/100 lượt tạo đề đúng 200 câu, 24 câu nghe, 200 ID khác nhau; 398/398 trường hợp hiển thị (199 liên kết nguồn và 199 câu thêm ở V3), không lỗi JavaScript. Ba bản lưu ngân hàng đồng nhất. Kiểm tra ZIP và 199 ảnh nguồn đạt.
