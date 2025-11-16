// ================================================
// MAIN.JS - Comprehensive E-Commerce Functionality
// Cart, Search, Filters, Product Display, Animations
// ================================================

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Load data from localStorage
  updateUserInfo();
  updateCartIconCount();
  
  // Initialize slider on home page
  if (document.querySelector('.hero-slider')) {
    initSlider();
  }
  
  // Load products on home page
  if (document.getElementById('productGrid')) {
    loadHomepageProducts();
  }
  
  // Setup search functionality
  setupSearch();
  
  // Setup scroll to top button
  setupScrollToTop();
});

// ========== HERO SLIDER ==========
function initSlider() {
  // Delegate to the newer initializeHeroSlider implementation if available
  if (typeof initializeHeroSlider === 'function') {
    initializeHeroSlider();
    return;
  }

  // Fallback: basic slider behavior for older pages
  let slideIndex = 0;
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  if (slides.length === 0) return;

  function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[slideIndex % slides.length].classList.add('active');
  }

  function nextSlide() { slideIndex++; showSlide(slideIndex); }
  function prevSlide() { slideIndex = (slideIndex - 1 + slides.length) % slides.length; showSlide(slideIndex); }

  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);

  // Auto-play slider (fallback)
  setInterval(nextSlide, 5000);
  showSlide(slideIndex);
}

// ========== RENDER PRODUCTS ==========
function renderProducts(productsArray, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  
  grid.innerHTML = '';
  
  if (productsArray.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found.</p>';
    return;
  }
  
  productsArray.forEach(product => {
    const discount = Math.floor(Math.random() * 30) + 10;
    const isLiked = isInWishlist(product.id);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image || 'https://via.placeholder.com/300'}" alt="${product.name}" />
        ${product.recommended ? `<div class="product-badge">⭐ Recommended</div>` : ''}
        <button class="wishlist-btn-card ${isLiked ? 'active' : ''}" onclick="toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})" title="Add to Wishlist">
          ${isLiked ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <span>${renderStars(product.rating)}</span>
          <span class="review-count">(${product.reviews} reviews)</span>
        </div>
        <div class="product-price">
          <span class="current-price">₹${product.price}</span>
        </div>
        <div class="product-actions">
          <button class="btn-add-cart" onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
            Add to Cart
          </button>
          <button class="btn-view-details" onclick="showProductDetail(${JSON.stringify(product).replace(/"/g, '&quot;')})">
            Details
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '⭐';
  }
  if (hasHalf) stars += '✨';
  
  return stars;
}

// ========== ENHANCED PRODUCT DETAIL MODAL ==========
function showProductDetail(product) {
  const modal = document.getElementById('productDetailModal');
  if (!modal) {
    createProductDetailModal();
  }
  
  const modal2 = document.getElementById('productDetailModal');
  modal2.style.display = 'block';
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
  
  // Populate product details
  document.getElementById('detailImage').src = product.image;
  document.getElementById('detailImage').alt = product.name;
  document.getElementById('detailName').textContent = product.name;
  document.getElementById('detailCategory').textContent = product.category.toUpperCase();
  document.getElementById('detailRating').innerHTML = `
    <div class="rating-stars">${renderStars(product.rating)}</div>
    <div class="rating-text">${product.rating}/5 • ${product.reviews} reviews</div>
  `;
  document.getElementById('detailPrice').innerHTML = `
    <span class="current-price">₹${product.price}</span>
    <span class="stock-status ${product.stock > 10 ? 'in-stock' : 'low-stock'}">
      ${product.stock > 10 ? '✅ In Stock' : '⚠️ Only ' + product.stock + ' left'}
    </span>
  `;
  document.getElementById('detailDesc').textContent = product.description;
  
  // Enhanced specifications
  document.getElementById('detailSpecs').innerHTML = `
    <div class="spec-grid">
      <div class="spec-item">
        <strong>Material:</strong>
        <span>${product.material}</span>
      </div>
      <div class="spec-item">
        <strong>Stock:</strong>
        <span>${product.stock} items available</span>
      </div>
      <div class="spec-item">
        <strong>Delivery:</strong>
        <span>${product.delivery}</span>
      </div>
      <div class="spec-item">
        <strong>Category:</strong>
        <span>${product.category}</span>
      </div>
    </div>
  `;
  
  // Populate size selector
  const sizeSelector = document.getElementById('sizeSelector');
  sizeSelector.innerHTML = '';
  if (product.sizes && product.sizes.length > 0) {
    product.sizes.forEach(size => {
      const option = document.createElement('button');
      option.className = 'size-option';
      option.textContent = size;
      option.onclick = function() {
        document.querySelectorAll('#sizeSelector .size-option').forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
      };
      if (size === product.sizes[0]) option.classList.add('selected');
      sizeSelector.appendChild(option);
    });
  }
  
  // Populate color selector
  const colorSelector = document.getElementById('colorSelector');
  colorSelector.innerHTML = '';
  if (product.colors && product.colors.length > 0) {
    product.colors.forEach((color, index) => {
      const option = document.createElement('button');
      option.className = 'color-option';
      option.textContent = color;
      option.onclick = function() {
        document.querySelectorAll('#colorSelector .color-option').forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
      };
      if (index === 0) option.classList.add('selected');
      colorSelector.appendChild(option);
    });
  }
  
  // Quantity selector
  const quantityInput = document.getElementById('quantityInput');
  quantityInput.value = 1;
  quantityInput.max = Math.min(product.stock, 10);
  
  // Setup add to cart button
  document.getElementById('addToCartModal').onclick = () => {
    const selectedSize = document.querySelector('#sizeSelector .size-option.selected')?.textContent || 'One Size';
    const selectedColor = document.querySelector('#colorSelector .color-option.selected')?.textContent || product.colors?.[0] || 'Default';
    const quantity = parseInt(quantityInput.value) || 1;
    
    // Add multiple items to cart
    for (let i = 0; i < quantity; i++) {
      addToCart({...product, selectedColor}, selectedSize);
    }
    
    showPopup(`${quantity} × ${product.name} added to cart!`);
    modal2.style.display = 'none';
    document.body.style.overflow = 'auto';
  };
  
  // Setup wishlist button
  document.getElementById('addToWishlistModal').onclick = () => {
    if (addToWishlist(product)) {
      showPopup('Added to wishlist!');
      document.getElementById('addToWishlistModal').innerHTML = '💖 Added to Wishlist';
    } else {
      removeFromWishlist(product.id);
      showPopup('Removed from wishlist');
      document.getElementById('addToWishlistModal').innerHTML = '🤍 Add to Wishlist';
    }
  };
  
  // Check if already in wishlist
  document.getElementById('addToWishlistModal').innerHTML = isInWishlist(product.id) ? 
    '💖 Added to Wishlist' : '🤍 Add to Wishlist';
}

function createProductDetailModal() {
  if (document.getElementById('productDetailModal')) return;
  
  const modal = document.createElement('div');
  modal.id = 'productDetailModal';
  modal.className = 'product-detail-modal';
  modal.innerHTML = `
    <div class="product-detail-overlay"></div>
    <div class="product-detail-content">
      <button class="close-detail" onclick="closeProductDetail()" title="Close">&times;</button>
      
      <div class="product-detail-layout">
        <div class="product-detail-image-section">
          <div class="product-image-container">
            <img id="detailImage" src="" alt="Product" />
            <div class="product-badge-detail" id="detailBadge"></div>
          </div>
        </div>
        
        <div class="product-detail-info-section">
          <div class="product-detail-header">
            <div class="product-category" id="detailCategory"></div>
            <h1 id="detailName"></h1>
            <div class="product-detail-rating" id="detailRating"></div>
            <div class="product-detail-price" id="detailPrice"></div>
          </div>
          
          <div class="product-description" id="detailDesc"></div>
          
          <div class="product-options">
            <div class="option-group" id="sizeGroup">
              <label class="option-label">Size:</label>
              <div class="options" id="sizeSelector"></div>
            </div>
            
            <div class="option-group" id="colorGroup">
              <label class="option-label">Color:</label>
              <div class="options" id="colorSelector"></div>
            </div>
            
            <div class="option-group">
              <label class="option-label">Quantity:</label>
              <div class="quantity-controls">
                <button class="qty-btn" onclick="changeQuantity(-1)">−</button>
                <input type="number" id="quantityInput" value="1" min="1" max="10" readonly>
                <button class="qty-btn" onclick="changeQuantity(1)">+</button>
              </div>
            </div>
          </div>
          
          <div class="product-specifications">
            <h3>Product Details</h3>
            <div id="detailSpecs"></div>
          </div>
          
          <div class="product-actions">
            <button class="btn-add-to-cart-modal" id="addToCartModal">
              🛒 Add to Cart
            </button>
            <button class="btn-wishlist-modal" id="addToWishlistModal">
              🤍 Add to Wishlist
            </button>
            <button class="btn-buy-now-modal" onclick="buyNow()">
              ⚡ Buy Now
            </button>
          </div>
          
          <div class="product-features">
            <div class="feature-item">
              <span class="feature-icon">🚚</span>
              <span class="feature-text">Free Shipping</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">↩️</span>
              <span class="feature-text">Easy Returns</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🔒</span>
              <span class="feature-text">Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('product-detail-overlay')) {
      closeProductDetail();
    }
  });
}

function closeProductDetail() {
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Quantity control functions
function changeQuantity(change) {
  const input = document.getElementById('quantityInput');
  const current = parseInt(input.value) || 1;
  const max = parseInt(input.max) || 10;
  const newValue = Math.max(1, Math.min(max, current + change));
  input.value = newValue;
}

// Buy now function
function buyNow() {
  const quantityInput = document.getElementById('quantityInput');
  const quantity = parseInt(quantityInput.value) || 1;
  showPopup(`Redirecting to checkout for ${quantity} item(s)...`);
  // Here you would typically redirect to checkout page
  setTimeout(() => {
    closeProductDetail();
  }, 1500);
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

function addToCart(product, selectedSize = 'One Size') {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  const existingIndex = cart.findIndex(item => 
    String(item.id) === String(product.id) && item.size === selectedSize
  );
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity = parseInt(cart[existingIndex].quantity) + 1;
  } else {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      size: selectedSize,
      category: product.category
    };
    cart.push(cartItem);
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  showPopup(`✓ ${product.name} added to cart!`);
  updateCartIconCount();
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

function openModal() {
  const modal = document.getElementById('authModal');
  if (modal) modal.style.display = 'block';
}

function closeModal() {
  const modal = document.getElementById('authModal');
  if (modal) modal.style.display = 'none';
}

function logout() {
  localStorage.removeItem('username');
  localStorage.removeItem('userEmail');
  location.reload();
}

// ========== POPUP NOTIFICATION ==========
function showPopup(message) {
  const popup = document.getElementById('popup');
  if (popup) {
    popup.textContent = message;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 2000);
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
  // Search through all products
  const allProducts = getAllProducts();
  const results = allProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Store search results and navigate to products page or show modal
  localStorage.setItem('searchResults', JSON.stringify(results));
  if (document.getElementById('productGrid')) {
    renderProducts(results, 'productGrid');
  } else {
    // Navigate to products page
    window.location.href = 'products.html';
  }
}

// ========== PRODUCT FILTERING ==========
function filterByCategory(category) {
  const products = category === 'All' ? getAllProducts() : getProductsByCategory(category);
  renderProducts(products, 'productGrid');
}

function filterByPrice(maxPrice) {
  const allProducts = getAllProducts();
  const filtered = allProducts.filter(p => p.price <= maxPrice);
  renderProducts(filtered, 'productGrid');
}

function sortProducts(sortBy) {
  let products = getAllProducts();
  
  switch(sortBy) {
    case 'price-asc':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      products.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      products.reverse();
      break;
  }
  
  renderProducts(products, 'productGrid');
}

// ========== HOMEPAGE PRODUCTS ==========
function loadHomepageProducts() {
  // Load featured products (recommended items) - 4 products only
  if (document.getElementById('productGrid')) {
    const allProducts = getAllProducts();
    const featuredProducts = allProducts
      .filter(p => p.recommended)
      .slice(0, 4);
    
    // If not enough recommended, add high-rated ones
    if (featuredProducts.length < 4) {
      const additionalProducts = allProducts
        .filter(p => !p.recommended && p.rating >= 4.5)
        .slice(0, 4 - featuredProducts.length);
      featuredProducts.push(...additionalProducts);
    }
    
    renderProducts(featuredProducts, 'productGrid');
  }

  // Load trending products (high ratings) - 5 products
  if (document.getElementById('trendingGrid')) {
    const allProducts = getAllProducts();
    const trendingProducts = allProducts
      .sort((a, b) => (b.reviews || 0) - (a.reviews || 0))
      .slice(0, 5);
    renderProducts(trendingProducts, 'trendingGrid');
  }

  // Load flash sale products (low price) - 4 products only
  if (document.getElementById('flashSaleGrid')) {
    const allProducts = getAllProducts();
    const flashProducts = allProducts
      .filter(p => p.price < 2000)
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);
    renderProducts(flashProducts, 'flashSaleGrid');
  }
}

// ========== DATA.JS COMPATIBILITY FUNCTIONS ==========
// These functions ensure compatibility with the new data.js structure
function getAllProducts() {
  if (typeof PRODUCTS !== 'undefined') {
    // Use data from data.js
    const all = [];
    for (let category in PRODUCTS) {
      all.push(...PRODUCTS[category]);
    }
    return all;
  }
  // Fallback to database.js if available
  return typeof getAllProductsFromDB === 'function' ? getAllProductsFromDB() : [];
}

function getRecommendedProducts(limit = 8) {
  const allProducts = getAllProducts();
  return allProducts
    .filter(p => p.recommended)
    .slice(0, limit);
}

function getProductsByCategory(category) {
  if (typeof PRODUCTS !== 'undefined' && PRODUCTS[category]) {
    return PRODUCTS[category];
  }
  return [];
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

// ========== MODAL CLOSE ON OUTSIDE CLICK ==========
window.addEventListener('click', (e) => {
  const authModal = document.getElementById('authModal');
  if (e.target === authModal) {
    closeModal();
  }
});

// ========== COUNTDOWN TIMER ==========
function setupCountdown(endTime = new Date(Date.now() + 24 * 60 * 60 * 1000)) {
  const countdownElements = document.querySelectorAll('.countdown-item');
  
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endTime - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    if (countdownElements.length >= 4) {
      countdownElements[0].querySelector('.countdown-value').textContent = String(days).padStart(2, '0');
      countdownElements[1].querySelector('.countdown-value').textContent = String(hours).padStart(2, '0');
      countdownElements[2].querySelector('.countdown-value').textContent = String(minutes).padStart(2, '0');
      countdownElements[3].querySelector('.countdown-value').textContent = String(seconds).padStart(2, '0');
    }
    
    if (distance < 0) {
      clearInterval(countdownInterval);
    }
  }
  
  updateCountdown();
  const countdownInterval = setInterval(updateCountdown, 1000);
}

// Start countdown on page load
if (document.querySelector('.countdown')) {
  document.addEventListener('DOMContentLoaded', () => {
    setupCountdown();
  });
}

// ========== FEATURED PRODUCTS FOR HOME PAGE ==========
// Load random featured products for home page
function loadFeaturedProducts() {
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;
  
  // Get all products from all categories
  const allProducts = [];
  if (window.PRODUCTS) {
    allProducts.push(...PRODUCTS.mens);
    allProducts.push(...PRODUCTS.womens);
    allProducts.push(...PRODUCTS.accessories);
  }
  
  if (allProducts.length === 0) {
    productGrid.innerHTML = '<p class="loading-message">Loading featured products...</p>';
    return;
  }
  
  // Shuffle and get 8 random products
  const shuffled = allProducts.sort(() => 0.5 - Math.random());
  const featuredProducts = shuffled.slice(0, 8);
  
  // Render featured products
  productGrid.innerHTML = featuredProducts.map(product => `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-overlay">
          <button class="btn-quick-view" onclick="showProductDetail('${product.id}', '${product.category}')">
            <i class="fas fa-eye"></i> Quick View
          </button>
        </div>
        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">
            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
          </div>
          <span class="rating-count">(${product.reviews || Math.floor(Math.random() * 100) + 20})</span>
        </div>
        <div class="product-price">
          <span class="current-price">₹${product.price.toLocaleString()}</span>
          ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice.toLocaleString()}</span>` : ''}
        </div>
        <button class="btn-add-to-cart" onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
  
  // Add subtle animation to cards
  const cards = productGrid.querySelectorAll('.product-card');
  cards.forEach((card, index) => {
    card.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;
    card.style.opacity = '0';
  });
}

// Initialize featured products on home page
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on the home page
  const isHomePage = window.location.pathname.includes('index.html') || 
                     window.location.pathname === '/' || 
                     window.location.pathname.endsWith('/') ||
                     window.location.pathname.endsWith('/index.html');
  
  if (isHomePage) {
    // Initialize all home page functionality
    setTimeout(() => {
      initializeHomePage();
    }, 100);
  }
  
  // Initialize navbar functionality
  initializeNavbar();
  
  // Initialize search functionality
  setupSearch();
  
  // Initialize smooth scrolling
  initializeSmoothScrolling();
  
  // Update user info and counts
  updateUserInfo();
  updateCartIconCount();
  updateWishlistCount();
});

// Initialize all home page components
function initializeHomePage() {
  loadHomepageProducts();
  initializeHeroSlider();
  initializeTestimonials();
  setupCountdown();
}

// Enhanced hero slider functionality
function initializeHeroSlider() {
  const heroSlider = document.getElementById('heroSlider');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('sliderDots');
  
  if (!heroSlider) return;
  
  const slides = heroSlider.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  let autoSlideInterval = null;
  const AUTOPLAY_DELAY = 5000;

  // Prevent double initialization
  if (heroSlider.dataset.initialized === 'true') return;
  heroSlider.dataset.initialized = 'true';
  
  // Create dots
  if (dotsContainer) {
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }
  
  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    document.querySelectorAll('.slider-dot')[currentSlide]?.classList.remove('active');
    
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.slider-dot')[currentSlide]?.classList.add('active');
  }
  
  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  }
  
  function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prev);
  }
  
  // Event listeners
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  
  // Auto-slide with pause/resume on hover and when tab hidden
  function startAuto() {
    if (autoSlideInterval) return;
    autoSlideInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
  }

  function stopAuto() {
    if (autoSlideInterval) {
      clearInterval(autoSlideInterval);
      autoSlideInterval = null;
    }
  }

  startAuto();

  // Pause on hover (desktop)
  heroSlider.addEventListener('mouseenter', stopAuto);
  heroSlider.addEventListener('mouseleave', startAuto);

  // Pause when page is not visible to save CPU
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAuto(); else startAuto();
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });
}

// Load trending products
function loadTrendingProducts() {
  const trendingGrid = document.getElementById('trendingGrid');
  if (!trendingGrid) return;
  
  const allProducts = [];
  if (window.PRODUCTS) {
    allProducts.push(...PRODUCTS.mens);
    allProducts.push(...PRODUCTS.womens);
    allProducts.push(...PRODUCTS.accessories);
  }
  
  if (allProducts.length === 0) return;
  
  // Get products with high ratings or recent additions
  const trendingProducts = allProducts
    .filter(p => p.rating >= 4.5)
    .sort(() => 0.5 - Math.random())
    .slice(0, 12);
  
  trendingGrid.innerHTML = trendingProducts.map(product => `
    <div class="trending-product-card" onclick="showProductDetail('${product.id}', '${product.category}')">
      <div class="trending-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="trending-badge">🔥 Trending</div>
      </div>
      <div class="trending-info">
        <h4>${product.name}</h4>
        <div class="trending-price">₹${product.price.toLocaleString()}</div>
        <div class="trending-rating">
          ${'★'.repeat(Math.floor(product.rating))} ${product.rating}
        </div>
      </div>
    </div>
  `).join('');
}

// Load flash sale products
function loadFlashSaleProducts() {
  const flashGrid = document.getElementById('flashSaleGrid');
  if (!flashGrid) return;
  
  const allProducts = [];
  if (window.PRODUCTS) {
    allProducts.push(...PRODUCTS.mens);
    allProducts.push(...PRODUCTS.womens);
    allProducts.push(...PRODUCTS.accessories);
  }
  
  if (allProducts.length === 0) return;
  
  // Get random products for flash sale
  const flashProducts = allProducts
    .sort(() => 0.5 - Math.random())
    .slice(0, 6);
  
  flashGrid.innerHTML = flashProducts.map(product => {
    const discountPrice = Math.floor(product.price * 0.7); // 30% off
    return `
      <div class="flash-product-card" onclick="showProductDetail('${product.id}', '${product.category}')">
        <div class="flash-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="flash-discount">30% OFF</div>
        </div>
        <div class="flash-info">
          <h4>${product.name}</h4>
          <div class="flash-prices">
            <span class="flash-sale-price">₹${discountPrice.toLocaleString()}</span>
            <span class="flash-original-price">₹${product.price.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Enhanced search functionality
function setupSearch() {
  const searchForm = document.querySelector('.search-bar');
  const searchInput = document.getElementById('searchInput');
  
  if (!searchForm || !searchInput) return;
  
  // Search on form submit
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.trim();
    if (searchTerm.length > 0) {
      performSearch(searchTerm);
    }
  });
  
  // Live search suggestions
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const searchTerm = e.target.value.trim();
    
    if (searchTerm.length > 2) {
      searchTimeout = setTimeout(() => {
        showSearchSuggestions(searchTerm);
      }, 300);
    } else {
      hideSearchSuggestions();
    }
  });
  
  // Hide suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchForm.contains(e.target)) {
      hideSearchSuggestions();
    }
  });
}

// Show search results in modal
function showSearchResultsModal(results, searchTerm) {
  // Create or get modal
  let modal = document.getElementById('searchResultsModal');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'searchResultsModal';
    modal.className = 'search-results-modal';
    modal.innerHTML = `
      <div class="search-results-overlay" onclick="closeSearchResultsModal()"></div>
      <div class="search-results-content">
        <div class="search-results-header">
          <h2 id="searchResultsTitle"></h2>
          <button class="close-search-results" onclick="closeSearchResultsModal()" title="Close">✕</button>
        </div>
        <div class="search-results-grid" id="searchResultsGrid"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  
  // Update modal content
  document.getElementById('searchResultsTitle').textContent = `Search Results for "${searchTerm}" (${results.length} found)`;
  const grid = document.getElementById('searchResultsGrid');
  grid.innerHTML = results.map(product => {
    const isLiked = isInWishlist(product.id);
    return `
      <div class="search-result-item">
        <div class="search-result-image">
          <img src="${product.image}" alt="${product.name}">
          <button class="wishlist-btn-card ${isLiked ? 'active' : ''}" onclick="toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})" title="Add to Wishlist">
            ${isLiked ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="search-result-info">
          <h3>${product.name}</h3>
          <div class="search-result-rating">
            <span>${renderStars(product.rating)}</span>
            <span>(${product.reviews} reviews)</span>
          </div>
          <div class="search-result-price">₹${product.price}</div>
          <div class="search-result-actions">
            <button class="btn-add-cart" onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">Add to Cart</button>
            <button class="btn-view-details" onclick="showProductDetail(${JSON.stringify(product).replace(/"/g, '&quot;')})">Details</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSearchResultsModal() {
  const modal = document.getElementById('searchResultsModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function showSearchSuggestions(searchTerm) {
  const allProducts = getAllProducts();
  const suggestions = allProducts
    .filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, 5);
  
  let suggestionsContainer = document.getElementById('searchSuggestions');
  if (!suggestionsContainer) {
    suggestionsContainer = document.createElement('div');
    suggestionsContainer.id = 'searchSuggestions';
    suggestionsContainer.className = 'search-suggestions';
    document.querySelector('.search-bar').appendChild(suggestionsContainer);
  }
  
  if (suggestions.length > 0) {
    suggestionsContainer.innerHTML = suggestions.map(product => `
      <div class="suggestion-item" onclick="selectSearchProduct('${product.id}', '${product.category}')">
        <img src="${product.image}" alt="${product.name}">
        <div class="suggestion-info">
          <div class="suggestion-name">${product.name}</div>
          <div class="suggestion-price">₹${product.price.toLocaleString()}</div>
        </div>
      </div>
    `).join('');
    suggestionsContainer.style.display = 'block';
  } else {
    hideSearchSuggestions();
  }
}

// Hide search suggestions
function hideSearchSuggestions() {
  const suggestionsContainer = document.getElementById('searchSuggestions');
  if (suggestionsContainer) {
    suggestionsContainer.style.display = 'none';
  }
}

// Select search product - Opens in modal
function selectSearchProduct(productId, category) {
  hideSearchSuggestions();
  
  // Get all products and find the one with matching ID
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.id === productId);
  
  if (product) {
    // Open product in modal/popup
    showProductDetail(product);
  }
}

// Enhanced perform search - Opens results in modal
function performSearch(searchTerm) {
  const allProducts = getAllProducts();
  const results = allProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  hideSearchSuggestions();
  
  if (results.length === 0) {
    alert(`No products found for "${searchTerm}"\n\nTry searching for:\n• Shirts\n• Shoes\n• Dresses\n• Accessories`);
    return;
  }
  
  // Show search results in a modal
  showSearchResultsModal(results, searchTerm);
}

// Initialize testimonials slider
function initializeTestimonials() {
  const testimonials = document.querySelectorAll('.testimonial');
  if (testimonials.length === 0) return;
  
  let currentTestimonial = 0;
  
  function nextTestimonial() {
    testimonials[currentTestimonial].classList.remove('active');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    testimonials[currentTestimonial].classList.add('active');
  }
  
  // Auto-rotate testimonials
  setInterval(nextTestimonial, 4000);
}

// Initialize navbar functionality
function initializeNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navCenter = document.querySelector('.nav-center');
  
  // Mobile menu toggle
  if (mobileMenuBtn && navCenter) {
    mobileMenuBtn.addEventListener('click', () => {
      navCenter.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (navCenter.classList.contains('active')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navCenter.classList.remove('active');
        mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
      }
    });
  }
  
  // Add scroll effect to navbar with throttling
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
        (currentPath.includes('index') && href === 'index.html') ||
        (currentPath === '/' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Enhanced countdown timer
function setupCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
  
  // Set countdown end time (24 hours from now)
  const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);
  
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endTime - now;
    
    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    } else {
      // Countdown expired, reset to 24 hours
      const newEndTime = new Date().getTime() + (24 * 60 * 60 * 1000);
      localStorage.setItem('countdownEnd', newEndTime);
    }
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ========== WISHLIST FUNCTIONALITY ==========
function addToWishlist(product) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  const existingIndex = wishlist.findIndex(item => item.id === product.id);
  
  if (existingIndex > -1) {
    // Already in wishlist, remove it
    wishlist.splice(existingIndex, 1);
    showPopup(`${product.name} removed from wishlist`);
    updateWishlistCount();
    return false;
  } else {
    // Add to wishlist
    wishlist.push(product);
    showPopup(`✓ ${product.name} added to wishlist!`);
    updateWishlistCount();
    return true;
  }
}

function removeFromWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  wishlist = wishlist.filter(item => item.id !== productId);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
}

function isInWishlist(productId) {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  return wishlist.some(item => item.id === productId);
}

function toggleWishlist(product) {
  addToWishlist(product);
  // Update button state in product cards
  const buttons = document.querySelectorAll(`[data-product-id="${product.id}"] .wishlist-btn-card`);
  buttons.forEach(btn => {
    if (isInWishlist(product.id)) {
      btn.classList.add('active');
      btn.innerHTML = '❤️';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '🤍';
    }
  });
}

function updateWishlistCount() {
  const wishlistCount = document.querySelector('.wishlist-count');
  if (wishlistCount) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? 'inline' : 'none';
  }
}

// Add smooth scrolling to anchor links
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
