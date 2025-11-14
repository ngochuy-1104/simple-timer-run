# Simple Timer - Ứng dụng Quản lý Thời gian

Môn: Phát triển Ứng dụng Di động Đa nền tảng  
Đề: Ứng dụng Quản lý Thời gian (Simple Timer)

## 1. Chức năng chính

- Màn hình chính:
  - Hiển thị đồng hồ đếm thời gian (timer) theo giây.
  - Nút **Bắt đầu** để bắt đầu đếm.
  - Nút **Tạm dừng** để dừng đếm.
  - Nút **Đặt lại (0s)**:
    - Đưa timer về 0.
    - Lưu lại thời điểm bấm (timestamp) vào **Lịch sử**.

- Màn hình lịch sử:
  - Hiển thị danh sách các thời điểm đã bấm **Đặt lại**.

- Dữ liệu:
  - Sử dụng **Capacitor Storage (@capacitor/storage)** để lưu:
    - Giá trị hiện tại của timer.
    - Trạng thái đang chạy / tạm dừng.
    - Danh sách lịch sử đặt lại.
  - Khi đóng app và mở lại, timer vẫn giữ giá trị gần nhất.

## 2. Cách chạy project (trên máy tính)

Yêu cầu:
- Đã cài **Node.js** (khuyến nghị bản LTS).
- Có `npm`.

Các bước:

```bash
# 1. Giải nén file .zip
cd simple-timer

# 2. Cài thư viện
npm install

# 3. Chạy ứng dụng ở chế độ phát triển
npm run dev
```

Sau đó terminal sẽ hiển thị một đường link, ví dụ:

```
http://localhost:5173/
```

Mở đường link này trên trình duyệt để xem ứng dụng, chụp ảnh màn hình để nộp.

## 3. Ghi chú cho thầy/cô

- Ứng dụng dùng:
  - React + Vite cho giao diện.
  - `@capacitor/storage` để lưu dữ liệu timer & lịch sử.
- Có thể tích hợp thêm Android/iOS bằng Capacitor nếu cần:

```bash
npx cap init simple-timer com.example.simpletimer
npm install @capacitor/android
npx cap add android
npx cap copy
npx cap open android
```
- Thông tin SV: