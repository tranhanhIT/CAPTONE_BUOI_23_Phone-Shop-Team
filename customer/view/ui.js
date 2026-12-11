// ====== GIAO DIỆN CUSTOMER ======

// Khung chờ trong lúc gọi API
function renderSkeleton(n) {
  let html = "";
  for (let i = 0; i < n; i++) {
    html += `
      <div class="skeleton">
        <div class="skeleton__img"></div>
        <div class="skeleton__body">
          <div class="skeleton__line skeleton__line--short"></div>
          <div class="skeleton__line"></div>
          <div class="skeleton__line"></div>
        </div>
      </div>`;
  }
  document.getElementById("productList").innerHTML = html;
}

function renderProductError() {
  document.getElementById("productList").innerHTML = `
    <div class="empty">
      <i class="fa-solid fa-triangle-exclamation"></i>
      Không tải được dữ liệu. Kiểm tra lại API_URL trong asset/js/config.js<br />
      <a href="javascript:fetchProducts()">Thử lại</a>
    </div>`;
  document.getElementById("productCount").innerText = "Lỗi tải dữ liệu";
}

// Câu 3: tạo giao diện danh sách sản phẩm (mỗi sản phẩm 1 <div>)
function renderProducts(list) {
  const el = document.getElementById("productList");
  if (list.length === 0) {
    el.innerHTML = '<div class="empty"><i class="fa-solid fa-box-open"></i>Không có sản phẩm phù hợp.</div>';
    return;
  }
  let html = "";
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    html += `
      <div class="product-card">
        <div class="product-card__img">
          <span class="badge badge--${escapeHtml(p.type)}">${typeLabel(p.type)}</span>
          <img src="${imgSrc(p.img)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null;this.src=FALLBACK_IMG" />
        </div>
        <div class="product-card__body">
          <h3 class="product-card__name">${escapeHtml(p.name)}</h3>
          <ul class="product-card__specs">
            <li><i class="fa-solid fa-mobile-screen"></i>${escapeHtml(p.screen)}</li>
            <li><i class="fa-solid fa-camera"></i>Sau: ${escapeHtml(p.blackCamera)}</li>
            <li><i class="fa-solid fa-camera-rotate"></i>Trước: ${escapeHtml(p.frontCamera)}</li>
          </ul>
          <p class="product-card__desc">${escapeHtml(p.desc)}</p>
          <div class="product-card__footer">
            <span class="product-card__price">${formatPrice(p.price)}</span>
            <button class="btn btn--primary btn--sm" onclick="addToCart('${p.id}')">
              <i class="fa-solid fa-cart-plus"></i> Thêm
            </button>
          </div>
        </div>
      </div>`;
  }
  el.innerHTML = html;
}

// Câu 8 + 10: in giỏ hàng, mỗi sản phẩm 1 <tr>, tính tổng tiền
function renderCart() {
  let html = "";
  let total = 0;
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const subTotal = item.product.price * item.quantity;
    total += subTotal;
    count += item.quantity;
    html += `
      <tr>
        <td class="cart-table__img">
          <img src="${imgSrc(item.product.img)}" alt="" onerror="this.onerror=null;this.src=FALLBACK_IMG" />
        </td>
        <td class="cart-table__name">
          ${escapeHtml(item.product.name)}
          <small>${formatPrice(item.product.price)}</small>
        </td>
        <td class="cart-table__qty">
          <div class="qty">
            <button onclick="changeQuantity('${item.product.id}', -1)" ${item.quantity <= 1 ? "disabled" : ""} aria-label="Giảm">
              <i class="fa-solid fa-minus"></i>
            </button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity('${item.product.id}', 1)" aria-label="Tăng">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </td>
        <td class="cart-table__sub">${formatPrice(subTotal)}</td>
        <td class="cart-table__del">
          <button class="btn btn--soft-danger btn--icon" onclick="removeFromCart('${item.product.id}')" title="Xóa khỏi giỏ">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>`;
  }
  if (cart.length === 0) {
    html = `
      <tr class="cart-table__empty">
        <td colspan="5">
          <div class="empty">
            <i class="fa-solid fa-cart-arrow-down"></i>
            Giỏ hàng của bạn đang trống<br />
            <a href="#products" onclick="toggleCart(false)">Tiếp tục mua sắm</a>
          </div>
        </td>
      </tr>`;
  }
  document.getElementById("cartBody").innerHTML = html;
  document.getElementById("cartTotal").innerText = formatPrice(total);
  document.getElementById("cartQty").innerText = count;
  document.getElementById("cartCount").innerText = count;
  document.getElementById("btnCheckout").disabled = cart.length === 0;
}
