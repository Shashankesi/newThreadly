// ================================================
// SUPPORT.JS - Support Page Functionality
// Contact Forms, FAQs, Returns Processing
// ================================================

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Load data from localStorage
  updateUserInfo();
  updateCartIconCount();
  
  // Setup search functionality
  setupSearch();
  
  // Initialize FAQ accordion
  initializeFAQs();
  
  // Initialize scroll to top button
  setupScrollToTop();
  
  // Setup contact form
  setupContactForm();
  
  // Initialize navbar functionality
  initializeNavbar();
});

// ========== FAQ ACCORDION FUNCTIONALITY ==========
function initializeFAQs() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    if (question) {
      question.addEventListener('click', () => {
        // Close other open FAQs
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
          }
        });
        
        // Toggle current FAQ
        item.classList.toggle('active');
      });
    }
  });
}

// ========== CONTACT FORM HANDLING ==========
function setupContactForm() {
  const form = document.getElementById('contactForm');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString()
      };
      
      // Validate form
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showPopup('Please fill in all required fields');
        return;
      }
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        showPopup('Please enter a valid email address');
        return;
      }
      
      // Save to localStorage
      let messages = JSON.parse(localStorage.getItem('supportMessages') || '[]');
      messages.push(formData);
      localStorage.setItem('supportMessages', JSON.stringify(messages));
      
      // Show success message
      showPopup('✓ Your message has been sent! We\'ll respond within 24 hours.');
      
      // Reset form
      form.reset();
      
      // Clear form after brief delay
      setTimeout(() => {
        form.reset();
      }, 500);
    });
  }
}

// ========== SCROLL TO SECTION FUNCTION ==========
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// ========== LIVE CHAT INITIALIZATION ==========
function initiateLiveChat() {
  showPopup('Live chat feature coming soon! Please use email or phone support.');
}

// ========== SUPPORT SEARCH ==========
function setupSupportSearch() {
  const searchForm = document.querySelector('.support-search-bar');
  const searchInput = document.getElementById('supportSearchInput');
  
  if (!searchForm || !searchInput) return;
  
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm.length === 0) return;
    
    // Search in FAQs
    searchInFAQs(searchTerm);
  });
}

function searchInFAQs(searchTerm) {
  const faqItems = document.querySelectorAll('.faq-item');
  let found = false;
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question h4');
    const answer = item.querySelector('.faq-answer p');
    
    if (!question || !answer) return;
    
    const questionText = question.textContent.toLowerCase();
    const answerText = answer.textContent.toLowerCase();
    
    if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
      item.classList.add('active');
      found = true;
    } else {
      item.classList.remove('active');
    }
  });
  
  if (!found) {
    showPopup('No results found. Please try a different search term.');
  }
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

// ========== SCROLL TO TOP ==========
function setupScrollToTop() {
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
        (currentPath.includes('support') && href === 'support.html')) {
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

function updateWishlistCount() {
  const wishlistCount = document.querySelector('.wishlist-count');
  if (wishlistCount) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? 'inline' : 'none';
  }
}

// Initialize support search when page loads
document.addEventListener('DOMContentLoaded', () => {
  setupSupportSearch();
});
