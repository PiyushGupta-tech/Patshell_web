// ===================================
// CART PAGE FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    initCheckoutButton();
    updateCartSummary();
});

// Render cart items
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cart = getCart();

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <a href="products.html" class="btn-primary">Continue Shopping</a>
            </div>
        `;
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => {
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>Size: ${item.size}</p>
                    <p>Color: ${item.color}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, '${item.size}', '${item.color}', ${item.quantity - 1}); renderCart();">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, '${item.size}', '${item.color}', ${item.quantity + 1}); renderCart();">+</button>
                        <button class="remove-item" onclick="removeFromCartInCartPage(${item.id}, '${item.size}', '${item.color}')">Remove</button>
                    </div>
                </div>
                <div class="cart-item-price">
                    <div class="price">₹${(item.price * item.quantity).toLocaleString()}</div>
                    <p style="color: #666; font-size: 0.9rem;">₹${item.price.toLocaleString()} each</p>
                </div>
            </div>
        `;
    }).join('');

    if (typeof refreshScrollAnimations === 'function') {
        refreshScrollAnimations(cartItemsContainer);
    }

    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const cart = getCart();
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? 100 : 0;
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('shipping').textContent = `₹${shipping.toLocaleString()}`;
    document.getElementById('tax').textContent = `₹${tax.toLocaleString()}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString()}`;

    // Enable/disable checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// Initialize checkout button
function initCheckoutButton() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = getCart();
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
}

// Remove from cart (for cart page)
function removeFromCartInCartPage(productId, size, color) {
    const cart = getCart();
    const filteredCart = cart.filter(item => 
        !(item.id === productId && item.size === size && item.color === color)
    );
    saveCart(filteredCart);
    updateCartCount();
    renderCart();
    showNotification('Product removed from cart!');
}

// ===================================
// CHECKOUT PAGE FUNCTIONALITY
// ===================================

// Initialize checkout page
if (window.location.pathname.includes('checkout.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        renderCheckoutOrderSummary();
        initCheckoutForm();
    });
}

// Render order summary on checkout page
function renderCheckoutOrderSummary() {
    const summaryContainer = document.getElementById('checkoutOrderSummary');
    const cart = getCart();
    const subtotal = getCartTotal();
    const shipping = 100;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    if (cart.length === 0) {
        summaryContainer.innerHTML = '<p>Your cart is empty. <a href="products.html">Continue Shopping</a></p>';
        return;
    }

    summaryContainer.innerHTML = `
        <div class="checkout-items">
            ${cart.map(item => `
                <div style="display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid #e0e0e0;">
                    <div>
                        <strong>${item.name}</strong>
                        <p style="color: #666; font-size: 0.9rem;">Size: ${item.size}, Color: ${item.color}</p>
                        <p style="color: #666; font-size: 0.9rem;">Qty: ${item.quantity}</p>
                    </div>
                    <div style="font-weight: bold;">₹${(item.price * item.quantity).toLocaleString()}</div>
                </div>
            `).join('')}
        </div>
        <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #333;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <span>Subtotal:</span>
                <span>₹${subtotal.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <span>Shipping:</span>
                <span>₹${shipping.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <span>Tax (GST):</span>
                <span>₹${tax.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 1.3rem; font-weight: bold; padding-top: 1rem; border-top: 1px solid #e0e0e0;">
                <span>Total:</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
        </div>
    `;
}

// Initialize checkout form
function initCheckoutForm() {
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate form
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const city = document.getElementById('city').value;
            const state = document.getElementById('state').value;
            const pincode = document.getElementById('pincode').value;

            if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
                alert('Please fill in all required fields!');
                return;
            }

            // Generate order ID
            const orderId = 'ORD' + Date.now();

            // Create order object
            const order = {
                orderId: orderId,
                fullName: fullName,
                email: email,
                phone: phone,
                address: address,
                city: city,
                state: state,
                pincode: pincode,
                paymentMethod: document.querySelector('input[name="payment"]:checked').value,
                items: getCart(),
                subtotal: getCartTotal(),
                shipping: 100,
                tax: Math.round(getCartTotal() * 0.18),
                total: getCartTotal() + 100 + Math.round(getCartTotal() * 0.18),
                date: new Date().toISOString(),
                status: 'confirmed'
            };

            // Save order to localStorage
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            orders.push(order);
            localStorage.setItem('orders', JSON.stringify(orders));

            // Clear cart
            saveCart([]);
            updateCartCount();

            // Hide form and show confirmation
            checkoutForm.style.display = 'none';
            document.querySelector('.order-summary-section').style.display = 'none';
            document.getElementById('orderConfirmation').style.display = 'block';
            document.getElementById('orderId').textContent = orderId;
        });
    }
}
