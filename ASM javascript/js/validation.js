// js/validation.js - Kiểm tra dữ liệu form (Y1.4)

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        let isValid = true;

        // Lấy giá trị
        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Reset lỗi
        clearErrors();

        // ===== KIỂM TRA RỖNG =====
        if (fullname === '') {
            showError('fullname', 'Vui lòng nhập họ tên');
            isValid = false;
        } else if (fullname.length < 3) {
            showError('fullname', 'Họ tên phải có ít nhất 3 ký tự');
            isValid = false;
        }

        // ===== KIỂM TRA EMAIL =====
        if (email === '') {
            showError('email', 'Vui lòng nhập email');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Email không đúng định dạng');
            isValid = false;
        }

        // ===== KIỂM TRA SỐ ĐIỆN THOẠI =====
        if (phone === '') {
            showError('phone', 'Vui lòng nhập số điện thoại');
            isValid = false;
        } else if (!isValidPhone(phone)) {
            showError('phone', 'Số điện thoại phải có 10 số, bắt đầu bằng 0');
            isValid = false;
        }

        // ===== KIỂM TRA NỘI DUNG =====
        if (message === '') {
            showError('message', 'Vui lòng nhập nội dung');
            isValid = false;
        } else if (message.length < 10) {
            showError('message', 'Nội dung phải có ít nhất 10 ký tự');
            isValid = false;
        }

        // ===== NẾU HỢP LỆ =====
        if (isValid) {
            // Lưu vào LocalStorage (mô phỏng gửi)
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            contacts.push({
                fullname, email, phone, message,
                date: new Date().toISOString()
            });
            localStorage.setItem('contacts', JSON.stringify(contacts));

            // Hiển thị thông báo thành công
            contactForm.style.display = 'none';
            document.getElementById('form-success').style.display = 'block';

            // Reset form sau 3s
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                document.getElementById('form-success').style.display = 'none';
            }, 3000);
        }
    });
}

// ===== HÀM KIỂM TRA EMAIL =====
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ===== HÀM KIỂM TRA SỐ ĐIỆN THOẠI =====
function isValidPhone(phone) {
    const regex = /^0\d{9}$/;
    return regex.test(phone);
}

// ===== HIỂN THỊ LỖI =====
function showError(fieldId, message) {
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
        document.getElementById(fieldId).classList.add('input-error');
    }
}

// ===== XÓA LỖI =====
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
    document.querySelectorAll('.input-error').forEach(el => {
        el.classList.remove('input-error');
    });
}