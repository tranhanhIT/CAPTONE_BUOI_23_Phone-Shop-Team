// ====== CONTROLLER CUSTOMER ======
let products = []; // danh sách sản phẩm lấy từ API
let cart = [];     // Câu 5: mảng giỏ hàng (biến global), chứa các CartItem
const CART_KEY = "PHONE_SHOP_CART";

// Câu 11: lưu / đọc giỏ hàng từ localStorage
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function loadCart() {
  const data = localStorage.getItem(CART_KEY);
  if (!data) return;
  try {
    cart = JSON.parse(data).map((d) => new CartItem(d.product, d.quantity));
  } catch (e) {
    cart = [];
  }
}

// Câu 3: lấy danh sách sản phẩm từ API rồi hiển thị
function fetchProducts() {
  renderSkeleton(8);
  getProductsApi()
    .then((res) => {
      products = res.data.map(
        (p) => new Product(p.id, p.name, Number(p.price), p.screen, p.blackCamera, p.frontCamera, p.img, p.desc, p.type)
      );
      filterProducts();
    })
    .catch((err) => {
      console.log(err);
      renderProductError();
    });
}

// Câu 4: lọc theo loại (gắn vào onchange của select)
function filterProducts() {
  const type = document.getElementById("selType").value;
  let result = [];
  if (type === "all") {
    result = products;
  } else {
    for (let i = 0; i < products.length; i++) {
      if (String(products[i].type).toLowerCase() === type) result.push(products[i]);
    }
  }
  renderProducts(result);
  document.getElementById("productCount").innerText = `Hiển thị ${result.length} / ${products.length} sản phẩm`;
}

function findCartIndex(id) {
  for (let i = 0; i < cart.length; i++) {
    if (String(cart[i].product.id) === String(id)) return i;
  }
  return -1;
}

// Câu 5, 6, 7: thêm vào giỏ (chưa có -> push quantity 1, có rồi -> quantity + 1)
function addToCart(id) {
  let product = null;
  for (let i = 0; i < products.length; i++) {
    if (String(products[i].id) === String(id)) product = products[i];
  }
  if (!product) return;

  const index = findCartIndex(id);
  if (index === -1) {
    // Câu 6: không push thẳng Product mà tạo CartItem riêng có quantity
    const item = new CartItem(
      { id: product.id, name: product.name, price: product.price, img: product.img },
      1
    );
    cart.push(item);
  } else {
    cart[index].quantity++;
  }
  saveCart();
  renderCart();
  bumpCartIcon();
  showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
}

// Câu 9: tăng / giảm số lượng (tối thiểu 1, muốn bỏ thì bấm Xóa)
function changeQuantity(id, step) {
  const index = findCartIndex(id);
  if (index === -1) return;
  const newQty = cart[index].quantity + step;
  if (newQty < 1) return;
  cart[index].quantity = newQty;
  saveCart();
  renderCart();
}

// Câu 13: xóa sản phẩm khỏi giỏ
function removeFromCart(id) {
  const index = findCartIndex(id);
  if (index === -1) return;
  const name = cart[index].product.name;
  cart.splice(index, 1);
  saveCart();
  renderCart();
  showToast(`Đã xóa "${name}" khỏi giỏ hàng`, "info");
}

// Câu 12: thanh toán -> clear giỏ hàng, set mảng về []
function checkout() {
  if (cart.length === 0) {
    showToast("Giỏ hàng đang trống!", "error");
    return;
  }
  const total = getCartTotal();
  cart = [];
  saveCart();
  renderCart();
  toggleCart(false);
  document.getElementById("successText").innerText =
    `Đơn hàng trị giá ${formatPrice(total)} đã được ghi nhận. Cảm ơn bạn đã mua hàng!`;
  openModal("successModal");
}

function getCartTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) total += cart[i].product.price * cart[i].quantity;
  return total;
}

// ====== ĐIỀU KHIỂN GIAO DIỆN ======
function toggleCart(show) {
  const drawer = document.getElementById("cartDrawer");
  const isOpen = typeof show === "boolean" ? show : !drawer.classList.contains("open");
  drawer.classList.toggle("open", isOpen);
  document.getElementById("overlay").classList.toggle("open", isOpen);
  document.body.classList.toggle("no-scroll", isOpen);
}

function toggleMenu(show) {
  const nav = document.getElementById("nav");
  const isOpen = typeof show === "boolean" ? show : !nav.classList.contains("open");
  nav.classList.toggle("open", isOpen);
}

function bumpCartIcon() {
  const btn = document.getElementById("cartBtn");
  btn.classList.remove("bump");
  void btn.offsetWidth; // chạy lại animation
  btn.classList.add("bump");
}

// Bấm link menu: đổi link active và đóng menu trên mobile
document.querySelectorAll("#nav a[href^='#']").forEach((a) => {
  a.addEventListener("click", () => {
    document.querySelectorAll("#nav a").forEach((x) => x.classList.remove("active"));
    a.classList.add("active");
    toggleMenu(false);
  });
});

// Phím Esc đóng giỏ hàng / modal / menu
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  toggleCart(false);
  toggleMenu(false);
  closeModal("successModal");
});

// khởi chạy
loadCart();
renderCart();
fetchProducts();
