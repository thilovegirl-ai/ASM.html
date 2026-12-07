// Biến toàn cục lưu sản phẩm đang được chọn trong Modal
let currentModalProduct = null;

// --- TÌM KIẾM ---
function searchProducts(keyword) {
    if (!keyword) return [];
    const kw = keyword.toLowerCase();
    return products.filter(p => p.name.toLowerCase().includes(kw));
}

// --- CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG ---
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const el = document.getElementById('cart-count');
    if (el) el.textContent = total;
}

// --- XỬ LÝ ĐĂNG NHẬP/ĐĂNG XUẤT TRÊN MENU ---
function updateAuthMenu() {
    const navAuth = document.getElementById('nav-auth');
    if (!navAuth) return;

    const user = JSON.parse(localStorage.getItem('mens_shop_current_user'));
    if (user) {
        let adminBtn = '';
        // Nếu là admin, hiển thị thêm nút vào trang quản trị
        if (user.role === 'ADMIN') {
            adminBtn = `<a href="admin.html" style="color: #e74c3c; font-weight: bold; margin-right: 15px;">[Trang Quản Trị]</a>`;
        }

        const displayName = user.username === 'admin' ? 'Admin' : (user.phone || user.email);
        
        navAuth.innerHTML = `
            ${adminBtn}
            <span style="color: #f1c40f;">Chào, ${displayName}</span>
            <a href="#" onclick="logout()" style="margin-left: 10px; color: #e74c3c;">Đăng xuất</a>
        `;
    } else {
        navAuth.innerHTML = `<a href="login.html">Đăng nhập</a>`;
    }
}

// --- MỞ MODAL CHỌN SIZE/MÀU ---
function openQuickModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    currentModalProduct = product;

    // Render các nút Size
    const sizeHtml = product.sizes.map(size => 
        `<button class="btn-option-modal" onclick="selectModalOption(this, 'size')" style="padding: 8px 15px; border: 1px solid #ccc; background: #fff; border-radius: 4px; cursor: pointer;">${size}</button>`
    ).join('');
    document.getElementById('modal-sizes').innerHTML = sizeHtml;

    // Render các nút Màu
    const colorHtml = product.colors.map(color => 
        `<button class="btn-option-modal" onclick="selectModalOption(this, 'color')" style="padding: 8px 15px; border: 1px solid #ccc; background: #fff; border-radius: 4px; cursor: pointer;">${color}</button>`
    ).join('');
    document.getElementById('modal-colors').innerHTML = colorHtml;

    // Reset trạng thái
    document.getElementById('modal-sizes').removeAttribute('data-selected');
    document.getElementById('modal-colors').removeAttribute('data-selected');

    // Hiển thị modal
    document.getElementById('quick-add-modal').style.display = 'flex';
}

// --- ĐÓNG MODAL ---
function closeQuickModal() {
    document.getElementById('quick-add-modal').style.display = 'none';
}

// --- CHỌN SIZE/MÀU TRONG MODAL ---
function selectModalOption(btn, type) {
    const parent = btn.parentElement;
    // Xóa active của các nút khác
    parent.querySelectorAll('button').forEach(b => {
        b.style.background = '#fff';
        b.style.color = '#333';
        b.style.borderColor = '#ccc';
    });
    // Bật active cho nút được chọn
    btn.style.background = '#e74c3c';
    btn.style.color = '#fff';
    btn.style.borderColor = '#e74c3c';
    
    // Lưu giá trị
    parent.setAttribute('data-selected', btn.innerText);
}
// --- HÀM LƯU VÀO GIỎ HÀNG ---
function addToCartWithOptions(product, size, color) {
    const cartItemId = `${product.id}-${size}-${color}`;
    let cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    
    const existingItem = cart.find(item => item.cartItemId === cartItemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ 
            ...product, 
            cartItemId: cartItemId, 
            selectedSize: size,
            selectedColor: color,
            quantity: 1 
        });
    }

    localStorage.setItem('mens_shop_cart', JSON.stringify(cart));
    updateCartCount();
    alert(`Đã thêm "${product.name}" (Size: ${size}, Màu: ${color}) vào giỏ!`);
}

// --- HÀM ĐĂNG XUẤT ---
function logout() {
    if (confirm("Bạn có chắc muốn đăng xuất?")) {
        localStorage.removeItem('mens_shop_current_user');
        window.location.reload();
    }
}

// --- RENDER SẢN PHẨM (Nút Thêm giỏ sẽ gọi openQuickModal) ---
function createProductHTML(product) {
    return `
        <div class="product-item">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}">
                <div class="quick-view" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0">
                    <p>${product.description}</p>
                </div>
            </div>
            <h3>${product.name}</h3>
            <p class="price">${formatPrice(product.price)}</p>
            <div class="product-actions">
                <button class="btn-detail" onclick="window.location.href='product.html?id=${product.id}'">Xem chi tiết</button>
                <!-- Nút Thêm giỏ đổi thành gọi hàm openQuickModal -->
                <button class="btn-buy" onclick="openQuickModal(${product.id})">Thêm giỏ</button>
            </div>
        </div>
    `;
}

function renderProducts(data, elementId) {
    const container = document.getElementById(elementId);
    if (!container) return;
    container.innerHTML = data.map(p => createProductHTML(p)).join('');
}

// --- KHỞI CHẠY KHI LOAD TRANG ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateAuthMenu();

    if (document.getElementById('list-new')) {
        renderProducts(products.filter(p => p.category === 'new'), 'list-new');
        renderProducts(products.filter(p => p.category === 'hot'), 'list-hot');
        renderProducts(products.filter(p => p.category === 'sale'), 'list-sale');
    }
    
// --- XÁC NHẬN THÊM VÀO GIỎ TỪ MODAL ---
document.getElementById('confirm-add-btn')?.addEventListener('click', () => {
    const selectedSize = document.getElementById('modal-sizes').getAttribute('data-selected');
    const selectedColor = document.getElementById('modal-colors').getAttribute('data-selected');

    if (!selectedSize) return alert("Vui lòng chọn Size!");
    if (!selectedColor) return alert("Vui lòng chọn Màu!");

    addToCartWithOptions(currentModalProduct, selectedSize, selectedColor);
    closeQuickModal();
});
});