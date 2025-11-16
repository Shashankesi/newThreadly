// product-detail.js - Product Detail Page Logic

let currentProduct = null;
let selectedSize = null;
let selectedColor = null;

/**
 * Get product ID from URL parameter
 */
function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

/**
 * Load and display product details
 */
function loadProductDetail() {
  const productId = getProductIdFromUrl();
  
  if (!productId) {
    window.location.href = 'index.html';
    return;
  }

  currentProduct = getProductById(productId);
  
  if (!currentProduct) {
    showPopup('Product not found!');
    setTimeout(() => window.location.href = 'index.html', 2000);
    return;
  }

  renderProductDetail();
  loadRecommendedProducts();
}

/**
 * Render product detail
 */
function renderProductDetail() {
  const detailGrid = document.getElementById('productDetailGrid');
  
  const colorOptions = currentProduct.colors
    ? currentProduct.colors.map(color => `<div class="color-option" style="background-color: ${color};" title="${color}"></div>`).join('')
    : '';

  const sizeOptions = currentProduct.availableSizes
    ? currentProduct.availableSizes.map(size => `<button class="size-option" data-size="${size}">${size}</button>`).join('')
    : '';

  const ratingStars = Array(5).fill(0).map((_, i) => 
    i < Math.floor(currentProduct.rating) 
      ? '<i class="ri-star-fill"></i>' 
      : '<i class="ri-star-line"></i>'
  ).join('');

  detailGrid.innerHTML = `
    <div class="product-image-container">
      <div class="product-image-main">
        <img src="${currentProduct.image}" alt="${currentProduct.name}" 
             onerror="this.src='https://via.placeholder.com/500?text=Image+Not+Found';">
      </div>
      <div class="product-thumbnails">
        <div class="thumbnail active" onclick="changeImage(this)">
          <img src="${currentProduct.image}" alt="Thumbnail 1">
        </div>
        ${currentProduct.colors ? currentProduct.colors.map((_, i) => 
          `<div class="thumbnail" onclick="changeImage(this)">
            <img src="${currentProduct.image}" alt="Thumbnail ${i+2}">
          </div>`
        ).join('') : ''}
      </div>
    </div>

    <div class="product-info-section">
      <div class="product-title-detail">${currentProduct.name}</div>
      
      <div class="product-rating-detail">
        <div class="stars">${ratingStars}</div>
        <span class="rating-value">${currentProduct.rating}</span>
        <span class="reviews-count">(${currentProduct.reviews} reviews)</span>
      </div>

      <div class="product-price-detail">${currentProduct.price}</div>

      <p class="product-description-detail">${currentProduct.description}</p>

      <div class="product-specs">
        <div class="spec-item">
          <span class="spec-label">Material:</span>
          <span class="spec-value">${currentProduct.material}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Delivery:</span>
          <span class="spec-value">${currentProduct.delivery}</span>
        </div>
        ${currentProduct.colors ? `<div class="spec-item">
          <span class="spec-label">Colors:</span>
          <span class="spec-value">${currentProduct.colors.join(', ')}</span>
        </div>` : ''}
      </div>

      <div class="product-options">
        ${currentProduct.colors ? `
        <div class="option-group">
          <label class="option-label">Choose Color:</label>
          <div class="color-options">
            ${currentProduct.colors.map(color => 
              `<div class="color-option" style="background-color: ${color};" 
                   onclick="selectColor(this, '${color}')" title="${color}"></div>`
            ).join('')}
          </div>
        </div>
        ` : ''}

        ${currentProduct.availableSizes ? `
        <div class="option-group">
          <label class="option-label">Choose Size:</label>
          <div class="size-options">
            ${currentProduct.availableSizes.map(size => 
              `<button class="size-option" data-size="${size}" onclick="selectSize(this, '${size}')">${size}</button>`
            ).join('')}
          </div>
        </div>
        ` : ''}
      </div>

      <div class="action-buttons">
        <button class="btn-add-cart" onclick="addProductToCart()">
          <i class="ri-shopping-cart-line"></i> Add to Cart
        </button>
        <button class="btn-wishlist" onclick="toggleWishlist()" id="wishlistBtn" title="Add to Wishlist">
          <i class="ri-heart-line"></i>
        </button>
      </div>

      <div class="product-share">
        <div class="share-label">Share:</div>
        <div class="share-buttons">
          <button class="share-btn" title="Share on Facebook">
            <i class="ri-facebook-line"></i>
          </button>
          <button class="share-btn" title="Share on Twitter">
            <i class="ri-twitter-line"></i>
          </button>
          <button class="share-btn" title="Share on Instagram">
            <i class="ri-instagram-line"></i>
          </button>
          <button class="share-btn" onclick="copyShareLink()" title="Copy Link">
            <i class="ri-link"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  // Update breadcrumb
  document.getElementById('categoryLink').href = currentProduct.category + '.html';
  document.getElementById('categoryLink').textContent = 
    currentProduct.category.charAt(0).toUpperCase() + currentProduct.category.slice(1);
  document.getElementById('productBreadcrumb').textContent = currentProduct.name;

  // Update wishlist button
  updateWishlistButton();
}

/**
 * Change main image
 */
function changeImage(thumbnail) {
  const mainImage = document.querySelector('.product-image-main img');
  mainImage.src = thumbnail.querySelector('img').src;
  
  document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
  thumbnail.classList.add('active');
}

/**
 * Select color
 */
function selectColor(element, color) {
  document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
  element.classList.add('active');
  selectedColor = color;
}

/**
 * Select size
 */
function selectSize(element, size) {
  document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('active'));
  element.classList.add('active');
  selectedSize = size;
}

/**
 * Add product to cart with selected options
 */
function addProductToCart() {
  if (currentProduct.availableSizes && !selectedSize) {
    showPopup('Please select a size');
    return;
  }

  addToCart(currentProduct, selectedSize || 'One Size');
}

/**
 * Toggle wishlist
 */
function toggleWishlist() {
  if (isInWishlist(currentProduct.id)) {
    removeFromWishlist(currentProduct.id);
    showPopup('Removed from wishlist');
  } else {
    addToWishlist(currentProduct);
    showPopup('Added to wishlist!');
  }
  updateWishlistButton();
}

/**
 * Update wishlist button appearance
 */
function updateWishlistButton() {
  const btn = document.getElementById('wishlistBtn');
  if (btn) {
    if (isInWishlist(currentProduct.id)) {
      btn.classList.add('active');
      btn.innerHTML = '<i class="ri-heart-fill"></i>';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '<i class="ri-heart-line"></i>';
    }
  }
}

/**
 * Load recommended products
 */
function loadRecommendedProducts() {
  const similar = getSimilarProducts(currentProduct.id, 4);
  const recommendedGrid = document.getElementById('recommendedGrid');

  if (similar.length === 0) {
    recommendedGrid.innerHTML = '<p>No similar products found</p>';
    return;
  }

  recommendedGrid.innerHTML = '';
  similar.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" 
           onerror="this.src='https://via.placeholder.com/300?text=Image+Not+Found';">
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="price">${product.price}</p>
        <button class="add-to-cart-btn" onclick="window.location.href='product-detail.html?id=${product.id}'">
          View Details
        </button>
      </div>
    `;
    recommendedGrid.appendChild(card);
  });
}

/**
 * Copy share link to clipboard
 */
function copyShareLink() {
  const link = window.location.href;
  navigator.clipboard.writeText(link).then(() => {
    showPopup('Link copied to clipboard!');
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateUserInfo();
  updateCartIconCount();
  loadProductDetail();
});
