document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('search-results-page');
    if (!container) return;
    const urlParams = new URLSearchParams(window.location.search);
    const keyword = urlParams.get('q') || '';
    const input = document.getElementById('search-input');
    if (input) input.value = keyword;
    
    if (keyword) document.getElementById('search-title').innerHTML = `Kết quả cho: <span style="color:#e74c3c">"${keyword}"</span>`;
    const results = searchProducts(keyword);
    
    if (results.length === 0) {
        document.getElementById('no-result').style.display = 'block';
    } else {
        document.getElementById('no-result').style.display = 'none';
        renderProducts(results, 'search-results-page');
    }
    updateCartCount();
});