document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('search-input');
    const resultsBox = document.getElementById('search-results');
    if (!input || !resultsBox) return;

    input.addEventListener('input', function() {
        const keyword = this.value.trim();
        
        // Nếu không gõ gì thì ẩn đi
        if (!keyword) { 
            resultsBox.style.display = 'none'; 
            return; 
        }
        
        const results = searchProducts(keyword);
        
        if (results.length > 0) {
            // Tạo HTML cho danh sách kết quả
            resultsBox.innerHTML = results.slice(0, 5).map(p => `
                <div class="search-item" onclick="window.location.href='product.html?id=${p.id}'" 
                     style="display: flex; align-items: center; gap: 15px; padding: 10px; border-bottom: 1px solid #eee; cursor: pointer; transition: background 0.2s;"
                     onmouseover="this.style.background='#f9f9f9'" 
                     onmouseout="this.style.background='#fff'">
                    
                    <!-- Ảnh sản phẩm -->
                    <img src="${p.image}" width="50" height="50" style="object-fit: cover; border-radius: 5px;">
                    
                    <!-- Tên và Giá sản phẩm -->
                    <div style="flex: 1;">
                        <div style="font-weight: bold; color: #333; font-size: 14px; margin-bottom: 3px;">${p.name}</div>
                        <div style="color: #e74c3c; font-size: 13px; font-weight: bold;">${formatPrice(p.price)}</div>
                    </div>
                </div>
            `).join('');
            
            // Thêm nút "Xem tất cả" ở dưới cùng nếu có nhiều hơn 5 kết quả
            if (results.length > 5) {
                resultsBox.innerHTML += `
                    <div onclick="window.location.href='search.html?q=${keyword}'" 
                         style="padding: 12px; text-align: center; color: #e74c3c; font-weight: bold; cursor: pointer; background: #f4f4f4;">
                         Xem tất cả ${results.length} kết quả cho "${keyword}"
                    </div>
                `;
            }
        } else { 
            resultsBox.innerHTML = "<div style='padding:15px; text-align:center; color:#999;'>Không tìm thấy sản phẩm!</div>"; 
        }
        
        // Hiển thị khung kết quả
        resultsBox.style.display = 'block';
    });

    // Ẩn kết quả khi click ra ngoài vùng tìm kiếm
    document.addEventListener('click', function(e) {
        if (!input.contains(e.target) && !resultsBox.contains(e.target)) {
            resultsBox.style.display = 'none';
        }
    });
});