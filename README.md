<div align="center">

# 📱 Phone Shop

**Website bán điện thoại iPhone & Samsung – có giỏ hàng và trang quản trị sản phẩm**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![SASS](https://img.shields.io/badge/SASS-CC6699?style=flat-square&logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Axios](https://img.shields.io/badge/Axios-1.6.8-5A29E4?style=flat-square&logo=axios&logoColor=white)
![MockAPI](https://img.shields.io/badge/Back--end-MockAPI-3ECF8E?style=flat-square)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20%7C%20Tablet%20%7C%20Desktop-4F46E5?style=flat-square)

[🌐 Xem demo](#) · [🎬 Video giới thiệu](#) · [📋 Phân chia công việc](PHAN-CHIA-CONG-VIEC.md)

<img src="docs/screenshots/home-full.png" alt="Trang chủ Phone Shop" width="820" />

</div>

---

## 📑 Mục lục

1. [Giới thiệu](#-giới-thiệu)
2. [Ảnh chụp màn hình](#-ảnh-chụp-màn-hình)
3. [Tính năng](#-tính-năng)
4. [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
5. [Cài đặt và chạy dự án](#-cài-đặt-và-chạy-dự-án)
6. [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
7. [Kiến trúc và lớp đối tượng](#-kiến-trúc-và-lớp-đối-tượng)
8. [API](#-api)
9. [Luồng hoạt động](#-luồng-hoạt-động)
10. [Giao diện responsive](#-giao-diện-responsive)
11. [Kiểm thử](#-kiểm-thử)
12. [Lịch sử phát triển](#-lịch-sử-phát-triển)
13. [Hướng phát triển](#-hướng-phát-triển)
14. [Thành viên nhóm](#-thành-viên-nhóm)

---

## 📖 Giới thiệu

**Phone Shop** là website thương mại điện tử bán điện thoại di động, xây dựng trong khuôn khổ **Bài tập Capstone JS – Cybersoft**. Dự án gồm hai phân hệ:

| Phân hệ | Người dùng | Mục đích |
|---|---|---|
| 🛒 **Cửa hàng** (`index.html`) | Khách hàng | Xem sản phẩm, lọc theo hãng, thêm vào giỏ, thanh toán |
| 🛠️ **Quản trị** (`admin/view/admin.html`) | Quản trị viên | Xem, thêm, sửa, xóa, tìm kiếm, sắp xếp sản phẩm |

Dữ liệu sản phẩm lưu trên **MockAPI**. Hai phân hệ giao tiếp với back-end qua **Axios**. Giỏ hàng lưu ở **LocalStorage** để không mất khi tải lại trang.

**Mục tiêu dự án**
- Xây dựng website bán hàng có giỏ hàng hoàn chỉnh
- Xây dựng trang quản trị quản lý sản phẩm
- Viết giao diện bằng **SASS** theo cấu trúc **7-1**, hiển thị tốt trên mọi kích thước màn hình
- Gọi API để lấy và gửi dữ liệu với back-end
- Tổ chức code theo **lớp đối tượng** và mô hình **Model – View – Controller – Services**

---

## 🖼️ Ảnh chụp màn hình

### Trang quản trị

<img src="docs/screenshots/admin-desktop.png" alt="Trang quản trị" width="820" />

### Trên điện thoại

<p>
  <img src="docs/screenshots/home-mobile.png" alt="Trang chủ trên điện thoại" width="300" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/admin-mobile.png" alt="Trang quản trị trên điện thoại" width="300" />
</p>

---

## ✨ Tính năng

### 🛒 Cửa hàng

| | Tính năng | Mô tả |
|---|---|---|
| ✅ | Danh sách sản phẩm | Gọi API, mỗi sản phẩm là một thẻ gồm ảnh, tên, màn hình, camera, mô tả, giá. Có khung chờ trong lúc tải |
| ✅ | Lọc theo hãng | Tất cả / Samsung / iPhone, dựa trên thuộc tính `type` |
| ✅ | Thêm vào giỏ | Chưa có → thêm với số lượng 1. Đã có → tăng số lượng thêm 1 |
| ✅ | Giỏ hàng | Mỗi sản phẩm một dòng `<tr>`: ảnh, tên, đơn giá, số lượng, thành tiền |
| ✅ | Sửa số lượng | Nút tăng / giảm, tối thiểu là 1 |
| ✅ | Xóa sản phẩm | Xóa một sản phẩm khỏi giỏ |
| ✅ | Tổng tiền | Tự tính lại (giá × số lượng) mỗi khi giỏ thay đổi |
| ✅ | Lưu giỏ hàng | Lưu LocalStorage, mở lại trang vẫn còn |
| ✅ | Thanh toán | Làm rỗng giỏ hàng, hiện hộp thông báo thành công |

### 🛠️ Quản trị

| | Tính năng | Mô tả |
|---|---|---|
| ✅ | Danh sách sản phẩm | Bảng sản phẩm kèm 4 ô thống kê: tổng số, số iPhone, số Samsung, giá trung bình |
| ✅ | Thêm sản phẩm | Form 2 cột, xem trước ảnh, gửi `POST` |
| ✅ | Cập nhật sản phẩm | Lấy sản phẩm theo id đổ lên form, gửi `PUT` |
| ✅ | Xóa sản phẩm | Hộp xác nhận trước khi gửi `DELETE` |
| ✅ | Kiểm tra dữ liệu | Báo lỗi ngay dưới từng ô, ô sai được tô đỏ |
| ✅ | Tìm kiếm | Theo tên, không phân biệt hoa thường và dấu tiếng Việt |
| ✅ | Sắp xếp | Theo giá cao → thấp hoặc thấp → cao |
| ✅ | Lọc theo loại | iPhone / Samsung, dùng kết hợp với tìm kiếm và sắp xếp |

**Quy tắc kiểm tra dữ liệu**

| Trường | Quy tắc |
|---|---|
| Tên | Bắt buộc, 2–50 ký tự, không trùng với sản phẩm khác |
| Giá | Bắt buộc, là số, lớn hơn 0, tối đa 100,000 |
| Màn hình, Camera sau, Camera trước | Bắt buộc |
| Hình ảnh | Bắt buộc, là link `http/https` hoặc đường dẫn `asset/img/ten-anh.jpg` |
| Loại | Bắt buộc chọn `iphone` hoặc `samsung` |
| Mô tả | Bắt buộc, tối đa 200 ký tự |

---

## 🧰 Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| **HTML5** | Cấu trúc trang |
| **SASS (SCSS)** – cấu trúc 7-1 | Giao diện, biến, mixin responsive |
| **JavaScript ES6** | Xử lý chức năng, lớp đối tượng (`class`) |
| **Axios 1.6.8** | Gọi API |
| **MockAPI** | Back-end lưu dữ liệu sản phẩm |
| **LocalStorage** | Lưu giỏ hàng phía trình duyệt |
| **Font Awesome 6.5.1** | Biểu tượng |
| **Google Fonts – Be Vietnam Pro** | Phông chữ hỗ trợ tiếng Việt |

---

## 🚀 Cài đặt và chạy dự án

### Yêu cầu
- Trình duyệt Chrome, Edge hoặc Firefox bản mới
- [VS Code](https://code.visualstudio.com/) kèm extension **Live Server** và **Live Sass Compiler**

### Chạy dự án

```bash
# 1. Tải mã nguồn
git clone <link-repo-cua-nhom>
cd Phone-Shop

# 2. Mở bằng VS Code
code .
```

3. Bấm chuột phải vào `index.html` → **Open with Live Server**
4. Trang cửa hàng mở ra. Bấm **Admin** trên menu để sang trang quản trị

### Cấu hình API

Link API khai báo trong `asset/js/config.js`:

```js
const API_URL = "https://<mockapi-id>.mockapi.io/Products";
```

Muốn dùng MockAPI riêng: tạo resource `Products` trên [mockapi.io](https://mockapi.io), nhập dữ liệu mẫu từ `data-backup.json`, rồi thay `API_URL`.

### Biên dịch SASS

Giao diện viết trong `asset/sass/`. Sau khi sửa, biên dịch `asset/sass/main.scss` ra `asset/css/style.css`:
- Cách 1: bấm **Watch Sass** của extension Live Sass Compiler
- Cách 2: dùng dòng lệnh

```bash
npx sass asset/sass/main.scss asset/css/style.css
```

---

## 📂 Cấu trúc thư mục

```
Phone-Shop/
├── index.html                  # Trang cửa hàng
├── data-backup.json            # Dữ liệu mẫu (8 sản phẩm)
├── README.md
├── PHAN-CHIA-CONG-VIEC.md      # Phân chia công việc trong nhóm
├── docs/screenshots/           # Ảnh chụp màn hình
│
├── customer/                   # Phân hệ cửa hàng
│   ├── model/                  # Product.js, CartItem.js
│   ├── services/               # productService.js – gọi API
│   ├── view/                   # ui.js – tạo giao diện
│   └── controller/             # main.js – xử lý chức năng
│
├── admin/                      # Phân hệ quản trị
│   ├── model/                  # Product.js
│   ├── services/               # productService.js – CRUD bằng Axios
│   ├── view/                   # admin.html, ui.js
│   └── controller/             # admin.js, validation.js
│
└── asset/                      # Tài nguyên dùng chung
    ├── css/style.css           # CSS biên dịch từ SASS
    ├── img/                    # Ảnh sản phẩm
    ├── js/
    │   ├── config.js           # Link API
    │   └── utils.js            # Hàm dùng chung: định dạng giá, toast, modal...
    └── sass/                   # SASS cấu trúc 7-1
        ├── abstracts/          # _variables, _mixins
        ├── base/               # _reset
        ├── layout/             # _container, _header, _hero, _footer
        ├── components/         # _button, _badge, _card, _cart, _table, _form, _modal, _toast
        ├── pages/              # _admin
        ├── themes/
        ├── vendors/
        └── main.scss
```

---

## 🏗️ Kiến trúc và lớp đối tượng

Mỗi phân hệ chia code thành 4 tầng:

| Tầng | Thư mục | Nhiệm vụ |
|---|---|---|
| Model | `model/` | Định nghĩa lớp đối tượng |
| Services | `services/` | Gọi API |
| View | `view/` | Tạo HTML hiển thị |
| Controller | `controller/` | Xử lý sự kiện, điều phối giữa các tầng |

```mermaid
classDiagram
    class Product {
        +id
        +name
        +price
        +screen
        +blackCamera
        +frontCamera
        +img
        +desc
        +type
    }
    class CartItem {
        +product
        +quantity
    }
    CartItem --> Product : chứa thông tin rút gọn
```

- **Product** – sản phẩm, theo đúng sơ đồ lớp của đề. `type` là `iphone` hoặc `samsung`.
- **CartItem** – một dòng trong giỏ hàng. Không đưa thẳng `Product` vào giỏ vì sản phẩm không có số lượng. `CartItem` giữ thông tin rút gọn (`id`, `name`, `price`, `img`) kèm `quantity`.

---

## 🔌 API

| Thao tác | Phương thức | Đường dẫn | Dùng ở |
|---|---|---|---|
| Lấy danh sách | `GET` | `/Products` | Cửa hàng, Quản trị |
| Lấy một sản phẩm | `GET` | `/Products/:id` | Quản trị |
| Thêm | `POST` | `/Products` | Quản trị |
| Cập nhật | `PUT` | `/Products/:id` | Quản trị |
| Xóa | `DELETE` | `/Products/:id` | Quản trị |

**Dữ liệu mẫu**

```json
{
  "id": "1",
  "name": "iPhone 15 Pro Max",
  "price": 1199,
  "screen": "6.7 inch OLED, 120Hz",
  "blackCamera": "48MP + 12MP + 12MP",
  "frontCamera": "12MP",
  "img": "asset/img/iphone-15-pro-max.jpg",
  "desc": "Khung titan, chip A17 Pro, quay video ProRes.",
  "type": "iphone"
}
```

Ảnh sản phẩm lưu trong `asset/img`, thuộc tính `img` ghi đường dẫn tương đối. Trang quản trị cũng nhận link ảnh `http/https`.

---

## 🔄 Luồng hoạt động

### Khách hàng mua hàng

```mermaid
flowchart LR
    A[Mở trang] --> B[Gọi API lấy sản phẩm]
    B --> C[Hiện danh sách]
    C --> D{Lọc theo hãng?}
    D -->|Có| C
    D -->|Không| E[Thêm vào giỏ]
    E --> F{Đã có trong giỏ?}
    F -->|Chưa| G[Thêm CartItem, số lượng 1]
    F -->|Rồi| H[Tăng số lượng]
    G --> I[Lưu LocalStorage, vẽ lại giỏ]
    H --> I
    I --> J[Thanh toán: giỏ về rỗng]
```

### Quản trị viên thêm / sửa sản phẩm

```mermaid
flowchart LR
    A[Bấm Thêm hoặc Sửa] --> B[Mở form]
    B --> C[Nhập thông tin, bấm Lưu]
    C --> D{Dữ liệu hợp lệ?}
    D -->|Không| E[Báo lỗi từng ô] --> C
    D -->|Có| F[Gửi POST / PUT lên API]
    F --> G[Tải lại danh sách, báo thành công]
```

---

## 📐 Giao diện responsive

Các mốc màn hình khai báo trong `asset/sass/abstracts/_mixins.scss`:

| Mixin | Độ rộng | Thay đổi chính |
|---|---|---|
| _(mặc định)_ | > 991px | Lưới 4 cột sản phẩm, sidebar admin cố định |
| `@include laptop` | ≤ 991px | Lưới 3 cột, sidebar admin trượt ra bằng nút menu |
| `@include tablet` | ≤ 767px | Lưới 2 cột, menu thu gọn, bảng admin chuyển thành thẻ |
| `@include mobile` | ≤ 575px | Lưới 1 cột, giỏ hàng xếp 2 dòng, form 1 cột |

---

## 🧪 Kiểm thử

Kiểm thử thủ công trên Chrome ở độ rộng 1280px (máy tính) và 375px (điện thoại).

| Phân hệ | Kịch bản | Kết quả |
|---|---|---|
| Cửa hàng | Tải danh sách 8 sản phẩm, đủ ảnh | ✅ Đạt |
| Cửa hàng | Lọc Samsung / iPhone | ✅ Đạt |
| Cửa hàng | Thêm sản phẩm trùng → tăng số lượng | ✅ Đạt |
| Cửa hàng | Tăng / giảm / xóa trong giỏ, tổng tiền đúng | ✅ Đạt |
| Cửa hàng | Tải lại trang, giỏ hàng vẫn còn | ✅ Đạt |
| Cửa hàng | Thanh toán → giỏ rỗng, LocalStorage `[]` | ✅ Đạt |
| Quản trị | Tìm kiếm theo tên | ✅ Đạt |
| Quản trị | Sắp xếp giá tăng / giảm, lọc loại | ✅ Đạt |
| Quản trị | Thống kê đúng số liệu | ✅ Đạt |
| Quản trị | Báo lỗi khi bỏ trống, giá âm, ảnh sai, tên trùng | ✅ Đạt |
| Quản trị | Mở form sửa, đổ đúng dữ liệu sản phẩm | ✅ Đạt |
| Quản trị | Thêm sản phẩm mới lên MockAPI | ⬜ Chưa kiểm thử |
| Quản trị | Cập nhật sản phẩm lên MockAPI | ⬜ Chưa kiểm thử |
| Quản trị | Xóa sản phẩm trên MockAPI | ⬜ Chưa kiểm thử |

---

## 🗓️ Lịch sử phát triển

### v1.1.0 – 11/12/2026 · Hoàn thiện giao diện · _Trần Văn Hạnh_
- Thiết kế lại toàn bộ giao diện bằng SASS, thêm responsive cho 3 mốc màn hình
- Cửa hàng: thêm banner, phần dịch vụ, footer, khung chờ tải, giỏ hàng dạng trượt, thông báo toast, hộp thông báo thanh toán
- Quản trị: thêm sidebar, ô thống kê, lọc theo loại, form 2 cột có xem trước ảnh, hộp xác nhận xóa
- Kiểm tra dữ liệu: tô đỏ ô lỗi, kiểm tra tên trùng, giới hạn giá
- Tách hàm dùng chung ra `asset/js/utils.js`
- Sửa lỗi 2 sản phẩm (Galaxy Z Flip5, Galaxy A54) không hiện ảnh do sai tên file

### v1.0.0 – 10/12/2026 · Chức năng cơ bản · _Gia Bảo_
- Khởi tạo cấu trúc thư mục `admin / customer / asset`, SASS 7-1
- Tạo MockAPI và dữ liệu mẫu 8 sản phẩm
- Cửa hàng: hiển thị, lọc, giỏ hàng, LocalStorage, thanh toán
- Quản trị: thêm, sửa, xóa, tìm kiếm, sắp xếp, kiểm tra dữ liệu

---

## 🔭 Hướng phát triển

- [ ] Trang chi tiết sản phẩm
- [ ] Tìm kiếm sản phẩm ở trang cửa hàng
- [ ] Phân trang danh sách sản phẩm
- [ ] Đăng nhập cho trang quản trị
- [ ] Lưu lịch sử đơn hàng lên back-end
- [ ] Chế độ giao diện tối (dark mode)

---

## 👥 Thành viên nhóm

| STT | Họ tên | Phụ trách chính | GitHub |
|---|---|---|---|
| 1 | Gia Bảo | Xây dựng nền tảng: cấu trúc dự án, MockAPI, chức năng trang cửa hàng và trang quản trị (v1.0.0) | ... |
| 2 | Trần Văn Hạnh | Hoàn thiện dự án: thiết kế lại giao diện, responsive, nâng cấp trải nghiệm, sửa lỗi, kiểm thử, tài liệu (v1.1.0) | ... |

Chi tiết phân công: [PHAN-CHIA-CONG-VIEC.md](PHAN-CHIA-CONG-VIEC.md)

---

<div align="center">

Dự án phục vụ mục đích học tập – **Bài tập Capstone JS, Cybersoft**

</div>
