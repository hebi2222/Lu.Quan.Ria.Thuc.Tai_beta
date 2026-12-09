# Lữ Quán Rìa Thực Tại · Tu Tiên

Bạn tạm trông coi một lữ quán nằm ngoài Tam Giới trong bảy ngày. Tiểu nhị là phụ chưởng quầy và sẽ giúp bạn trực quán. Chưởng quầy là phàm nhân đang đi vắng. Thân phận của người ấy vẫn là một ẩn số.

## Mở game

Giải nén toàn bộ ZIP vào một thư mục rồi mở **`index.html`** bằng trình duyệt. Có thể chơi ngoại tuyến. Game tự lưu tiến độ và các kết cục đã mở trên trình duyệt. Bản lưu gắn với địa chỉ tệp hoặc trang web đang mở, vì vậy hãy mở cùng một địa chỉ để chơi tiếp.

## Cách chơi

1. **Sáng** đọc tin giang hồ, xem hậu quả đêm trước và thu nhập của quán.
2. **Trưa** dùng một lượt quản lý quán. Sảnh chính có việc ghi tin hằng ngày và lưu bản sao lệnh truy nã. Sau khi học phương thuốc của Mộ Yên Nhiên, bạn có thể luyện Tụ Khí Đan ở Bếp linh thiện.
3. **Chiều** dùng một lượt để trò chuyện, mời khách uống trà hoặc làm tiếp một việc trong quán. Tàng thư các cho phép đối chiếu bằng chứng đã tìm thấy.
4. **Đêm** chọn cách tiếp khách hoặc xử lý biến cố. Các phương án phụ thuộc vào việc đã làm, mối quan hệ và chỉ số. Sau khi đọc cảnh hậu quả và hồ sơ khách, chọn **Sang sáng hôm sau**.

Bản đồ có năm tầng và bảy phòng tương tác được. Mục **Manh mối** trong **Nhật ký** giữ bằng chứng đã thu thập. **Sổ khách trọ** lưu hồ sơ khách đã gặp. Game có ba kết cục và hai tuyến nhân vật ẩn. Khép lại một lượt chơi để đọc hậu truyện của từng khách và xem gợi ý trong **Sổ kết cục**.

Bấm tên tầng trên bản đồ để xem tranh. Trong **Nhật ký → Tập tranh**, bạn có thể xem các tầng, chân dung đã thấy và phác thảo thế giới. Chân dung NPC ẩn chỉ mở sau khi gặp họ trong lượt chơi hiện tại.

## Cấu trúc thư mục

```text
Lu-Quan-Ria-Thuc-Tai-Tu-Tien-Web/
├── index.html         Trang mở game
├── README.md
├── assets/
│   ├── art/           Tranh cảnh, chân dung và logo
│   │   └── concepts/  Phác thảo nhân vật và giao diện
│   └── fonts/         Phông Lora và giấy phép
├── src/
│   ├── game/
│   │   ├── rules.js       Luật chơi, phòng và lựa chọn mỗi đêm
│   │   ├── aftermath.js   Cảnh hậu quả, hồ sơ khách và hậu truyện
│   │   ├── clues.js       Manh mối và gợi ý
│   │   └── save.js        Đọc và chuyển đổi bản lưu
│   └── ui/
│       ├── app.js         Giao diện, nút bấm và lưu tiến độ
│       └── artwork.js     Tranh bản đồ và điều kiện hiện chân dung
├── styles/
│   └── game.css
└── tests/
    └── verify.cjs
```

## Kiểm tra và đưa lên web

Chạy `node tests/verify.cjs` ở thư mục gốc để kiểm tra kết cục, cảnh hậu quả, các nhánh mới và bản lưu cũ. Để đưa game lên máy chủ tệp tĩnh, tải lên `index.html` cùng các thư mục `assets/`, `src/` và `styles/`.

Tranh lữ quán, chân dung và phác thảo lấy từ tài sản Hebi cung cấp. Hai tệp PNG logo chữ giống hệt nhau dùng chung một ảnh trong game. Phông Lora đi kèm giấy phép trong `assets/fonts/lora-OFL.txt`.
