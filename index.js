// Database Simulation for Posted Items
let itemsForSale = [];

// Screen Switcher
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// User Sign In Simulation
function handleSignIn() {
    const user = document.getElementById('username').value;
    if(user) {
        showScreen('main-hub-screen');
    } else {
        alert("Please enter a username.");
    }
}

function logout() {
    showScreen('login-screen');
}

// Post Item (Seller side)
function postItem() {
    const name = document.getElementById('item-name').value;
    const price = document.getElementById('item-price').value;
    const details = document.getElementById('seller-details').value;

    if(name && price && details) {
        const newItem = {
            id: Date.now(),
            name: name,
            price: price,
            seller: details,
            location: "Homa Bay Main Market, Stall " + Math.floor(Math.random() * 50)
        };
        itemsForSale.push(newItem);
        alert("Item Posted Successfully!");
        
        // Generate secure random password to avoid theft
        const securePassword = Math.random().toString(36).slice(-8).toUpperCase();
        document.getElementById('generated-password').innerText = securePassword;
        document.getElementById('seller-password-popup').classList.add('show');

        // Reset form
        document.getElementById('item-name').value = '';
        document.getElementById('item-price').value = '';
        document.getElementById('seller-details').value = '';
        
        updateBuyerMarketplace();
    } else {
        alert("Please fill in all details.");
    }
}

// Update Buyer marketplace
function updateBuyerMarketplace() {
    const container = document.getElementById('buyer-items-container');
    container.innerHTML = '';

    itemsForSale.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p><strong>Price:</strong> KES ${item.price}</p>
            <p><strong>Seller:</strong> ${item.seller}</p>
            <button onclick="openPaymentPopup('${item.name}', '${item.price}', '${item.location}')">Order Item</button>
        `;
        container.appendChild(card);
    });
}

// Open Payment Popup
let currentPickupLocation = '';
function openPaymentPopup(name, price, location) {
    document.getElementById('payment-item-name').innerText = `Buying: ${name}`;
    document.getElementById('payment-amount').innerText = `KES ${price}`;
    currentPickupLocation = location;
    
    // Reset PIN and Warning
    document.getElementById('mpesa-pin').value = '';
    document.getElementById('mpesa-phone').value = '';
    document.getElementById('insufficient-warning').style.display = 'none';

    document.getElementById('payment-popup').classList.add('show');
}

// Process Order & Simulate Lipa na M-Pesa STK Push
function processOrder() {
    const phone = document.getElementById('mpesa-phone').value;
    const pin = document.getElementById('mpesa-pin').value;

    if(phone.length < 12 || !phone.startsWith('254')) {
        alert("Phone number must be in format 254XXXXXXXXX");
        return;
    }
    
    // Simulate Insufficient balance logic
    // (Randomly, 1 out of 4 tries will throw an insufficient balance)
    if (Math.random() < 0.25) {
        document.getElementById('insufficient-warning').style.display = 'block';
        return;
    }

    if(pin.length === 4) {
        // Close payment popup
        closeModal('payment-popup');
        
        // Show success popup with location
        document.getElementById('pickup-location').innerText = currentPickupLocation;
        document.getElementById('success-popup').classList.add('show');
    } else {
        alert("Please enter a valid 4-digit M-Pesa PIN");
    }
}

// General Modal Closer
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Chart.js - Rising and falling Business Analytics (Seller Side)
const ctx = document.getElementById('businessChart').getContext('2d');
const businessChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
            label: 'Sales Revenue (KES)',
            data: [2000, 4500, 3000, 6000, 5200, 8000],
            borderColor: '#28a745',
            borderWidth: 3,
            fill: false,
            tension: 0.3
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});