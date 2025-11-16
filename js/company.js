// ================================================
// COMPANY.JS - Company/About Page Functionality
// Blog, About Info, Policies
// ================================================

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Load data from localStorage
  updateUserInfo();
  updateCartIconCount();
  
  // Setup search functionality
  setupSearch();
  
  // Initialize smooth scrolling
  initializeSmoothScrolling();
  
  // Initialize navbar functionality
  initializeNavbar();
  
  // Update user info and counts
  updateUserInfo();
  updateCartIconCount();
  updateWishlistCount();
});

// ========== USER INFO ==========
function updateUserInfo() {
  const authButtons = document.getElementById('authButtons');
  const userInfo = document.getElementById('userInfo');
  if (!authButtons || !userInfo) return;
  
  const userName = localStorage.getItem('username');
  
  if (userName) {
    authButtons.classList.add('hidden');
    userInfo.classList.remove('hidden');
    
    const userEmail = localStorage.getItem('userEmail') || 'user@threadly.com';
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    userInfo.innerHTML = `
      <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" class="user-avatar" alt="User" onclick="toggleUserDropdown()"/>
      <div class="user-name" onclick="toggleUserDropdown()">${userName}</div>
      
      <div id="userDropdown" class="user-dropdown">
        <div class="user-dropdown-header">
          <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="User">
          <div class="user-dropdown-info">
            <h4>${userName}</h4>
            <p>${userEmail}</p>
          </div>
        </div>
        
        <ul class="user-dropdown-menu">
          <li><a href="index.html"><i class="fas fa-home"></i> Home</a></li>
          <li><a href="products.html"><i class="fas fa-shopping-bag"></i> Shop</a></li>
          <li><a href="cart-new.html"><i class="fas fa-shopping-cart"></i> My Cart</a></li>
          ${orders.length > 0 ? `
            <li><div class="user-dropdown-divider"></div></li>
            <li><div class="user-dropdown-section-title">Order History</div></li>
            <li>
              <div class="orders-section">
                ${orders.map(order => `
                  <div class="order-item" onclick="viewOrderDetails('${order.orderId}')">
                    <div class="order-item-header">
                      <span class="order-item-id">${order.orderId}</span>
                      <span class="order-item-status">${order.status || 'Confirmed'}</span>
                    </div>
                    <div class="order-item-details">
                      ${order.orderDate.split(',')[0]}
                    </div>
                    <div class="order-item-amount">₹${order.total.toLocaleString('en-IN')}</div>
                  </div>
                `).join('')}
              </div>
            </li>
          ` : ''}
          <li><div class="user-dropdown-divider"></div></li>
          <li><button class="btn-logout" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</button></li>
        </ul>
      </div>
    `;
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      const dropdown = document.getElementById('userDropdown');
      const userInfoEl = document.getElementById('userInfo');
      if (dropdown && !userInfoEl.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  } else {
    authButtons.classList.remove('hidden');
    userInfo.classList.add('hidden');
  }
}

function toggleUserDropdown() {
  const dropdown = document.getElementById('userDropdown');
  if (dropdown) {
    dropdown.classList.toggle('active');
  }
}

function viewOrderDetails(orderId) {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const order = orders.find(o => o.orderId === orderId);
  
  if (order) {
    alert(`
Order Details:
━━━━━━━━━━━━━━━━━━━━━━━
Order ID: ${order.orderId}
Date: ${order.orderDate}
Status: ${order.status || 'Confirmed'}
━━━━━━━━━━━━━━━━━━━━━━━
Items: ${order.items.length}
Subtotal: ₹${order.subtotal}
Tax: ₹${order.tax}
Shipping: ${order.shipping === 0 ? 'Free' : '₹' + order.shipping}
Discount: ₹${order.discount}
━━━━━━━━━━━━━━━━━━━━━━━
Total: ₹${order.total}
Payment: ${getPaymentMethodLabel(order.paymentMethod)}
Delivery: ${order.deliveryDate}
━━━━━━━━━━━━━━━━━━━━━━━
    `);
  }
}

function getPaymentMethodLabel(method) {
  const labels = {
    'card': 'Credit/Debit Card',
    'upi': 'UPI',
    'cod': 'Cash on Delivery'
  };
  return labels[method] || method;
}

function logout() {
  localStorage.removeItem('username');
  localStorage.removeItem('userEmail');
  location.reload();
}

// ========== CART MANAGEMENT ==========
function getCartItemCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  return cart.reduce((total, item) => total + (parseInt(item.quantity) || 1), 0);
}

function updateCartIconCount() {
  const span = document.getElementById('cartItemCount');
  if (span) {
    const count = getCartItemCount();
    span.textContent = count > 0 ? count : '0';
    if (count > 0) {
      span.classList.add('has-items');
    } else {
      span.classList.remove('has-items');
    }
  }
}

// ========== SEARCH FUNCTIONALITY ==========
function setupSearch() {
  const searchForm = document.querySelector('.search-bar');
  if (!searchForm) return;
  
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = searchForm.querySelector('input').value.trim();
    if (searchTerm.length > 0) {
      performSearch(searchTerm);
    }
  });
}

function performSearch(searchTerm) {
  // Store search term and navigate to products page
  localStorage.setItem('searchTerm', searchTerm);
  window.location.href = 'products.html';
}

// ========== POPUP NOTIFICATION ==========
function showPopup(message) {
  const popup = document.getElementById('popup');
  if (popup) {
    popup.textContent = message;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 2500);
  }
}

// ========== SMOOTH SCROLLING ==========
function initializeSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ========== NAVBAR FUNCTIONALITY ==========
function initializeNavbar() {
  const navbar = document.querySelector('.navbar');
  
  // Add scroll effect to navbar
  let ticking = false;
  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    ticking = false;
  }
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  });
  
  // Highlight active navigation link
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPath = window.location.pathname;
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath.split('/').pop() || 
        (currentPath.includes('company') && href === 'company.html')) {
      link.classList.add('active');
    }
  });
}

// ========== WISHLIST FUNCTIONALITY ==========
function addToWishlist(product) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  const existingIndex = wishlist.findIndex(item => item.id === product.id);
  
  if (existingIndex > -1) {
    wishlist.splice(existingIndex, 1);
    showPopup(`${product.name} removed from wishlist`);
    updateWishlistCount();
    return false;
  } else {
    wishlist.push(product);
    showPopup(`✓ ${product.name} added to wishlist!`);
    updateWishlistCount();
    return true;
  }
}

function isInWishlist(productId) {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  return wishlist.some(item => item.id === productId);
}

function removeFromWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  wishlist = wishlist.filter(item => item.id !== productId);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
}

function updateWishlistCount() {
  const wishlistCount = document.querySelector('.wishlist-count');
  if (wishlistCount) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? 'inline' : 'none';
  }
}

// ========== SCROLL TO TOP ==========
document.addEventListener('DOMContentLoaded', () => {
  const button = document.createElement('button');
  button.id = 'scrollToTop';
  button.className = 'scroll-to-top';
  button.innerHTML = '↑';
  button.title = 'Scroll to Top';
  document.body.appendChild(button);
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.classList.add('show');
    } else {
      button.classList.remove('show');
    }
  });
  
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// ========== ADD CSS FOR SCROLL TO TOP BUTTON ==========
const style = document.createElement('style');
style.textContent = `
  #scrollToTop {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 45px;
    height: 45px;
    background: linear-gradient(135deg, var(--secondary), var(--secondary-light));
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  #scrollToTop.show {
    opacity: 1;
    visibility: visible;
  }
  
  #scrollToTop:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
  }
`;
document.head.appendChild(style);
