// ===== CART (localStorage) =====
function getCart() {
  return JSON.parse(localStorage.getItem('otf-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('otf-cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, size) {
  if (!size) {
    showToast('Please select a size');
    return;
  }
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.size === size);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: productId, size: size, quantity: 1 });
  }
  saveCart(cart);
  showToast('Added to cart!');
}

function removeFromCart(productId, size) {
  let cart = getCart();
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  saveCart(cart);
}

function updateQuantity(productId, size, change) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.size === size);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    saveCart(cart);
  }
}

function clearCart() {
  saveCart([]);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartItemCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartCount() {
  const counts = document.querySelectorAll('.cart-count');
  const total = getCartItemCount();
  counts.forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

// ===== TOAST =====
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== MOBILE MENU =====
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// ===== NAVBAR HTML =====
function renderNavbar() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const nav = document.getElementById('navbar');
  if (!nav) return;

  nav.innerHTML = `
    <div class="container">
      <a href="index.html" class="logo">OTF</a>
      <ul class="nav-links">
        <li><a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a></li>
        <li><a href="products.html" class="${currentPage === 'products.html' ? 'active' : ''}">Shop</a></li>
        <li><a href="categories.html" class="${currentPage === 'categories.html' ? 'active' : ''}">Categories</a></li>
        <li><a href="suppliers.html" class="${currentPage === 'suppliers.html' ? 'active' : ''}">Suppliers</a></li>
        <li><a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">About</a></li>
        <li><a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">Contact</a></li>
      </ul>
      <div class="nav-right">
        <a href="cart.html" class="cart-icon">🛒 <span class="cart-count">0</span></a>
        <a href="login.html" class="btn btn-small btn-outline">Login</a>
        <button class="hamburger" onclick="toggleMenu()">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `;
  updateCartCount();
}

// ===== FOOTER HTML =====
function renderFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="logo">OTF</div>
          <p>Premium athletic streetwear engineered for performance and built for style. No shortcuts, no excuses.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="products.html">All Products</a></li>
            <li><a href="categories.html">Categories</a></li>
            <li><a href="suppliers.html">Suppliers</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="login.html">My Account</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; ${new Date().getFullYear()} OTF. All rights reserved.
      </div>
    </div>
  `;
}

// ===== PRODUCT CARD HTML =====
function productCardHTML(product) {
  return `
    <div class="product-card">
      <a href="products.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </a>
      <div class="info">
        <div class="category-tag">${product.category}</div>
        <div class="name">${product.name}</div>
        <div class="price">$${product.price.toFixed(2)}</div>
        <button class="btn btn-primary btn-small" style="width:100%;margin-top:10px"
          onclick="addToCart(${product.id}, '${product.sizes[0]}')">Add to Cart</button>
      </div>
    </div>
  `;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
});
