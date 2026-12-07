# Lữ Quán Rìa Thực Tại · Đêm Cuối · v1.0.72

Một game kể chuyện tương tác trên web. Diệp Tĩnh có một đêm để gặp những vị khách ở lữ quán giữa hai thế giới và quyết định ai được đi tiếp, ký ức nào sẽ ở lại.

[Chơi trên web với tài khoản có quyền truy cập](https://lu-quan-dem-cuoi.ovoidchar3.chatgpt.site)

## Cách chơi

- Chọn phương án bằng chuột, chạm màn hình hoặc nhấn phím số hiện cạnh lựa chọn. Câu chuyện có **3 chương, 25 cảnh, 4 kết thường và 3 kết ẩn**.
- Theo dõi dấu vết trong **Nhật ký**. Chi tiết từ cảnh trước có thể mở thêm một lựa chọn ở cảnh sau. Dùng **Lùi một bước** nếu muốn chọn lại.
- Sau khi tới kết cục, chọn **Về ngã rẽ cuối** để thử hướng khác hoặc **Bắt đầu đêm mới** để đi lại từ đầu. **Sổ kết cục** giữ những kết đã mở và có gợi ý cho ba kết ẩn.
- Nút **Âm thanh** bật hoặc tắt tiếng nền và tiếng chuông.

Game tự lưu tiến độ và các kết đã mở trong trình duyệt. Trở lại cùng địa chỉ trên cùng trình duyệt rồi chọn **Tiếp tục câu chuyện** hoặc **Đọc kết cục vừa mở**. Bản tải về và bản online có bản lưu riêng.

## Chạy trên máy và triển khai

Giải nén ZIP rồi mở `index.html` trực tiếp trong trình duyệt. Nếu đang dùng thư mục mã nguồn, mở `dist/index.html`. Chơi trên máy chỉ cần trình duyệt.

Để đưa game lên web, triển khai toàn bộ nội dung `dist/` trên máy chủ tệp tĩnh.

## Mã nguồn

| Đường dẫn | Nội dung |
| --- | --- |
| `dist/story.js` | Các cảnh, dấu vết, lựa chọn và kết cục. |
| `dist/engine.js` | Điều kiện mở lựa chọn, chuyển cảnh và khôi phục lượt chơi. |
| `dist/game.js` | Giao diện tương tác, nhật ký, âm thanh và lưu tiến độ. |
| `dist/index.html`, `dist/style.css` | Bố cục và giao diện. |
| `dist/assets/` | Tranh và phông chữ. |

Chạy `node verify.cjs` từ thư mục mã nguồn để dò **231 đường đi** và kiểm tra cả 7 kết cục.

## Tranh trong game

Bốn tranh được tạo bằng ImageGen. [Vị trí tệp và mô tả tạo tranh](TRANH.md)

Phông chữ Lora được đóng gói cùng giấy phép SIL Open Font License trong `dist/assets/lora-OFL.txt`. [Dự án phông chữ Lora](https://github.com/cyrealtype/Lora-Cyrillic)
