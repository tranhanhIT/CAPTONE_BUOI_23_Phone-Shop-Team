// ====== GIAO DIỆN ADMIN ======

function renderLoading() {
  document.getElementById("tableBody").innerHTML = `
    <tr><td colspan="7" class="empty cell-full">
      <i class="fa-solid fa-spinner fa-spin"></i>Đang tải dữ liệu...
    </td></tr>`;
}

// Hiện danh sách sản phẩm dạng bảng
function renderTable(list) {
  let html = "";
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    html += `
      <tr>
        <td class="id-cell" data-label="ID">#${escapeHtml(p.id)}</td>
        <td class="cell-full">
          <div class="product-cell">
            <img class="thumb" src="${imgSrc(p.img)}" alt="" onerror="this.onerror=null;this.src=FALLBACK_IMG" />
            <div>
              <strong>${escapeHtml(p.name)}</strong>
              <small>${escapeHtml(p.screen)}</small>
            </div>
          </div>
        </td>
        <td class="price-cell" data-label="Giá">${formatPrice(p.price)}</td>
        <td data-label="Loại"><span class="badge badge--${escapeHtml(p.type)}">${typeLabel(p.type)}</span></td>
        <td data-label="Camera">${escapeHtml(p.blackCamera)} / ${escapeHtml(p.frontCamera)}</td>
        <td class="desc-cell" data-label="Mô tả">${escapeHtml(p.desc)}</td>
        <td data-label="Thao tác">
          <div class="actions">
            <button class="btn btn--soft btn--icon" onclick="openEditModal('${p.id}')" title="Sửa">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn btn--soft-danger btn--icon" onclick="askDelete('${p.id}')" title="Xóa">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>`;
  }
  if (list.length === 0) {
    html = `<tr><td colspan="7" class="empty cell-full"><i class="fa-solid fa-box-open"></i>Không có sản phẩm phù hợp</td></tr>`;
  }
  document.getElementById("tableBody").innerHTML = html;
}

// Thẻ thống kê phía trên
function renderStats(list) {
  let iphone = 0;
  let samsung = 0;
  let sum = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].type === "iphone") iphone++;
    if (list[i].type === "samsung") samsung++;
    sum += Number(list[i].price) || 0;
  }
  document.getElementById("statTotal").innerText = list.length;
  document.getElementById("statIphone").innerText = iphone;
  document.getElementById("statSamsung").innerText = samsung;
  document.getElementById("statAvg").innerText = formatPrice(list.length ? Math.round(sum / list.length) : 0);
}

// Xem trước ảnh khi nhập link
function previewImg() {
  const value = document.getElementById("pImg").value.trim();
  const img = document.getElementById("imgPreview");
  img.onerror = () => { img.onerror = null; img.src = FALLBACK_IMG; };
  img.src = value ? imgSrc(value) : FALLBACK_IMG;
}
