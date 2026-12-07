// js/search.js - Tìm kiếm sản phẩm

const SEARCH_INPUT = document.getElementById('search-input');
const SEARCH_BTN = document.getElementById('search-btn');
const SEARCH_RESULTS = document.getElementById('search-results');

// Tìm kiếm
function searchProducts(keyword) {
    if (!keyword || keyword.trim() === '') return [];
    const kw = keyword.toLowerCase().trim();
    return products.filter(p => 
        p.name.toLowerCase().includes(kw) ||
        p.category.toLowerCase().includes(kw)
    );
}

// Hiển thị dropdown
function displaySearchResults(results, keyword) {
    if (!SEARCH_RESULTS) return;

    if (results.length === 0) {
        SEARCH_RESULTS.innerHTML = `<div class="search-no-result">Không tìm thấy sản phẩm nào cho "${keyword}"</div>`;
        SEARCH_RESULTS.classList.add('active');
        return;
    }

    const displayResults = results.slice(0, 5);
    let html = '';
    displayResults.forEach(p => {
        html += `
            <div class="search-result-item" onclick="window.location.href='search.html?q=${encodeURIComponent(keyword)}'">
                <img src="${p.image}" alt="${p.name}">
                <div class="search-result-info">
                    <h4>${p.name}</h4>
                    <span class="price">${p.price.toLocaleString('vi-VN')} đ</span>
                </div>
            </div>
        `;
    });

    if (results.length > 5) {
        html += `<a href="search.html?q=${encodeURIComponent(keyword)}" class="search-view-all">Xem tất cả ${results.length} kết quả →</a>`;
    }

    SEARCH_RESULTS.innerHTML = html;
    SEARCH_RESULTS.classList.add('active');
}

function hideSearchResults() {
    if (SEARCH_RESULTS) SEARCH_RESULTS.classList.remove('active');
}

// Sự kiện gõ
if (SEARCH_INPUT) {
    SEARCH_INPUT.addEventListener('input', function() {
        const keyword = this.value;
        if (keyword.trim().length === 0) {
            hideSearchResults();
            return;
        }
        displaySearchResults(searchProducts(keyword), keyword);
    });

    SEARCH_INPUT.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const keyword = this.value.trim();
            if (keyword) window.location.href = `search.html?q=${encodeURIComponent(keyword)}`;
        }
    });

    document.addEventListener('click', function(e) {
        if (!SEARCH_INPUT.contains(e.target) && SEARCH_RESULTS && !SEARCH_RESULTS.contains(e.target)) {
            hideSearchResults();
        }
    });
}

// Nút tìm
if (SEARCH_BTN) {
    SEARCH_BTN.addEventListener('click', function() {
        const keyword = SEARCH_INPUT.value.trim();
        if (keyword) window.location.href = `search.html?q=${encodeURIComponent(keyword)}`;
    });
}