// Services data
const services = [
    { id: 1, name: "Wash & Fold", price: 150 },
    { id: 2, name: "Dry Cleaning", price: 300 },
    { id: 3, name: "Ironing", price: 100 },
    { id: 4, name: "Stain Removal", price: 200 },
    { id: 5, name: "Express Service", price: 250 },
    { id: 6, name: "Bulk Laundry", price: 500 },
    { id: 7, name: "Delicate Care", price: 350 },
    { id: 8, name: "Curtain Cleaning", price: 400 },
    { id: 9, name: "Carpet Cleaning", price: 600 },
    { id: 10, name: "Shoe Cleaning", price: 180 },
    { id: 11, name: "Bedding Wash", price: 320 },
    { id: 12, name: "Pickup & Delivery", price: 100 },
    { id: 13, name: "Same Day Service", price: 400 },
    { id: 14, name: "Premium Care", price: 450 },
    { id: 15, name: "Eco-Friendly Wash", price: 280 }
];

// Cart state
let cart = [];

// Initialize EmailJS
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderServices();
    updateCartDisplay();
    setupFormSubmission();
});

// Render services list
function renderServices() {
    const servicesList = document.getElementById('servicesList');
    servicesList.innerHTML = '';

    services.forEach(service => {
        const serviceItem = document.createElement('div');
        serviceItem.className = 'service-item';
        serviceItem.innerHTML = `
            <div class="service-info">
                <div class="service-name">${service.name}</div>
                <div class="service-price">₹${service.price}</div>
            </div>
            <div class="service-actions">
                <button id="remove-btn-${service.id}" class="btn btn-remove" onclick="removeFromCart(${service.id})">Remove Now</button>
                <button id="add-btn-${service.id}" class="btn btn-add" onclick="addToCart(${service.id})">Add Items</button>
            </div>
        `;
        servicesList.appendChild(serviceItem);
        // Set initial visibility based on whether item is already in cart
        updateServiceButtons(service.id);
    });
}

// Update visibility of Add / Remove buttons for a specific service
function updateServiceButtons(serviceId) {
    const addBtn = document.getElementById(`add-btn-${serviceId}`);
    const removeBtn = document.getElementById(`remove-btn-${serviceId}`);

    const inCart = cart.find(item => item.id === serviceId);

    if (inCart) {
        if (addBtn) addBtn.style.display = 'none';
        if (removeBtn) removeBtn.style.display = 'inline-block';
    } else {
        if (addBtn) addBtn.style.display = 'inline-block';
        if (removeBtn) removeBtn.style.display = 'none';
    }
}

// Add service to cart
function addToCart(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (service) {
        const existingItem = cart.find(item => item.id === serviceId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...service, quantity: 1 });
        }
        updateCartDisplay();
        updateServiceButtons(serviceId);
        showNotification(`${service.name} added to cart!`);
    }
}

// Remove service from cart
function removeFromCart(serviceId) {
    const service = services.find(s => s.id === serviceId);
    const cartItem = cart.find(item => item.id === serviceId);
    
    if (cartItem) {
        if (cartItem.quantity > 1) {
            cartItem.quantity -= 1;
        } else {
            cart = cart.filter(item => item.id !== serviceId);
        }
        updateCartDisplay();
        updateServiceButtons(serviceId);
        showNotification(`${service.name} removed from cart!`);
    } else {
        showNotification('Item not in cart!', 'error');
    }
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">No items added yet</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span class="cart-item-name">${item.name} (x${item.quantity})</span>
                <span class="cart-item-price">₹${item.price * item.quantity}</span>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = total;
}

// Scroll to booking section
function scrollToBooking() {
    const bookingSection = document.getElementById('services');
    bookingSection.scrollIntoView({ behavior: 'smooth' });
}

// Setup form submission
function setupFormSubmission() {
    const form = document.getElementById('bookingForm');
    form.addEventListener('submit', handleFormSubmit);
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Please add at least one service to your cart before booking!');
        return;
    }
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value
    };
    
    // Prepare email content
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderDetails = cart.map(item => 
        `${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}`
    ).join('\n');
    
    const emailParams = {
        to_email: formData.email, // This will be sent to the user's email
        to_name: formData.fullName,
        from_name: 'LaundryPro',
        order_details: orderDetails,
        total_amount: total,
        customer_name: formData.fullName,
        customer_email: formData.email,
        customer_phone: formData.phone
    };
    
    try {
        // Send email using EmailJS
        // Note: You need to replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS credentials
        await emailjs.send(
            'YOUR_SERVICE_ID',  // Replace with your EmailJS service ID
            'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
            emailParams
        );
        
        alert('Booking confirmed! Check your email for confirmation details.');
        
        // Reset form and cart
        document.getElementById('bookingForm').reset();
        cart = [];
        updateCartDisplay();
        
    } catch (error) {
        console.error('Email sending failed:', error);
        alert('Booking submitted successfully! However, there was an issue sending the confirmation email. Please contact us directly.');
        
        // Still reset form and cart even if email fails
        document.getElementById('bookingForm').reset();
        cart = [];
        updateCartDisplay();
    }
}

// Show notification
function showNotification(message, type = 'success') {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#f56565' : '#48bb78'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

