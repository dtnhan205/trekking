# Bù Gia Mập Trekking Portal

Giao diện tĩnh chạy trong mạng Wi-Fi nội bộ, không cần Internet. Thư viện Three.js đã được đóng gói trong `assets/`.

## Chạy thử trên máy tính

Mở `index.html` trong trình duyệt.

## Phát nội bộ bằng điện thoại và router

1. Chép cả thư mục `TREKKING_BGM` vào điện thoại.
2. Cài ứng dụng HTTP server có khả năng phục vụ một thư mục tĩnh.
3. Chọn thư mục dự án này làm web root và bật server.
4. Cho điện thoại chủ kết nối Wi-Fi của router. Cho khách kết nối cùng mạng.
5. Trên máy khách, mở địa chỉ và cổng mà ứng dụng server hiển thị, ví dụ `http://192.168.8.100:8080`.
6. Có thể tạo QR từ địa chỉ LAN đó để chia sẻ nhanh trong đoàn.

Giữ ứng dụng server hoạt động khi phát web; Android có thể yêu cầu bỏ giới hạn pin cho ứng dụng đó. Kiểm thử từ một thiết bị khách trước khi đi.

## Tùy biến nội dung

- Nội dung các cửa sổ tương tác: `app.js`
- Giao diện responsive: `styles.css`
- Ảnh minh họa vector cục bộ: `assets/`
- Tư liệu do đoàn cung cấp có thể đặt trong `media/` và thêm vào thư viện trong `app.js`.
- Mô hình địa hình 3D minh họa dùng Three.js đóng gói cục bộ trong `assets/`, nên không cần CDN/Internet.

## GPS và bản đồ 3D

- Trình duyệt phải hỗ trợ WebGL và được cấp quyền vị trí; Three.js đã đóng gói tại `assets/` cùng giấy phép MIT.
- API GPS thường chỉ khả dụng trong HTTPS hoặc localhost. Nếu điện thoại mở portal qua HTTP LAN (ví dụ `http://192.168.8.x`), trình duyệt có thể chặn GPS dù điện thoại có GPS. Portal sẽ báo trường hợp này, không giả lập tọa độ.
- Nút GPS theo dõi vị trí liên tục cho đến khi dừng; nhân vật chuyển tới tọa độ vừa nhận. Mô hình procedural, lối đi và checkpoint đều mang tính minh họa. GPS được chiếu tương đối quanh tâm mô hình, không có dữ liệu ranh giới/độ cao/đường đi chính thức và không dùng để dẫn đường thực địa.
- Có thể kéo để xoay camera, cuộn/zoom trên desktop và dùng nút đặt lại góc nhìn.
- Checklist và thử thách lưu bằng `localStorage` trên từng máy khách, không đồng bộ với điện thoại chủ.

## Nội dung và an toàn

- Tham khảo bài của Vườn quốc gia về định hướng xây dựng chỉ dẫn đường mòn (02/11/2026), các loại hình du lịch và bài trải nghiệm mùa mưa. Kiểm tra ngày rà soát trong trang Nguồn tham khảo.
- Các tên điểm đến/lịch trình trong portal phản ánh tư liệu đã công khai, không xác nhận tour hiện vẫn hoạt động. Liên hệ Vườn để xác nhận tuyến, mùa, dịch vụ, hướng dẫn và quy định.
- Một bài trải nghiệm mùa mưa năm 2026 mô tả hành trình gần 8 km trong ngày; đây là chuyến đi cụ thể, không phải tuyến mở cố định hoặc bản đồ dẫn đường.
- Portal có thông tin liên hệ trung tâm du lịch và văn phòng Vườn để hỏi lại tình trạng tour; kiểm tra số liên hệ trong trang Nguồn trước khi dùng vì thông tin có thể thay đổi.
- Hình ảnh trong `assets/` là minh họa vector tự tạo, không phải ảnh chụp thực địa.
- Portal không lưu check-in tập trung, không đồng bộ tiến độ thử thách và không thay thế hướng dẫn viên hoặc bản đồ do Vườn cung cấp.
