document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cart-container');
    if (!container) return;

    let cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<h3 style='text-align:center;padding:50px;'>Giỏ hàng của bạn đang trống!</h3>";
        if(document.getElementById('cart-summary')) document.getElementById('cart-summary').style.display = 'none';
        return;
    }

    let html = '';
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        // Hiển thị thêm thông tin Size và Màu nếu có
        const optionsHtml = item.selectedSize ? 
            `<div style="font-size: 13px; color: #666; margin-top: 5px;">Phân loại: ${item.selectedSize} - ${item.selectedColor}</div>` : '';

        html += `
            <div style="display:flex; align-items:center; gap:15px; margin-bottom:15px; border-bottom:1px solid #ddd; padding-bottom:15px;">
                <img src="${item.image}" width="80" style="border-radius:5px; object-fit: cover;">
                <div style="flex:1">
                    <h4 style="margin-bottom: 5px;">${item.name}</h4>
                    ${optionsHtml}
                    <p style="color:#e74c3c;font-weight:bold; margin-top: 5px;">${formatPrice(item.price)}</p>
                </div>
                <div style="display: flex; align-items: center;">
                    <button onclick="updateQty('${item.cartItemId}', -1)" style="padding:5px 10px; cursor:pointer;">-</button>
                    <span style="margin:0 10px; font-weight:bold; min-width: 20px; text-align: center;">${item.quantity}</span>
                    <button onclick="updateQty('${item.cartItemId}', 1)" style="padding:5px 10px; cursor:pointer;">+</button>
                </div>
                <button onclick="removeItem('${item.cartItemId}')" style="background:red; color:white; border:none; padding:8px 12px; border-radius:4px; cursor:pointer;">Xóa</button>
            </div>
        `;
    });
    container.innerHTML = html;
    
    if(document.getElementById('cart-summary')) {
        document.getElementById('cart-summary').style.display = 'block';
        document.getElementById('total-price').innerText = formatPrice(total);
    }
});

// Cập nhật hàm thay đổi số lượng (Dùng cartItemId)
function updateQty(cartItemId, change) {
    let cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    const item = cart.find(x => x.cartItemId === cartItemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) cart = cart.filter(x => x.cartItemId !== cartItemId);
        localStorage.setItem('mens_shop_cart', JSON.stringify(cart));
        window.location.reload(); 
    }
}

// Cập nhật hàm xóa (Dùng cartItemId)
function removeItem(cartItemId) {
    if(!confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ?")) return;
    let cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    cart = cart.filter(x => x.cartItemId !== cartItemId);
    localStorage.setItem('mens_shop_cart', JSON.stringify(cart));
    window.location.reload();
}

function checkout() {
    if (typeof openCheckoutModal === 'function') openCheckoutModal();
}