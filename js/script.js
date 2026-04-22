// Hotel Management System - JavaScript

// ============== Order Management ============== 

const ORDER_STORAGE_KEY = 'hotelOrder';

// Initialize order from localStorage
function getOrder() {
  const order = localStorage.getItem(ORDER_STORAGE_KEY);
  return order ? JSON.parse(order) : {};
}

// Save order to localStorage
function saveOrder(order) {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
}

// Add item to order
function addToOrder(itemId, itemName, itemPrice) {
  const order = getOrder();
  
  if (order[itemId]) {
    order[itemId].quantity += 1;
  } else {
    order[itemId] = {
      name: itemName,
      price: itemPrice,
      quantity: 1
    };
  }
  
  saveOrder(order);
  showNotification(`${itemName} added to order!`);
}

// Remove item from order
function removeFromOrder(itemId) {
  const order = getOrder();
  delete order[itemId];
  saveOrder(order);
  updateOrderPage();
}

// Update item quantity
function updateQuantity(itemId, newQuantity) {
  const order = getOrder();
  
  if (newQuantity <= 0) {
    removeFromOrder(itemId);
  } else {
    order[itemId].quantity = newQuantity;
    saveOrder(order);
    updateOrderPage();
  }
}

// Clear entire order
function clearOrder() {
  if (confirm('Are you sure you want to clear your order?')) {
    localStorage.removeItem(ORDER_STORAGE_KEY);
    updateOrderPage();
    showNotification('Order cleared!');
  }
}

// Calculate total price
function calculateTotal() {
  const order = getOrder();
  let total = 0;
  
  Object.values(order).forEach(item => {
    total += item.price * item.quantity;
  });
  
  return total;
}

// Get total items count
function getItemCount() {
  const order = getOrder();
  let count = 0;
  
  Object.values(order).forEach(item => {
    count += item.quantity;
  });
  
  return count;
}

// ============== Notification System ============== 

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: #2ecc71;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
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

// ============== Page-specific Functions ============== 

// Update navigation active state
function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Update Order page
function updateOrderPage() {
  const orderItemsContainer = document.getElementById('orderItems');
  const orderSummary = document.getElementById('orderSummary');
  
  if (!orderItemsContainer) return; // Not on order page
  
  const order = getOrder();
  const items = Object.entries(order);
  
  if (items.length === 0) {
    orderItemsContainer.innerHTML = `
      <div class="empty-order">
        <div class="empty-order-icon">🛒</div>
        <p>Your order is empty</p>
        <p style="color: #7f8c8d; font-size: 0.9rem; margin-top: 1rem;">
          Go to <a href="menu.html" style="color: #f39c12; text-decoration: none; font-weight: 600;">Menu</a> to add items
        </p>
      </div>
    `;
    orderSummary.innerHTML = `
      <h3>Order Summary</h3>
      <div class="summary-row">
        <span class="summary-label">Total Items:</span>
        <span class="summary-value">0</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Total Price:</span>
        <span class="summary-value">₹0.00</span>
      </div>
    `;
    return;
  }
  
  let tableHTML = `
    <table class="order-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
  `;
  
  items.forEach(([itemId, item]) => {
    const itemTotal = item.price * item.quantity;
    tableHTML += `
      <tr class="order-item-row">
        <td>${item.name}</td>
        <td>₹${item.price.toFixed(2)}</td>
        <td>
          <div class="quantity-control">
            <button class="quantity-btn" onclick="updateQuantity('${itemId}', ${item.quantity - 1})">−</button>
            <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity('${itemId}', ${item.quantity + 1})">+</button>
          </div>
        </td>
        <td>₹${itemTotal.toFixed(2)}</td>
        <td>
          <button class="remove-btn" onclick="removeFromOrder('${itemId}')">Remove</button>
        </td>
      </tr>
    `;
  });
  
  tableHTML += '</tbody></table>';
  orderItemsContainer.innerHTML = tableHTML;
  
  // Update summary
  const total = calculateTotal();
  const itemCount = getItemCount();
  
  orderSummary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row">
      <span class="summary-label">Total Items:</span>
      <span class="summary-value">${itemCount}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Subtotal:</span>
      <span class="summary-value">₹${total.toFixed(2)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Tax (5%):</span>
      <span class="summary-value">₹${(total * 0.05).toFixed(2)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Delivery:</span>
      <span class="summary-value">₹50.00</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Total Amount:</span>
      <span class="summary-value">₹${(total + (total * 0.05) + 50).toFixed(2)}</span>
    </div>
    <div class="order-actions">
      <button class="checkout-btn" onclick="checkout()">Checkout</button>
      <button class="clear-btn" onclick="clearOrder()">Clear Order</button>
    </div>
  `;
}

// Checkout function
function checkout() {
  const order = getOrder();
  if (Object.keys(order).length === 0) {
    showNotification('Your order is empty!');
    return;
  }
  
  const total = calculateTotal();
  const finalTotal = total + (total * 0.05) + 50;
  
  alert(`Order confirmed!\n\nTotal Amount: ₹${finalTotal.toFixed(2)}\n\nThank you for ordering from our hotel!`);
  clearOrder();
}

// ============== Menu Page Functions ============== 

const menuItems = [
  {
    id: 'biryani',
    name: 'Hyderabadi Biryani',
    price: 299,
    description: 'Fragrant rice dish with spiced meat',
    emoji: '🍚'
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    price: 349,
    description: 'Creamy tomato-based chicken curry',
    emoji: '🍗'
  },
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    price: 399,
    description: 'Roasted chicken with Indian spices',
    emoji: '🍗'
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    price: 279,
    description: 'Grilled cottage cheese with peppers',
    emoji: '🥘'
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    price: 249,
    description: 'Creamy lentil curry with butter',
    emoji: '🥘'
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    price: 79,
    description: 'Soft bread with garlic butter',
    emoji: '🍞'
  },
  {
    id: 'samosa',
    name: 'Samosa (3 pieces)',
    price: 99,
    description: 'Crispy pastry with spiced filling',
    emoji: '🥟'
  },
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    price: 129,
    description: 'Soft milk solids in sugar syrup',
    emoji: '🍯'
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    price: 99,
    description: 'Yogurt-based mango beverage',
    emoji: '🥤'
  },
  {
    id: 'biryani-veg',
    name: 'Vegetable Biryani',
    price: 249,
    description: 'Fragrant rice with mixed vegetables',
    emoji: '🍚'
  },
  {
    id: 'palak-paneer',
    name: 'Palak Paneer',
    price: 289,
    description: 'Spinach curry with cottage cheese',
    emoji: '🥬'
  },
  {
    id: 'kheer',
    name: 'Kheer (Rice Pudding)',
    price: 119,
    description: 'Creamy rice pudding with nuts',
    emoji: '🍮'
  }
];

// Render menu items
function renderMenu() {
  const menuGrid = document.getElementById('menuGrid');
  if (!menuGrid) return;
  
  menuGrid.innerHTML = menuItems.map(item => `
    <div class="menu-item">
      <div class="menu-item-image">${item.emoji}</div>
      <div class="menu-item-info">
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-description">${item.description}</div>
        <div class="menu-item-bottom">
          <span class="menu-item-price">₹${item.price}</span>
          <button class="btn btn-secondary" onclick="addToOrder('${item.id}', '${item.name}', ${item.price})">
            Add to Order
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ============== Initialize on Page Load ============== 

document.addEventListener('DOMContentLoaded', function() {
  setActiveNav();
  
  // Initialize based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  if (currentPage === 'menu.html') {
    renderMenu();
  } else if (currentPage === 'order.html') {
    updateOrderPage();
  }
});

// Update active nav on page change
window.addEventListener('load', setActiveNav);
