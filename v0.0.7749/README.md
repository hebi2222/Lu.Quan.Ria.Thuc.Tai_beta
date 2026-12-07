# Lữ Quán Rìa Thực Tại · v0.0.7749

Bản Godot Web có hai chế độ. Bạn có thể đi qua các phòng để lần theo ký ức, hoặc vào vai Diệp Tĩnh và điều hành lữ quán.

[Chơi trên web với tài khoản có quyền truy cập](https://lu-quan-ria-thuc-tai-game.ovoidchar3.chatgpt.site)

## Cách chơi

| Chế độ | Điều khiển và mục tiêu |
| --- | --- |
| **V1 · Khám phá ký ức** | Dùng `WASD`, phím mũi tên hoặc nút cảm ứng để di chuyển. Đến gần cửa hay vật thể rồi nhấn `E` để tương tác. Bạn cũng có thể nhấp vào cửa bằng chuột. Đọc hội thoại và lần theo các lối đi mở ra. |
| **V2 · Quản lý lữ quán** | Chọn tầng, chọn phòng rồi xác nhận trước khi dùng lượt. Trò chơi có **7 chương trong 19 ngày**, với **2 lượt mỗi ngày**. Các quyết định ảnh hưởng đến khách trọ, tài nguyên và hướng kết thúc. Chọn **Qua ngày** khi muốn chuyển sang ngày tiếp theo. |

Bản lưu V2 gắn với trình duyệt và địa chỉ đang mở. Chọn **V2 · Tiếp tục bản lưu** ở màn hình chính để nạp ô lưu 1. Các thao tác lưu và tải nằm trong **Cài đặt / Menu** khi chơi V2.

## Chạy trên máy

1. Nếu dùng gói ZIP, giải nén toàn bộ trước.
2. Trên Windows có Node.js hoặc Python 3, chạy `Mo-game.cmd` và giữ cửa sổ lệnh mở trong khi chơi.
3. Nếu trang chưa tự mở, truy cập `http://127.0.0.1:8765/` trên trình duyệt hỗ trợ WebGL 2.

Bạn cũng có thể mở terminal trong thư mục chứa README và chạy `node serve.mjs` hoặc `python -m http.server 8765 --bind 127.0.0.1 --directory dist`.

## Mã nguồn và bản xuất

- `dist/` chứa bản chơi đã xuất. Để triển khai, đưa toàn bộ nội dung thư mục này lên máy chủ tệp tĩnh.
- `web/` chứa giao diện mở game và mã tải bản Godot Web.
- `godot/project.godot` là điểm mở dự án trong bản sao có đầy đủ mã nguồn Godot.

Để xuất lại từ thư mục có `godot/`, dùng Godot **4.6.2** với bộ export template cùng phiên bản và Node.js.

```powershell
New-Item -ItemType Directory -Path build -Force
godot --headless --path godot --editor --import --quit
godot --headless --path godot --export-release Web ../build/index.html
node package-web.mjs
```
