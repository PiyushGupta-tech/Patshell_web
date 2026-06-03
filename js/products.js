// ===================================
// PRODUCT DATA & FUNCTIONALITY
// ===================================

// Product Database with 10 Men and 10 Women products
const productsData = [
    // MEN'S PRODUCTS (10 items)
    {
        id: 1,
        name: "Classic White Formal Shirt",
        category: "Men",
        subCategory: "Shirt",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
        description: "Premium cotton formal shirt with perfect fit. Ideal for office wear and formal occasions. Made from 100% cotton fabric with crisp finish.",
        price: 2499,
        originalPrice: 3499,
        discount: 29,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["White", "Blue", "Light Blue"],
        rating: 4.5,
        stock: 50,
        isNew: true,
        isFeatured: true
    },
    {
        id: 2,
        name: "Slim Fit Blue Denim Jeans",
        category: "Men",
        subCategory: "Jeans",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
        description: "Comfortable slim-fit denim jeans with stretch fabric. Perfect for casual wear. Features modern wash and comfortable fit.",
        price: 1999,
        originalPrice: 2999,
        discount: 33,
        sizes: ["30", "32", "34", "36", "38"],
        colors: ["Blue", "Dark Blue", "Black"],
        rating: 4.7,
        stock: 75,
        isNew: false,
        isFeatured: true
    },
    {
        id: 3,
        name: "Premium Leather Casual Shoes",
        category: "Men",
        subCategory: "Shoes",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop",
        description: "Genuine leather casual shoes with comfortable insole. Perfect for daily wear and semi-formal occasions. Durable construction.",
        price: 3499,
        originalPrice: 4999,
        discount: 30,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["Brown", "Black", "Tan"],
        rating: 4.6,
        stock: 40,
        isNew: true,
        isFeatured: false
    },
    {
        id: 4,
        name: "Classic Navy Blue T-Shirt",
        category: "Men",
        subCategory: "T-Shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
        description: "Soft cotton t-shirt with premium quality fabric. Comfortable fit for everyday casual wear. Breathable and durable.",
        price: 899,
        originalPrice: 1299,
        discount: 31,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Navy Blue", "Black", "White", "Grey"],
        rating: 4.4,
        stock: 100,
        isNew: false,
        isFeatured: true
    },
    {
        id: 5,
        name: "Elegant Stainless Steel Watch",
        category: "Men",
        subCategory: "Watch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
        description: "Stylish stainless steel watch with water resistance. Classic design perfect for business and casual wear. Precise movement.",
        price: 8999,
        originalPrice: 12999,
        discount: 31,
        sizes: ["Standard"],
        colors: ["Silver", "Black", "Gold"],
        rating: 4.8,
        stock: 25,
        isNew: true,
        isFeatured: true
    },
    {
        id: 6,
        name: "Striped Casual Shirt",
        category: "Men",
        subCategory: "Shirt",
        image: "https://images.unsplash.com/photo-1594938291221-94f18cbb2b0a?w=600&h=600&fit=crop",
        description: "Trendy striped casual shirt made from premium cotton blend. Perfect for weekend outings and casual office wear.",
        price: 1799,
        originalPrice: 2499,
        discount: 28,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Blue Stripe", "Red Stripe", "Grey Stripe"],
        rating: 4.3,
        stock: 60,
        isNew: false,
        isFeatured: false
    },
    {
        id: 7,
        name: "Black Slim Fit Jeans",
        category: "Men",
        subCategory: "Jeans",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
        description: "Sleek black denim jeans with slim fit design. Versatile style that works for both casual and semi-formal occasions.",
        price: 2199,
        originalPrice: 2999,
        discount: 27,
        sizes: ["30", "32", "34", "36"],
        colors: ["Black"],
        rating: 4.5,
        stock: 45,
        isNew: false,
        isFeatured: false
    },
    {
        id: 8,
        name: "Sporty Running Shoes",
        category: "Men",
        subCategory: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
        description: "Comfortable running shoes with cushioned sole and breathable mesh upper. Perfect for workouts and daily jogging.",
        price: 3999,
        originalPrice: 5999,
        discount: 33,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["Black", "White", "Blue"],
        rating: 4.7,
        stock: 55,
        isNew: true,
        isFeatured: false
    },
    {
        id: 9,
        name: "Graphic Print T-Shirt",
        category: "Men",
        subCategory: "T-Shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
        description: "Trendy graphic print t-shirt with unique designs. Made from soft cotton blend for ultimate comfort.",
        price: 1199,
        originalPrice: 1799,
        discount: 33,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Red"],
        rating: 4.2,
        stock: 80,
        isNew: false,
        isFeatured: false
    },
    {
        id: 10,
        name: "Luxury Leather Strap Watch",
        category: "Men",
        subCategory: "Watch",
        image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&h=600&fit=crop",
        description: "Elegant watch with genuine leather strap and premium dial. Classic design with modern features and water resistance.",
        price: 12999,
        originalPrice: 17999,
        discount: 28,
        sizes: ["Standard"],
        colors: ["Brown Leather", "Black Leather"],
        rating: 4.9,
        stock: 15,
        isNew: true,
        isFeatured: true
    },

    // WOMEN'S PRODUCTS (10 items)
    {
        id: 11,
        name: "Floral Print Summer Dress Shirt",
        category: "Women",
        subCategory: "Shirt",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
        description: "Beautiful floral print shirt with elegant design. Made from premium cotton fabric with soft feel and comfortable fit.",
        price: 2299,
        originalPrice: 3299,
        discount: 30,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Pink Floral", "Blue Floral", "White Floral"],
        rating: 4.6,
        stock: 65,
        isNew: true,
        isFeatured: true
    },
    {
        id: 12,
        name: "High-Waist Skinny Jeans",
        category: "Women",
        subCategory: "Jeans",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=600&fit=crop",
        description: "Stylish high-waist skinny jeans with perfect fit. Comfortable stretch fabric that flatters your figure.",
        price: 2199,
        originalPrice: 2999,
        discount: 27,
        sizes: ["26", "28", "30", "32", "34"],
        colors: ["Blue", "Black", "Light Blue"],
        rating: 4.7,
        stock: 70,
        isNew: false,
        isFeatured: true
    },
    {
        id: 13,
        name: "Elegant Heeled Sandals",
        category: "Women",
        subCategory: "Shoes",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=600&fit=crop",
        description: "Beautiful heeled sandals with comfortable sole and elegant design. Perfect for parties and special occasions.",
        price: 3499,
        originalPrice: 4999,
        discount: 30,
        sizes: ["5", "6", "7", "8", "9"],
        colors: ["Black", "Nude", "Red"],
        rating: 4.5,
        stock: 35,
        isNew: true,
        isFeatured: false
    },
    {
        id: 14,
        name: "Comfortable Cotton T-Shirt",
        category: "Women",
        subCategory: "T-Shirt",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=600&fit=crop",
        description: "Soft and comfortable cotton t-shirt with relaxed fit. Perfect for casual wear and everyday comfort.",
        price: 999,
        originalPrice: 1399,
        discount: 29,
        sizes: ["XS", "S", "M", "L"],
        colors: ["Pink", "White", "Black", "Lavender"],
        rating: 4.4,
        stock: 95,
        isNew: false,
        isFeatured: true
    },
    {
        id: 15,
        name: "Fashionable Rose Gold Watch",
        category: "Women",
        subCategory: "Watch",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
        description: "Elegant rose gold watch with diamond accents. Stylish design perfect for any occasion. Water resistant.",
        price: 12999,
        originalPrice: 17999,
        discount: 28,
        sizes: ["Standard"],
        colors: ["Rose Gold", "Silver", "Gold"],
        rating: 4.8,
        stock: 20,
        isNew: true,
        isFeatured: true
    },
    {
        id: 16,
        name: "Classic White Blouse",
        category: "Women",
        subCategory: "Shirt",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
        description: "Timeless white blouse with elegant buttons and tailored fit. Perfect for office wear and formal events.",
        price: 2499,
        originalPrice: 3499,
        discount: 29,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Cream", "Light Blue"],
        rating: 4.5,
        stock: 50,
        isNew: false,
        isFeatured: false
    },
    {
        id: 17,
        name: "Comfortable Fit Jeans",
        category: "Women",
        subCategory: "Jeans",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
        description: "Relaxed fit jeans with comfortable stretch fabric. Perfect for everyday casual wear with style.",
        price: 1999,
        originalPrice: 2799,
        discount: 29,
        sizes: ["26", "28", "30", "32"],
        colors: ["Blue", "Light Blue"],
        rating: 4.3,
        stock: 55,
        isNew: false,
        isFeatured: false
    },
    {
        id: 18,
        name: "Casual Flat Sandals",
        category: "Women",
        subCategory: "Shoes",
        image: "https://images.unsplash.com/photo-1576704904702-0e5b1549b9aa?w=600&h=600&fit=crop",
        description: "Comfortable flat sandals perfect for daily wear. Lightweight design with cushioned insole for all-day comfort.",
        price: 1799,
        originalPrice: 2499,
        discount: 28,
        sizes: ["5", "6", "7", "8", "9"],
        colors: ["Brown", "Black", "Tan"],
        rating: 4.4,
        stock: 60,
        isNew: false,
        isFeatured: false
    },
    {
        id: 19,
        name: "V-Neck Casual T-Shirt",
        category: "Women",
        subCategory: "T-Shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
        description: "Stylish V-neck t-shirt with flattering fit. Made from premium cotton blend for comfort and style.",
        price: 1099,
        originalPrice: 1599,
        discount: 31,
        sizes: ["XS", "S", "M", "L"],
        colors: ["White", "Grey", "Navy Blue"],
        rating: 4.3,
        stock: 75,
        isNew: true,
        isFeatured: false
    },
    {
        id: 20,
        name: "Elegant Diamond Watch",
        category: "Women",
        subCategory: "Watch",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
        description: "Luxurious diamond-studded watch with premium design. Perfect statement piece for special occasions.",
        price: 19999,
        originalPrice: 29999,
        discount: 33,
        sizes: ["Standard"],
        colors: ["Silver", "Gold", "Rose Gold"],
        rating: 4.9,
        stock: 10,
        isNew: true,
        isFeatured: true
    }
];

// Get products based on filters
function getFilteredProducts(filters = {}) {
    let filtered = [...productsData];

    // Filter by category
    if (filters.category && filters.category.length > 0) {
        filtered = filtered.filter(p => filters.category.includes(p.category));
    }

    // Filter by sub-category
    if (filters.subcategory && filters.subcategory.length > 0) {
        filtered = filtered.filter(p => filters.subcategory.includes(p.subCategory));
    }

    // Filter by price range
    if (filters.price && filters.price.length > 0) {
        filtered = filtered.filter(p => {
            return filters.price.some(range => {
                if (range === "0-1000") return p.price < 1000;
                if (range === "1000-3000") return p.price >= 1000 && p.price < 3000;
                if (range === "3000-5000") return p.price >= 3000 && p.price < 5000;
                if (range === "5000-10000") return p.price >= 5000 && p.price < 10000;
                if (range === "10000+") return p.price >= 10000;
                return true;
            });
        });
    }

    // Filter by size
    if (filters.size && filters.size.length > 0) {
        filtered = filtered.filter(p => {
            return p.sizes.some(size => filters.size.includes(size));
        });
    }

    // Filter by color
    if (filters.color && filters.color.length > 0) {
        filtered = filtered.filter(p => {
            return p.colors.some(color => filters.color.includes(color));
        });
    }

    // Search filter
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm) ||
            p.subCategory.toLowerCase().includes(searchTerm)
        );
    }

    return filtered;
}

// Sort products
function sortProducts(products, sortType) {
    const sorted = [...products];
    
    switch(sortType) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'popularity':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'newest':
            return sorted.sort((a, b) => {
                if (a.isNew && !b.isNew) return -1;
                if (!a.isNew && b.isNew) return 1;
                return 0;
            });
        default:
            return sorted;
    }
}

// Get product by ID
function getProductById(id) {
    return productsData.find(p => p.id === parseInt(id));
}

// Get featured products
function getFeaturedProducts() {
    return productsData.filter(p => p.isFeatured).slice(0, 8);
}

// Get new arrivals
function getNewArrivals() {
    return productsData.filter(p => p.isNew).slice(0, 8);
}

// Get best sellers (by rating)
function getBestSellers() {
    return [...productsData].sort((a, b) => b.rating - a.rating).slice(0, 8);
}

// Render product card HTML
function renderProductCard(product) {
    const discountBadge = product.discount ? `<div class="product-badge">${product.discount}% OFF</div>` : '';
    const ratingStars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    return `
        <div class="product-card" onclick="window.location.href='product-details.html?id=${product.id}'">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${discountBadge}
                <button class="wishlist-icon" onclick="event.stopPropagation(); toggleWishlist(${product.id})">♡</button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">${ratingStars}</div>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    ${product.discount ? `<span class="price-discount">${product.discount}% OFF</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id}, '${product.sizes[0]}', '${product.colors[0]}')">Add to Cart</button>
            </div>
        </div>
    `;
}

// Toggle wishlist (placeholder function)
function toggleWishlist(productId) {
    // Wishlist functionality can be implemented with localStorage
    alert(`Product ${productId} added to wishlist!`);
}

// ===================================
// PRODUCTS PAGE INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize products page
    if (window.location.pathname.includes('products.html')) {
        initProductsPage();
    }

    // Initialize product details page
    if (window.location.pathname.includes('product-details.html')) {
        initProductDetailsPage();
    }
});

// Initialize products page
function initProductsPage() {
    const productsGrid = document.getElementById('productsGrid');
    const sortSelect = document.getElementById('sortSelect');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const noProductsMsg = document.getElementById('noProducts');

    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');

    // Set initial filters from URL
    let currentFilters = {};
    if (categoryParam) {
        currentFilters.category = [categoryParam];
        // Check the category checkbox
        const categoryCheckbox = document.querySelector(`input[name="category"][value="${categoryParam}"]`);
        if (categoryCheckbox) categoryCheckbox.checked = true;
    }
    if (searchParam) {
        currentFilters.search = searchParam;
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = searchParam;
    }

    // Update page title
    if (categoryParam) {
        const titleEl = document.getElementById('productsTitle');
        if (titleEl) titleEl.textContent = `${categoryParam}'s Products`;
    }

    // Render products
    function renderProducts() {
        const filters = getCurrentFilters();
        let products = getFilteredProducts(filters);

        // Sort products
        const sortType = sortSelect ? sortSelect.value : 'default';
        products = sortProducts(products, sortType);

        // Render
        if (products.length === 0) {
            productsGrid.innerHTML = '';
            noProductsMsg.style.display = 'block';
        } else {
            noProductsMsg.style.display = 'none';
            productsGrid.innerHTML = products.map(p => renderProductCard(p)).join('');
            if (typeof refreshScrollAnimations === 'function') {
                refreshScrollAnimations(productsGrid);
            }
        }
    }

    // Get current filter values
    function getCurrentFilters() {
        const filters = {};

        // Category
        const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
        if (categoryCheckboxes.length > 0) {
            filters.category = Array.from(categoryCheckboxes).map(cb => cb.value);
        }

        // Sub-category
        const subcategoryCheckboxes = document.querySelectorAll('input[name="subcategory"]:checked');
        if (subcategoryCheckboxes.length > 0) {
            filters.subcategory = Array.from(subcategoryCheckboxes).map(cb => cb.value);
        }

        // Price
        const priceCheckboxes = document.querySelectorAll('input[name="price"]:checked');
        if (priceCheckboxes.length > 0) {
            filters.price = Array.from(priceCheckboxes).map(cb => cb.value);
        }

        // Size
        const sizeCheckboxes = document.querySelectorAll('input[name="size"]:checked');
        if (sizeCheckboxes.length > 0) {
            filters.size = Array.from(sizeCheckboxes).map(cb => cb.value);
        }

        // Color
        const colorCheckboxes = document.querySelectorAll('input[name="color"]:checked');
        if (colorCheckboxes.length > 0) {
            filters.color = Array.from(colorCheckboxes).map(cb => cb.value);
        }

        // Search
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput.value.trim()) {
            filters.search = searchInput.value.trim();
        }

        return filters;
    }

    // Add event listeners to all filter checkboxes
    const filterInputs = document.querySelectorAll('.filters-sidebar input[type="checkbox"]');
    filterInputs.forEach(input => {
        input.addEventListener('change', renderProducts);
    });

    // Sort select change
    if (sortSelect) {
        sortSelect.addEventListener('change', renderProducts);
    }

    // Clear filters button
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            filterInputs.forEach(input => input.checked = false);
            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = '';
            renderProducts();
        });
    }

    // Initial render
    renderProducts();
}

// ===================================
// PRODUCT DETAILS PAGE INITIALIZATION
// ===================================

function initProductDetailsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        document.getElementById('productDetailsContent').innerHTML = '<p>Product not found!</p>';
        return;
    }

    const product = getProductById(productId);
    if (!product) {
        document.getElementById('productDetailsContent').innerHTML = '<p>Product not found!</p>';
        return;
    }

    renderProductDetails(product);
    renderProductDescription(product);

    if (typeof refreshScrollAnimations === 'function') {
        refreshScrollAnimations(document);
    }
}

// Render product details
function renderProductDetails(product) {
    const contentDiv = document.getElementById('productDetailsContent');
    const ratingStars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    contentDiv.innerHTML = `
        <div class="product-details-content">
            <div class="product-gallery">
                <img src="${product.image}" alt="${product.name}" class="main-image" id="mainImage">
                <div class="thumbnail-images">
                    <img src="${product.image}" alt="Thumbnail 1" onclick="changeMainImage(this.src)" class="thumbnail active">
                    ${product.image ? `<img src="${product.image}" alt="Thumbnail 2" onclick="changeMainImage(this.src)" class="thumbnail">` : ''}
                    ${product.image ? `<img src="${product.image}" alt="Thumbnail 3" onclick="changeMainImage(this.src)" class="thumbnail">` : ''}
                    ${product.image ? `<img src="${product.image}" alt="Thumbnail 4" onclick="changeMainImage(this.src)" class="thumbnail">` : ''}
                </div>
            </div>
            <div class="product-info-details">
                <h1>${product.name}</h1>
                <div class="product-rating-large">
                    <span>${ratingStars}</span>
                    <span>(${product.rating})</span>
                </div>
                <div class="price-section">
                    <div class="price-current" style="font-size: 2rem; font-weight: bold;">₹${product.price.toLocaleString()}</div>
                    ${product.originalPrice ? `<span class="price-original" style="font-size: 1.2rem; margin-left: 1rem;">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    ${product.discount ? `<span class="price-discount" style="margin-left: 1rem; color: #ff6b6b; font-weight: bold;">${product.discount}% OFF</span>` : ''}
                </div>
                
                <div class="size-selector">
                    <h3>Size</h3>
                    <div class="size-options-detail" id="sizeOptions">
                        ${product.sizes.map(size => `
                            <div class="size-option ${size === product.sizes[0] ? 'selected' : ''}" 
                                 onclick="selectSize(this, '${size}')" 
                                 data-size="${size}">${size}</div>
                        `).join('')}
                    </div>
                </div>

                <div class="color-selector">
                    <h3>Color</h3>
                    <div class="color-options-detail" id="colorOptions">
                        ${product.colors.map((color, index) => {
                            const colorMap = {
                                'Black': '#000000',
                                'White': '#FFFFFF',
                                'Blue': '#0066CC',
                                'Navy Blue': '#001F3F',
                                'Red': '#FF0000',
                                'Green': '#00AA00',
                                'Grey': '#808080',
                                'Pink': '#FFC0CB',
                                'Brown': '#8B4513',
                                'Tan': '#D2B48C',
                                'Lavender': '#E6E6FA',
                                'Nude': '#E3C9A0',
                                'Silver': '#C0C0C0',
                                'Gold': '#FFD700',
                                'Rose Gold': '#E8B4B8'
                            };
                            const colorValue = colorMap[color] || '#CCCCCC';
                            return `
                                <div class="color-option ${index === 0 ? 'selected' : ''}" 
                                     style="background-color: ${colorValue};"
                                     onclick="selectColor(this, '${color}')"
                                     data-color="${color}"
                                     title="${color}"></div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="quantity-selector">
                    <h3>Quantity</h3>
                    <div class="quantity-controls">
                        <button onclick="changeQuantity(-1)">-</button>
                        <input type="number" id="productQuantity" value="1" min="1" max="${product.stock}">
                        <button onclick="changeQuantity(1)">+</button>
                    </div>
                    <span style="margin-left: 1rem; color: #666;">Stock: ${product.stock} available</span>
                </div>

                <button class="btn-primary" style="width: 100%; padding: 15px; font-size: 1.1rem;" 
                        onclick="addToCartFromDetails()">Add to Cart</button>

                <div class="delivery-info">
                    <h4>Delivery Information</h4>
                    <p>✓ Free delivery on orders above ₹999</p>
                    <p>✓ Standard delivery: 3-5 business days</p>
                    <p>✓ Express delivery: 1-2 business days (extra charges apply)</p>
                    <p>✓ Easy returns within 30 days of purchase</p>
                </div>
            </div>
        </div>
    `;
}

// Render product description
function renderProductDescription(product) {
    const descDiv = document.getElementById('productDescription');
    descDiv.innerHTML = `
        <h2>Product Description</h2>
        <p>${product.description}</p>
        <h3 style="margin-top: 1.5rem;">Product Details</h3>
        <ul>
            <li><strong>Category:</strong> ${product.category}</li>
            <li><strong>Type:</strong> ${product.subCategory}</li>
            <li><strong>Available Sizes:</strong> ${product.sizes.join(', ')}</li>
            <li><strong>Available Colors:</strong> ${product.colors.join(', ')}</li>
            <li><strong>Stock Available:</strong> ${product.stock} units</li>
            <li><strong>Rating:</strong> ${product.rating} / 5.0</li>
        </ul>
    `;
}

// Product details page helper functions
let selectedSize = null;
let selectedColor = null;

function selectSize(element, size) {
    document.querySelectorAll('.size-option').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    selectedSize = size;
}

function selectColor(element, color) {
    document.querySelectorAll('.color-option').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    selectedColor = color;
}

function changeQuantity(delta) {
    const quantityInput = document.getElementById('productQuantity');
    const currentValue = parseInt(quantityInput.value);
    const newValue = Math.max(1, Math.min(currentValue + delta, parseInt(quantityInput.max)));
    quantityInput.value = newValue;
}

function changeMainImage(src) {
    document.getElementById('mainImage').src = src;
    document.querySelectorAll('.thumbnail').forEach(img => img.classList.remove('active'));
    event.target.classList.add('active');
}

function addToCartFromDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const quantity = parseInt(document.getElementById('productQuantity').value);

    // Get selected size and color, or use defaults
    const size = selectedSize || document.querySelector('.size-option.selected')?.dataset.size;
    const color = selectedColor || document.querySelector('.color-option.selected')?.dataset.color;

    if (!size || !color) {
        alert('Please select size and color!');
        return;
    }

    addToCart(productId, size, color, quantity);
}
