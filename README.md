
# Lữ Quán Rìa Thực Tại · Phiên bản web

Chọn **V1 · Khám phá ký ức** để đi qua các căn phòng bằng WASD, phím mũi tên hoặc nút cảm ứng. Nhấn E hoặc nhấp vào vật thể ở gần để tương tác.

Chọn **V2 · Quản lý lữ quán** để vào vai Diệp Tĩnh. Hành trình gồm 7 chương trong 19 ngày, với hai lượt hành động mỗi ngày. Tiến độ lưu trong trình duyệt. Mở **V2 · Tiếp tục bản lưu** từ menu game để nạp ô lưu 1.

## Chạy trên máy

Giải nén toàn bộ ZIP rồi chạy **Mo-game.cmd** trên Windows có Node.js hoặc Python 3. Giữ cửa sổ chạy trong lúc chơi. Trang game nằm ở `http://127.0.0.1:8765/`. Dùng cùng trình duyệt và địa chỉ để mở lại bản lưu.

Bạn cũng có thể chạy `node serve.mjs` hoặc `python -m http.server 8765 --bind 127.0.0.1 --directory dist` trong thư mục đã giải nén. Để tự triển khai, đưa toàn bộ nội dung thư mục `dist` lên máy chủ tệp tĩnh.

## Xuất lại từ mã nguồn

Trong thư mục làm việc, `godot/project.godot` là bản chuyển đổi từ mã nguồn Godot mới nhất trong dự án. Cần Godot 4.6.2, bộ export template tương ứng và Node.js.

```powershell
New-Item -ItemType Directory -Path build -Force
godot --headless --path godot --editor --import --quit
godot --headless --path godot --export-release Web ../build/index.html
node package-web.mjs
node serve.mjs
```

Màn hình mở game dùng tranh sảnh của dự án. Toàn bộ logic hai chế độ tiếp tục chạy trong Godot Web. WebAssembly được nén và gói tài nguyên được chia thành nhiều tệp để tương thích với giới hạn kích thước tệp của hosting.

# Lữ Quán Rìa Thực Tại_beta

