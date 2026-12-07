const USER_KEY = 'mens_shop_users';
const CURRENT_USER = 'mens_shop_current_user';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Xử lý Đăng ký
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const phone = document.getElementById('phone').value.trim();
            const password = document.getElementById('password').value;

            const phoneRegex = /^0\d{9}$/;
            if (!phoneRegex.test(phone)) return alert("Số điện thoại không hợp lệ! (10 số, bắt đầu bằng 0)");
            if (password.length < 6) return alert("Mật khẩu phải từ 6 ký tự!");

            let users = JSON.parse(localStorage.getItem(USER_KEY) || '[]');
            if (users.find(u => u.phone === phone)) return alert("Số điện thoại đã được đăng ký!");

            users.push({ phone: phone, password: password, type: 'phone' });
            localStorage.setItem(USER_KEY, JSON.stringify(users));
            
            alert("Đăng ký thành công! Vui lòng đăng nhập.");
            window.location.href = 'login.html';
        });
    }

    // Xử lý Đăng nhập
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
                        const identity = document.getElementById('identity').value.trim(); 
            const password = document.getElementById('password').value;

            // 1. KIỂM TRA TÀI KHOẢN ADMIN MẶC ĐỊNH
            if (identity === 'admin' && password === 'admin@123') {
                // Lưu cờ đánh dấu là admin
                localStorage.setItem(CURRENT_USER, JSON.stringify({ username: 'admin', role: 'ADMIN' }));
                alert("Đăng nhập Admin thành công!");
                window.location.href = 'admin.html';
                return; // Dừng hàm tại đây
            }

            // 2. KIỂM TRA TÀI KHOẢN KHÁCH HÀNG BÌNH THƯỜNG
            let users = JSON.parse(localStorage.getItem(USER_KEY) || '[]');
            const user = users.find(u => (u.phone === identity || u.email === identity) && u.password === password);
            
            if (user) { 
                localStorage.setItem(CURRENT_USER, JSON.stringify(user)); 
                alert("Đăng nhập thành công!"); 
                window.location.href = 'index.html'; 
            } else {
                alert("Tài khoản hoặc mật khẩu không đúng!");
            }
        });
    }
});

// Xử lý Google (Giả lập)
function registerWithGoogle() {
    if (confirm("Đăng nhập bằng Google mẫu (google_user@gmail.com)?")) {
        const googleUser = { email: "google_user@gmail.com", phone: "Google Account", password: "123456", type: "google" };
        let users = JSON.parse(localStorage.getItem(USER_KEY) || '[]');
        if (!users.find(u => u.email === googleUser.email)) {
            users.push(googleUser);
            localStorage.setItem(USER_KEY, JSON.stringify(users));
        }
        localStorage.setItem(CURRENT_USER, JSON.stringify(googleUser));
        alert("Đăng nhập Google thành công!");
        window.location.href = 'index.html';
    }
}