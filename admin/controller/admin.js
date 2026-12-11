// ====== CONTROLLER ADMIN ======
let products = [];
let editingId = null;  // null = đang thêm mới, có giá trị = đang cập nhật
let deletingId = null; // id sản phẩm chờ xác nhận xóa

// bỏ dấu tiếng Việt để tìm kiếm dễ hơn
function normalize(str) {
  return String(str).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").toLowerCase().trim();
}

// Câu 1: hiện danh sách
function fetchProducts() {
  renderLoading();
  productService
    .getAll()
    .then((res) => {
      products = res.data;
      renderStats(products);
      applyView();
    })
    .catch((err) => {
      console.log(err);
      renderTable([]);
      document.getElementById("resultInfo").innerText = "Lỗi tải dữ liệu";
      showToast("Không tải được dữ liệu từ API!", "error");
    });
}

// Câu 3 + 4: tìm theo tên + lọc loại + sắp xếp theo giá (kết hợp được)
function applyView() {
  const keyword = normalize(document.getElementById("searchInput").value);
  const type = document.getElementById("filterType").value;
  const sort = document.getElementById("sortPrice").value;

  let result = products.filter((p) => normalize(p.name).includes(keyword));
  if (type !== "all") result = result.filter((p) => p.type === type);
  if (sort === "desc") result.sort((a, b) => b.price - a.price); // lớn -> bé
  if (sort === "asc") result.sort((a, b) => a.price - b.price);  // bé -> lớn

  renderTable(result);
  document.getElementById("resultInfo").innerText = `Hiển thị ${result.length} / ${products.length} sản phẩm`;
}

function getFormData() {
  return {
    name: document.getElementById("pName").value.trim(),
    priceRaw: document.getElementById("pPrice").value.trim(),
    screen: document.getElementById("pScreen").value.trim(),
    blackCamera: document.getElementById("pBlackCamera").value.trim(),
    frontCamera: document.getElementById("pFrontCamera").value.trim(),
    img: document.getElementById("pImg").value.trim(),
    type: document.getElementById("pType").value,
    desc: document.getElementById("pDesc").value.trim(),
  };
}

function fillForm(p) {
  document.getElementById("pName").value = p ? p.name : "";
  document.getElementById("pPrice").value = p ? p.price : "";
  document.getElementById("pScreen").value = p ? p.screen : "";
  document.getElementById("pBlackCamera").value = p ? p.blackCamera : "";
  document.getElementById("pFrontCamera").value = p ? p.frontCamera : "";
  document.getElementById("pImg").value = p ? p.img : "";
  document.getElementById("pType").value = p ? p.type : "";
  document.getElementById("pDesc").value = p ? p.desc : "";
  previewImg();
}

// Câu 1: thêm
function openAddModal() {
  editingId = null;
  document.getElementById("modalTitle").innerText = "Thêm sản phẩm";
  clearErrors();
  fillForm(null);
  openModal("productModal");
  document.getElementById("pName").focus();
}

// Câu 1: cập nhật (lấy sản phẩm theo id rồi đổ lên form)
function openEditModal(id) {
  productService
    .getById(id)
    .then((res) => {
      editingId = id;
      document.getElementById("modalTitle").innerText = "Cập nhật sản phẩm #" + id;
      clearErrors();
      fillForm(res.data);
      openModal("productModal");
    })
    .catch((err) => {
      console.log(err);
      showToast("Không lấy được thông tin sản phẩm!", "error");
    });
}

function setLoading(btnId, loading, text) {
  const btn = document.getElementById(btnId);
  btn.disabled = loading;
  if (loading) {
    btn.dataset.html = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${text}`;
  } else if (btn.dataset.html) {
    btn.innerHTML = btn.dataset.html;
  }
}

// Lưu: thêm mới hoặc cập nhật tùy editingId
function saveProduct() {
  const data = getFormData();
  if (!validateForm(data)) return;

  const product = new Product(
    data.name, Number(data.priceRaw), data.screen, data.blackCamera,
    data.frontCamera, data.img, data.desc, data.type
  );

  const isAdd = editingId === null;
  const request = isAdd ? productService.add(product) : productService.update(editingId, product);

  setLoading("btnSave", true, "Đang lưu...");
  request
    .then(() => {
      closeModal("productModal");
      showToast(isAdd ? "Thêm sản phẩm thành công!" : "Cập nhật sản phẩm thành công!");
      fetchProducts();
    })
    .catch((err) => {
      console.log(err);
      showToast("Lưu thất bại!", "error");
    })
    .finally(() => setLoading("btnSave", false));
}

// Câu 1: xóa (hỏi xác nhận trước)
function askDelete(id) {
  const p = products.find((x) => String(x.id) === String(id));
  deletingId = id;
  document.getElementById("confirmText").innerText =
    `Bạn có chắc muốn xóa "${p ? p.name : "#" + id}"? Hành động này không thể hoàn tác.`;
  openModal("confirmModal");
}

function confirmDelete() {
  if (deletingId === null) return;
  setLoading("btnConfirmDelete", true, "Đang xóa...");
  productService
    .remove(deletingId)
    .then(() => {
      closeModal("confirmModal");
      showToast("Đã xóa sản phẩm!");
      fetchProducts();
    })
    .catch((err) => {
      console.log(err);
      showToast("Xóa thất bại!", "error");
    })
    .finally(() => {
      deletingId = null;
      setLoading("btnConfirmDelete", false);
    });
}

// Sidebar trên tablet/mobile
function toggleSidebar(show) {
  const sidebar = document.getElementById("sidebar");
  const isOpen = typeof show === "boolean" ? show : !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", isOpen);
  document.getElementById("sidebarOverlay").classList.toggle("open", isOpen);
}

// Esc đóng modal / sidebar
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  closeModal("productModal");
  closeModal("confirmModal");
  toggleSidebar(false);
});

// khởi chạy
if (!IS_API_CONFIGURED) {
  document.getElementById("apiWarning").style.display = "block";
} else {
  fetchProducts();
}
