document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('category-products');
    if (!container) return;
    const cat = new URLSearchParams(window.location.search).get('cat') || 'all';
    let currentProducts = cat === 'all' ? [...products] : products.filter(p => p.category === cat);
    renderProducts(currentProducts, 'category-products');

    document.getElementById('sort-select')?.addEventListener('change', function() {
        let sorted = [...currentProducts];
        if (this.value === 'price-asc') sorted.sort((a, b) => a.price - b.price);
        if (this.value === 'price-desc') sorted.sort((a, b) => b.price - a.price);
        renderProducts(sorted, 'category-products');
    });
});