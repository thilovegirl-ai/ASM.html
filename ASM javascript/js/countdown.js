// js/countdown.js - Đồng hồ đếm ngược Flash Sale (Y1.6)

// Thời gian kết thúc Flash Sale (ví dụ: 3 ngày kể từ bây giờ)
// Bạn có thể set cứng một ngày cụ thể, ví dụ: new Date("2026-12-31T23:59:59")
const SALE_END_TIME = new Date().getTime() + (3 * 24 * 60 * 60 * 1000); // 3 ngày

let countdownInterval;

// ===== KHỞI TẠO COUNTDOWN =====
function initCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    // Cập nhật ngay lập tức
    updateCountdown();

    // Cập nhật mỗi giây
    countdownInterval = setInterval(updateCountdown, 1000);
}

// ===== CẬP NHẬT ĐỒNG HỒ =====
function updateCountdown() {
    const now = new Date().getTime();
    const distance = SALE_END_TIME - now;

    // Nếu hết thời gian
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById('countdown').innerHTML = `
            <div class="sale-ended">🔥 Flash Sale đã kết thúc! Hẹn gặp lại bạn lần sau.</div>
        `;
        return;
    }

    // Tính toán ngày, giờ, phút, giây
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Hiển thị ra giao diện
    document.getElementById('days').textContent = formatNumber(days);
    document.getElementById('hours').textContent = formatNumber(hours);
    document.getElementById('minutes').textContent = formatNumber(minutes);
    document.getElementById('seconds').textContent = formatNumber(seconds);
}

// ===== FORMAT SỐ (thêm số 0 ở đầu) =====
function formatNumber(num) {
    return num < 10 ? '0' + num : num;
}

// Chạy khi load trang
document.addEventListener('DOMContentLoaded', initCountdown);