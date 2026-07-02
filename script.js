// ==========================================
// 1. DOM ELEMENTS SELECTION
// ==========================================
const cartCountElement = document.getElementById('cart-count');
const cartTotalElement = document.getElementById('cart-total');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

const cartIcon = document.querySelector('.cart-icon');
const modal = document.getElementById('cart-modal');
const closeModal = document.getElementById('close-modal');
const checkoutForm = document.getElementById('checkout-form');

const modalItems = document.getElementById('modal-items');
const modalPrice = document.getElementById('modal-price');

// ==========================================
// 2. GLOBAL VARIABLES FOR CART STATE
// ==========================================
let totalItems = 0;
let totalPrice = 0;

// ==========================================
// 3. ADD TO CART LOGIC WITH BUTTON FEEDBACK
// ==========================================
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const itemPrice = parseInt(button.getAttribute('data-price'));
        
        // State values ko barhana
        totalItems += 1;
        totalPrice += itemPrice;
        
        // Main navbar UI ko update karna
        cartCountElement.textContent = totalItems;
        cartTotalElement.textContent = `($${totalPrice})`;
        
        // Button par click feedback (Green Color Effect)
        button.textContent = 'Added! ✓';
        button.style.backgroundColor = '#28a745';
        
        // 1 second baad button ko normal state mein wapis lana
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.backgroundColor = '#0f3460';
        }, 1000);
    });
});

// ==========================================
// 4. MODAL OPEN LOGIC (When Cart Icon Clicked)
// ==========================================
cartIcon.addEventListener('click', () => {
    // Current variables ko modal text area mein display karna
    modalItems.textContent = totalItems;
    modalPrice.textContent = `$${totalPrice}`;
    
    // Modal window ko screen par show karna
    modal.style.display = 'flex';
});

// ==========================================
// 5. MODAL CLOSE LOGIC (Clicking X Button)
// ==========================================
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// ==========================================
// 6. MODAL CLOSE LOGIC (Clicking Outside Content Box)
// ==========================================
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ==========================================
// 7. PLACE ORDER LOGIC (With Form Validation)
// ==========================================
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Form ko auto-reload hone se rokna

    // Check agar user ne koi item add nahi kiya aur order place kar raha hai
    if (totalItems === 0) {
        alert('❌ Your cart is empty! Please add some items first.');
        modal.style.display = 'none';
        return;
    }

    // Form inputs se values nikalna
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;

    // Professional structured success message display karna
    alert(`🎉 Thank you, ${name}!\n\nYour order for ${totalItems} items (Total Bill: $${totalPrice}) has been placed successfully.\n\n🚚 Delivery Details:\n📞 Phone: ${phone}\n📍 Address: ${address}\n\nWe will contact you soon for confirmation!`);
    
    // Form data fields ko khali (clear) karna
    checkoutForm.reset();

    // Order hone ke baad main cart values ko wapis 0 par reset karna
    totalItems = 0;
    totalPrice = 0;
    cartCountElement.textContent = totalItems;
    cartTotalElement.textContent = `($${totalPrice})`;
    
    // Popup window ko band karna
    modal.style.display = 'none';
});