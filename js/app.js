/* app.js */

// Generic app logic, nav component injection, cart logic

const getCart = () => {
    const p = localStorage.getItem('stylesnap-cart');
    return p ? JSON.parse(p) : [];
};

const saveCart = (cart) => {
    localStorage.setItem('stylesnap-cart', JSON.stringify(cart));
    updateCartCount();
};

const addToCart = (product, size, qty = 1) => {
    const cart = getCart();
    const existing = cart.find(i => i.product.id === product.id && i.size === size);
    if(existing) {
        existing.qty += qty;
    } else {
        cart.push({ product, size, qty });
    }
    saveCart(cart);
};

const updateCartCount = () => {
    const cart = getCart();
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const countEl = document.querySelector('#nav-cart-count');
    if(countEl) {
        countEl.textContent = count;
    }
};

const formatPrice = (price) => {
    return '$' + price.toFixed(2);
};

// Render Navbar
const renderNavbar = () => {
    const navHtml = `
      <div class="container" style="display: flex; justify-content: space-between; align-items: center; height: 80px;">
        <a href="index" class="nav-brand">StyleSnap ✦</a>
        <div class="search-bar">
          <input type="text" id="ai-search-input" class="search-input" placeholder="Search a vibe..." />
          <button id="ai-search-btn" class="search-btn">Search</button>
        </div>
        <div class="nav-links">
          <a href="index" class="nav-link">Home</a>
          <a href="shop" class="nav-link">Shop All</a>
          <a href="quiz" class="nav-link">Style Quiz</a>
          <a href="auth" class="nav-link">Login</a>
          <a href="cart" class="nav-link cart-icon">
            🛒 Cart <span class="cart-count" id="nav-cart-count">0</span>
          </a>
        </div>
      </div>
      <!-- Smart Search Dropdown -->
      <div id="smart-search-results" class="container" style="display:none; position: absolute; top:80px; left:0; right:0; padding:10px; z-index:99; background:var(--color-white); border-bottom:var(--border-thick);">
      </div>
    `;
    const nav = document.createElement('nav');
    nav.className = 'navbar';
    nav.innerHTML = navHtml;
    document.body.prepend(nav);
    updateCartCount();

    // attach search logic
    const searchBtn = nav.querySelector('#ai-search-btn');
    const searchInput = nav.querySelector('#ai-search-input');
    if(searchBtn && searchInput) {
        searchBtn.addEventListener('click', async () => {
            const query = searchInput.value;
            if(!query) return;
            const resBox = document.getElementById('smart-search-results');
            resBox.style.display = 'block';
            resBox.innerHTML = '<p class="font-pacifico">🤖 Asking Claude...</p>';
            if(window.claudeApi && window.claudeApi.smartSearch) {
                const suggestions = await window.claudeApi.smartSearch(query);
                if(suggestions) {
                    resBox.innerHTML = `<p><strong>Claude Suggests:</strong> ${suggestions}</p>
                    <a href="shop" class="btn-retro" style="padding: 5px 10px; font-size:0.8rem; margin-top:10px;">Go Shop</a>`;
                } else {
                     resBox.innerHTML = '<p>Could not load suggestions (check API key!).</p>';
                }
            } else {
                resBox.innerHTML = '<p>API not loaded.</p>';
            }
        });
    }
};

const renderFooter = () => {
    const html = `
    <footer style="background:var(--color-mint); border-top:var(--border-thick); padding: 40px 0; margin-top: 60px;">
        <div class="container text-center">
            <h2 class="font-abril mb-4">StyleSnap ❀</h2>
            <div style="display:flex; justify-content:center; gap:20px; font-weight:800; text-transform:uppercase;">
                <a href="#">About Us</a>
                <a href="#">FAQ</a>
                <a href="#">Shipping</a>
                <a href="admin">Admin / Settings</a>
            </div>
            <p class="mt-4 font-pacifico" style="font-size:1.2rem;">© 2026 StyleSnap. Vintage finds, modern vibes.</p>
        </div>
    </footer>
    `;
    const f = document.createElement('div');
    f.innerHTML = html;
    document.body.append(f);
}

document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    renderFooter();
});

window.app = {
    getCart, saveCart, addToCart, updateCartCount, formatPrice
};
