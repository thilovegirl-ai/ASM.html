let currentSlide = 0;
let slideInterval;

document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('slider-track');
    if (!track) return;
    
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    const dotsContainer = document.getElementById('slider-dots');

    // 1. Tự động tạo các dấu chấm (Dots) dựa trên số lượng ảnh
    if (dotsContainer) {
        dotsContainer.innerHTML = ''; // Xóa các chấm cũ (nếu có)
        for (let i = 0; i < totalSlides; i++) {
            dotsContainer.innerHTML += `<span class="dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`;
        }
    }

    // 2. Hàm chuyển Slide
    window.goToSlide = function(index) {
        currentSlide = index;
        // Dịch chuyển track theo phần trăm
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Cập nhật trạng thái active cho các chấm
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    };

    // 3. Xử lý nút Next / Prev
    document.getElementById('next-btn')?.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
        resetAutoSlide();
    });

    document.getElementById('prev-btn')?.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(currentSlide);
        resetAutoSlide();
    });

    // 4. Tự động chạy (Auto slide)
    function startAutoSlide() {
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        }, 3000); // 3000ms = 3 giây tự chuyển 1 lần
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    startAutoSlide();
});