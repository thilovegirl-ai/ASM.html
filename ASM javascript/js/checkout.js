// js/checkout.js - Thanh toán bằng QR Code

// ===== CẤU HÌNH NGÂN HÀNG =====
// ⚠️ THAY ĐỔI THÔNG TIN NÀY THÀNH CỦA BẠN
const BANK_CONFIG = {
    bankId: 'vietcombank',           // Mã ngân hàng (vietcombank, techcombank, mbbank...)
    bankName: 'Vietcombank',          // Tên ngân hàng
    accountNo: '1234567890',          // Số tài khoản
    accountName: 'NGUYEN VAN A',      // Tên chủ tài khoản
    template: 'compact'               // Kiểu QR: compact, qr_only, print
};

// ===== MỞ MODAL THANH TOÁN =====
function openCheckoutModal() {
    const cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');

    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }

    // Tính tổng tiền
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Tạo mã đơn hàng
    const orderCode = generateOrderCode();

    // Số tiền chuyển khoản
    const amount = total;

    // Nội dung chuyển khoản
    const description = `Thanh toan don hang ${orderCode}`;

    // Tạo link QR Code (dùng API vietqr.io - miễn phí, không cần đăng ký)
    const qrUrl = `https://img.vietqr.io/image/${BANK_CONFIG.bankId}-${BANK_CONFIG.accountNo}-${BANK_CONFIG.template}.png?amount=${amount}&addInfo=${encodeURIComponent(description)}&accountName=${encodeURIComponent(BANK_CONFIG.accountName)}`;

    // Render nội dung modal
    const modalBody = document.getElementById('checkout-modal-body');
    modalBody.innerHTML = `
        <div class="order-info">
            <div class="order-info-row">
                <span>Mã đơn hàng:</span>
                <span>${orderCode}</span>
            </div>
            <div class="order-info-row">
                <span>Số sản phẩm:</span>
                <span>${cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </div>
            <div class="order-info-row">
                <span>Tổng tiền:</span>
                <span>${total.toLocaleString('vi-VN')} đ</span>
            </div>
        </div>

        <div class="qr-section">
            <h3>📱 Quét mã QR để thanh toán</h3>
            <div class="qr-code-wrapper">
                <img src="${qrUrl}" alt="QR Code thanh toán" 
                     onerror="this.src='https://via.placeholder.com/220x220/e74c3c/fff?text=QR+Code'">
            </div>
            <div class="bank-info">
                <strong>Ngân hàng:</strong> ${BANK_CONFIG.bankName}<br>
                <strong>Số TK:</strong> ${BANK_CONFIG.accountNo}
                <button class="copy-btn" onclick="copyToClipboard('${BANK_CONFIG.accountNo}')">Copy</button><br>
                <strong>Chủ TK:</strong> ${BANK_CONFIG.accountName}<br>
                <strong>Số tiền:</strong> ${total.toLocaleString('vi-VN')} đ
                <button class="copy-btn" onclick="copyToClipboard('${total}')">Copy</button><br>
                <strong>Nội dung:</strong> ${description}
                <button class="copy-btn" onclick="copyToClipboard('${description}')">Copy</button>
            </div>
        </div>

        <div class="modal-actions">
            <button class="btn-cancel-payment" onclick="closeCheckoutModal()">Hủy</button>
            <button class="btn-confirm-payment" onclick="confirmPayment('${orderCode}', ${total})">
                ✓ Đã chuyển khoản
            </button>
        </div>
    `;

    // Hiển thị modal
    document.getElementById('checkout-modal').classList.add('active');
}

// ===== ĐÓNG MODAL =====
function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.remove('active');
}

// ===== XÁC NHẬN THANH TOÁN =====
function confirmPayment(orderCode, total) {
    const cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');

    // Lấy thông tin user (nếu đã đăng nhập)
    const user = JSON.parse(localStorage.getItem('xuanthuc_current_user') || 'null');

    // Lưu đơn hàng vào LocalStorage
    const orders = JSON.parse(localStorage.getItem('xuanthuc_orders') || '[]');
    orders.push({
        orderCode: orderCode,
        items: cart,
        total: total,
        customer: user ? user.fullname : 'Khách vãng lai',
        email: user ? user.email : '',
        paymentMethod: 'QR Code - Chuyển khoản',
        status: 'Chờ xác nhận',
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('xuanthuc_orders', JSON.stringify(orders));

    // Xóa giỏ hàng
    localStorage.removeItem('mens_shop_cart');
    if (typeof updateCartCount === 'function') updateCartCount();

    // Hiển thị màn hình thành công
    document.getElementById('checkout-modal-body').innerHTML = `
        <div class="success-screen">
            <div class="success-icon">✅</div>
            <h2>Đặt hàng thành công!</h2>
            <p>Cảm ơn bạn đã mua hàng tại Xuân Thức Fashion.</p>
            <p>Mã đơn hàng của bạn:</p>
            <div class="order-code">${orderCode}</div>
            <p>Chúng tôi sẽ liên hệ xác nhận trong vòng 24h.</p>
            <a href="index.html" class="btn-back-home">Về trang chủ</a>
        </div>
    `;

    // Đổi tiêu đề modal
    document.querySelector('#checkout-modal .modal-header h2').textContent = 'Hoàn tất';
}

// ===== TẠO MÃ ĐƠN HÀNG =====
function generateOrderCode() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(Math.random() * 9000) + 1000;
    return `XT${y}${m}${d}${rand}`;
}

// ===== COPY VÀO CLIPBOARD =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Hiển thị thông báo nhỏ
        const toast = document.createElement('div');
        toast.textContent = '✓ Đã copy: ' + text;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #27ae60;
            color: #fff;
            padding: 10px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-size: 14px;
            animation: fadeInOut 2s;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }).catch(() => {
        alert('Không thể copy. Vui lòng copy thủ công: ' + text);
    });
}