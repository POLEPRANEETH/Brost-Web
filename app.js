// Brost E-commerce Application

// Cart State Management
let cart = JSON.parse(localStorage.getItem('brostCart')) || [];
let deliveryLocation = JSON.parse(localStorage.getItem('brostDeliveryLocation')) || null;

// Product Catalog with Real Images
const products = [
    // Fresh Chicken Products
    {
        id: 1,
        name: "Skinless Chicken",
        description: "Fresh skinless chicken",
        price: 289,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=300&fit=crop",
        category: "chicken",
        badge: "Popular"
    },
    {
        id: 2,
        name: "Dressed Chicken",
        description: "Whole dressed chicken",
        price: 259,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=400&h=300&fit=crop",
        category: "chicken",
        badge: "Bestseller"
    },
    {
        id: 3,
        name: "Roasted Chicken",
        description: "Ready to cook roasted chicken",
        price: 349,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop",
        category: "chicken"
    },
    {
        id: 4,
        name: "Chicken Breast",
        description: "Boneless chicken breast",
        price: 319,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop",
        category: "chicken",
        badge: "Premium"
    },
    {
        id: 5,
        name: "Chicken Leg Side",
        description: "Fresh chicken leg pieces",
        price: 279,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop",
        category: "chicken"
    },
    {
        id: 6,
        name: "Legs and Breast",
        description: "Combo of legs and breast",
        price: 299,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1588347818036-78e8201a5327?w=400&h=300&fit=crop",
        category: "chicken",
        badge: "Combo"
    },
    {
        id: 7,
        name: "Chicken Lollipops",
        description: "Tender chicken lollipops",
        price: 329,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop",
        category: "chicken",
        badge: "New"
    },
    {
        id: 8,
        name: "Liver & Gizzard",
        description: "Fresh liver and gizzard",
        price: 159,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
        category: "chicken"
    },
    {
        id: 9,
        name: "Chicken Drumsticks",
        description: "Fresh chicken drumsticks",
        price: 269,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop",
        category: "chicken"
    },
    // Eggs Products
    {
        id: 10,
        name: "Eggs (12 Pack)",
        description: "Fresh farm eggs - 12 pack",
        price: 72,
        unit: "12 pieces",
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Fresh"
    },
    {
        id: 11,
        name: "Eggs (30 Pack)",
        description: "Fresh farm eggs - 30 pack",
        price: 180,
        unit: "30 pieces",
        image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Value Pack"
    },
    {
        id: 12,
        name: "Omega Eggs (12 Pack)",
        description: "Omega-3 enriched eggs",
        price: 96,
        unit: "12 pieces",
        image: "https://images.unsplash.com/photo-1568584711271-5fc4a2b55328?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Premium"
    },
    {
        id: 13,
        name: "Brown Eggs (30 Pack)",
        description: "Organic brown eggs - 30 pack",
        price: 210,
        unit: "30 pieces",
        image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Organic"
    },
    {
        id: 14,
        name: "Brown Eggs (12 Pack)",
        description: "Organic brown eggs - 12 pack",
        price: 84,
        unit: "12 pieces",
        image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Organic"
    },
    {
        id: 15,
        name: "Double Eggs (12 Pack)",
        description: "Large double yolk eggs",
        price: 108,
        unit: "12 pieces",
        image: "https://images.unsplash.com/photo-1587486937691-bcf8f5c76d65?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Premium"
    },
    {
        id: 16,
        name: "Quail Eggs (12 Pack)",
        description: "Fresh quail eggs - 12 pack",
        price: 48,
        unit: "12 pieces",
        image: "https://images.unsplash.com/photo-1599873494097-dcb99c3d752b?w=400&h=300&fit=crop",
        category: "eggs"
    },
    {
        id: 17,
        name: "Quail Eggs (30 Pack)",
        description: "Fresh quail eggs - 30 pack",
        price: 120,
        unit: "30 pieces",
        image: "https://images.unsplash.com/photo-1599873494097-dcb99c3d752b?w=400&h=300&fit=crop",
        category: "eggs",
        badge: "Value Pack"
    },
    // Country Chicken Products
    {
        id: 18,
        name: "Country Chicken Roasted",
        description: "Free-range country chicken roasted",
        price: 600,
        unit: "1kg",
        image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=400&h=300&fit=crop",
        category: "country",
        badge: "Premium"
    }
];

// Store Locations with Coordinates (Hyderabad)
const stores = [
    { id: 1, name: "Nallakunta", address: "Nallakunta, Hyderabad", phone: "9168368240", lat: 17.4065, lng: 78.5023 },
    { id: 2, name: "Ramnagar-1", address: "Ramnagar, Hyderabad", phone: "9168368240", lat: 17.4290, lng: 78.4820 },
    { id: 3, name: "Gandhi Nagar", address: "Gandhi Nagar, Hyderabad", phone: "9168368240", lat: 17.4050, lng: 78.4772 },
    { id: 4, name: "Kavadiguda", address: "Kavadiguda, Hyderabad", phone: "9168368240", lat: 17.4356, lng: 78.4963 },
    { id: 5, name: "Kachiguda", address: "Kachiguda, Hyderabad", phone: "9168368240", lat: 17.3988, lng: 78.4953 },
    { id: 6, name: "Ashok Nagar", address: "Ashok Nagar, Hyderabad", phone: "9168368240", lat: 17.4257, lng: 78.5178 },
    { id: 7, name: "Tarnaka", address: "Tarnaka, Hyderabad", phone: "9168368240", lat: 17.4294, lng: 78.5428 },
    { id: 8, name: "Warasiguda", address: "Warasiguda, Hyderabad", phone: "9168368240", lat: 17.4406, lng: 78.5208 }
];

// User's Current Location
let userLocation = null;
let nearestStore = null;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
    loadProducts();
    setupEventListeners();
    detectUserLocation(); // Auto-detect location on page load
});

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c; // Distance in km
    return distance;
}

// Find Nearest Store
function findNearestStore(userLat, userLng) {
    let nearest = stores[0];
    let minDistance = calculateDistance(userLat, userLng, stores[0].lat, stores[0].lng);

    stores.forEach(store => {
        const distance = calculateDistance(userLat, userLng, store.lat, store.lng);
        if (distance < minDistance) {
            minDistance = distance;
            nearest = store;
        }
    });

    nearest.distance = minDistance.toFixed(1);
    return nearest;
}

// Update Nearest Store Display in Nav
function updateNearestStoreDisplay() {
    const storeNameElement = document.getElementById('nearestStoreName');
    if (storeNameElement && nearestStore) {
        storeNameElement.textContent = `${nearestStore.name} Store`;
    }
}

// Detect User Location
function detectUserLocation() {
    if (!navigator.geolocation) {
        console.log('Geolocation is not supported by your browser');
        const storeNameElement = document.getElementById('nearestStoreName');
        if (storeNameElement) {
            storeNameElement.textContent = 'Location unavailable';
        }
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            
            nearestStore = findNearestStore(userLocation.lat, userLocation.lng);
            deliveryLocation = nearestStore;
            localStorage.setItem('brostDeliveryLocation', JSON.stringify(nearestStore));
            
            updateNearestStoreDisplay();
            showNotification(`📍 Nearest store: ${nearestStore.name} (${nearestStore.distance} km away)`);
            console.log('Nearest store detected:', nearestStore);
        },
        (error) => {
            console.log('Unable to retrieve your location', error);
            const storeNameElement = document.getElementById('nearestStoreName');
            if (storeNameElement) {
                storeNameElement.textContent = 'Enable location';
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
    );
}

// Manual Location Detection (triggered by button)
function detectLocation() {
    if (!navigator.geolocation) {
        showNotification('⚠️ Geolocation is not supported by your browser');
        return;
    }

    showNotification('📍 Detecting your location...');

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            
            nearestStore = findNearestStore(userLocation.lat, userLocation.lng);
            deliveryLocation = nearestStore;
            localStorage.setItem('brostDeliveryLocation', JSON.stringify(nearestStore));
            
            updateNearestStoreDisplay();
            
            // Update the dropdown in checkout if open
            const storeSelect = document.getElementById('deliveryStore');
            if (storeSelect) {
                storeSelect.value = nearestStore.id;
                showNotification(`✅ Nearest store selected: ${nearestStore.name} (${nearestStore.distance} km away)`);
            } else {
                showNotification(`📍 Nearest store: ${nearestStore.name} (${nearestStore.distance} km away)`);
            }
        },
        (error) => {
            let errorMsg = 'Unable to detect location';
            if (error.code === 1) {
                errorMsg = 'Location permission denied. Please enable location access.';
            } else if (error.code === 2) {
                errorMsg = 'Location unavailable. Please try again.';
            } else if (error.code === 3) {
                errorMsg = 'Location request timeout. Please try again.';
            }
            showNotification('⚠️ ' + errorMsg);
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Load Products Dynamically
function loadProducts() {
    const productsGrid = document.querySelector('.products-grid-modern');
    if (!productsGrid) return;

    productsGrid.innerHTML = products.map(product => `
        <div class="product-card-modern" data-product-id="${product.id}">
            <div class="product-image-modern">
                ${product.badge ? `<span class="product-badge-tag ${product.badge === 'New' ? 'new' : ''}">${product.badge}</span>` : ''}
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/E31837/ffffff?text=Brost+Chicken'">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price-main">₹${product.price}</span>
                        <span class="price-unit">/${product.unit}</span>
                    </div>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add +</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 0.5; // Increment by 0.5 kg
    } else {
        cart.push({
            ...product,
            quantity: 0.5
        });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    if (document.getElementById('cartModal').classList.contains('active')) {
        loadCartModal();
    }
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
        if (document.getElementById('cartModal').classList.contains('active')) {
            loadCartModal();
        }
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('brostCart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems.toFixed(1);
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart button click
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', openCartModal);
    }

    // Order Now buttons
    const orderBtns = document.querySelectorAll('.btn-primary, .cta-button');
    orderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (cart.length > 0) {
                openCheckout();
            } else {
                showNotification('Please add items to cart first!');
                document.querySelector('.products-modern')?.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Open Cart Modal
function openCartModal() {
    let modal = document.getElementById('cartModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'cartModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
    }

    loadCartModal();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Load Cart Modal Content
function loadCartModal() {
    const modal = document.getElementById('cartModal');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal >= 299 ? 0 : 40;
    const total = subtotal + deliveryFee;

    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Your Cart</h2>
                <button class="modal-close" onclick="closeCartModal()">×</button>
            </div>
            <div class="modal-body">
                ${cart.length === 0 ? `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <h3>Your cart is empty</h3>
                        <p>Add some delicious chicken to get started!</p>
                        <button class="btn-primary" onclick="closeCartModal()">Start Shopping</button>
                    </div>
                ` : `
                    <div class="cart-items">
                        ${cart.map(item => `
                            <div class="cart-item">
                                <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/60x60/E31837/ffffff?text=B'">
                                <div class="cart-item-details">
                                    <h4>${item.name}</h4>
                                    <p class="cart-item-price">₹${item.price}/${item.unit}</p>
                                </div>
                                <div class="cart-item-controls">
                                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -0.5)">-</button>
                                    <span class="qty-display">${item.quantity.toFixed(1)} kg</span>
                                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 0.5)">+</button>
                                </div>
                                <div class="cart-item-total">₹${(item.price * item.quantity).toFixed(2)}</div>
                                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
                            </div>
                        `).join('')}
                    </div>
                    <div class="cart-summary">
                        <div class="summary-row">
                            <span>Subtotal</span>
                            <span>₹${subtotal.toFixed(2)}</span>
                        </div>
                        <div class="summary-row">
                            <span>Delivery Fee</span>
                            <span>${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}</span>
                        </div>
                        ${deliveryFee > 0 ? `<p class="free-delivery-msg">Add ₹${(299 - subtotal).toFixed(2)} more for free delivery!</p>` : ''}
                        <div class="summary-row total">
                            <span>Total</span>
                            <span>₹${total.toFixed(2)}</span>
                        </div>
                        <button class="btn-checkout" onclick="openCheckout()">Proceed to Checkout</button>
                    </div>
                `}
            </div>
        </div>
    `;
}

// Close Cart Modal
function closeCartModal() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Open Checkout
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    closeCartModal();
    
    let checkoutModal = document.getElementById('checkoutModal');
    
    if (!checkoutModal) {
        checkoutModal = document.createElement('div');
        checkoutModal.id = 'checkoutModal';
        checkoutModal.className = 'modal';
        document.body.appendChild(checkoutModal);
    }

    loadCheckoutModal();
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Load Checkout Modal
function loadCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal >= 299 ? 0 : 40;
    const total = subtotal + deliveryFee;

    modal.innerHTML = `
        <div class="modal-content checkout-content">
            <div class="modal-header">
                <h2>Checkout</h2>
                <button class="modal-close" onclick="closeCheckoutModal()">×</button>
            </div>
            <div class="modal-body checkout-body">
                <div class="checkout-section">
                    <div class="location-header">
                        <h3>📍 Delivery Location</h3>
                        <button class="detect-location-btn" onclick="detectLocation()">
                            <span class="location-icon">📍</span>
                            Detect My Location
                        </button>
                    </div>
                    ${nearestStore ? `
                        <div class="nearest-store-badge">
                            ⭐ Nearest Store: <strong>${nearestStore.name}</strong> (${nearestStore.distance} km away)
                        </div>
                    ` : ''}
                    <select id="deliveryStore" class="form-select" onchange="selectStore(this.value)">
                        <option value="">Select a store near you</option>
                        ${stores.map(store => `
                            <option value="${store.id}" ${(deliveryLocation?.id === store.id || nearestStore?.id === store.id) ? 'selected' : ''}>
                                ${store.name} - ${store.address}${nearestStore?.id === store.id ? ' ⭐ (Nearest)' : ''}
                            </option>
                        `).join('')}
                    </select>
                    <input type="text" id="deliveryAddress" class="form-input" placeholder="Enter your complete delivery address" value="${deliveryLocation?.address || ''}">
                    <input type="tel" id="deliveryPhone" class="form-input" placeholder="Contact Number" value="${deliveryLocation?.phone || ''}">
                </div>

                <div class="checkout-section">
                    <h3>🕐 Delivery Time</h3>
                    <select id="deliveryTime" class="form-select">
                        <option value="30min">Within 30 minutes</option>
                        <option value="1hour">Within 1 hour</option>
                        <option value="2hours">Within 2 hours</option>
                        <option value="schedule">Schedule for later</option>
                    </select>
                </div>

                <div class="checkout-section">
                    <h3>💳 Payment Method</h3>
                    <div class="payment-options">
                        <label class="payment-option">
                            <input type="radio" name="payment" value="cod" checked>
                            <div class="payment-card">
                                <span class="payment-icon">💵</span>
                                <div>
                                    <strong>Cash on Delivery</strong>
                                    <p>Pay when you receive</p>
                                </div>
                            </div>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="upi">
                            <div class="payment-card">
                                <span class="payment-icon">📱</span>
                                <div>
                                    <strong>UPI Payment</strong>
                                    <p>Google Pay, PhonePe, Paytm</p>
                                </div>
                            </div>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="card">
                            <div class="payment-card">
                                <span class="payment-icon">💳</span>
                                <div>
                                    <strong>Credit/Debit Card</strong>
                                    <p>Visa, Mastercard, Rupay</p>
                                </div>
                            </div>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="netbanking">
                            <div class="payment-card">
                                <span class="payment-icon">🏦</span>
                                <div>
                                    <strong>Net Banking</strong>
                                    <p>All major banks</p>
                                </div>
                            </div>
                        </label>
                    </div>
                </div>

                <div class="checkout-section">
                    <h3>📦 Order Summary</h3>
                    <div class="order-items">
                        ${cart.map(item => `
                            <div class="order-item">
                                <span>${item.name} (${item.quantity.toFixed(1)} kg)</span>
                                <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-total-section">
                        <div class="order-row">
                            <span>Subtotal</span>
                            <span>₹${subtotal.toFixed(2)}</span>
                        </div>
                        <div class="order-row">
                            <span>Delivery Fee</span>
                            <span>${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}</span>
                        </div>
                        <div class="order-row total">
                            <strong>Total Amount</strong>
                            <strong>₹${total.toFixed(2)}</strong>
                        </div>
                    </div>
                </div>

                <button class="btn-place-order" onclick="placeOrder()">Place Order - ₹${total.toFixed(2)}</button>
            </div>
        </div>
    `;
}

// Select Store
function selectStore(storeId) {
    if (!storeId) return;
    const store = stores.find(s => s.id === parseInt(storeId));
    if (store) {
        deliveryLocation = store;
        localStorage.setItem('brostDeliveryLocation', JSON.stringify(store));
    }
}

// Close Checkout Modal
function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Place Order
function placeOrder() {
    const storeSelect = document.getElementById('deliveryStore');
    const address = document.getElementById('deliveryAddress').value;
    const phone = document.getElementById('deliveryPhone').value;
    const deliveryTime = document.getElementById('deliveryTime').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    // Validation
    if (!storeSelect.value) {
        showNotification('Please select a delivery store');
        return;
    }
    if (!address) {
        showNotification('Please enter your delivery address');
        return;
    }
    if (!phone) {
        showNotification('Please enter your contact number');
        return;
    }

    // Create order
    const order = {
        id: 'BROST' + Date.now(),
        items: cart,
        store: stores.find(s => s.id === parseInt(storeSelect.value)),
        deliveryAddress: address,
        phone: phone,
        deliveryTime: deliveryTime,
        paymentMethod: paymentMethod,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        deliveryFee: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) >= 299 ? 0 : 40,
        timestamp: new Date().toISOString()
    };

    order.total = order.subtotal + order.deliveryFee;

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('brostOrders')) || [];
    orders.push(order);
    localStorage.setItem('brostOrders', JSON.stringify(orders));

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();

    // Close checkout and show confirmation
    closeCheckoutModal();
    showOrderConfirmation(order);
}

// Show Order Confirmation
function showOrderConfirmation(order) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content confirmation-content">
            <div class="confirmation-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p class="order-id">Order ID: ${order.id}</p>
            <div class="order-details">
                <p><strong>Delivery Location:</strong> ${order.store.name}</p>
                <p><strong>Delivery Address:</strong> ${order.deliveryAddress}</p>
                <p><strong>Contact:</strong> ${order.phone}</p>
                <p><strong>Total Amount:</strong> ₹${order.total.toFixed(2)}</p>
                <p><strong>Payment:</strong> ${order.paymentMethod.toUpperCase()}</p>
            </div>
            <p class="delivery-msg">🚚 Your order will be delivered within the selected time slot</p>
            <button class="btn-primary" onclick="closeConfirmation()">Continue Shopping</button>
        </div>
    `;
    document.body.appendChild(modal);
}

// Close Confirmation
function closeConfirmation() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    });
    document.body.style.overflow = '';
}

// ===== USER PROFILE SYSTEM =====
let currentUser = JSON.parse(localStorage.getItem('brostUser')) || null;

// Initialize Profile on load
function initializeProfile() {
    if (currentUser) {
        document.getElementById('profileName').textContent = currentUser.name.split(' ')[0];
        document.getElementById('profileAvatar').textContent = currentUser.avatar || currentUser.name.charAt(0).toUpperCase();
    }
}

// Open Profile Modal
function openProfileModal() {
    let modal = document.getElementById('profileModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'profileModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
    }

    if (currentUser) {
        loadProfileView();
    } else {
        loadSignInView();
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Load Sign In View
function loadSignInView() {
    const modal = document.getElementById('profileModal');
    modal.innerHTML = `
        <div class="modal-content profile-modal-content">
            <div class="modal-header">
                <h2>Sign In to Brost</h2>
                <button class="modal-close" onclick="closeProfileModal()">×</button>
            </div>
            <div class="modal-body">
                <form class="auth-form" onsubmit="handleSignIn(event)">
                    <input type="tel" id="signInPhone" placeholder="Enter Mobile Number" class="form-input" required pattern="[0-9]{10}">
                    <input type="password" id="signInPassword" placeholder="Enter Password" class="form-input" required>
                    <button type="submit" class="btn-primary full-width">Sign In</button>
                </form>
                <p class="auth-switch">Don't have an account? <a href="#" onclick="loadSignUpView()">Sign Up</a></p>
            </div>
        </div>
    `;
}

// Load Sign Up View
function loadSignUpView() {
    const modal = document.getElementById('profileModal');
    modal.innerHTML = `
        <div class="modal-content profile-modal-content">
            <div class="modal-header">
                <h2>Create Account</h2>
                <button class="modal-close" onclick="closeProfileModal()">×</button>
            </div>
            <div class="modal-body">
                <form class="auth-form" onsubmit="handleSignUp(event)">
                    <input type="text" id="signUpName" placeholder="Full Name" class="form-input" required>
                    <input type="email" id="signUpEmail" placeholder="Email Address" class="form-input" required>
                    <input type="tel" id="signUpPhone" placeholder="Mobile Number" class="form-input" required pattern="[0-9]{10}">
                    <input type="text" id="signUpAddress" placeholder="Delivery Address" class="form-input" required>
                    <input type="password" id="signUpPassword" placeholder="Create Password" class="form-input" required minlength="6">
                    <button type="submit" class="btn-primary full-width">Create Account</button>
                </form>
                <p class="auth-switch">Already have an account? <a href="#" onclick="loadSignInView()">Sign In</a></p>
            </div>
        </div>
    `;
}

// Load Profile View
function loadProfileView() {
    const modal = document.getElementById('profileModal');
    modal.innerHTML = `
        <div class="modal-content profile-modal-content">
            <div class="modal-header">
                <h2>My Profile</h2>
                <button class="modal-close" onclick="closeProfileModal()">×</button>
            </div>
            <div class="modal-body">
                <div class="profile-view">
                    <div class="profile-avatar-large">${currentUser.avatar || currentUser.name.charAt(0).toUpperCase()}</div>
                    <h3>${currentUser.name}</h3>
                    <div class="profile-details">
                        <div class="profile-detail-item">
                            <span class="detail-icon">📧</span>
                            <div>
                                <strong>Email</strong>
                                <p>${currentUser.email}</p>
                            </div>
                        </div>
                        <div class="profile-detail-item">
                            <span class="detail-icon">📞</span>
                            <div>
                                <strong>Phone</strong>
                                <p>${currentUser.phone}</p>
                            </div>
                        </div>
                        <div class="profile-detail-item">
                            <span class="detail-icon">📍</span>
                            <div>
                                <strong>Address</strong>
                                <p>${currentUser.address}</p>
                            </div>
                        </div>
                    </div>
                    <button class="btn-secondary full-width" onclick="loadEditProfileView()">Edit Profile</button>
                    <button class="btn-signout full-width" onclick="handleSignOut()">Sign Out</button>
                </div>
            </div>
        </div>
    `;
}

// Load Edit Profile View
function loadEditProfileView() {
    const modal = document.getElementById('profileModal');
    modal.innerHTML = `
        <div class="modal-content profile-modal-content">
            <div class="modal-header">
                <h2>Edit Profile</h2>
                <button class="modal-close" onclick="closeProfileModal()">×</button>
            </div>
            <div class="modal-body">
                <form class="auth-form" onsubmit="handleUpdateProfile(event)">
                    <input type="text" id="editName" placeholder="Full Name" class="form-input" value="${currentUser.name}" required>
                    <input type="email" id="editEmail" placeholder="Email" class="form-input" value="${currentUser.email}" required>
                    <input type="tel" id="editPhone" placeholder="Phone" class="form-input" value="${currentUser.phone}" required>
                    <input type="text" id="editAddress" placeholder="Address" class="form-input" value="${currentUser.address}" required>
                    <button type="submit" class="btn-primary full-width">Save Changes</button>
                    <button type="button" class="btn-secondary full-width" onclick="loadProfileView()">Cancel</button>
                </form>
            </div>
        </div>
    `;
}

// Handle Sign In
function handleSignIn(event) {
    event.preventDefault();
    const phone = document.getElementById('signInPhone').value;
    const password = document.getElementById('signInPassword').value;
    
    // Check if user exists
    const users = JSON.parse(localStorage.getItem('brostUsers')) || {};
    if (users[phone] && users[phone].password === password) {
        currentUser = users[phone];
        localStorage.setItem('brostUser', JSON.stringify(currentUser));
        initializeProfile();
        showNotification('✅ Welcome back, ' + currentUser.name + '!');
        closeProfileModal();
    } else {
        showNotification('❌ Invalid phone number or password');
    }
}

// Handle Sign Up
function handleSignUp(event) {
    event.preventDefault();
    const name = document.getElementById('signUpName').value;
    const email = document.getElementById('signUpEmail').value;
    const phone = document.getElementById('signUpPhone').value;
    const address = document.getElementById('signUpAddress').value;
    const password = document.getElementById('signUpPassword').value;
    
    const users = JSON.parse(localStorage.getItem('brostUsers')) || {};
    
    if (users[phone]) {
        showNotification('❌ Phone number already registered');
        return;
    }
    
    const newUser = { name, email, phone, address, password, avatar: name.charAt(0).toUpperCase() };
    users[phone] = newUser;
    localStorage.setItem('brostUsers', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('brostUser', JSON.stringify(currentUser));
    initializeProfile();
    showNotification('✅ Account created successfully!');
    closeProfileModal();
}

// Handle Update Profile
function handleUpdateProfile(event) {
    event.preventDefault();
    currentUser.name = document.getElementById('editName').value;
    currentUser.email = document.getElementById('editEmail').value;
    currentUser.phone = document.getElementById('editPhone').value;
    currentUser.address = document.getElementById('editAddress').value;
    
    const users = JSON.parse(localStorage.getItem('brostUsers')) || {};
    users[currentUser.phone] = currentUser;
    localStorage.setItem('brostUsers', JSON.stringify(users));
    localStorage.setItem('brostUser', JSON.stringify(currentUser));
    
    initializeProfile();
    showNotification('✅ Profile updated successfully!');
    loadProfileView();
}

// Handle Sign Out
function handleSignOut() {
    currentUser = null;
    localStorage.removeItem('brostUser');
    document.getElementById('profileName').textContent = 'Sign In';
    document.getElementById('profileAvatar').textContent = '👤';
    showNotification('👋 Signed out successfully');
    closeProfileModal();
}

// Close Profile Modal
function closeProfileModal() {
    const modal = document.getElementById('profileModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== SEARCH FUNCTIONALITY =====
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!searchTerm) {
        showNotification('⚠️ Please enter a search term');
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    if (filteredProducts.length === 0) {
        showNotification('❌ No products found for "' + searchTerm + '"');
        return;
    }
    
    // Scroll to products section
    document.querySelector('.products-modern').scrollIntoView({ behavior: 'smooth' });
    
    // Update products display
    const productsGrid = document.querySelector('.products-grid-modern');
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card-modern" data-product-id="${product.id}">
            <div class="product-image-modern">
                ${product.badge ? `<span class="product-badge-tag ${product.badge === 'New' ? 'new' : ''}">${product.badge}</span>` : ''}
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/E31837/ffffff?text=Brost+Chicken'">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price-main">₹${product.price}</span>
                        <span class="price-unit">/${product.unit}</span>
                    </div>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add +</button>
                </div>
            </div>
        </div>
    `).join('');
    
    showNotification(`✅ Found ${filteredProducts.length} product(s) for "${searchTerm}"`);
}

// Search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
});

// ===== CATEGORY FILTERING =====
function filterByCategory(category) {
    let filteredProducts = [];
    
    if (category === 'chicken') {
        filteredProducts = products.filter(p => p.category === 'fresh' || p.category === 'marinated');
    } else if (category === 'eggs') {
        // For now, show all products (you can add egg products later)
        showNotification('🥚 Egg products coming soon!');
        return;
    } else if (category === 'country') {
        // For now, show all products (you can add country chicken products later)
        showNotification('🐓 Country chicken products coming soon!');
        return;
    }
    
    // Scroll to products section
    document.querySelector('.products-modern').scrollIntoView({ behavior: 'smooth' });
    
    if (filteredProducts.length > 0) {
        const productsGrid = document.querySelector('.products-grid-modern');
        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="product-card-modern" data-product-id="${product.id}">
                <div class="product-image-modern">
                    ${product.badge ? `<span class="product-badge-tag ${product.badge === 'New' ? 'new' : ''}">${product.badge}</span>` : ''}
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/E31837/ffffff?text=Brost+Chicken'">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-footer">
                        <div class="product-price">
                            <span class="price-main">₹${product.price}</span>
                            <span class="price-unit">/${product.unit}</span>
                        </div>
                        <button class="add-btn" onclick="addToCart(${product.id})">Add +</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        showNotification(`🍗 Showing ${filteredProducts.length} chicken products`);
    }
}

// Make functions globally accessible
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.openCheckout = openCheckout;
window.closeCheckoutModal = closeCheckoutModal;
window.selectStore = selectStore;
window.placeOrder = placeOrder;
window.closeConfirmation = closeConfirmation;
window.detectLocation = detectLocation;
window.openProfileModal = openProfileModal;
window.closeProfileModal = closeProfileModal;
window.loadSignInView = loadSignInView;
window.loadSignUpView = loadSignUpView;
window.loadProfileView = loadProfileView;
window.loadEditProfileView = loadEditProfileView;
window.handleSignIn = handleSignIn;
window.handleSignUp = handleSignUp;
window.handleUpdateProfile = handleUpdateProfile;
window.handleSignOut = handleSignOut;
window.performSearch = performSearch;
window.filterByCategory = filterByCategory;

// Initialize profile on load
initializeProfile();

// Check if we already have a nearest store from previous session
if (deliveryLocation && deliveryLocation.distance) {
    nearestStore = deliveryLocation;
    updateNearestStoreDisplay();
}

