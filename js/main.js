// ===================================
// MAIN JAVASCRIPT - SHARED FUNCTIONALITY
// ===================================

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initMobileMenu();
    initSearch();
    initHeaderScroll();
    initScrollAnimations();
    initHomePage();
    initAuthentication();
    initContactForm();
});

// ===================================
// CART MANAGEMENT
// ===================================

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add to cart
function addToCart(productId, size = null, color = null, quantity = 1) {
    const product = getProductById(productId);
    if (!product) {
        alert('Product not found!');
        return;
    }

    const cart = getCart();
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && 
        item.size === size && 
        item.color === color
    );

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            image: product.image,
            price: product.price,
            size: size || product.sizes[0],
            color: color || product.colors[0],
            quantity: quantity
        });
    }

    saveCart(cart);
    updateCartCount(true);
    showNotification('Product added to cart!');
}

// Remove from cart
function removeFromCart(productId, size, color) {
    const cart = getCart();
    const filteredCart = cart.filter(item => 
        !(item.id === productId && item.size === size && item.color === color)
    );
    saveCart(filteredCart);
    updateCartCount();
    
    // Reload cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        location.reload();
    } else {
        showNotification('Product removed from cart!');
    }
}

// Update cart quantity
function updateCartQuantity(productId, size, color, newQuantity) {
    const cart = getCart();
    const item = cart.find(item => 
        item.id === productId && item.size === size && item.color === color
    );
    
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId, size, color);
            // If on cart page, re-render
            if (window.location.pathname.includes('cart.html') && typeof renderCart === 'function') {
                renderCart();
            }
        } else {
            item.quantity = newQuantity;
            saveCart(cart);
            updateCartCount();
            
            // If on cart page, re-render instead of reload
            if (window.location.pathname.includes('cart.html') && typeof renderCart === 'function') {
                renderCart();
            }
        }
    }
}

// Get cart total
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart count in header
function updateCartCount(animate) {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        if (!el) return;
        const prev = parseInt(el.textContent, 10) || 0;
        el.textContent = count;
        if (animate && count > prev) {
            el.classList.remove('bump');
            void el.offsetWidth;
            el.classList.add('bump');
        }
    });
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4ecdc4;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===================================
// MOBILE MENU
// ===================================

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
}

// ===================================
// SEARCH FUNCTIONALITY
// ===================================

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput && searchBtn) {
        const performSearch = () => {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }
        };

        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// ===================================
// HOME PAGE INITIALIZATION
// ===================================

function initHomePage() {
    // Load featured products
    const featuredGrid = document.getElementById('featuredProducts');
    if (featuredGrid) {
        const featured = getFeaturedProducts();
        featuredGrid.innerHTML = featured.map(p => renderProductCard(p)).join('');
        refreshScrollAnimations(featuredGrid);
    }

    // Load new arrivals
    const newArrivalsGrid = document.getElementById('newArrivals');
    if (newArrivalsGrid) {
        const newArrivals = getNewArrivals();
        newArrivalsGrid.innerHTML = newArrivals.map(p => renderProductCard(p)).join('');
        refreshScrollAnimations(newArrivalsGrid);
    }

    // Load best sellers
    const bestSellersGrid = document.getElementById('bestSellers');
    if (bestSellersGrid) {
        const bestSellers = getBestSellers();
        bestSellersGrid.innerHTML = bestSellers.map(p => renderProductCard(p)).join('');
        refreshScrollAnimations(bestSellersGrid);
    }
}

// ===================================
// SCROLL ANIMATIONS & HEADER
// ===================================

let scrollRevealObserver = null;

const SCROLL_REVEAL_SELECTORS = [
    '.section-title',
    '.category-card',
    '.product-card',
    '.contact-item',
    '.cart-item',
    '.auth-container',
    '.footer-section',
    '.filters-sidebar',
    '.checkout-form-section',
    '.order-summary-section',
    '.cart-summary',
    '.contact-form-section',
    '.about-section',
    '.product-details-content',
    '.product-description'
].join(',');

function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    const onScroll = () => {
        header.classList.toggle('header-scrolled', window.scrollY > 12);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

function initScrollAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                scrollRevealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px'
    });

    refreshScrollAnimations(document);
}

function refreshScrollAnimations(root) {
    if (!scrollRevealObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const container = root || document;
    if (!container.querySelectorAll) return;

    container.querySelectorAll(SCROLL_REVEAL_SELECTORS).forEach((el) => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
        }
        scrollRevealObserver.observe(el);
    });
}

// ===================================
// AUTHENTICATION
// ===================================

function initAuthentication() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const errorDiv = document.getElementById('loginError');

            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Save current user session
                localStorage.setItem('currentUser', JSON.stringify(user));
                showNotification('Login successful!');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                errorDiv.textContent = 'Invalid email or password!';
                errorDiv.style.display = 'block';
            }
        });
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const phone = document.getElementById('registerPhone').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const errorDiv = document.getElementById('registerError');

            // Validation
            if (password !== confirmPassword) {
                errorDiv.textContent = 'Passwords do not match!';
                errorDiv.style.display = 'block';
                return;
            }

            if (password.length < 6) {
                errorDiv.textContent = 'Password must be at least 6 characters!';
                errorDiv.style.display = 'block';
                return;
            }

            // Get existing users
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Check if user already exists
            if (users.find(u => u.email === email)) {
                errorDiv.textContent = 'Email already registered!';
                errorDiv.style.display = 'block';
                return;
            }

            // Add new user
            const newUser = { name, email, phone, password };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            // Auto login
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            showNotification('Registration successful!');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        });
    }

    // Update login button text if logged in
    const currentUser = localStorage.getItem('currentUser');
    const loginBtn = document.querySelector('.login-btn');
    if (currentUser && loginBtn) {
        const user = JSON.parse(currentUser);
        loginBtn.textContent = user.name.split(' ')[0];
        loginBtn.href = '#';
        loginBtn.onclick = (e) => {
            e.preventDefault();
            if (confirm('Do you want to logout?')) {
                localStorage.removeItem('currentUser');
                window.location.reload();
            }
        };
    }
}

// ===================================
// CONTACT FORM
// ===================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successDiv = document.getElementById('contactSuccess');
            
            // Store contact message (or send to server in real app)
            const message = {
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                phone: document.getElementById('contactPhone').value,
                subject: document.getElementById('contactSubject').value,
                message: document.getElementById('contactMessage').value,
                date: new Date().toISOString()
            };

            // Save to localStorage (in real app, send to server)
            const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            messages.push(message);
            localStorage.setItem('contactMessages', JSON.stringify(messages));

            // Show success message
            successDiv.style.display = 'block';
            contactForm.reset();

            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 5000);
        });
    }
}
