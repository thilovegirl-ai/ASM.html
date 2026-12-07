// js/cart.js - Hiển thị giỏ hàng + LocalStorage (Y1.5)

const CART_KEY = 'Xuân_Thức_ Fashion_cart';

// ===== LẤY GIỎ HÀNG =====
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

// ===== LƯU GIỎ HÀNG =====
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCountForCartPage();
}

// ===== RENDER GIỎ HÀNG =====
function renderCart() {
    const cart = getCart();
    const container = document.getElementById('cart-container');
    const summary = document.getElementById('cart-summary');
    
    // Nếu không tìm thấy container thì thoát
    if (!container) return;

    // Nếu giỏ hàng trống
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <p> Giỏ hàng của bạn đang trống.</p>
                <a href="index.html" class="btn-continue">Tiếp tục mua sắm</a>
            </div>
        `;
        if (summary) summary.style.display = 'none';
        return;
    }

    // Render từng sản phẩm
    let html = '<div class="cart-list">';
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">${item.price.toLocaleString('vi-VN')} đ</p>
                </div>
                <div class="cart-item-quantity">
                    <button onclick="decreaseQuantity(${item.id})">−</button>
                    <input type="number" value="${item.quantity}" min="1" 
                           onchange="updateQuantity(${item.id}, this.value)">
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>
                <div class="cart-item-subtotal">
                    ${subtotal.toLocaleString('vi-VN')} đ
                </div>
                <button class="btn-remove" onclick="removeItem(${item.id})">🗑️</button>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;

    // Hiển thị tổng tiền
    if (summary) {
        summary.style.display = 'block';
        document.getElementById('total-price').textContent = total.toLocaleString('vi-VN') + ' đ';
    }
}

// ===== TĂNG SỐ LƯỢNG =====
function increaseQuantity(id) {
    const cart = getCart();
    const item = cart.find(x => x.id === id);
    if (item) {
        item.quantity += 1;
        saveCart(cart);
        renderCart();
    }
}

// ===== GIẢM SỐ LƯỢNG =====
function decreaseQuantity(id) {
    const cart = getCart();
    const item = cart.find(x => x.id === id);
    if (item && item.quantity > 1) {
        item.quantity -= 1;
        saveCart(cart);
        renderCart();
    }
}

// ===== CẬP NHẬT SỐ LƯỢNG =====
function updateQuantity(id, value) {
    const quantity = parseInt(value);
    if (isNaN(quantity) || quantity < 1) return;

    const cart = getCart();
    const item = cart.find(x => x.id === id);
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
        renderCart();
    }
}

// ===== XÓA SẢN PHẨM =====
function removeItem(id) {
    if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;
    
    let cart = getCart();
    cart = cart.filter(x => x.id !== id);
    saveCart(cart);
    renderCart();
}

// ===== THANH TOÁN =====
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Giỏ hàng trống!');
        return;
    }
    alert('Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
    localStorage.removeItem(CART_KEY);
    updateCartCountForCartPage();
    renderCart();
}

// ===== KHỞI CHẠY KHI LOAD TRANG =====
document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    updateCartCountForCartPage();
});
// ===== CẬP NHẬT SỐ LƯỢNG TRÊN HEADER =====
function updateCartCountForCartPage() {
    const cart = JSON.parse(localStorage.getItem('Xuân_Thức_ Fashion_cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const el = document.getElementById('cart-count');
    if (el) el.textContent = total;
    console.log('>>> updateCartCountForCartPage:', total);
}