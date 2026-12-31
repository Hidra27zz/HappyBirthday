# Website Kỷ Niệm 1 Tuổi & Thiệp Mời Thôi Nôi Bé Bảo Uyên (Bánh Bao)

Website lưu giữ hành trình lớn lên qua từng tuần, từng tháng, tường ảnh kỷ niệm gần đây và hệ thống tạo đường link thiệp mời thôi nôi riêng cho từng khách mời vào lúc **11:00 Trưa — Thứ Sáu, ngày 01.01.2027**.

## 1. Chạy website trên máy

```bash
npm run dev
```

- Trang chính (Kỷ niệm & Thiệp mời): `http://localhost:5173/`
- Trang tạo đường link mời riêng cho từng khách: `http://localhost:5173/tao-thiep`

## 2. Cách thêm hình của bé (tự động nhận theo tên file)

Chỉ cần bỏ ảnh vào thư mục `pic/` ở gốc dự án và đặt tên theo quy tắc:

- `moisinh.jpg` → Mới sinh
- `1month.jpg`, `1month-1.jpg`, `1month-2.jpg` ... `12month.jpg` → Tháng 1 đến Tháng 12 (nhiều ảnh cùng tháng thì thêm `-1`, `-2`...)
- `noel.jpg`, `noel-2.jpg` → Giáng sinh

Ảnh đầu trang và chú thích từng tấm chỉnh trong `src/data/babyConfig.ts` (`heroPhotoFile`, `PHOTO_CAPTIONS`).

## 3. Cách sửa thông tin địa điểm tiệc & câu chuyện từng tháng

- Mở file `src/data/babyConfig.ts` để sửa tên nhà hàng / địa chỉ tư gia, link Google Maps, hoặc lời kể từng tuần/tháng.
- Hoặc bạn có thể nhập trực tiếp địa điểm ngay trên trang `/tao-thiep` khi tạo đường link gửi khách.

## 4. Cách tạo đường link thiệp mời riêng cho từng khách

1. Truy cập đường dẫn `/tao-thiep` (hoặc bấm nút **Tạo link mời riêng** trên trang chủ).
2. Điền tên khách mời (ví dụ: `Ông Bà Ngoại`, `Cô Minh Anh`, `Vợ chồng Chú Tuấn`) hoặc nhập danh sách nhiều khách cùng lúc.
3. Chọn cách xưng hô phù hợp (`cháu`, `con`, hoặc `bé`).
4. Bấm **Sao chép đường link** hoặc **Chép câu mời gửi Zalo** để gửi cho từng người. Khi khách bấm vào đường link riêng đó, tấm thiệp sẽ hiển thị trang trọng đúng tên của họ.
