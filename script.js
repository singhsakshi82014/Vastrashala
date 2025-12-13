// Products Database
const products = [
    // Fashion
    { id: 1, name: "Designer T-Shirt", price: 29.99, category: "fashion", image: "images/denim.jpg" },
    { id: 2, name: "Denim Jeans", price: 59.99, category: "fashion", image: "images/jeans.jpg" },
    { id: 3, name: "Summer Dress", price: 49.99, category: "fashion", image: "images/dress.jpg" },
    
    // Mobile
    { id: 4, name: "Smartphone Pro", price: 799.99, category: "mobile", image: "images/phone.jpg" },
    { id: 5, name: "Mobile Phone Case", price: 19.99, category: "mobile", image: "images/case.jpg" },
    { id: 6, name: "Screen Protector", price: 9.99, category: "mobile", image: "images/protector.jpg" },
    
    // Electronics
    { id: 7, name: "Wireless Mouse", price: 34.99, category: "electronics", image: "images/mouse.jpg" },
    { id: 8, name: "USB-C Cable", price: 15.99, category: "electronics", image: "images/cable.jpg" },
    { id: 9, name: "Laptop Stand", price: 44.99, category: "electronics", image: "images/stand.jpg" },
    
    // Appliance
    { id: 10, name: "Electric Kettle", price: 39.99, category: "appliance", image: "images/kettle.jpg" },
    { id: 11, name: "Microwave Oven", price: 129.99, category: "appliance", image: "images/oven.jpg" },
    { id: 12, name: "Coffee Maker", price: 69.99, category: "appliance", image: "images/coffee.jpg" },
    
    // Beauty
    { id: 13, name: "Face Cream", price: 24.99, category: "beauty", image: "images/cream.jpg" },
    { id: 14, name: "Perfume", price: 54.99, category: "beauty", image: "images/perfume.jpg" },
    { id: 15, name: "Lipstick Set", price: 34.99, category: "beauty", image: "images/lip.jpg" },
    
    // Furniture
    { id: 16, name: "Office Chair", price: 199.99, category: "furniture", image: "images/chair.jpg" },
    { id: 17, name: "Study Desk", price: 249.99, category: "furniture", image: "images/desk.jpg" },
    { id: 18, name: "Bookshelf", price: 149.99, category: "furniture", image: "images/shelf.jpg" },
    
    // Others
    { id: 19, name: "Notebook Set", price: 12.99, category: "others", image: "images/note.jpg" },
    { id: 20, name: "Pen Pack", price: 8.99, category: "others", image: "images/pen.jpg" }
];

// Load products on page load
document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();
    updateWishlistCount(); // New: Update wishlist count on page load
    loadProducts();
    highlightActiveNav();
    setupThemeToggle(); // New function call
});

// Wishlist Functions
function updateWishlistCount() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const el = document.getElementById("wishlist-count");
    if (el) el.innerText = wishlist.length;
}

function addToWishlist(id, name, price, image) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    // Check if product already exists in wishlist
    let existing = wishlist.find(item => item.id === id);

    if (!existing) {
        wishlist.push({ id, name, price, image });
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        updateWishlistCount();
        alert(name + " added to wishlist!");
    } else {
        alert(name + " is already in your wishlist!");
    }
}

function removeFromWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    wishlist = wishlist.filter(item => item.id !== id);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadWishlist(); // Reload wishlist if on wishlist page
    updateWishlistCount();
    alert("Item removed from wishlist!");
}

function loadWishlist() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let container = document.getElementById("wishlist-items");

    if (!container) return; // Only run if on the wishlist page

    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<h2>Your wishlist is empty</h2>";
        return;
    }

    wishlist.forEach(item => {
        container.innerHTML += `
            <div class="product">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p class="price">${item.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                <div class="product-actions">
                    <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.image}')">Add to Cart</button>
                    <button class="remove-from-wishlist" onclick="removeFromWishlist(${item.id})">Remove from Wishlist</button>
                </div>
            </div>
        `;
    });
}

// Theme Toggle Functions
function setupThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.body.classList.add(currentTheme);
        updateToggleButton(currentTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            localStorage.setItem('theme', '');
            updateToggleButton('');
        } else {
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
            updateToggleButton('dark-theme');
        }
    });
}

function updateToggleButton(theme) {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (theme === 'dark-theme') {
        themeToggleBtn.textContent = '🌙'; // Moon icon for dark theme
    } else {
        themeToggleBtn.textContent = '☀️'; // Sun icon for light theme
    }
}

function getCategory() {
    const params = new URLSearchParams(window.location.search);
    return params.get("category") || "all";
}

function loadProducts() {
    const category = getCategory();
    const container = document.getElementById("products-container");
    container.innerHTML = "";

    let filteredProducts = category === "all" ? products : products.filter(p => p.category === category);

    filteredProducts.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                <div class="product-actions">
                    <button onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Add to Cart</button>
                    <button class="add-to-wishlist" onclick="addToWishlist(${product.id}, '${product.name}', ${product.price}, '${product.image}')">❤️ Wishlist</button>
                    <button class="buy-now" onclick="buyNow(${product.id})">Buy Now</button>
                </div>
            </div>
        `;
    });
}

function highlightActiveNav() {
    const category = getCategory();
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (category === "all" && link.textContent === "All") {
            link.classList.add("active");
        } else if (link.getAttribute("href").includes(category)) {
            link.classList.add("active");
        }
    });
}

function addToCart(id, name, price, image) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product already exists
    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name, price, image, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

// Buy single product immediately: save a special checkout item and navigate to checkout
function buyNow(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    // Save a single-item checkout marker
    localStorage.setItem('checkoutItem', JSON.stringify({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 }));
    // Remove any checkoutCart flag
    localStorage.removeItem('checkoutCart');
    window.location.href = 'checkout.html';
}

// Start checkout for entire cart
function buyCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    // Mark that checkout should use the full cart
    localStorage.setItem('checkoutCart', 'true');
    localStorage.removeItem('checkoutItem');
    window.location.href = 'checkout.html';
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.reduce((total, item) => total + item.qty, 0);
    const el = document.getElementById("cart-count");
    if (el) el.innerText = count;
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cart-items");

    if (cart.length === 0) {
        container.innerHTML = "<h2>Your cart is empty</h2>";
        return;
    }

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="price">Price: ${item.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                    <p class="quantity">Quantity: <input type="number" min="1" value="${item.qty}" onchange="updateQuantity(${item.id}, this.value)"></p>
                    <p class="total">Total: ${(item.price * item.qty).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    container.innerHTML += `
        <div class="cart-summary">
            <h2>Grand Total: ${total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</h2>
            <button class="checkout-btn" onclick="buyCart()">Checkout</button>
        </div>
    `;
}

// Render checkout page: reads checkoutItem or full cart
function renderCheckout() {
    const checkoutContainer = document.getElementById('checkout-container');
    if (!checkoutContainer) return;

    const checkoutItem = JSON.parse(localStorage.getItem('checkoutItem'));
    const useCart = localStorage.getItem('checkoutCart') === 'true';
    let items = [];

    if (useCart) {
        items = JSON.parse(localStorage.getItem('cart')) || [];
    } else if (checkoutItem) {
        items = [checkoutItem];
    }

    if (items.length === 0) {
        checkoutContainer.innerHTML = '<h2>No items to checkout</h2>';
        return;
    }

    let total = items.reduce((s, it) => s + it.price * it.qty, 0);

    let html = `
        <div class="checkout-summary">
            <h2>Order Summary</h2>
            <div class="checkout-items">
    `;

    items.forEach(it => {
        html += `
            <div class="checkout-item">
                <img src="${it.image}" alt="${it.name}">
                <div>
                    <h4>${it.name}</h4>
                    <p>Qty: ${it.qty}</p>
                    <p>Price: ${it.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                    <p>Total: ${(it.price * it.qty).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                </div>
            </div>
        `;
    });

    html += `
            </div>
            <h3>Grand Total: ${total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</h3>
        </div>

        <form id="payment-form" class="checkout-form">
            <h2>Payment Details</h2>
            <label>Full name<input type="text" id="cust-name" required></label>
            <label>Email<input type="email" id="cust-email" required></label>
            <label>Address<textarea id="cust-address" rows="2" required></textarea></label>
            <label>Card number<input type="text" id="card-number" placeholder="4242 4242 4242 4242" required></label>
            <label>Expiry<input type="text" id="card-expiry" placeholder="MM/YY" required></label>
            <label>CVV<input type="text" id="card-cvv" placeholder="123" required></label>
            <button type="submit" class="checkout-btn">Pay Now</button>
        </form>
    `;

    checkoutContainer.innerHTML = html;

    // Attach submit handler
    const form = document.getElementById('payment-form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        processPayment(items);
    });
}

// Simulate payment processing (replace with real gateway integration)
function processPayment(items) {
    const name = document.getElementById('cust-name').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const address = document.getElementById('cust-address').value.trim();

    if (!name || !email || !address) {
        alert('Please complete the form');
        return;
    }

    // Simulate processing delay
    const payBtn = document.querySelector('#payment-form .checkout-btn');
    payBtn.disabled = true;
    payBtn.innerText = 'Processing...';

    setTimeout(() => {
        // Save order to orders list
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const order = {
            id: 'ORD' + Date.now(),
            date: new Date().toISOString(),
            customer: { name, email, address },
            items: items,
            total: items.reduce((s, it) => s + it.price * it.qty, 0)
        };
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));

        // If checkoutCart was used, clear cart
        if (localStorage.getItem('checkoutCart') === 'true') {
            localStorage.removeItem('cart');
            localStorage.removeItem('checkoutCart');
        }
        // If single checkoutItem was used, clear it
        localStorage.removeItem('checkoutItem');

        updateCartCount();

        // Show confirmation
        const container = document.getElementById('checkout-container');
        container.innerHTML = `
            <div class="order-success">
                <h2>Payment Successful</h2>
                <p>Thank you, ${name}! Your order ${order.id} has been placed.</p>
                <p>Order Total: ${order.total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                <p>You will be redirected to the shop shortly.</p>
                <a href="index.html">Or click here to continue shopping</a>
            </div>
        `;

        // Auto-redirect back to shop after a short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 4000);
    }, 1400);
}

function updateQuantity(id, newQty) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find(p => p.id === id);
    
    if (item) {
        item.qty = parseInt(newQty);
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            localStorage.setItem("cart", JSON.stringify(cart));
            loadCart();
            updateCartCount();
        }
    }
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}
