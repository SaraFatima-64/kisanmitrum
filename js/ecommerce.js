// E-commerce page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeEcommercePage();
});

function initializeEcommercePage() {
    // Initialize category tabs
    initializeCategoryTabs();
    
    // Initialize cart functionality
    initializeCart();
    
    // Initialize product listings
    initializeProducts();
    
    // Initialize sell produce form
    initializeSellForm();
}

function initializeCategoryTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const productGrids = document.querySelectorAll('.products-grid');
    const sellProduce = document.querySelector('.sell-produce');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // Show/hide relevant content
            productGrids.forEach(grid => {
                grid.classList.remove('active');
                if (grid.id === category) {
                    grid.classList.add('active');
                }
            });
            
            // Handle sell produce separately
            if (sellProduce) {
                sellProduce.classList.remove('active');
                if (category === 'produce') {
                    sellProduce.classList.add('active');
                }
            }
        });
    });
}

function initializeCart() {
    let cart = JSON.parse(localStorage.getItem('kisanmitrum_cart')) || [];
    
    // Cart toggle functionality
    const cartButton = document.querySelector('.cart-toggle');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const overlay = document.querySelector('.overlay');
    const closeCart = document.querySelector('.close-cart');
    
    if (cartButton && cartSidebar) {
        cartButton.addEventListener('click', toggleCart);
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', toggleCart);
    }
    
    if (overlay) {
        overlay.addEventListener('click', toggleCart);
    }
    
    function toggleCart() {
        cartSidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        updateCartDisplay();
    }
    
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.product-card .btn-primary');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            const productPrice = parseFloat(productCard.querySelector('.product-price').textContent.replace('₹', ''));
            const productImage = productCard.querySelector('.product-image').textContent;
            
            addToCart({
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        });
    });
    
    function addToCart(product) {
        const existingItem = cart.find(item => item.name === product.name);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push(product);
        }
        
        localStorage.setItem('kisanmitrum_cart', JSON.stringify(cart));
        updateCartDisplay();
        CommonUtils.showNotification(`${product.name} added to cart!`, 'success');
    }
    
    function updateCartDisplay() {
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.querySelector('.cart-total');
        
        if (cartItems && cartTotal) {
            cartItems.innerHTML = '';
            
            let total = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div>
                        <strong>${item.name}</strong>
                        <div>₹${item.price} x ${item.quantity}</div>
                    </div>
                    <div>
                        <strong>₹${itemTotal}</strong>
                        <button class="remove-item" data-index="${index}">❌</button>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });
            
            cartTotal.textContent = `Total: ₹${total}`;
            
            // Add remove functionality
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    removeFromCart(index);
                });
            });
        }
    }
    
    function removeFromCart(index) {
        cart.splice(index, 1);
        localStorage.setItem('kisanmitrum_cart', JSON.stringify(cart));
        updateCartDisplay();
    }
    
    // Checkout functionality
    const checkoutButton = document.querySelector('.checkout-btn');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function() {
            if (cart.length === 0) {
                CommonUtils.showNotification('Your cart is empty!', 'error');
                return;
            }
            
            // Simulate checkout process
            CommonUtils.showNotification('Processing your order...', 'info');
            
            setTimeout(() => {
                cart = [];
                localStorage.setItem('kisanmitrum_cart', JSON.stringify(cart));
                updateCartDisplay();
                toggleCart();
                CommonUtils.showNotification('Order placed successfully! You will receive a confirmation call.', 'success');
            }, 2000);
        });
    }
    
    // Initialize cart display
    updateCartDisplay();
}

function initializeProducts() {
    // Product data - in real app, this would come from an API
    const products = {
        seeds: [
            { name: "Jaya Rice Seeds", price: 450, image: "🌾", desc: "High-yield variety, suitable for Kerala climate" },
            { name: "Black Gram Seeds", price: 380, image: "🫘", desc: "Ideal for intercropping with rice" },
            { name: "Coconut Saplings", price: 120, image: "🥥", desc: "High-quality hybrid coconut plants" },
            { name: "Vegetable Seeds Pack", price: 280, image: "🥬", desc: "Mixed vegetable seeds for kitchen garden" }
        ],
        fertilizers: [
            { name: "Organic Manure", price: 800, image: "🧪", desc: "100% natural cow dung manure" },
            { name: "NPK Fertilizer", price: 650, image: "⚗️", desc: "Balanced nutrition for all crops" },
            { name: "Vermicompost", price: 450, image: "🐛", desc: "Premium quality worm compost" },
            { name: "Bio Fertilizer", price: 320, image: "🔬", desc: "Eco-friendly microbial fertilizer" }
        ],
        equipment: [
            { name: "Sprayer Machine", price: 2500, image: "💦", desc: "Battery operated crop sprayer" },
            { name: "Soil Testing Kit", price: 1800, image: "🧪", desc: "Professional soil analysis kit" },
            { name: "Irrigation Kit", price: 4200, image: "🚿", desc: "Drip irrigation system" },
            { name: "Harvesting Tools", price: 1500, image: "⚒️", desc: "Complete harvesting tool set" }
        ]
    };
    
    // Populate product grids
    Object.keys(products).forEach(category => {
        const grid = document.getElementById(category);
        if (grid) {
            grid.innerHTML = '';
            
            products[category].forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">${product.image}</div>
                    <div class="product-info">
                        <h4>${product.name}</h4>
                        <p class="product-desc">${product.desc}</p>
                        <div class="product-price">₹${product.price}</div>
                        <button class="btn btn-primary">Add to Cart</button>
                    </div>
                `;
                grid.appendChild(productCard);
            });
        }
    });
}

function initializeSellForm() {
    const sellForm = document.querySelector('.sell-form');
    
    if (sellForm) {
        sellForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const produceData = {
                crop: formData.get('crop') || this.querySelector('input[type="text"]').value,
                quantity: formData.get('quantity') || this.querySelector('input[type="number"]').value,
                price: formData.get('price') || this.querySelectorAll('input[type="number"]')[1].value,
                description: formData.get('description') || this.querySelector('textarea').value,
                date: new Date().toLocaleDateString()
            };
            
            // Save to local storage (in real app, this would go to backend)
            let listings = JSON.parse(localStorage.getItem('produce_listings')) || [];
            listings.push(produceData);
            localStorage.setItem('produce_listings', JSON.stringify(listings));
            
            // Reset form
            this.reset();
            
            CommonUtils.showNotification('Your produce has been listed successfully! Buyers will contact you soon.', 'success');
        });
    }
}

// Add cart toggle button to navigation
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar && window.location.pathname.includes('ecommerce.html')) {
        const cartToggle = document.createElement('button');
        cartToggle.className = 'btn btn-secondary cart-toggle';
        cartToggle.innerHTML = '🛒 Cart';
        cartToggle.style.marginLeft = 'auto';
        cartToggle.style.marginRight = '1rem';
        
        navbar.appendChild(cartToggle);
        
        // Create cart sidebar and overlay
        const cartSidebar = document.createElement('div');
        cartSidebar.className = 'cart-sidebar';
        cartSidebar.innerHTML = `
            <div class="cart-header">
                <h3>Your Cart</h3>
                <button class="close-cart">✕</button>
            </div>
            <div class="cart-items"></div>
            <div class="cart-total">Total: ₹0</div>
            <button class="btn btn-primary checkout-btn" style="width: 100%;">Proceed to Checkout</button>
        `;
        
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        
        document.body.appendChild(cartSidebar);
        document.body.appendChild(overlay);
        
        // Reinitialize cart functionality
        initializeCart();
    }
});