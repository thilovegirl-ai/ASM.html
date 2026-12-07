/**
 * Y1 - YÊU CẦU VỀ CHỨC NĂNG
 * 1. Khởi tạo & chạy giao diện cơ bản
 * 2. Quản lý & hiển thị dữ liệu sản phẩm
 */

// --- 1. KHỞI TẠO DỮ LIỆU (DATA OBJECTS) ---
// Tạo mảng sản phẩm. Mỗi object tượng trưng cho 1 sản phẩm.
// Thuộc tính: id, name, price, image, category (để phân loại), isNew, isHot, isSale (tùy chọn)


// --- 2. CÁC HÀM XỬ LÝ CHÍNH (MAIN FUNCTIONS) ---

/**
 * Hàm tạo HTML cho một sản phẩm
 * @param {Object} product - Đối tượng sản phẩm
 * @returns {string} - Chuỗi HTML
 */
function createProductHTML(product) {
    // Format giá tiền có dấu chấm (ví dụ: 350.000)
    const formattedPrice = product.price.toLocaleString('vi-VN') + ' đ';

    return `
        <div class="product-item">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${formattedPrice}</p>
            <button class="btn-buy" onclick="addToCart(${product.id})">Thêm giỏ</button>
        </div>
    `;
}

/**
 * Hàm render (hiển thị) sản phẩm ra giao diện dựa trên danh mục
 * @param {Array} data - Mảng sản phẩm cần hiển thị
 * @param {String} elementId - ID của thẻ div chứa sản phẩm trên HTML
 */
function renderProducts(data, elementId) {
    const container = document.getElementById(elementId);
    
    // Kiểm tra nếu không tìm thấy thẻ div
    if (!container) return;

    let htmlContent = "";

    // Duyệt mảng dữ liệu và nối chuỗi HTML
    data.forEach(product => {
        htmlContent += createProductHTML(product);
    });

    // Đổ dữ liệu vào giao diện
    container.innerHTML = htmlContent;
}
// ===== HÀM XỬ LÝ SỰ KIỆN KHI BẤM NÚT "THÊM GIỎ" =====
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) {
        alert("Không tìm thấy sản phẩm!");
        return;
    }

    // Lấy giỏ hàng
    let cart = JSON.parse(localStorage.getItem('Xuân_Thức_ Fashion_cart') || '[]');
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    // Lưu vào LocalStorage
    localStorage.setItem('Xuân_Thức_ Fashion_cart', JSON.stringify(cart));

    // ⚠️ CẬP NHẬT NGAY SỐ TRÊN HEADER
    updateCartCount();

    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

// ===== HÀM FORMAT GIÁ TIỀN =====
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + ' đ';
}

// ===== HÀM CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG TRÊN HEADER =====
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('Xuân_Thức_ Fashion_cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const el = document.getElementById('cart-count');
    if (el) el.textContent = total;
    console.log('>>> Cart count updated:', total);
}

// ===== HÀM XEM CHI TIẾT =====
function viewDetail(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        alert(`Chi tiết sản phẩm:\n\nTên: ${product.name}\nGiá: ${formatPrice(product.price)}`);
    }
}

// ===== HIỆU ỨNG HOVER (nếu cần) =====
function showQuickView(id) {
    const el = document.getElementById(`quick-view-${id}`);
    if (el) el.style.opacity = '1';
}

function hideQuickView(id) {
    const el = document.getElementById(`quick-view-${id}`);
    if (el) el.style.opacity = '0';
}

// ===== KHỞI CHẠY KHI TRANG LOAD XONG =====
function init() {
    console.log("Website đã load thành công!");

    // Cập nhật số lượng giỏ hàng trên header
    updateCartCount();

    // Chỉ render sản phẩm nếu đang ở trang chủ (có id list-new)
    const listNew = document.getElementById('list-new');
    if (!listNew) return;

    const newProducts = products.filter(p => p.category === "new");
    const hotProducts = products.filter(p => p.category === "hot");
    const saleProducts = products.filter(p => p.category === "sale");

    renderProducts(newProducts, "list-new");
    renderProducts(hotProducts, "list-hot");
    renderProducts(saleProducts, "list-sale");
}

document.addEventListener("DOMContentLoaded", init);