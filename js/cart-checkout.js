// ================================================
// CART AND CHECKOUT FUNCTIONALITY
// Complete cart management, checkout, and order generation
// ================================================

let cart = [];
let orderData = null;

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateUserInfo();
  updateCartDisplay();
  setupCheckoutAmounts();
});

// ========== LOAD CART ==========
function loadCart() {
  const cartData = localStorage.getItem('cart');
  cart = cartData ? JSON.parse(cartData) : [];
}

// ========== SAVE CART ==========
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ========== UPDATE CART DISPLAY ==========
function updateCartDisplay() {
  const cartItemsList = document.getElementById('cartItemsList');
  const itemCount = document.getElementById('itemCount');
  const itemCountText = document.getElementById('itemCountText');
  
  if (!cartItemsList) return;

  itemCount.textContent = cart.length;
  
  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <p>Your cart is empty</p>
        <a href="products.html" class="continue-shopping-btn">Start Shopping</a>
      </div>
    `;
    document.getElementById('checkoutBtn').disabled = true;
    document.getElementById('availablePromos').innerHTML = '';
    return;
  }

  document.getElementById('checkoutBtn').disabled = false;
  
  // Update available promo codes display
  updateAvailablePromos();

  cartItemsList.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="item-image">
        <img src="${item.image || 'https://via.placeholder.com/100'}" alt="${item.name}">
      </div>
      <div class="item-details">
        <div class="item-name">${item.name}</div>
        <div class="item-sku">SKU: ${item.id || 'N/A'}</div>
        <div class="item-price-info">
          <span class="item-unit-price">Price: <span>₹${item.price}</span></span>
        </div>
      </div>
      <div class="item-actions">
        <div class="qty-box">
          <button class="qty-btn" onclick="updateQuantity(${index}, -1)">−</button>
          <input type="number" class="qty-input" value="${item.quantity}" min="1" onchange="updateQuantity(${index}, this.value)">
          <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart(${index})" title="Remove">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      <div class="item-total-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
    </div>
  `).join('');

  updateOrderSummary();
}

// ========== UPDATE QUANTITY ==========
function updateQuantity(index, change) {
  if (typeof change === 'string') {
    cart[index].quantity = parseInt(change) || 1;
  } else {
    cart[index].quantity += change;
  }
  
  if (cart[index].quantity <= 0) {
    removeFromCart(index);
    return;
  }
  
  saveCart();
  updateCartDisplay();
}

// ========== REMOVE FROM CART ==========
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartDisplay();
  showPopup('Item removed from cart');
}

// ========== UPDATE ORDER SUMMARY ==========
function updateOrderSummary() {
  const subtotal = calculateSubtotal();
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;
  const discount = getAppliedDiscount();
  const total = subtotal + tax + shipping - discount;

  document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  document.getElementById('tax').textContent = `₹${tax.toLocaleString('en-IN')}`;
  document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `₹${shipping}`;
  document.getElementById('discount').textContent = `₹${discount.toLocaleString('en-IN')}`;
  document.getElementById('totalPrice').textContent = `₹${total.toLocaleString('en-IN')}`;

  // Update checkout amounts
  setupCheckoutAmounts();
  
  // Show applicable promo codes
  showApplicablePromos();
}

// ========== CALCULATE SUBTOTAL ==========
function calculateSubtotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ========== GET APPLIED DISCOUNT ==========
function getAppliedDiscount() {
  const promoData = localStorage.getItem('appliedPromo');
  if (!promoData) return 0;
  
  const promo = JSON.parse(promoData);
  const subtotal = calculateSubtotal();
  
  // Handle percentage discount
  if (promo.type === 'percentage') {
    return Math.round(subtotal * (promo.discount / 100));
  }
  // Handle fixed discount
  else if (promo.type === 'fixed') {
    return promo.discount;
  }
  
  return 0;
}

// ========== UPDATE AVAILABLE PROMO CODES ==========
function updateAvailablePromos() {
  const subtotal = calculateSubtotal();
  
  const allPromos = {
    'FIRST20': { discount: 20, type: 'percentage', label: '20% Off - First Order', minPrice: 0 },
    'SAVE10': { discount: 10, type: 'percentage', label: '10% Off', minPrice: 0 },
    'SAVE20': { discount: 20, type: 'percentage', label: '20% Off', minPrice: 1000 },
    'SAVE30': { discount: 30, type: 'percentage', label: '30% Off', minPrice: 3000 },
    'THREADLY50': { discount: 50, type: 'percentage', label: '50% Off', minPrice: 5000 },
    'FIRST50': { discount: 50, type: 'fixed', label: '₹50 Off', minPrice: 0 }
  };

  const applicablePromos = Object.entries(allPromos)
    .filter(([code, promo]) => subtotal >= promo.minPrice)
    .map(([code, promo]) => {
      const discount = promo.type === 'percentage' 
        ? Math.round(subtotal * (promo.discount / 100))
        : promo.discount;
      return {
        code,
        ...promo,
        estimatedDiscount: discount
      };
    })
    .sort((a, b) => b.estimatedDiscount - a.estimatedDiscount);

  const promoContainer = document.getElementById('availablePromos');
  if (!promoContainer) return;

  if (applicablePromos.length === 0) {
    promoContainer.innerHTML = '';
    return;
  }

  promoContainer.innerHTML = `
    <div class="available-promos-title">💰 Available Codes</div>
    <div class="promos-list">
      ${applicablePromos.map(promo => `
        <div class="promo-badge" onclick="applyPromoQuick('${promo.code}')">
          <div class="promo-code-badge">${promo.code}</div>
          <div class="promo-savings">Save ₹${promo.estimatedDiscount.toLocaleString('en-IN')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ========== SHOW APPLICABLE PROMO CODES ==========
function showApplicablePromos() {
  const subtotal = calculateSubtotal();
  const promosList = document.getElementById('promosList');
  if (!promosList) return;

  const allPromos = {
    'FIRST20': { discount: 20, type: 'percentage', label: '20% Off', minOrder: 0, maxOrder: Infinity, description: 'First Order' },
    'SAVE10': { discount: 10, type: 'percentage', label: '10% Off', minOrder: 0, maxOrder: Infinity, description: '10% Discount' },
    'SAVE20': { discount: 20, type: 'percentage', label: '20% Off', minOrder: 0, maxOrder: Infinity, description: '20% Discount' },
    'SAVE30': { discount: 30, type: 'percentage', label: '30% Off', minOrder: 2000, maxOrder: Infinity, description: 'On orders above ₹2000' },
    'THREADLY50': { discount: 50, type: 'percentage', label: '50% Off', minOrder: 5000, maxOrder: Infinity, description: 'On orders above ₹5000' },
    'FIRST50': { discount: 50, type: 'fixed', label: '₹50 Off', minOrder: 0, maxOrder: Infinity, description: 'First Order' }
  };

  const applicablePromos = [];
  const unapplicablePromos = [];

  for (const [code, promo] of Object.entries(allPromos)) {
    if (subtotal >= promo.minOrder && subtotal <= promo.maxOrder) {
      const discountAmount = promo.type === 'percentage' 
        ? Math.round(subtotal * (promo.discount / 100))
        : promo.discount;
      applicablePromos.push({ code, ...promo, discountAmount });
    } else {
      unapplicablePromos.push({ code, ...promo });
    }
  }

  let html = '';
  
  // Applicable Promos
  if (applicablePromos.length > 0) {
    applicablePromos.forEach(promo => {
      html += `
        <div class="promo-item" onclick="applyPromoCodeDirect('${promo.code}')">
          <div class="promo-item-info">
            <div class="promo-item-code">✓ ${promo.code}</div>
            <div class="promo-item-desc">${promo.label} - ${promo.description}</div>
          </div>
          <div class="promo-item-badge">Save ₹${promo.discountAmount}</div>
        </div>
      `;
    });
  } else {
    html += `<div class="promo-empty-msg">No applicable codes for current cart</div>`;
  }

  // Show minimum order requirements for unapplicable codes
  if (subtotal < 5000) {
    const minOrderPromo = allPromos['THREADLY50'];
    const minNeeded = minOrderPromo.minOrder - subtotal;
    html += `
      <div class="promo-unapplicable-note">
        💡 <strong>THREADLY50</strong> - Add ₹${minNeeded} more to unlock 50% off!
      </div>
    `;
  }

  promosList.innerHTML = html;
}

// Apply promo code directly from the list
function applyPromoCodeDirect(code) {
  document.getElementById('promoCode').value = code;
  applyPromoCode();
}

// ========== APPLY PROMO QUICK ==========
function applyPromoQuick(code) {
  document.getElementById('promoCode').value = code;
  applyPromoCode();
}

// ========== APPLY PROMO CODE ==========
function applyPromoCode() {
  const promoCode = document.getElementById('promoCode').value.toUpperCase();
  
  const validPromos = {
    'FIRST20': { discount: 20, type: 'percentage', label: '20% Off - First Order' },
    'SAVE10': { discount: 10, type: 'percentage', label: '10% Off' },
    'SAVE20': { discount: 20, type: 'percentage', label: '20% Off' },
    'SAVE30': { discount: 30, type: 'percentage', label: '30% Off' },
    'THREADLY50': { discount: 50, type: 'percentage', label: '50% Off on orders above ₹5000' },
    'FIRST50': { discount: 50, type: 'fixed', label: '₹50 off - First order' }
  };

  if (!promoCode) {
    alert('Please enter a promo code');
    return;
  }

  if (validPromos[promoCode]) {
    localStorage.setItem('appliedPromo', JSON.stringify(validPromos[promoCode]));
    document.getElementById('promoCode').value = '';
    document.getElementById('promoCode').placeholder = '✓ ' + promoCode + ' Applied!';
    updateOrderSummary();
    
    // Show success message
    const message = document.createElement('div');
    message.style.cssText = 'background: #2ecc71; color: white; padding: 0.75rem 1rem; border-radius: 6px; margin-top: 0.5rem; font-weight: 600;';
    message.textContent = '✓ Promo "' + promoCode + '" applied! ' + validPromos[promoCode].label;
    const promoInput = document.getElementById('promoCode');
    promoInput.parentElement.insertBefore(message, promoInput.nextSibling);
    
    // Remove message after 3 seconds
    setTimeout(() => message.remove(), 3000);
  } else {
    alert('Invalid promo code.\n\nValid codes:\n✓ FIRST20 - 20% Off\n✓ SAVE10 - 10% Off\n✓ SAVE20 - 20% Off\n✓ SAVE30 - 30% Off\n✓ FIRST50 - ₹50 Off');
  }
}

// ========== SETUP CHECKOUT AMOUNTS ==========
function setupCheckoutAmounts() {
  const total = document.getElementById('totalPrice')?.textContent || '₹0';
  const amount = total.replace('₹', '').replace(',', '');
  document.getElementById('payAmount').textContent = amount;
  document.getElementById('upiPayAmount').textContent = amount;
}

// ========== CHECKOUT MODAL ==========
function openCheckout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('active');
  // Reset forms
  document.getElementById('cardPaymentForm').reset();
  document.getElementById('upiPaymentForm').reset();
  document.getElementById('codPaymentForm').reset();
}

// ========== SWITCH PAYMENT TAB ==========
function switchPaymentTab(tab) {
  // Remove active class from all tabs and forms
  document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.payment-form').forEach(f => f.classList.remove('active'));

  // Add active class to selected tab and form
  event.target.classList.add('active');
  document.getElementById(tab + 'PaymentForm').classList.add('active');
}

// ========== CARD PAYMENT FORMATTING ==========
function formatCardNumber(input) {
  const value = input.value.replace(/\s/g, '');
  const formattedValue = value.replace(/(\d{4})/g, '$1 ').trim();
  input.value = formattedValue.substring(0, 19);
}

function formatExpiry(input) {
  const value = input.value.replace(/\D/g, '');
  if (value.length >= 2) {
    input.value = value.substring(0, 2) + '/' + value.substring(2, 4);
  } else {
    input.value = value;
  }
}

function updateCardDisplay() {
  const cardName = document.getElementById('cardName')?.value || 'YOUR NAME';
  const cardNumber = document.getElementById('cardNumber')?.value || '•••• •••• •••• ••••';
  const cardExpiry = document.getElementById('cardExpiry')?.value || 'MM/YY';

  document.getElementById('cardHolderDisplay').textContent = cardName.toUpperCase();
  
  // Mask card number display
  const lastFour = cardNumber.replace(/\s/g, '').slice(-4) || '••••';
  document.getElementById('cardNumberDisplay').textContent = `•••• •••• •••• ${lastFour}`;
  
  document.getElementById('cardExpiryDisplay').textContent = cardExpiry || 'MM/YY';
}

// ========== UPI SELECTION ==========
function selectUPI(method, element) {
  document.querySelectorAll('.upi-option').forEach(opt => opt.classList.remove('selected'));
  element.classList.add('selected');
  element.querySelector('input[type="radio"]').checked = true;
}

// ========== PROCESS PAYMENT ==========
function processPayment(event, paymentMethod) {
  event.preventDefault();

  // Validate payment method selection
  if (paymentMethod === 'card') {
    if (!validateCardPayment()) return;
  } else if (paymentMethod === 'upi') {
    if (!validateUPIPayment()) return;
  } else if (paymentMethod === 'cod') {
    if (!validateCODPayment()) return;
  }

  // Generate order
  generateOrder(paymentMethod);
}

// ========== VALIDATE CARD PAYMENT ==========
function validateCardPayment() {
  const cardName = document.getElementById('cardName').value;
  const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
  const cardExpiry = document.getElementById('cardExpiry').value;
  const cardCvv = document.getElementById('cardCvv').value;
  const cardZip = document.getElementById('cardZip').value;

  if (!cardName || cardName.trim().length < 3) {
    alert('Please enter a valid cardholder name');
    return false;
  }

  if (cardNumber.length !== 16) {
    alert('Card number must be 16 digits');
    return false;
  }

  if (!cardExpiry.match(/^\d{2}\/\d{2}$/)) {
    alert('Expiry date must be in MM/YY format');
    return false;
  }

  if (cardCvv.length < 3 || cardCvv.length > 4) {
    alert('CVV must be 3 or 4 digits');
    return false;
  }

  if (cardZip.length !== 6 || isNaN(cardZip)) {
    alert('Postal code must be 6 digits');
    return false;
  }

  return true;
}

// ========== VALIDATE UPI PAYMENT ==========
function validateUPIPayment() {
  const upiId = document.getElementById('upiId').value;
  const upiMethod = document.querySelector('input[name="upiMethod"]:checked');

  if (!upiMethod) {
    alert('Please select a UPI payment method');
    return false;
  }

  if (!upiId || !upiId.includes('@')) {
    alert('Please enter a valid UPI ID (format: yourname@upi)');
    return false;
  }

  return true;
}

// ========== VALIDATE COD PAYMENT ==========
function validateCODPayment() {
  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const address = document.getElementById('address').value;
  const city = document.getElementById('city').value;
  const state = document.getElementById('state').value;
  const pincode = document.getElementById('pincode').value;

  if (!fullName || fullName.trim().length < 3) {
    alert('Please enter a valid full name');
    return false;
  }

  if (!email || !email.includes('@')) {
    alert('Please enter a valid email address');
    return false;
  }

  if (!phone || phone.length !== 10) {
    alert('Phone number must be 10 digits');
    return false;
  }

  if (!address || address.trim().length < 5) {
    alert('Please enter a valid address');
    return false;
  }

  if (!city || !state) {
    alert('Please enter city and state');
    return false;
  }

  if (!pincode || pincode.length !== 6) {
    alert('Pincode must be 6 digits');
    return false;
  }

  return true;
}

// ========== GENERATE ORDER ==========
function generateOrder(paymentMethod) {
  // Generate Order ID
  const orderId = generateOrderId();
  
  // Calculate totals
  const subtotal = calculateSubtotal();
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;
  const discount = getAppliedDiscount();
  const total = subtotal + tax + shipping - discount;

  // Calculate delivery date (5-7 business days)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 6);

  // Create order data
  orderData = {
    orderId: orderId,
    items: JSON.parse(JSON.stringify(cart)),
    subtotal: subtotal,
    tax: tax,
    shipping: shipping,
    discount: discount,
    total: total,
    paymentMethod: paymentMethod,
    orderDate: new Date().toLocaleString('en-IN'),
    deliveryDate: deliveryDate.toLocaleDateString('en-IN'),
    status: 'Confirmed',
    userEmail: localStorage.getItem('userEmail') || 'customer@threadly.com'
  };

  // Save order to localStorage
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(orderData);
  localStorage.setItem('orders', JSON.stringify(orders));

  // Display confirmation
  displayOrderConfirmation();
}

// ========== GENERATE ORDER ID ==========
function generateOrderId() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  const orderId = `THD-${new Date().getFullYear()}-${String(timestamp).slice(-6)}${String(random).padStart(5, '0')}`;
  return orderId;
}

// ========== DISPLAY ORDER CONFIRMATION ==========
function displayOrderConfirmation() {
  // Hide all forms and show confirmation
  document.querySelectorAll('.payment-form').forEach(f => f.style.display = 'none');
  document.getElementById('orderConfirmation').classList.add('active');

  // Populate confirmation details
  document.getElementById('orderId').textContent = `#${orderData.orderId}`;
  document.getElementById('orderDate').textContent = orderData.orderDate;
  document.getElementById('orderTotal').textContent = `₹${orderData.total.toLocaleString('en-IN')}`;
  document.getElementById('paymentMethod').textContent = getPaymentMethodLabel(orderData.paymentMethod);
  document.getElementById('deliveryDate').textContent = orderData.deliveryDate;
}

// ========== GET PAYMENT METHOD LABEL ==========
function getPaymentMethodLabel(method) {
  const labels = {
    'card': 'Credit/Debit Card',
    'upi': 'UPI',
    'cod': 'Cash on Delivery'
  };
  return labels[method] || method;
}

// ========== COMPLETE ORDER ==========
function completeOrder() {
  // Clear cart
  cart = [];
  saveCart();
  
  // Close modal and redirect
  closeCheckout();
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 500);
}

// ========== DOWNLOAD INVOICE ==========
function downloadInvoice() {
  if (!orderData) return;

  let invoiceHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .invoice { max-width: 800px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #ff6b35; margin: 0; }
        .order-info { margin-bottom: 20px; padding: 10px; background: #f0f0f0; }
        .info-row { display: flex; justify-content: space-between; margin: 5px 0; }
        .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .items-table th { background: #ff6b35; color: white; padding: 10px; text-align: left; }
        .items-table td { padding: 10px; border-bottom: 1px solid #ddd; }
        .summary { margin-top: 20px; padding: 10px; background: #f0f0f0; }
        .summary-row { display: flex; justify-content: space-between; margin: 5px 0; font-weight: bold; }
        .total-row { background: #ff6b35; color: white; padding: 10px; margin-top: 10px; }
      </style>
    </head>
    <body>
      <div class="invoice">
        <div class="header">
          <h1>Threadly Invoice</h1>
        </div>
        <div class="order-info">
          <div class="info-row">
            <strong>Order ID:</strong>
            <span>#${orderData.orderId}</span>
          </div>
          <div class="info-row">
            <strong>Order Date:</strong>
            <span>${orderData.orderDate}</span>
          </div>
          <div class="info-row">
            <strong>Estimated Delivery:</strong>
            <span>${orderData.deliveryDate}</span>
          </div>
          <div class="info-row">
            <strong>Payment Method:</strong>
            <span>${getPaymentMethodLabel(orderData.paymentMethod)}</span>
          </div>
        </div>

        <h3>Order Items</h3>
        <table class="items-table">
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
          ${orderData.items.map(item => `
            <tr>
              <td>${item.name}</td>
              <td>${item.quantity}</td>
              <td>₹${item.price}</td>
              <td>₹${(item.price * item.quantity)}</td>
            </tr>
          `).join('')}
        </table>

        <div class="summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>₹${orderData.subtotal}</span>
          </div>
          <div class="summary-row">
            <span>Tax (18%):</span>
            <span>₹${orderData.tax}</span>
          </div>
          <div class="summary-row">
            <span>Shipping:</span>
            <span>${orderData.shipping === 0 ? 'Free' : '₹' + orderData.shipping}</span>
          </div>
          <div class="summary-row">
            <span>Discount:</span>
            <span>-₹${orderData.discount}</span>
          </div>
          <div class="summary-row total-row">
            <span>TOTAL AMOUNT:</span>
            <span>₹${orderData.total}</span>
          </div>
        </div>

        <p style="margin-top: 30px; text-align: center; color: #666;">
          Thank you for shopping with Threadly!<br>
          For support, visit www.threadly.com/support
        </p>
      </div>
    </body>
    </html>
  `;

  const printWindow = window.open('', '', 'height=600,width=800');
  printWindow.document.write(invoiceHTML);
  printWindow.document.close();
  printWindow.print();
}

// ========== SHOW POPUP ==========
function showPopup(message) {
  const popup = document.getElementById('popup');
  if (popup) {
    popup.textContent = message;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 2000);
  }
}

// ========== UPDATE USER INFO ==========
function updateUserInfo() {
  const authButtons = document.getElementById('authButtons');
  const userInfo = document.getElementById('userInfo');
  if (!authButtons || !userInfo) return;
  
  const userName = localStorage.getItem('username');
  
  if (userName) {
    authButtons.classList.add('hidden');
    userInfo.classList.remove('hidden');
    userInfo.innerHTML = `
      <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" class="user-avatar" alt="User" />
      <div class="user-name">${userName}</div>
      <button onclick="logout()" class="btn-logout">Logout</button>
    `;
  } else {
    authButtons.classList.remove('hidden');
    userInfo.classList.add('hidden');
  }
}

// ========== LOGOUT ==========
function logout() {
  localStorage.removeItem('username');
  localStorage.removeItem('userEmail');
  location.reload();
}
