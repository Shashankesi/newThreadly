// search.js - Search & Filter Functionality

/**
 * Perform search on products
 */
function performSearch(query) {
  if (!query.trim()) {
    showPopup('Please enter a search term');
    return;
  }

  const results = searchProducts(query);
  
  if (results.length === 0) {
    showPopup('No products found matching your search');
    return;
  }

  // Store results in sessionStorage
  sessionStorage.setItem('searchResults', JSON.stringify(results));
  sessionStorage.setItem('searchQuery', query);
  
  // Redirect to search results page (or display on current page)
  window.location.href = 'search-results.html';
}

/**
 * Display search results
 */
function displaySearchResults() {
  const results = JSON.parse(sessionStorage.getItem('searchResults')) || [];
  const query = sessionStorage.getItem('searchQuery') || '';
  
  const productGrid = document.getElementById('productGrid');
  const searchTitle = document.getElementById('searchTitle');
  
  if (searchTitle) {
    searchTitle.textContent = `Search Results for "${query}" (${results.length} found)`;
  }
  
  if (results.length > 0) {
    renderProducts(results, 'productGrid');
  } else {
    productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found</p>';
  }
}

/**
 * Filter products by category
 */
function filterByCategory(category) {
  const products = getProductsByCategory(category);
  renderProducts(products, 'productGrid');
  
  // Update active filter button
  document.querySelectorAll('.category-filter').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}

/**
 * Apply price filter
 */
function applyPriceFilter(minPrice, maxPrice) {
  const currentCategory = sessionStorage.getItem('currentCategory') || 'mens';
  const filtered = filterByPrice(currentCategory, minPrice, maxPrice);
  renderProducts(filtered, 'productGrid');
}

/**
 * Apply rating filter
 */
function applyRatingFilter(minRating) {
  const currentCategory = sessionStorage.getItem('currentCategory') || 'mens';
  const products = getProductsByCategory(currentCategory);
  const filtered = filterByRating(currentCategory, minRating);
  renderProducts(filtered, 'productGrid');
}

/**
 * Sort products
 */
function sortProductsList(sortBy) {
  const currentProducts = document.querySelectorAll('.product-card');
  const productsData = [];
  
  // Get current products data
  currentProducts.forEach(card => {
    const productId = card.querySelector('.add-to-cart-btn').dataset.productId;
    const product = getProductById(productId);
    if (product) productsData.push(product);
  });
  
  const sorted = sortProducts(productsData, sortBy);
  renderProducts(sorted, 'productGrid');
}

/**
 * Initialize search bar
 */
function initializeSearchBar() {
  const searchForm = document.querySelector('.search-bar');
  
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchForm.querySelector('input').value;
      performSearch(query);
    });
  }
}

/**
 * Initialize filters and sorting (for category pages)
 */
function initializeFiltersAndSorting() {
  // Sort dropdown
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortProductsList(e.target.value);
    });
  }

  // Price range filter
  const minPriceInput = document.getElementById('minPrice');
  const maxPriceInput = document.getElementById('maxPrice');
  const applyPriceBtn = document.getElementById('applyPriceFilter');
  
  if (applyPriceBtn) {
    applyPriceBtn.addEventListener('click', () => {
      const minPrice = parseInt(minPriceInput.value) || 0;
      const maxPrice = parseInt(maxPriceInput.value) || 10000;
      applyPriceFilter(minPrice, maxPrice);
    });
  }

  // Rating filter
  const ratingSelect = document.getElementById('ratingSelect');
  if (ratingSelect) {
    ratingSelect.addEventListener('change', (e) => {
      applyRatingFilter(parseFloat(e.target.value));
    });
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeSearchBar();
  initializeFiltersAndSorting();
});
