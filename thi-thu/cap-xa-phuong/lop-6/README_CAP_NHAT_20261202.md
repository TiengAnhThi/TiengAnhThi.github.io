# TAT lớp 6 cấp xã/phường – cập nhật 02/12/2026

- Dùng ZIP TAT_LOP3_CAP_XA_PHUONG_6000_CAU_DAY_DU(5).zip làm bản nền. Chỉ thay thư mục `thi-thu/cap-xa-phuong/lop-6`.
- Đối chiếu ZIP `thi thu cap xa lop 6(5).zip` từ lần gửi trước: 199/199 ảnh khớp từng byte với bản chuyển nội dung 6.199 câu đã có. Tái sử dụng ngân hàng này thay cho ngân hàng cũ của bản nền; không tạo thêm một ngân hàng trùng lặp.
- 6.199 câu: 199 liên kết ảnh nguồn (170 chuyển nội dung, 6 tái tạo âm thanh TTS, 23 chuyển thể) và 6.000 câu biên soạn tương tự. Các ảnh gốc được giữ nguyên; không có audio gốc trong ZIP nguồn. Hai JSON và dữ liệu nhúng trong HTML đồng nhất.
- 200 câu/lượt, 24 câu nghe, 24 dạng. Câu lấy từ ảnh được đánh dấu trên màn hình làm bài: CÂU GỐC, CÂU GỐC · ÂM THANH TÁI TẠO hoặc CÂU CHUYỂN THỂ TỪ ẢNH GỐC, kèm số ảnh. Đề lấy ngẫu nhiên, không bắt buộc có câu gốc mỗi lượt.
- Thông báo cập nhật ngày 02/12/2026 và đường dẫn đối chiếu ảnh xuất hiện tại màn hình bắt đầu, giữ nguyên phong cách giao diện.
- Popup IPA: trì hoãn đóng 1 giây khi rời vùng tương tác; giữ mở khi di chuột vào popup; nhấn phần phát âm để ghim mà không chọn đáp án; nhấn lại hoặc nhấn Esc để đóng, hoặc nhấn ngoài/sang câu khác. Trên thiết bị cảm ứng giữ cách chọn đáp án bằng lần chạm thứ hai như trước.
- Kiểm thử Chromium với HTML nội bộ, không gọi dịch vụ Firebase: 100/100 lượt có đúng 200 câu, 200 ID khác nhau và 24 câu nghe; 199/199 nhãn nguồn đúng loại và số ảnh; câu biên soạn thử nghiệm không có nhãn; rê chuột qua khoảng cách, giữ trên nút nghe, đóng trễ, ghim và Esc đều đạt, không tự nộp đáp án. Không phát hiện lỗi JavaScript trong các ca kiểm thử. Chưa kiểm tra phát âm thực tế trên thiết bị người dùng, đăng nhập trực tuyến hay thẩm định giáo viên từng câu.
