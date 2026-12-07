// Kiểm tra quyền Admin
const currentUser = JSON.parse(localStorage.getItem('mens_shop_current_user'));
if (!currentUser || currentUser.role !== 'ADMIN') {
    alert("Truy cập bị từ chối!");
    window.location.href = 'login.html';
}
document.addEventListener('DOMContentLoaded', () => {
    // 1. Hiển thị tab đầu tiên
    loadOrders();
    loadUsers();
    loadProducts();
    loadVouchers();
    calculateRevenue('all');
});

// --- HÀM CHUYỂN ĐỔI TAB ---
function openTab(tabId, element) {
    // Ẩn tất cả các tab
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('active'));
    
    // Hiện tab được chọn
    document.getElementById(tabId).classList.add('active');
    element.classList.add('active');
}

// ==========================================
// CHỨC NĂNG 1: QUẢN LÝ ĐƠN HÀNG
// ==========================================
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('mens_shop_orders') || '[]');
    const tbody = document.querySelector('#orders-table tbody');
    tbody.innerHTML = '';

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Chưa có đơn hàng nào.</td></tr>';
        return;
    }

    orders.forEach((order, index) => {
        // Tạo thẻ select để Admin đổi trạng thái
        const statusOptions = `
            <select onchange="updateOrderStatus(${index}, this.value)">
                <option value="Đang xác nhận" ${order.status === 'Đang xác nhận' ? 'selected' : ''}>Đang xác nhận</option>
                <option value="Đang thực hiện" ${order.status === 'Đang thực hiện' ? 'selected' : ''}>Đang thực hiện</option>
                <option value="Chờ giao" ${order.status === 'Chờ giao' ? 'selected' : ''}>Chờ giao</option>
                <option value="Đang giao" ${order.status === 'Đang giao' ? 'selected' : ''}>Đang giao</option>
                <option value="Đã giao" ${order.status === 'Đã giao' ? 'selected' : ''}>Đã giao</option>
                <option value="Đã hủy" ${order.status === 'Đã hủy' ? 'selected' : ''}>Đã hủy</option>
            </select>
        `;

        tbody.innerHTML += `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.date}</td>
                <td style="color: red; font-weight: bold;">${order.total.toLocaleString('vi-VN')} đ</td>
                <td>${statusOptions}</td>
                <td><button class="btn btn-primary" onclick="viewOrderDetail(${index})">Xem chi tiết</button></td>
            </tr>
        `;
    });
}

function updateOrderStatus(orderIndex, newStatus) {
    let orders = JSON.parse(localStorage.getItem('mens_shop_orders') || '[]');
    orders[orderIndex].status = newStatus;
    localStorage.setItem('mens_shop_orders', JSON.stringify(orders));
    alert(`Đã cập nhật trạng thái đơn ${orders[orderIndex].id} thành: ${newStatus}`);
}

function viewOrderDetail(index) {
    const orders = JSON.parse(localStorage.getItem('mens_shop_orders') || '[]');
    const order = orders[index];
    
    let detailMsg = `Chi tiết đơn hàng: ${order.id}\nKhách: ${order.customerName}\nĐT: ${order.phone}\nĐ/c: ${order.address}\n\nDanh sách sản phẩm:\n`;
    order.items.forEach(item => {
        detailMsg += `- ${item.name} (SL: ${item.quantity}) - ${(item.price * item.quantity).toLocaleString('vi-VN')} đ\n`;
    });
    alert(detailMsg);
}

// ==========================================
// CHỨC NĂNG 2: THỐNG KÊ DOANH THU
// ==========================================
document.getElementById('revenue-filter')?.addEventListener('change', function() {
    calculateRevenue(this.value);
});

function calculateRevenue(filter) {
    const orders = JSON.parse(localStorage.getItem('mens_shop_orders') || '[]');
    let total = 0;
    const today = new Date();

    orders.forEach(order => {
        // Chỉ tính doanh thu cho các đơn KHÔNG bị hủy
        if (order.status !== 'Đã hủy') {
            // Logic lọc theo thời gian (Giả lập đơn giản vì ngày lưu dạng chuỗi)
            if (filter === 'all') {
                total += order.total;
            } else if (filter === 'today' && order.date.includes(today.toLocaleDateString('vi-VN'))) {
                total += order.total;
            } else if (filter === 'this_month') {
                // Lấy tháng hiện tại (VD: "10/")
                const currentMonth = (today.getMonth() + 1) + '/';
                if (order.date.includes(currentMonth)) total += order.total;
            } else if (filter === 'this_week') {
                total += order.total; // Tạm tính tất cả cho tuần
            }
        }
    });

    document.getElementById('total-revenue').innerText = total.toLocaleString('vi-VN') + ' đ';
}

// ==========================================
// CHỨC NĂNG 3: QUẢN LÝ NGƯỜI DÙNG
// ==========================================
function loadUsers() {
    const users = JSON.parse(localStorage.getItem('mens_shop_users') || '[]');
    const tbody = document.querySelector('#users-table tbody');
    
    users.forEach(user => {
        tbody.innerHTML += `
            <tr>
                <td>${user.phone || user.email}</td>
                <td>${user.type === 'google' ? 'Google' : 'Điện thoại'}</td>
                <td><span style="color: green;">Đang hoạt động</span></td>
            </tr>
        `;
    });
    if (users.length === 0) tbody.innerHTML = '<tr><td colspan="3">Chưa có người dùng.</td></tr>';
}

// ==========================================
// CHỨC NĂNG 4: TẠO VOUCHER
// ==========================================
function createVoucher() {
    const code = document.getElementById('voucher-code').value.trim().toUpperCase();
    const discount = document.getElementById('voucher-discount').value;

    if (!code || !discount) return alert('Vui lòng nhập đủ mã và số tiền giảm!');

    let vouchers = JSON.parse(localStorage.getItem('mens_shop_vouchers') || '[]');
    vouchers.push({ code: code, discount: parseInt(discount) });
    localStorage.setItem('mens_shop_vouchers', JSON.stringify(vouchers));
    
    document.getElementById('voucher-code').value = '';
    document.getElementById('voucher-discount').value = '';
    loadVouchers();
    alert('Tạo voucher thành công!');
}

function loadVouchers() {
    const vouchers = JSON.parse(localStorage.getItem('mens_shop_vouchers') || '[]');
    const ul = document.getElementById('voucher-list');
    ul.innerHTML = '';
    vouchers.forEach(v => {
        ul.innerHTML += `<li style="padding: 10px; border-bottom: 1px solid #eee;">Mã: <strong>${v.code}</strong> - Giảm: <span style="color: red;">${v.discount.toLocaleString('vi-VN')} đ</span></li>`;
    });
}

// ==========================================
// CHỨC NĂNG 5: QUẢN LÝ SẢN PHẨM (TẠM NGƯNG BÁN)
// ==========================================
function loadProducts() {
    // Lấy từ mảng products gốc trong data.js
    const tbody = document.querySelector('#products-table tbody');
    
    products.forEach(product => {
        // Lấy trạng thái từ LocalStorage (nếu có), mặc định là Còn bán
        let statuses = JSON.parse(localStorage.getItem('mens_shop_product_status') || '{}');
        let currentStatus = statuses[product.id] || 'Còn bán';
        
        const statusColor = currentStatus === 'Còn bán' ? 'green' : 'red';

        tbody.innerHTML += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price.toLocaleString('vi-VN')} đ</td>
                <td style="color: ${statusColor}; font-weight: bold;">${currentStatus}</td>
                <td>
                    <button class="btn btn-danger" onclick="toggleProductStatus(${product.id})">
                        Tạm ngưng / Mở bán
                    </button>
                </td>
            </tr>
        `;
    });
}

function toggleProductStatus(productId) {
    let statuses = JSON.parse(localStorage.getItem('mens_shop_product_status') || '{}');
    // Đảo ngược trạng thái
    statuses[productId] = (statuses[productId] === 'Tạm ngưng') ? 'Còn bán' : 'Tạm ngưng';
    
    localStorage.setItem('mens_shop_product_status', JSON.stringify(statuses));
    alert(`Đã đổi trạng thái sản phẩm ID ${productId} thành: ${statuses[productId]}`);
    loadProducts(); // Tải lại bảng
}