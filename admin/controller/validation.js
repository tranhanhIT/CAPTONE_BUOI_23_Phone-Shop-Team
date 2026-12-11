// ====== KIỂM TRA VALIDATION ======
const FIELDS = ["name", "price", "screen", "blackCamera", "frontCamera", "img", "type", "desc"];

// id ô nhập tương ứng: name -> pName, blackCamera -> pBlackCamera
function inputId(field) {
  return "p" + field.charAt(0).toUpperCase() + field.slice(1);
}

function showError(field, message) {
  const el = document.getElementById("err-" + field);
  el.innerText = message;
  el.style.display = message ? "block" : "none";
  document.getElementById(inputId(field)).classList.toggle("is-invalid", Boolean(message));
  return message === "";
}

function isValidUrl(str) {
  if (/^asset\/img\/[\w\-. ]+\.(png|jpe?g|webp|svg|gif)$/i.test(str)) return true; // ảnh nội bộ
  try {
    const u = new URL(str);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch (e) {
    return false;
  }
}

// Tên đã có sản phẩm khác dùng chưa (khi sửa thì bỏ qua chính nó)
function isDuplicateName(name) {
  return products.some((p) => normalize(p.name) === normalize(name) && String(p.id) !== String(editingId));
}

// trả về true nếu tất cả hợp lệ
function validateForm(data) {
  let ok = true;

  ok &= showError("name",
    data.name.length === 0 ? "Tên không được để trống"
    : data.name.length < 2 || data.name.length > 50 ? "Tên dài từ 2 đến 50 ký tự"
    : isDuplicateName(data.name) ? "Tên sản phẩm đã tồn tại" : "");

  ok &= showError("price",
    data.priceRaw === "" ? "Giá không được để trống"
    : isNaN(data.priceRaw) || Number(data.priceRaw) <= 0 ? "Giá phải là số lớn hơn 0"
    : Number(data.priceRaw) > 100000 ? "Giá tối đa 100,000" : "");

  ok &= showError("screen", data.screen.length === 0 ? "Màn hình không được để trống" : "");
  ok &= showError("blackCamera", data.blackCamera.length === 0 ? "Camera sau không được để trống" : "");
  ok &= showError("frontCamera", data.frontCamera.length === 0 ? "Camera trước không được để trống" : "");

  ok &= showError("img",
    data.img.length === 0 ? "Link hình ảnh không được để trống"
    : !isValidUrl(data.img) ? "Ảnh không hợp lệ (link http/https hoặc asset/img/ten-anh.jpg)" : "");

  ok &= showError("type", data.type === "" ? "Vui lòng chọn loại sản phẩm" : "");
  ok &= showError("desc",
    data.desc.length === 0 ? "Mô tả không được để trống"
    : data.desc.length > 200 ? "Mô tả tối đa 200 ký tự" : "");

  return Boolean(ok);
}

function clearErrors() {
  FIELDS.forEach((f) => showError(f, ""));
}

// Gõ lại vào ô nào thì ẩn lỗi của ô đó
FIELDS.forEach((f) => {
  const el = document.getElementById(inputId(f));
  el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => showError(f, ""));
});
