// Biến lưu tổng tiền tạm tính
let currentTotalAmount = 0;

// Mở Modal thanh toán (Bước 1: Hiện Form)
function openCheckoutModal() {
    const cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }
    currentTotalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById('modal-title').innerText = "Thông tin giao hàng";

    // Render Form nhập thông tin (Đã thêm ô chọn thời gian giao)
    document.getElementById('checkout-modal-body').innerHTML = `
        <form id="shipping-form" style="display: flex; flex-direction: column; gap: 12px;">
            <input type="text" id="ship-name" placeholder="Họ và tên người nhận (*)" required 
                oninvalid="this.setCustomValidity('Vui lòng nhập đầy đủ thông tin')" 
                oninput="this.setCustomValidity('')" 
                style="padding: 10px; border: 1px solid #ccc; border-radius: 6px;">
            
            <input type="tel" id="ship-phone" placeholder="Số điện thoại (*)" required 
                oninvalid="this.setCustomValidity('Vui lòng nhập đầy đủ thông tin')" 
                oninput="this.setCustomValidity('')" 
                style="padding: 10px; border: 1px solid #ccc; border-radius: 6px;">
            
            <select id="ship-province" required 
                oninvalid="this.setCustomValidity('Vui lòng chọn tỉnh/ thành phố')" 
                oninput="this.setCustomValidity('')" 
                style="padding: 10px; border: 1px solid #ccc; border-radius: 6px;">
                <option value="">-- Chọn Tỉnh/Thành phố --</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
                <option value="Cần Thơ">Cần Thơ</option>
                <option value="Hải Phòng">Hải Phòng</option>
            </select>

            <input type="text" id="ship-ward" placeholder="Phường/Xã (*)" required 
                oninvalid="this.setCustomValidity('Vui lòng nhập đầy đủ thông tin')" 
                oninput="this.setCustomValidity('')" 
                style="padding: 10px; border: 1px solid #ccc; border-radius: 6px;">
            
            <input type="text" id="ship-address" placeholder="Số nhà, tên đường... (*)" required 
                oninvalid="this.setCustomValidity('Vui lòng nhập đầy đủ thông tin')" 
                oninput="this.setCustomValidity('')" 
                style="padding: 10px; border: 1px solid #ccc; border-radius: 6px;">

            <!-- THÊM MỚI: Ô CHỌN THỜI GIAN GIAO HÀNG -->
            <label style="font-size: 14px; font-weight: bold; margin-bottom: -5px;">Thời gian giao hàng mong muốn:</label>
            <select id="ship-time" required style="padding: 10px; border: 1px solid #ccc; border-radius: 6px;">
                <option value="Giờ hành chính (8h - 17h)">Giờ hành chính (8h - 17h)</option>
                <option value="Buổi tối (18h - 21h)">Buổi tối (18h - 21h)</option>
                <option value="Giao gấp trong 2h">Giao gấp trong 2h</option>
            </select>
            
            <p style="text-align: right; font-size: 18px; margin-top: 10px;">Tổng tiền: <strong style="color: red;">${formatPrice(currentTotalAmount)}</strong></p>
            
            <button type="submit" style="padding: 12px; background: #27ae60; color: white; border: none; border-radius: 6px; font-size: 16px; font-weight: bold; cursor: pointer; margin-top: 5px;">Tiếp tục thanh toán</button>
        </form>
    `;

    document.getElementById('checkout-modal').style.display = 'flex';

    // Bắt sự kiện submit form
    document.getElementById('shipping-form').addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('ship-name').value;
        const phone = document.getElementById('ship-phone').value;
        const province = document.getElementById('ship-province').value;
        const ward = document.getElementById('ship-ward').value;
        const address = document.getElementById('ship-address').value;
        const deliveryTime = document.getElementById('ship-time').value; // Lấy thời gian giao

        const shippingInfo = {
            name: name,
            phone: phone,
            fullAddress: `${address}, ${ward}, ${province}`,
            deliveryTime: deliveryTime // Lưu vào object
        };
        localStorage.setItem('temp_shipping_info', JSON.stringify(shippingInfo));

        showQRCode(); // Chuyển sang bước QR
    });
}

// Bước 2: Hiển thị mã QR sau khi đã điền thông tin
function showQRCode() {
    document.getElementById('modal-title').innerText = "Thanh toán QR Code";
    
    const bank = "vietcombank"; // Thay mã ngân hàng của bạn
    const account = "123456789"; // Thay số tài khoản của bạn
    const qrUrl = `https://img.vietqr.io/image/${bank}-${account}-compact.png?amount=${currentTotalAmount}&addInfo=Thanh toan don hang`;

    document.getElementById('checkout-modal-body').innerHTML = `
        <div style="text-align: center;">
            <p style="margin-bottom: 15px;">Vui lòng quét mã QR bên dưới để thanh toán</p>
            <img src="${qrUrl}" width="250" alt="QR Code" style="margin-bottom: 15px;">
            <p style="font-size: 18px;">Tổng tiền: <strong style="color: red;">${formatPrice(currentTotalAmount)}</strong></p>
            
            <!-- Chỉ giữ 1 nút xác nhận như bạn yêu cầu -->
            <button onclick="confirmPayment()" style="width: 100%; padding: 12px; background: #27ae60; color: white; border: none; border-radius: 6px; font-size: 16px; font-weight: bold; cursor: pointer; margin-top: 15px;">
                Quét mã QR code để thanh toán
            </button>
        </div>
    `;
}

// Đóng Modal
function closeCheckoutModal() {
    document.getElementById('checkout-modal').style.display = 'none';
    localStorage.removeItem('temp_shipping_info'); // Xóa thông tin tạm nếu khách hủy
}

// Xác nhận thanh toán thành công
function confirmPayment() {
    const shippingInfo = JSON.parse(localStorage.getItem('temp_shipping_info'));
    const cart = JSON.parse(localStorage.getItem('mens_shop_cart') || '[]');
    
    if (!shippingInfo) return;

    const orderCode = "XT" + Math.floor(Math.random() * 900000 + 100000);
    const now = new Date();
    const orderDate = now.toLocaleDateString('vi-VN') + ' ' + now.toLocaleTimeString('vi-VN');

    const newOrder = {
        id: orderCode,
        date: orderDate,
        customerName: shippingInfo.name,
        phone: shippingInfo.phone,
        address: shippingInfo.fullAddress,
        deliveryTime: shippingInfo.deliveryTime, // LƯU THỜI GIAN GIAO VÀO ĐƠN
        items: cart,
        total: currentTotalAmount,
        status: "Đang xác nhận" 
    };

    let orderHistory = JSON.parse(localStorage.getItem('mens_shop_orders') || '[]');
    orderHistory.unshift(newOrder); 
    localStorage.setItem('mens_shop_orders', JSON.stringify(orderHistory));

    alert(`Cảm ơn ${shippingInfo.name}!\nMã đơn hàng của bạn là: ${orderCode}.\nThời gian giao dự kiến: ${shippingInfo.deliveryTime}`);
    
    localStorage.removeItem('mens_shop_cart');
    localStorage.removeItem('temp_shipping_info');
    window.location.href = 'index.html';
}