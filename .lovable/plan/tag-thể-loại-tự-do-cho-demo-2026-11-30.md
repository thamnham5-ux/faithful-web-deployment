# Tag thể loại tự do cho demo

## Nội dung
- Thay nhóm checkbox cố định trong trang quản trị bằng ô nhập một hoặc nhiều thể loại, hỗ trợ tên tự do và không giới hạn số tag.
- Lưu tag vào trường hiện có của demo; các tag mới tự xuất hiện trên thẻ demo và bộ lọc kho samples, không đổi thiết kế chung.
- Giữ khả năng sửa tag của demo cũ và tránh tạo bản trùng do khác dấu hoặc chữ hoa/thường.
- Thêm kiểm thử cho việc nhập vượt quá tám tag và cập nhật roadmap.

## Kỹ thuật
- Cập nhật có mục tiêu `public/site.html`; thêm helper nhỏ dùng chung trong `public/` để phân tích và liệt kê tag; không cần migration vì `demos.tags` đã là danh sách không giới hạn.
- Kiểm tra kiểm thử, JavaScript và trang quản trị/kho samples trên bản xem trước.