// js/category.js - Xử lý trang danh mục sản phẩm (Y1.2.2)

// Lấy tham số category từ URL
const urlParams = new URLSearchParams(window.location.search);
const currentCategory = urlParams.get('cat') || 'all';

// Biến lưu danh sách sản phẩm hiện tại
let currentProducts = [];

// ===== KHỞI TẠO TRANG DANH MỤC =====
function initCategoryPage() {
    // Cập nhật tiêu đề và breadcrumb
    updateCategoryTitle(currentCategory);

    // Lọc sản phẩm theo danh mục
    if (currentCategory === 'all') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(p => p.category === currentCategory);
    }

    // Render sản phẩm
    renderCategoryProducts(currentProducts);

    // Cập nhật số lượng giỏ hàng
    updateCartCount();
}

// ===== CẬP NHẬT TIÊU ĐỀ =====
function updateCategoryTitle(cat) {
    const titleEl = document.getElementById('category-title');
    const breadcrumbEl = document.getElementById('breadcrumb-category');

    const titles = {
        'new': 'Sản phẩm mới',
        'hot': 'Sản phẩm hot',
        'sale': 'Sản phẩm khuyến mãi',
        'all': 'Tất cả sản phẩm'
    };

    const title = titles[cat] || 'Danh mục sản phẩm';
    titleEl.textContent = title;
    breadcrumbEl.textContent = title;
    document.title = title + ' - Men\'s Shop';
}

// ===== RENDER SẢN PHẨM =====
function renderCategoryProducts(data) {
    const container = document.getElementById('category-products');
    const noProductEl = document.getElementById('no-product');

    if (data.length === 0) {
        container.innerHTML = '';
        noProductEl.style.display = 'block';
        return;
    }

    noProductEl.style.display = 'none';

    let html = '';
    data.forEach(product => {
        html += `
            <div class="product-item" 
                 onmouseover="showQuickView(${product.id})"
                 onmouseout="hideQuickView(${product.id})">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="quick-view" id="quick-view-${product.id}">
                        <p>${product.description}</p>
                        <p><strong>Size:</strong> ${product.sizes.join(', ')}</p>
                        <p><strong>Màu:</strong> ${product.colors.join(', ')}</p>
                    </div>
                </div>
                <h3>${product.name}</h3>
                <p class="price">${formatPrice(product.price)}</p>
                <div class="product-actions">
                    <button class="btn-detail" onclick="viewDetail(${product.id})">Xem chi tiết</button>
                    <button class="btn-buy" onclick="addToCart(${product.id})">Thêm giỏ</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// ===== HIỆU ỨNG HOVER (Y1.2.3) =====
function showQuickView(id) {
    const el = document.getElementById(`quick-view-${id}`);
    if (el) el.style.opacity = '1';
}

function hideQuickView(id) {
    const el = document.getElementById(`quick-view-${id}`);
    if (el) el.style.opacity = '0';
}

// ===== XEM CHI TIẾT =====
function viewDetail(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        alert(`Chi tiết sản phẩm:\n\nTên: ${product.name}\nGiá: ${formatPrice(product.price)}\nMô tả: ${product.description}\nSize: ${product.sizes.join(', ')}\nMàu: ${product.colors.join(', ')}`);
    }
}

// ===== SẮP XẾP =====
document.getElementById('sort-select').addEventListener('change', function() {
    let sorted = [...currentProducts];
    const value = this.value;

    if (value === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (value === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (value === 'name-asc') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderCategoryProducts(sorted);
});

// ===== LỌC THEO GIÁ =====
document.getElementById('price-filter').addEventListener('change', function() {
    const value = this.value;
    let filtered = [...currentProducts];

    if (value !== 'all') {
        const [min, max] = value.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    renderCategoryProducts(filtered);
});

// Chạy khi load trang
document.addEventListener('DOMContentLoaded', initCategoryPage);