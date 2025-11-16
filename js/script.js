// ============================================
// THREADLY E-COMMERCE - MAIN SCRIPT
// Global functions, cart management, UI logic
// ============================================

// ========== MODAL FUNCTIONS ==========
function openModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.style.display = "block";
}

function closeModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.style.display = "none";
}

function logout() {
  localStorage.removeItem("username");
  localStorage.removeItem("userEmail");
  location.reload();
}

// ========== USER INFO FUNCTIONS ==========
function updateUserInfo() {
  const userInfo = document.getElementById("userInfo");
  if (!userInfo) return;

  const userName = localStorage.getItem("username");

  if (userName) {
    userInfo.innerHTML = `
      <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" class="user-avatar" alt="User" />
      <div class="user-name">Hello, ${userName}</div>
      <ul class="user-menu">
        <li><a href="dashboard.html">Dashboard</a></li>
        <li><a href="#" onclick="logout()">Logout</a></li>
      </ul>
    `;
  } else {
    userInfo.innerHTML = `
      <img src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png" class="user-avatar" alt="SignIn" />
      <div class="user-name">Sign In / Up</div>
    `;
    userInfo.querySelector('.user-avatar')?.addEventListener('click', openModal);
  }
}

// ========== POPUP NOTIFICATIONS ==========
function showPopup(message) {
  const popup = document.getElementById("popup");
  if (popup) {
    popup.textContent = message;
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 2000);
  }
}

// ========== CART FUNCTIONS ==========
function getCartItemCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  return cart.reduce((total, item) => total + (+item.quantity || 1), 0);
}

function updateCartIconCount() {
  const span = document.getElementById('cartItemCount');
  if (span) {
    const count = getCartItemCount();
    span.textContent = count > 0 ? `(${count})` : '';
    count > 0 ? span.classList.add('has-items') : span.classList.remove('has-items');
  }
}

function addToCart(product, selectedSize = 'One Size') {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  const existingIndex = cart.findIndex(item => 
    String(item.id) === String(product.id) && item.size === selectedSize
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity = (+cart[existingIndex].quantity) + 1;
  } else {
    if (!product.id) product.id = Date.now();
    const cartItem = { ...product, quantity: 1, size: selectedSize };
    // Format price as number if it's a string
    if (typeof cartItem.price === 'string') {
      cartItem.price = parseInt(cartItem.price.replace(/[^0-9]/g, ''));
    }
    cart.push(cartItem);
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  showPopup(`${product.name} added to cart!`);
  updateCartIconCount();
}

// ========== RENDER PRODUCTS ==========
function renderProducts(productsArray, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  grid.innerHTML = '';

  productsArray.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const sizes = product.sizes || ['S', 'M', 'L', 'XL'];
    const sizeHtml = sizes && sizes.length > 0 ? `
      <div class="size-selection">
        <label>Size:</label>
        <select class="product-size-select">
          ${sizes.map(s => `<option value="${s}">${s}</option>`).join('')}
        </select>
      </div>
    ` : '';

    const price = typeof product.price === 'string' ? product.price : `₹${product.price}`;
    const image = product.image || 'https://via.placeholder.com/300?text=No+Image';

    card.innerHTML = `
      <div class="product-image">
        <img src="${image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300?text=Image+Not+Found'" />
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        ${product.description ? `<p class="description">${product.description.substring(0, 50)}...</p>` : ''}
        ${product.rating ? `<div class="rating">⭐ ${product.rating} (${product.reviews || 0})</div>` : ''}
        <p class="price">${price}</p>
        ${product.delivery ? `<p class="delivery">📦 ${product.delivery}</p>` : ''}
        ${sizeHtml}
        <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        <button class="wishlist-btn" data-id="${product.id}" title="Add to Wishlist">❤️</button>
      </div>
    `;

    grid.appendChild(card);
  });

  // Event listeners
  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = e.target.dataset.id;
      const product = productsArray.find(p => String(p.id) === String(productId));
      const card = e.target.closest('.product-card');
      const sizeSelect = card?.querySelector('.product-size-select');
      const size = sizeSelect ? sizeSelect.value : 'One Size';
      
      if (product) addToCart(product, size);
    });
  });

  grid.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productId = e.target.dataset.id;
      const product = productsArray.find(p => String(p.id) === String(productId));
      
      if (product) {
        if (addToWishlist(product)) {
          e.target.classList.add('in-wishlist');
          showPopup('Added to wishlist!');
        } else {
          removeFromWishlist(productId);
          e.target.classList.remove('in-wishlist');
          showPopup('Removed from wishlist');
        }
      }
    });
  });
}

// ========== WISHLIST FUNCTIONS ==========
function addToWishlist(product) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  if (!wishlist.find(p => p.id === product.id)) {
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    return true;
  }
  return false;
}

function removeFromWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  wishlist = wishlist.filter(p => p.id !== productId);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function isInWishlist(productId) {
  return getWishlist().some(p => p.id === productId);
}

// ========== HERO SLIDER ==========
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  if (slides.length === 0) return;

  let currentSlide = 0;

  function showSlide(n) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === n) slide.classList.add('active');
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });
  }

  // Auto-slide every 5 seconds
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 5000);

  showSlide(0);
}

// ========== SEARCH FUNCTIONALITY ==========
function initSearch() {
  const searchForm = document.querySelector('.search-bar');
  if (!searchForm) return;

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchForm.querySelector('input').value.trim();
    if (query) {
      const results = searchProducts(query);
      if (results.length > 0) {
        sessionStorage.setItem('searchResults', JSON.stringify(results));
        window.location.href = 'search-results.html?q=' + encodeURIComponent(query);
      } else {
        showPopup('No products found!');
      }
    }
  });
}

// ========== INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", () => {
  updateUserInfo();
  updateCartIconCount();
  initSearch();
  initSlider();

  // Close modal on background click
  document.getElementById('authModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'authModal') closeModal();
  });

  // Newsletter subscription
  document.querySelector('.subscribe-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showPopup('Thanks for subscribing!');
    e.target.reset();
  });

  // Set active navigation link
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href.includes(currentFile) || (currentFile === '' && href === 'index.html')) {
      link.classList.add('active-nav');
    }
  });
});
