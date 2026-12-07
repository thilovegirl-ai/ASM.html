// js/slider.js - Xử lý Slider/Banner (Y1.3)

let currentSlide = 0;
let slideInterval;

// Khởi tạo slider
function initSlider() {
    const track = document.getElementById('slider-track');
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('slider-dots');
    const totalSlides = slides.length;

    if (totalSlides === 0) return;

    // Tạo dots động
    let dotsHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        dotsHTML += `<span class="dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`;
    }
    dotsContainer.innerHTML = dotsHTML;

    // Hàm chuyển slide
    window.goToSlide = function(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        updateDots();
    };

    // Cập nhật dots
    function updateDots() {
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    // Nút next
    document.getElementById('next-btn').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
        resetAutoSlide();
    });

    // Nút prev
    document.getElementById('prev-btn').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(currentSlide);
        resetAutoSlide();
    });

    // Auto slide mỗi 4 giây
    function startAutoSlide() {
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        }, 4000);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    startAutoSlide();
}

document.addEventListener('DOMContentLoaded', initSlider);