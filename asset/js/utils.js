// ====== HÀM DÙNG CHUNG CHO CẢ TRANG CUSTOMER VÀ ADMIN ======

// Ảnh thay thế khi link ảnh bị lỗi
const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='%23eef0f4'/><text x='50%' y='50%' text-anchor='middle' fill='%239aa3b2' font-size='20' font-family='Arial'>No image</text></svg>";

function formatPrice(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

// Ảnh: nhận link http(s), data URI hoặc đường dẫn nội bộ (vd "asset/img/iphone-15.jpg")
// Trang admin nằm sâu 2 cấp nên phải lùi ra "../../"
function imgSrc(path) {
  if (/^(https?:|data:)/.test(path)) return path;
  const base = location.pathname.includes("/admin/") ? "../../" : "";
  return base + path;
}

// Tên hiển thị của loại sản phẩm: iphone -> iPhone, samsung -> Samsung
function typeLabel(type) {
  const map = { iphone: "iPhone", samsung: "Samsung" };
  return map[String(type).toLowerCase()] || escapeHtml(type);
}

// Chống chèn mã HTML khi in dữ liệu người dùng nhập ra giao diện
function escapeHtml(str) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => map[c]);
}

// Thông báo nhỏ ở góc màn hình. type: success | error | info
function showToast(message, type = "success") {
  let box = document.getElementById("toastContainer");
  if (!box) {
    box = document.createElement("div");
    box.id = "toastContainer";
    box.className = "toast-container";
    document.body.appendChild(box);
  }
  const icons = { success: "fa-circle-check", error: "fa-circle-exclamation", info: "fa-circle-info" };
  const el = document.createElement("div");
  el.className = `toast toast--${type}`;
  el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
  box.appendChild(el);

  setTimeout(() => {
    el.classList.add("hide");
    el.addEventListener("animationend", () => el.remove());
  }, 2500);
}

// Mở / đóng modal theo id
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}
