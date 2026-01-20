// DOM Elements
const profileButton = document.getElementById('profileButton');
const cartButton = document.getElementById('cartButton');
const aboutButton = document.querySelector('.about-button');
const signInModal = document.getElementById('signInModal');
const aboutModal = document.getElementById('aboutModal');
const closeModal = document.getElementById('closeModal');
const closeAboutModal = document.getElementById('closeAboutModal');
const signInForm = document.getElementById('signInForm');
const cartCount = document.getElementById('cartCount');

// Profile Button - Open Sign In Modal
profileButton.addEventListener('click', () => {
    signInModal.classList.add('active');
});

// About Button - Open About Modal
aboutButton.addEventListener('click', () => {
    aboutModal.classList.add('active');
});

// Close Sign In Modal
closeModal.addEventListener('click', () => {
    signInModal.classList.remove('active');
});

// Close About Modal
closeAboutModal.addEventListener('click', () => {
    aboutModal.classList.remove('active');
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === signInModal) {
        signInModal.classList.remove('active');
    }
    if (e.target === aboutModal) {
        aboutModal.classList.remove('active');
    }
});

// Sign In Form Submission
signInForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Here you would typically send this data to your backend
    // For now, we'll just log it and show an alert
    console.log('Sign In Attempt:', { email, password });
    
    // Note: The user mentioned they will link an email later to receive sign-ups
    // This is where you would implement the email collection functionality
    
    alert('Sign in functionality will be connected to your email system. Thank you for your interest in POSCHUR!');
    
    // Reset form and close modal
    signInForm.reset();
    signInModal.classList.remove('active');
});

// Cart count will be updated by Shopify
// The cart button functionality is handled by Shopify's cart component

// Make the cart button trigger Shopify's cart toggle
cartButton.addEventListener('click', () => {
    // Wait for Shopify to initialize, then trigger cart
    setTimeout(() => {
        const cartToggle = document.querySelector('#cart-toggle .shopify-buy__cart-toggle, #cart-toggle button, .shopify-buy__cart-toggle');
        if (cartToggle) {
            cartToggle.click();
        } else {
            // Fallback: try to find and click any Shopify cart toggle
            const shopifyCartToggle = document.querySelector('.shopify-buy__cart-toggle');
            if (shopifyCartToggle) {
                shopifyCartToggle.click();
            }
        }
    }, 500);
});
