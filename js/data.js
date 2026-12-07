const products = [
    // ===== NHÓM 1: SẢN PHẨM MỚI =====
    {
        id: 1,
        name: "Áo Polo Nam Cao Cấp",
        price: 160000,
        image: "https://image.celine.com/asset/a424e2ee-2c40-4909-95a6-f24cc1b04e9f/2X75H0ZWR-38AW_1_SS25_P1_M_V3.jpg?V2&im=Resize=(1200)",
        category: "new",
        categoryName: "Sản phẩm mới",
        description: "Áo polo nam chất liệu cotton cao cấp, thoáng mát, phù hợp đi làm và đi chơi.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Đen", "Trắng"]
    },
    {
        id: 2,
        name: "Quần Jean Nam Rách Gối",
        price: 250000,
        image: "https://cdn.vuahanghieu.com/unsafe/0x500/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/product/2023/09/quan-jean-nam-dolce-gabbana-d-g-rach-slim-gy07czg8br8s9001-mau-xam-size-52-65114424575ce-25092023152612.jpg",
        category: "new",
        categoryName: "Sản phẩm mới",
        description: "Quần jean nam rách gối tôn dáng, chất liệu bền đẹp.",
        sizes: ["29", "30", "31", "32"],
        colors: ["Trắng", "Xanh", "Đen"]
    },
    {
        id: 3,
        name: "Áo Sơ Mi Trắng hiệu BBR",
        price: 180000,
        image: "https://img.lazcdn.com/g/p/3ab1df638c5c420e2ca4a149dd37e594.jpg_720x720q80.jpg_.webp",
        category: "new",
        categoryName: "Sản phẩm mới",
        description: "Áo sơ mi trắng nam lịch lãm.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Trắng", "Đen"]
    },

    // ===== NHÓM 2: SẢN PHẨM HOT =====
    {
        id: 4,
        name: "Áo khoác LV nam",
        price: 300000,
        image: "images/ao khoac lv nam.jpg",
        category: "hot",
        categoryName: "Sản phẩm hot",
        description: "Áo khoác LV nam phong cách Phố.",
        sizes: ["M", "L", "S"],
        colors: ["Đen", "Trắng", "Xanh"]
    },
    {
        id: 5,
        name: "Quần Joggers LV nam",
        price: 200000,
        image: "https://product.hstatic.net/1000205116/product/1d03b82c6e5d9703ce4c_a0ac4c5f6b504286b515eb849cf65914_1024x1024.jpg",
        category: "hot",
        categoryName: "Sản phẩm hot",
        description: "Quần joggers LV nam, ôm chân.",
        sizes: ["39", "40", "41", "42", "43"],
        colors: ["Trắng", "Đen"]
    },
    {
        id: 6,
        name: "Áo cọc tay LV nam",
        price: 199999,
        image: "https://cdn.vuahanghieu.com/unsafe/0x500/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/product/2025/05/ao-so-mi-coc-tay-nam-louis-vuitton-lv-hoa-tiet-monogram-1ahvtz-mau-xanh-size-xs-68181b282cc7a-05052025085800.jpg",
        category: "hot",
        categoryName: "Sản phẩm hot",
        description: "Áo cọc tay LV nam, thoải mái, phù hợp mùa hè.",
        sizes: ["S", "M", "L"],
        colors: ["Trắng", "Đen", "Xám"]
    },

    // ===== NHÓM 3: SẢN PHẨM KHUYẾN MÃI (Đã bổ sung thêm 2 SP) =====
    {
        id: 7,
        name: "Áo Thun Basic (Sale)",
        price: 120000,
        image: "images/basicnam.jpg",
        category: "sale",
        categoryName: "Sản phẩm khuyến mãi",
        description: "Áo thun basic giảm giá sốc, chất cotton mềm mại.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Trắng", "Đen", "Xám"]
    },
    {
        id: 8,
        name: "Quần Short Kaki",
        price: 150000, // Bạn có thể đổi giá tùy ý
        // Dùng link ảnh online chất lượng cao, hoặc thay bằng "images/quanshort.jpg" nếu bạn tải về máy
        image: "images/shortkaki.jpg", 
        category: "sale",
        categoryName: "Sản phẩm khuyến mãi",
        description: "Quần short kaki nam thoáng mát, phù hợp mặc mùa hè.",
        sizes: ["29", "30", "31", "32"],
        colors: ["Be", "Đen", "Xám"]
    }
];

function formatPrice(price) {
    return price.toLocaleString('vi-VN') + ' đ';
}