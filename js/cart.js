// js/cart.js
window.initCartSystem = function() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const toast = document.getElementById('cart-toast');
    const cartPanel = document.getElementById('cart-panel');
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.getElementById('cart-close');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const cartCountIndicator = document.getElementById('cart-count-indicator');
    
    let cart = [];

    // Load from local storage if exists
    const storedCart = localStorage.getItem('rosewoodCart');
    if(storedCart) {
        cart = JSON.parse(storedCart);
        updateCartUI();
    }

    addToCartBtns.forEach(btn => {
        // Remove old listeners to prevent double firing when re-init
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', (e) => {
            // Add slight click effect
            newBtn.style.transform = 'scale(0.95)';
            setTimeout(() => newBtn.style.transform = '', 150);
            
            // Get product info
            const name = newBtn.getAttribute('data-name');
            const price = parseFloat(newBtn.getAttribute('data-price'));
            const img = newBtn.getAttribute('data-img');
            
            addToCart(name, price, img);

            // Show toast
            if (toast) {
                toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color: var(--gold-accent); margin-right: 10px;"></i> Added ${name} to Cart`;
                toast.style.bottom = '40px';
                setTimeout(() => { toast.style.bottom = '-100px'; }, 3000);
            }
        });
    });

    function addToCart(name, price, img) {
        const existingItem = cart.find(item => item.name === name);
        if(existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, img, quantity: 1 });
        }
        updateCartUI();
    }

    function updateCartUI() {
        localStorage.setItem('rosewoodCart', JSON.stringify(cart));
        
        if(!cartItemsContainer) return;
        cartItemsContainer.innerHTML = '';
        
        let total = 0;
        let count = 0;
        
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.style.cssText = 'display: flex; gap: 15px; margin-bottom: 20px; align-items: center; padding-bottom: 15px; border-bottom: 1px solid rgba(107,79,79,0.1);';
            itemElement.innerHTML = `
                <img src="${item.img}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 10px;">
                <div style="flex: 1;">
                    <h4 style="font-size: 0.95rem; color: var(--warm-brown); margin-bottom: 5px;">${item.name}</h4>
                    <div style="color: var(--rose-pink); font-weight: bold;">₹${item.price} x ${item.quantity}</div>
                </div>
                <div class="remove-item" data-index="${index}" style="cursor: pointer; color: #999; font-size: 1.2rem;"><i class="fa-solid fa-trash"></i></div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
        
        if(cartTotalAmount) cartTotalAmount.textContent = `₹${total}`;
        
        if(cartCountIndicator) {
            cartCountIndicator.textContent = count;
            if(count > 0) {
                cartCountIndicator.style.display = 'flex';
            } else {
                cartCountIndicator.style.display = 'none';
            }
        }
        
        if(cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888; margin-top:50px;">Your cart is empty.</p>';
        }

        // Attach remove events
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    // Toggle Cart Panel
    if(cartToggle && cartPanel) {
        cartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            cartPanel.classList.add('active');
            document.body.style.overflow = 'hidden'; // stop scroll
        });
    }
    
    if(cartClose && cartPanel) {
        cartClose.addEventListener('click', () => {
            cartPanel.classList.remove('active');
            document.body.style.overflow = ''; 
        });
    }

    // Checkout Logic - WhatsApp Integration
    const checkoutBtn = document.querySelector('.cart-footer .btn-primary');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }

            let message = "Hello Rosewood Bakery! I'd like to place an order:\n\n";
            let total = 0;
            
            cart.forEach(item => {
                message += `• ${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}\n`;
                total += item.price * item.quantity;
            });
            
            message += `\nTotal: ₹${total}`;
            message += `\n\nDelivery Address: [Please provide your address here]`;

            const encodedMessage = encodeURIComponent(message);
            const phoneNumber = "919000191009"; // Added country code for WhatsApp link
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank');
        });
    }
    
    // init on load
    updateCartUI();
};

document.addEventListener('DOMContentLoaded', () => {
    // Only init if menu-data doesn't override
    if(!document.getElementById('dynamic-menu-container')) {
        window.initCartSystem();
    }
});
