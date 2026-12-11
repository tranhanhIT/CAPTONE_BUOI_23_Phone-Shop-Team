# PHÂN CHIA CÔNG VIỆC – NHÓM PHONE SHOP

**Dự án:** Phone Shop – Bài tập Capstone JS (Cybersoft)

| Link                 | Địa chỉ |
| -------------------- | ------- |
| GitHub               | ...     |
| Website online       | ...     |
| Video demo (YouTube) | ...     |

## Thành viên

| STT | Họ tên        | Phụ trách chính                                                                                                  |
| --- | ------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | Gia Bảo       | Xây dựng nền tảng: cấu trúc dự án, MockAPI, toàn bộ chức năng trang khách hàng và trang quản trị (v1.0.0)        |
| 2   | Trần Văn Hạnh | Hoàn thiện dự án: thiết kế lại giao diện, responsive, nâng cấp trải nghiệm, sửa lỗi, kiểm thử, tài liệu (v1.1.0) |

## Bảng công việc

### Giai đoạn 1 – Xây dựng chức năng (v1.0.0) · Gia Bảo

| STT | Hạng mục           | Công việc chi tiết                                             | File chính                                    | Người phụ trách | Trạng thái |
| --- | ------------------ | -------------------------------------------------------------- | --------------------------------------------- | --------------- | ---------- |
| 1   | Cấu trúc dự án     | Tạo thư mục admin / customer / asset, khung SASS 7-1           | toàn bộ                                       | Gia Bảo         | Hoàn thành |
| 2   | MockAPI            | Tạo API Products, nhập 8 sản phẩm mẫu, file `data-backup.json` | `asset/js/config.js`, `data-backup.json`      | Gia Bảo         | Hoàn thành |
| 3   | Lớp đối tượng      | Lớp `Product`, `CartItem`                                      | `customer/model/*`, `admin/model/*`           | Gia Bảo         | Hoàn thành |
| 4   | Hiển thị sản phẩm  | Gọi API, tạo thẻ `<div>` cho từng sản phẩm                     | `customer/services`, `customer/view/ui.js`    | Gia Bảo         | Hoàn thành |
| 5   | Lọc sản phẩm       | Dropdown samsung / iphone (onchange)                           | `customer/controller/main.js`                 | Gia Bảo         | Hoàn thành |
| 6   | Thêm vào giỏ       | Chưa có → push quantity 1, có rồi → tăng quantity              | `main.js`                                     | Gia Bảo         | Hoàn thành |
| 7   | Hiển thị giỏ hàng  | `renderCart` mỗi sản phẩm 1 `<tr>`, tính tổng tiền             | `customer/view/ui.js`                         | Gia Bảo         | Hoàn thành |
| 8   | Sửa số lượng / xóa | Nút tăng giảm, xóa sản phẩm khỏi giỏ                           | `main.js`                                     | Gia Bảo         | Hoàn thành |
| 9   | LocalStorage       | Lưu giỏ hàng, load lại khi vào trang                           | `main.js`                                     | Gia Bảo         | Hoàn thành |
| 10  | Thanh toán         | Clear giỏ hàng về `[]`                                         | `main.js`                                     | Gia Bảo         | Hoàn thành |
| 11  | CRUD sản phẩm      | Hiện danh sách, thêm, sửa, xóa bằng Axios                      | `admin/controller/admin.js`, `admin/services` | Gia Bảo         | Hoàn thành |
| 12  | Validation         | Kiểm tra form thêm / sửa                                       | `admin/controller/validation.js`              | Gia Bảo         | Hoàn thành |
| 13  | Tìm kiếm           | Tìm theo tên (không phân biệt dấu)                             | `admin.js`                                    | Gia Bảo         | Hoàn thành |
| 14  | Sắp xếp            | Theo giá tăng / giảm                                           | `admin.js`                                    | Gia Bảo         | Hoàn thành |
| 15  | Giao diện cơ bản   | SASS ban đầu cho 2 trang                                       | `asset/sass/*`                                | Gia Bảo         | Hoàn thành |

### Giai đoạn 2 – Hoàn thiện dự án (v1.1.0) · Trần Văn Hạnh

| STT | Hạng mục                 | Công việc chi tiết                                                                                         | File chính                                                         | Người phụ trách | Trạng thái |
| --- | ------------------------ | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | --------------- | ---------- |
| 16  | Sửa lỗi ảnh              | 2 sản phẩm (Z Flip5, A54) không hiện ảnh do sai tên file                                                   | `asset/img/*`                                                      | Trần Văn Hạnh   | Hoàn thành |
| 17  | Thiết kế lại SASS        | Viết lại biến, reset, layout, components; thêm `_mixins`, `_hero`, `_badge`, `_toast`                      | `asset/sass/*`, `asset/css/style.css`                              | Trần Văn Hạnh   | Hoàn thành |
| 18  | Responsive               | 3 mốc laptop / tablet / mobile cho cả 2 trang                                                              | `asset/sass/abstracts/_mixins.scss`                                | Trần Văn Hạnh   | Hoàn thành |
| 19  | Giao diện cửa hàng       | Header, menu mobile, banner, dịch vụ, footer, khung chờ tải, giỏ hàng dạng trượt, hộp thông báo thanh toán | `index.html`, `customer/view/ui.js`, `customer/controller/main.js` | Trần Văn Hạnh   | Hoàn thành |
| 20  | Giao diện quản trị       | Sidebar, ô thống kê, bảng dạng thẻ trên mobile, form 2 cột có xem trước ảnh, hộp xác nhận xóa              | `admin/view/admin.html`, `admin/view/ui.js`                        | Trần Văn Hạnh   | Hoàn thành |
| 21  | Nâng cấp chức năng admin | Lọc theo loại, thông báo toast, trạng thái "Đang lưu…"                                                     | `admin/controller/admin.js`                                        | Trần Văn Hạnh   | Hoàn thành |
| 22  | Nâng cấp validation      | Tô đỏ ô lỗi, kiểm tra tên trùng, giới hạn giá, tự ẩn lỗi khi nhập lại                                      | `admin/controller/validation.js`                                   | Trần Văn Hạnh   | Hoàn thành |
| 23  | Hàm dùng chung           | Tách định dạng giá, toast, modal, chống chèn HTML ra file riêng                                            | `asset/js/utils.js`                                                | Trần Văn Hạnh   | Hoàn thành |
| 24  | Kiểm thử                 | Kiểm thử thủ công trên máy tính và điện thoại                                                              | –                                                                  | Trần Văn Hạnh   | Hoàn thành |
| 25  | Tài liệu                 | README, ảnh chụp màn hình, file phân chia công việc                                                        | `README.md`, `docs/`, `PHAN-CHIA-CONG-VIEC.md`                     | Trần Văn Hạnh   | Hoàn thành |

### Giai đoạn 3 – Nộp bài

| STT | Hạng mục | Công việc chi tiết | Người phụ trách | Trạng thái |
| --- | -------- | ------------------ | --------------- | ---------- |
