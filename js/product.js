document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        document.getElementById('product-detail').innerHTML = "<h2>Không tìm thấy sản phẩm!</h2>";
        return;
    }

    // Tạo giao diện các nút chọn Size và Màu
    const sizeButtons = product.sizes.map(size => 
        `<button class="btn-option" onclick="selectOption(this, 'size')">${size}</button>`
    ).join('');

    const colorButtons = product.colors.map(color => 
        `<button class="btn-option" onclick="selectOption(this, 'color')">${color}</button>`
    ).join('');

    // Render chi tiết sản phẩm
    document.getElementById('product-detail').innerHTML = `
        <img src="${product.image}" width="350" style="border-radius:10px; object-fit:cover;">
        <div style="flex:1">
            <h2 style="font-size: 28px; margin-bottom: 10px;">${product.name}</h2>
            <h3 style="color:#e74c3c; font-size: 24px; margin-bottom: 15px;">${formatPrice(product.price)}</h3>
            <p style="color: #555; line-height: 1.6; margin-bottom: 20px;">${product.description}</p>
            
            <!-- KHU VỰC CHỌN SIZE -->
            <div class="option-group">
                <label>Chọn Size:</label>
                <div class="option-buttons">
                    ${sizeButtons}
                </div>
            </div>

            <!-- KHU VỰC CHỌN MÀU -->
            <div class="option-group">
                <label>Chọn Màu:</label>
                <div class="option-buttons">
                    ${colorButtons}
                </div>
            </div>

            <button onclick="addToCartWithOptions(${product.id})" style="padding:15px 30px; background:#e74c3c; color:white; border:none; font-size:16px; font-weight:bold; border-radius:6px; margin-top:20px; cursor:pointer; width:100%; transition: 0.3s;">Thêm vào giỏ hàng</button>
        </div>
    `;

    // Logic Đánh giá (giữ nguyên)
    const REVIEW_KEY = `mens_shop_reviews_${productId}`;
    function renderReviews() {
        const reviews = JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]');
        document.getElementById('review-list').innerHTML = reviews.map(r => `
            <div style="border-bottom:1px solid #ccc; padding:10px 0;">
                <strong>${r.email}</strong> - <span style="color:orange">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span>
                <p>${r.comment}</p>
            </div>
        `).join('');
    }
    document.getElementById('review-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem('mens_shop_current_user'));
        if (!user) return alert("Vui lòng đăng nhập để đánh giá!");
        
        let reviews = JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]');
        reviews.push({ 
            email: user.phone || user.email, 
            rating: parseInt(document.getElementById('rating').value), 
            comment: document.getElementById('comment').value 
        });
        localStorage.setItem(REVIEW_KEY, JSON.stringify(reviews));
        document.getElementById('comment').value = '';
        renderReviews();
    });
    renderReviews();
});

// Hàm xử lý khi click chọn Size/Màu
function selectOption(btn, type) {
    // Xóa trạng thái active của các nút cùng loại
    const parent = btn.parentElement;
    const buttons = parent.querySelectorAll('.btn-option');
    buttons.forEach(b => b.classList.remove('active'));
    
    // Thêm trạng thái active cho nút vừa click
    btn.classList.add('active');
    
    // Lưu lựa chọn vào thuộc tính data của nút cha (để dùng khi thêm vào giỏ)
    parent.setAttribute(`data-selected-${type}`, btn.innerText);
}

// Hàm thêm vào giỏ hàng có kèm Size và Màu
function addToCartWithOptions(id) {
    const product = products.find(p => p.id === id);
    
    // Lấy size và màu đã chọn
    const sizeContainer = document.querySelector('.option-buttons[data-selected-size]');
    const colorContainer = document.querySelector('.option-buttons[data-selected-color]');
    
    const selectedSize = sizeContainer ? sizeContainer.getAttribute('data-selected-size') : null;
    const selectedColor = colorContainer ? colorContainer.getAttribute('data-selected-color') : null;

    // Kiểm tra xem đã chọn chưa
    if (!selectedSize) return alert("Vui lòng chọn Size!");
    if (!selectedColor) return alert("Vui lòng chọn Màu!");

    // Tạo ID duy nhất cho sản phẩm dựa trên ID gốc + Size + Màu
    // (Để cùng 1 áo nhưng khác size sẽ được lưu thành 2 dòng riêng trong giỏ)
    const cartItemId = `${product.id}-${selectedSize}-${selectedColor}`;

    let cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    
    // Tìm xem sản phẩm với size/màu này đã có trong giỏ chưa
    const existingItem = cart.find(item => item.cartItemId === cartItemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ 
            ...product, 
            cartItemId: cartItemId, // ID định danh riêng
            selectedSize: selectedSize,
            selectedColor: selectedColor,
            quantity: 1 
        });
    }

    localStorage.setItem('mens_shop_cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();
    
    alert(`Đã thêm "${product.name}" (Size: ${selectedSize}, Màu: ${selectedColor}) vào giỏ hàng!`);
}