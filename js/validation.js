// js/validation.js - Xử lý kiểm tra dữ liệu Form liên hệ

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Ngăn trình duyệt tự động tải lại trang

            // 1. Lấy dữ liệu từ các ô nhập liệu
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // 2. Kiểm tra Họ và tên
            if (name === '') {
                alert("Vui lòng nhập Họ và tên của bạn!");
                document.getElementById('name').focus();
                return;
            }

            // 3. Kiểm tra Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                alert("Vui lòng nhập địa chỉ Email!");
                document.getElementById('email').focus();
                return;
            }
            if (!emailRegex.test(email)) {
                alert("Địa chỉ Email không hợp lệ! (Ví dụ: nguyenvana@gmail.com)");
                document.getElementById('email').focus();
                return;
            }

            // 4. Kiểm tra Nội dung
            if (message === '') {
                alert("Vui lòng nhập nội dung tin nhắn!");
                document.getElementById('message').focus();
                return;
            }

            // 5. Nếu hợp lệ -> Hiển thị Popup tùy chỉnh
            document.getElementById('custom-alert-message').innerHTML = `Cảm ơn <strong>${name}</strong>!<br>Tin nhắn của bạn đã được gửi thành công. Chúng tôi sẽ phản hồi lại qua email: <strong>${email}</strong> trong thời gian sớm nhất.`;
            document.getElementById('custom-alert').style.display = 'flex';
            
            // Reset lại form cho trống
            contactForm.reset();
        });
    }
});