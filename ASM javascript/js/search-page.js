// js/search-page.js - Xử lý trang search.html

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const keyword = urlParams.get('q') || '';

    const input = document.getElementById('search-input');
    if (input) input.value = keyword;

    const title = document.getElementById('search-title');
    if (title && keyword) title.textContent = `Kết quả tìm kiếm cho: "${keyword}"`;

    if (!keyword.trim()) {
        document.getElementById('no-search-result').style.display = 'block';
        document.getElementById('no-search-result').textContent = 'Vui lòng nhập từ khóa để tìm kiếm.';
        return;
    }

    const results = searchProducts(keyword);
    renderSearchResults(results);

    if (typeof updateCartCount === 'function') updateCartCount();
});

function renderSearchResults(results) {
    const container = document.getElementById('search-product-list');
    const noResult = document.getElementById('no-search-result');

    if (results.length === 0) {
        container.innerHTML = '';
        noResult.style.display = 'block';
        noResult.textContent = 'Không tìm thấy sản phẩm nào phù hợp.';
        return;
    }

    noResult.style.display = 'none';
    let html = '';
    results.forEach(product => {
        const formattedPrice = product.price.toLocaleString('vi-VN') + ' đ';
        html += `
            <div class="product-item">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <h3>${product.name}</h3>
                <p class="price">${formattedPrice}</p>
                <div class="product-actions">
                    <button class="btn-detail" onclick="viewDetail(${product.id})">Xem chi tiết</button>
                    <button class="btn-buy" onclick="addToCart(${product.id})">Thêm giỏ</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}