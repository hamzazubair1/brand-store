// ==========================================================================
// MAIN APPLICATION JAVASCRIPT - v5 Full Functional
// ==========================================================================

// ---- INLINE HEADER HTML (used when fetch fails due to file:// CORS) ----
const HEADER_HTML = `
<style>
.brand-logo { display: flex; align-items: center; text-decoration: none; }
.logo-symbol-custom { position: relative; width: 32px; height: 32px; margin-right: 10px; }
.symbol-layer-1 { position: absolute; left: 2.17%; right: 10.87%; top: 4.35%; bottom: 4.35%; background: #0D6EFD; border-radius: 4px; display: flex; align-items: center; justify-content: center; color: #FFFFFF; z-index: 2; }
.symbol-layer-2 { position: absolute; left: 17.39%; right: 0%; top: 4.35%; bottom: 4.35%; background: rgba(13, 110, 253, 0.2); border-radius: 4px; z-index: 1; }
.brand-text-logo { font-family: 'Inter'; font-weight: 700; font-size: 22px; color: #8CB7F5; }
.header-top { height: 86px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #F7F8F9; background: #FFFFFF; }
.header-search-bar { display: flex; align-items: center; border: 1px solid #0D6EFD; border-radius: 6px; height: 40px; width: 100%; max-width: 600px; overflow: hidden; background-color: #fff; }
.header-search-bar input { flex: 1; padding: 0 12px; font-family: 'Inter'; font-weight: 400; font-size: 16px; line-height: 19px; color: #8B96A5; border: none; outline: none; }
.header-search-bar input:focus { color: #1C1C1C; }
.header-search-bar select { border: none; border-left: 1px solid #0D6EFD; padding: 0 10px; font-family: 'Inter'; font-weight: 400; font-size: 16px; color: #1C1C1C; height: 100%; cursor: pointer; background-color: #fff; outline: none; }
.search-btn { background: linear-gradient(180deg, #127FFF 0%, #0067FF 100%); color: #FFFFFF; height: 100%; padding: 0 24px; font-family: 'Inter'; font-weight: 500; font-size: 16px; border: none; cursor: pointer; }
.header-actions { display: flex; align-items: center; gap: 18px; }
.action-link { display: flex; flex-direction: column; align-items: center; gap: 6px; font-family: 'Inter'; font-style: normal; font-weight: 400; font-size: 12px; line-height: 15px; color: #8B96A5; min-width: 54px; text-align: center; cursor: pointer; text-decoration: none; }
.action-link svg { color: #8B96A5; }
.action-link:hover, .action-link:hover svg { color: #0D6EFD; }
.cart-count-badge { position: absolute; top: -5px; right: 4px; background-color: #0D6EFD; color: #fff; font-size: 10px; font-weight: 700; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; }
.header-bottom { height: 56px; display: flex; justify-content: space-between; align-items: center; background: #FFFFFF; border-top: 1px solid #E0E0E0; border-bottom: 1px solid #E0E0E0; }
.nav-menu-links { display: flex; align-items: center; gap: 24px; list-style: none; }
.nav-menu-links a { font-family: 'Inter'; font-style: normal; font-weight: 500; font-size: 16px; line-height: 22px; color: #1C1C1C; text-decoration: none; display: inline-flex; align-items: center; }
.nav-menu-links a:hover { color: #0D6EFD; }
.category-menu-toggle { display: flex; align-items: center; gap: 8px; font-weight: 500 !important; }
.category-menu-toggle svg { color: #1C1C1C; }
.header-meta-dropdowns { display: flex; align-items: center; gap: 24px; }
.meta-dropdown { display: flex; align-items: center; gap: 6px; cursor: pointer; font-family: 'Inter'; font-style: normal; font-weight: 500; font-size: 16px; line-height: 22px; color: #1C1C1C; }
.meta-dropdown svg { color: #8B96A5; }
.cart-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: rgba(0,0,0,0.4); backdrop-filter: blur(4px); z-index: 2000; opacity: 0; visibility: hidden; transition: opacity 0.25s ease-in-out, visibility 0.25s ease-in-out; }
.cart-overlay.open { opacity: 1; visibility: visible; }
.cart-drawer { position: absolute; top: 0; right: 0; width: 100%; max-width: 450px; height: 100%; background-color: #fff; box-shadow: 0 16px 40px rgba(0,0,0,0.12); display: flex; flex-direction: column; transform: translateX(100%); transition: transform 0.25s ease-in-out; }
.cart-overlay.open .cart-drawer { transform: translateX(0); }
.cart-header { padding: 20px; border-bottom: 1px solid #DEE2E7; }
.cart-items-container { flex: 1; overflow-y: auto; padding: 20px; }
.cart-footer { padding: 20px; border-top: 1px solid #DEE2E7; background-color: #F7F8F9; }
.cart-subtotal { margin-bottom: 20px; }
.cart-subtotal span:last-child { font-weight: 700; font-size: 1.15rem; }
.mobile-menu-toggle-btn { display: none; background: none; border: none; color: #1C1C1C; padding: 8px 12px; cursor: pointer; }
.mobile-menu-toggle-btn svg { display: block; }
@media (max-width: 768px) {
  .header-top { flex-wrap: wrap; height: auto; padding: 12px 0; gap: 12px; }
  .mobile-menu-toggle-btn { display: block; order: 0; }
  .brand-logo { order: 1; }
  .header-actions { order: 2; gap: 12px; }
  .header-actions .action-link:not(#header-cart-btn) { display: none; }
  .header-search-bar { order: 3; max-width: 100%; }
  .header-search-bar select { display: none; }
  .header-bottom { display: none; }
  .header-bottom.active { display: flex; flex-direction: column; height: auto; background-color: #FFFFFF; position: absolute; top: 100%; left: 0; right: 0; border-bottom: 1px solid var(--color-border); box-shadow: var(--shadow-md); padding: var(--spacing-md); z-index: 999; }
  .header-bottom.active nav { width: 100%; }
  .header-bottom.active .nav-menu-links { flex-direction: column; align-items: flex-start; gap: var(--spacing-md); width: 100%; }
  .header-bottom.active .nav-menu-links li { width: 100%; }
  .header-bottom.active .header-meta-dropdowns { flex-direction: column; align-items: flex-start; gap: var(--spacing-md); margin-top: var(--spacing-md); padding-top: var(--spacing-md); border-top: 1px solid var(--color-border); width: 100%; }
}
@media (max-width: 480px) { .cart-drawer { max-width: 100%; } }
</style>

<div class="container">
  <div class="header-top">
    <button type="button" class="mobile-menu-toggle-btn" id="mobile-menu-btn" aria-label="Toggle navigation">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    </button>
    <a href="index.html" class="brand-logo">
      <div class="logo-symbol-custom">
        <div class="symbol-layer-2"></div>
        <div class="symbol-layer-1">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </div>
      </div>
      <span class="brand-text-logo">Brand</span>
    </a>
    <div class="header-search-bar">
      <input type="text" id="header-search-input" placeholder="Search" aria-label="Search items">
      <select id="header-search-category" aria-label="Select search category">
        <option value="">All category</option>
        <option value="Furniture">Furniture</option>
        <option value="Lighting">Lighting</option>
        <option value="Smart Devices">Smart Devices</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="Clothing">Clothing</option>
        <option value="Electronics">Electronics</option>
      </select>
      <button type="button" class="search-btn" id="header-search-btn">Search</button>
    </div>
    <div class="header-actions">
      <div class="action-link" id="action-profile" onclick="showToast('Profile feature coming soon!', 'success')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>Profile</span>
      </div>
      <div class="action-link" id="action-message" onclick="showToast('No new messages!', 'success')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        <span>Message</span>
      </div>
      <div class="action-link" id="action-orders" onclick="showToast('No orders yet. Start shopping!', 'success')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        <span>Orders</span>
      </div>
      <a href="cart.html" class="action-link" id="header-cart-btn" style="position: relative;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        <span>My cart</span>
        <span class="cart-count-badge" id="cart-count" style="display: none;">0</span>
      </a>
    </div>
  </div>
  <div class="header-bottom" id="header-nav-menu">
    <nav>
      <ul class="nav-menu-links">
        <li>
          <a href="#" class="category-menu-toggle" id="mobile-menu-btn-bottom">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            All category
          </a>
        </li>
        <li><a href="product-list.html" id="nav-products">Hot offers</a></li>
        <li><a href="#" onclick="showToast('Gift boxes coming soon!', 'success')">Gift boxes</a></li>
        <li><a href="#" onclick="showToast('Projects feature coming soon!', 'success')">Projects</a></li>
        <li><a href="product-list.html?category=Smart Devices">Smartphones</a></li>
        <li><a href="#" id="nav-about">Help</a></li>
      </ul>
    </nav>
    <div class="header-meta-dropdowns">
      <div class="meta-dropdown" id="dropdown-language" onclick="showToast('Language/Currency selector (Demo)', 'success')">
        <span>English, USD</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
      <div class="meta-dropdown" id="dropdown-shipping" onclick="showToast('Shipping destination selector (Demo)', 'success')">
        <span>Ship to</span>
        <span class="region-flag-emoji">🇩🇪</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
    </div>
  </div>
</div>

<!-- Cart Slide Overlay (Drawer) -->
<div class="cart-overlay" id="cart-overlay">
  <div class="cart-drawer">
    <div class="cart-header flex-between">
      <h3 class="serif">Your Bag</h3>
      <button class="btn-icon" id="cart-close-btn" aria-label="Close cart">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    </div>
    <div class="cart-items-container" id="cart-items"></div>
    <div class="cart-footer">
      <div class="cart-subtotal flex-between" style="margin-bottom: var(--spacing-md);">
        <span>Subtotal</span>
        <span id="cart-subtotal-value">$0.00</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <a href="cart.html" class="btn btn-blue" id="drawer-view-cart-btn" style="width: 100%; height: 40px; background: linear-gradient(180deg, #127FFF 0%, #0067FF 100%); color: #FFFFFF; font-weight: 500; text-align: center; display: flex; align-items: center; justify-content: center; border-radius: 6px; text-decoration: none;">View Cart</a>
        <button type="button" class="btn btn-white" id="drawer-continue-btn" style="width: 100%; height: 40px; border: 1px solid #DEE2E7; background: #FFFFFF; color: #0D6EFD; font-weight: 500; border-radius: 6px; cursor: pointer;">Continue Shopping</button>
      </div>
    </div>
  </div>
</div>
`;

// ---- INLINE FOOTER HTML ----
const FOOTER_HTML = `
<div class="container">
  <div class="footer-top-grid">
    <div class="footer-desc-column">
      <a href="index.html" class="brand-logo" style="margin-bottom: 8px;">
        <div class="logo-symbol-custom">
          <div class="symbol-layer-2"></div>
          <div class="symbol-layer-1">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </div>
        </div>
        <span class="brand-text-logo">Brand</span>
      </a>
      <p>Best information about the company goes here but now lorem ipsum is</p>
      <div class="footer-social-row">
        <a href="#" class="footer-social-icon" aria-label="Facebook">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
        </a>
        <a href="#" class="footer-social-icon" aria-label="Twitter">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
        </a>
        <a href="#" class="footer-social-icon" aria-label="LinkedIn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        </a>
        <a href="#" class="footer-social-icon" aria-label="Instagram">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <a href="#" class="footer-social-icon" aria-label="YouTube">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.528 3.545 12 3.545 12 3.545s-7.528 0-9.388.51a3.003 3.003 0 0 0-2.11 2.108C0 8.017 0 12 0 12s0 3.983.502 5.837a3.003 3.003 0 0 0 2.11 2.108c1.86.51 9.388.51 9.388.51s7.53 0 9.388-.51a3.003 3.003 0 0 0 2.11-2.108c.502-1.854.502-5.837.502-5.837s0-3.983-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        </a>
      </div>
    </div>
    <div class="footer-nav-column">
      <h4>About</h4>
      <ul>
        <li><a href="#" onclick="showToast('About Us page coming soon!', 'success')">About Us</a></li>
        <li><a href="#" onclick="showToast('Find store feature coming soon!', 'success')">Find store</a></li>
        <li><a href="product-list.html">Categories</a></li>
        <li><a href="#" onclick="showToast('Blog section coming soon!', 'success')">Blogs</a></li>
      </ul>
    </div>
    <div class="footer-nav-column">
      <h4>Partnership</h4>
      <ul>
        <li><a href="#" onclick="showToast('Partner program coming soon!', 'success')">About Us</a></li>
        <li><a href="#" onclick="showToast('Find store feature coming soon!', 'success')">Find store</a></li>
        <li><a href="product-list.html">Categories</a></li>
        <li><a href="#" onclick="showToast('Blog section coming soon!', 'success')">Blogs</a></li>
      </ul>
    </div>
    <div class="footer-nav-column">
      <h4>Information</h4>
      <ul>
        <li><a href="#" onclick="showToast('Help Center coming soon!', 'success')">Help Center</a></li>
        <li><a href="#" onclick="showToast('Money Refund policy coming soon!', 'success')">Money Refund</a></li>
        <li><a href="#" onclick="showToast('Shipping info coming soon!', 'success')">Shipping</a></li>
        <li><a href="#" onclick="showToast('Contact us at support@brand.co', 'success')">Contact us</a></li>
      </ul>
    </div>
    <div class="footer-nav-column">
      <h4>For users</h4>
      <ul>
        <li><a href="#" onclick="showToast('Login feature coming soon!', 'success')">Login</a></li>
        <li><a href="#" onclick="showToast('Registration coming soon!', 'success')">Register</a></li>
        <li><a href="#" onclick="showToast('Settings coming soon!', 'success')">Settings</a></li>
        <li><a href="cart.html">My Orders</a></li>
      </ul>
    </div>
    <div class="footer-nav-column app-downloads">
      <h4>Get app</h4>
      <div class="app-btn-links">
        <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on App Store" onclick="showToast('App Store link (Demo)', 'success')" style="cursor:pointer;">
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" onclick="showToast('Google Play link (Demo)', 'success')" style="cursor:pointer;">
      </div>
    </div>
  </div>
</div>
<div class="footer-bottom-bar flex-center" style="width: 100%;">
  <div class="container flex-between">
    <p>&copy; 2026 Brand Ecommerce.</p>
    <div class="meta-dropdown" id="footer-lang-dropdown" onclick="showToast('Language selector (Demo)', 'success')">
      <span class="region-flag-emoji">🇺🇸</span>
      <span>English</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
  </div>
</div>
`;

document.addEventListener("DOMContentLoaded", () => {
    loadComponents();
});

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem("brand_cart_v3"));
if (cart === null) {
    cart = [
        {
            id: "polo-shirt-demo",
            name: "T-shirts with multiple colors, for men and lady",
            price: 78.99,
            image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300",
            qty: 2,
            color: "Blue",
            colorCode: "#0D6EFD",
            size: "Medium",
            material: "Cotton",
            seller: "Artel Market"
        },
        {
            id: "backpack-demo",
            name: "Super travel backpack with dual zip locks",
            price: 39.00,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
            qty: 1,
            color: "Black",
            colorCode: "#1C1C1E",
            size: "Large",
            material: "Nylon",
            seller: "Best Factory LLC"
        }
    ];
    localStorage.setItem("brand_cart_v3", JSON.stringify(cart));
}

/**
 * Loads header & footer, with inline fallback for file:// protocol
 */
async function loadComponents() {
    const headerHook = document.getElementById("main-header");
    const footerHook = document.getElementById("main-footer");

    let headerLoaded = false;
    let footerLoaded = false;

    // Try fetch first (works with local server or http://)
    if (window.location.protocol !== 'file:') {
        try {
            if (headerHook) {
                const headerRes = await fetch("components/header.html?v=5");
                if (headerRes.ok) {
                    headerHook.innerHTML = await headerRes.text();
                    headerLoaded = true;
                }
            }
            if (footerHook) {
                const footerRes = await fetch("components/footer.html?v=5");
                if (footerRes.ok) {
                    footerHook.innerHTML = await footerRes.text();
                    footerLoaded = true;
                }
            }
        } catch (e) {
            console.warn("Fetch failed, using inline fallback:", e);
        }
    }

    // Fallback to inline HTML (works for file:// and failed fetches)
    if (!headerLoaded && headerHook) {
        headerHook.innerHTML = HEADER_HTML;
    }
    if (!footerLoaded && footerHook) {
        footerHook.innerHTML = FOOTER_HTML;
    }

    // Initialize all features
    initNavigation();
    initSearch();
    initCartDrawer();
    initNewsletter();
    updateCartBadge();

    window.dispatchEvent(new Event("componentsLoaded"));
}

/**
 * Navigation active state and mobile hamburger toggle
 */
function initNavigation() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf("/") + 1);

    const productsLink = document.getElementById("nav-products");
    if (productsLink && (page === "product-list.html" || page === "product-detail.html")) {
        productsLink.style.color = "#0D6EFD";
        productsLink.style.fontWeight = "600";
    }

    // Mobile hamburger toggle
    const burgerBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("header-nav-menu");

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    // About/Help link
    const aboutLink = document.getElementById("nav-about");
    if (aboutLink) {
        aboutLink.addEventListener("click", (e) => {
            e.preventDefault();
            showToast("Contact us at support@brand.co or call 1-800-BRAND", "success");
        });
    }
}

/**
 * Search logic - redirect to catalog with search params
 */
function initSearch() {
    const searchInput = document.getElementById("header-search-input");
    const searchBtn = document.getElementById("header-search-btn");

    function executeSearch() {
        if (!searchInput) return;
        const query = searchInput.value.trim();
        const categorySelect = document.getElementById("header-search-category");
        const category = categorySelect ? categorySelect.value : "";

        let url = "product-list.html";
        const params = [];
        if (query) params.push(`search=${encodeURIComponent(query)}`);
        if (category) params.push(`category=${encodeURIComponent(category)}`);
        if (params.length > 0) url += `?${params.join("&")}`;
        window.location.href = url;
    }

    if (searchInput) {
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") executeSearch();
        });
        const urlParams = new URLSearchParams(window.location.search);
        const searchParam = urlParams.get("search");
        if (searchParam) searchInput.value = searchParam;
    }

    if (searchBtn) searchBtn.addEventListener("click", executeSearch);
}

/**
 * Cart Drawer setup
 */
function initCartDrawer() {
    const cartBtn = document.getElementById("header-cart-btn");
    const cartOverlay = document.getElementById("cart-overlay");
    const closeBtn = document.getElementById("cart-close-btn");

    if (cartBtn && cartOverlay) {
        cartBtn.addEventListener("click", (e) => {
            e.preventDefault();
            openCart();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", closeCart);
    }

    const continueBtn = document.getElementById("drawer-continue-btn");
    if (continueBtn) continueBtn.addEventListener("click", closeCart);

    if (cartOverlay) {
        cartOverlay.addEventListener("click", (e) => {
            if (e.target === cartOverlay) closeCart();
        });
    }

    const cartItemsContainer = document.getElementById("cart-items");
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", (e) => {
            const itemElement = e.target.closest(".cart-item");
            if (!itemElement) return;

            const itemId = itemElement.dataset.id;
            const itemColor = itemElement.dataset.color;

            if (e.target.closest(".cart-item-remove")) {
                removeFromCart(itemId, itemColor);
            } else if (e.target.classList.contains("qty-plus")) {
                changeQuantity(itemId, itemColor, 1);
            } else if (e.target.classList.contains("qty-minus")) {
                changeQuantity(itemId, itemColor, -1);
            }
        });
    }
}

/**
 * Newsletter subscription
 */
function initNewsletter() {
    const form = document.getElementById("footer-newsletter-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = form.querySelector("input[type='email']");
            if (emailInput && emailInput.value) {
                showToast(`Thank you! ${emailInput.value} has been subscribed.`, "success");
                emailInput.value = "";
            }
        });
    }
}

/* ==========================================================================
   CART OPERATIONS
   ========================================================================== */

function openCart() {
    if (window.location.pathname.includes("cart.html")) {
        renderCartPage();
        return;
    }
    const cartOverlay = document.getElementById("cart-overlay");
    if (cartOverlay) {
        renderCart();
        cartOverlay.classList.add("open");
        document.body.style.overflow = "hidden";
    }
}

function closeCart() {
    const cartOverlay = document.getElementById("cart-overlay");
    if (cartOverlay) {
        cartOverlay.classList.remove("open");
        document.body.style.overflow = "";
    }
}

function saveCart() {
    localStorage.setItem("brand_cart_v3", JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) {
        const totalItems = cart.reduce((total, item) => total + item.qty, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? "flex" : "none";
    }
}

function addToCart(id, qty = 1, colorName = "", colorCode = "", size = "", material = "") {
    if (typeof getProductById === "function") {
        const product = getProductById(id);
        if (!product) return;

        if (!product.inStock) {
            showToast(`Sorry, ${product.name} is currently out of stock.`, "error");
            return;
        }

        const selectedColorName = colorName || (product.colors && product.colors[0] ? product.colors[0].name : "Default");
        const selectedColorCode = colorCode || (product.colors && product.colors[0] ? product.colors[0].code : "#DEE2E7");

        const existingItem = cart.find(item => item.id === id && item.color === selectedColorName);

        if (existingItem) {
            existingItem.qty += qty;
            if (size) existingItem.size = size;
            if (material) existingItem.material = material;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                qty: qty,
                color: selectedColorName,
                colorCode: selectedColorCode,
                size: size || "Medium",
                material: material || (product.specifications && product.specifications["Material"] ? (product.specifications["Material"].includes(",") ? product.specifications["Material"].split(",")[0] : product.specifications["Material"]) : "Standard"),
                seller: "Guanjo Trading LLC"
            });
        }

        saveCart();
        updateCartBadge();
        showToast(`${product.name} added to cart!`, "success");
        openCart();
    }
}

function removeFromCart(id, colorName) {
    cart = cart.filter(item => !(item.id === id && item.color === colorName));
    saveCart();
    updateCartBadge();
    renderCart();
    renderCartPage();
    showToast("Item removed from cart.", "success");
}

function changeQuantity(id, colorName, delta) {
    const item = cart.find(item => item.id === id && item.color === colorName);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id, colorName);
        } else {
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
        }
    }
}

function renderCart() {
    const cartContainer = document.getElementById("cart-items");
    const subtotalValue = document.getElementById("cart-subtotal-value");

    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align:center; padding: 40px 20px; color: #8B96A5;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom:12px; opacity:0.5;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <p style="font-weight:600; color:#1C1C1C; margin-bottom:6px;">Your bag is empty</p>
                <p style="font-size:0.85rem;">Start shopping to add items!</p>
            </div>`;
        if (subtotalValue) subtotalValue.textContent = "$0.00";
        return;
    }

    let subtotal = 0;
    cartContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        return `
            <div class="cart-item" data-id="${item.id}" data-color="${item.color}" style="display:flex; gap:12px; padding:12px 0; border-bottom:1px solid #F0F0F0; align-items:flex-start;">
                <div style="width:60px; height:60px; background:#F7F8F9; border:1px solid #E0E0E0; border-radius:6px; flex-shrink:0; overflow:hidden; padding:4px;">
                    <img src="${item.image}" alt="${item.name}" style="width:100%; height:100%; object-fit:contain;">
                </div>
                <div style="flex:1; min-width:0;">
                    <h4 style="font-size:13px; font-weight:500; color:#1C1C1C; margin-bottom:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</h4>
                    <div style="font-size:12px; color:#8B96A5; margin-bottom:8px;">
                        <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${item.colorCode}; margin-right:4px; vertical-align:middle;"></span>${item.color}
                    </div>
                    <div class="cart-item-qty" style="display:flex; align-items:center; gap:8px;">
                        <button class="qty-minus" style="width:24px; height:24px; border:1px solid #DEE2E7; border-radius:4px; background:#fff; cursor:pointer; font-size:14px; display:flex; align-items:center; justify-content:center;">-</button>
                        <span style="font-size:13px; font-weight:500; min-width:16px; text-align:center;">${item.qty}</span>
                        <button class="qty-plus" style="width:24px; height:24px; border:1px solid #DEE2E7; border-radius:4px; background:#fff; cursor:pointer; font-size:14px; display:flex; align-items:center; justify-content:center;">+</button>
                    </div>
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-end; gap:8px;">
                    <span style="font-size:14px; font-weight:600; color:#1C1C1C;">$${itemTotal.toFixed(2)}</span>
                    <button class="cart-item-remove" style="border:none; background:none; cursor:pointer; color:#8B96A5; padding:0;" aria-label="Remove item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </div>
        `;
    }).join("");

    if (subtotalValue) subtotalValue.textContent = `$${subtotal.toFixed(2)}`;
}

/* ==========================================================================
   CART PAGE
   ========================================================================== */

let couponDiscount = 0;
let appliedCouponCode = "";

function renderCartPage() {
    const pageItemsContainer = document.getElementById("cart-page-items-container");
    const pageTitle = document.getElementById("cart-page-title");
    const summarySubtotal = document.getElementById("summary-subtotal");
    const summaryDiscount = document.getElementById("summary-discount");
    const summaryTax = document.getElementById("summary-tax");
    const summaryTotal = document.getElementById("summary-total");

    if (!pageItemsContainer) return;

    const totalQty = cart.reduce((total, item) => total + item.qty, 0);
    if (pageTitle) pageTitle.textContent = `My cart (${totalQty})`;

    if (cart.length === 0) {
        pageItemsContainer.innerHTML = `
            <div class="cart-empty-message" style="text-align:center; padding:60px var(--spacing-md); color:var(--color-text-muted); background-color:#FFFFFF;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:16px; opacity:0.5; color:#0D6EFD;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <h3 style="font-size:20px; font-weight:600; color:#1C1C1C; margin-bottom:8px;">Your cart is empty</h3>
                <p style="font-size:14px; margin-bottom:20px; color:#8B96A5;">You haven't added any products yet.</p>
                <a href="product-list.html" class="btn btn-blue" style="background:linear-gradient(180deg,#127FFF 0%,#0067FF 100%); border-radius:6px; height:40px; display:inline-flex; align-items:center; justify-content:center; color:#FFFFFF; font-weight:500; padding:0 24px;">Start Shopping</a>
            </div>`;
        if (summarySubtotal) summarySubtotal.textContent = "$0.00";
        if (summaryDiscount) summaryDiscount.textContent = "-$0.00";
        if (summaryTax) summaryTax.textContent = "+$0.00";
        if (summaryTotal) summaryTotal.textContent = "$0.00";
        return;
    }

    let subtotal = 0;
    pageItemsContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        const sizeText = item.size || "Medium";
        const colorText = item.color || "Default";
        const materialText = item.material || "Standard";
        const sellerText = item.seller || "Brand Store";

        let qtyOptions = "";
        for (let i = 1; i <= 10; i++) {
            qtyOptions += `<option value="${i}" ${item.qty === i ? 'selected' : ''}>Qty: ${i}</option>`;
        }

        return `
            <div class="cart-item-row" data-id="${item.id}" data-color="${item.color}" style="display:flex; gap:16px; padding:20px 0; border-bottom:1px solid #DEE2E7; flex-wrap:wrap; align-items:flex-start; background-color:#FFFFFF;">
                <div class="cart-item-image-box flex-center" style="width:80px; height:80px; background-color:#F7F7F7; border:1px solid #E0E0E0; border-radius:6px; flex-shrink:0; overflow:hidden; padding:6px;">
                    <img src="${item.image}" alt="${item.name}" style="max-height:100%; max-width:100%; object-fit:contain;">
                </div>
                <div style="flex:1; min-width:200px;">
                    <h3 style="font-size:16px; font-weight:500; color:#1C1C1C; line-height:22px; margin-bottom:6px;">
                        <a href="product-detail.html?id=${item.id}" style="color:inherit;">${item.name}</a>
                    </h3>
                    <div style="font-size:14px; color:#8B96A5; line-height:20px; margin-bottom:12px; display:flex; flex-wrap:wrap; gap:8px;">
                        <span>Size: ${sizeText},</span>
                        <span>Color: ${colorText},</span>
                        <span>Material: ${materialText}</span>
                        <span style="color:#DEE2E7;">|</span>
                        <span>Seller: ${sellerText}</span>
                    </div>
                    <div style="display:flex; gap:10px; align-items:center;">
                        <button type="button" class="cart-page-remove-btn" data-id="${item.id}" data-color="${item.color}" style="color:#FA3434; font-size:13px; font-weight:500; cursor:pointer; border:1px solid #DEE2E7; border-radius:6px; padding:5px 10px; background-color:#FFFFFF; box-shadow:0px 1px 2px rgba(56,56,56,0.08);">Remove</button>
                        <button type="button" class="cart-page-save-btn" data-id="${item.id}" data-color="${item.color}" style="color:#0D6EFD; font-size:13px; font-weight:500; cursor:pointer; border:1px solid #DEE2E7; border-radius:6px; padding:5px 10px; background-color:#FFFFFF; box-shadow:0px 1px 2px rgba(56,56,56,0.08);">Save for later</button>
                    </div>
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-end; gap:12px; min-width:120px; margin-left:auto;">
                    <span style="font-size:16px; font-weight:500; color:#1C1C1C;">$${item.price.toFixed(2)}</span>
                    <div style="position:relative; width:110px;">
                        <select class="cart-page-qty-select" data-id="${item.id}" data-color="${item.color}" style="width:100%; padding:8px 12px; font-size:14px; border:1px solid #DEE2E7; border-radius:6px; color:#1C1C1C; cursor:pointer; background-color:#FFFFFF; outline:none; appearance:none; -webkit-appearance:none;">${qtyOptions}</select>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B96A5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position:absolute; right:10px; top:calc(50% - 7px); pointer-events:none;"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                </div>
            </div>`;
    }).join("");

    const taxValue = 14.00;
    let discountValue = appliedCouponCode ? 60.00 : 0;
    const totalValue = subtotal - discountValue + taxValue;

    if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (summaryDiscount) summaryDiscount.textContent = `-$${discountValue.toFixed(2)}`;
    if (summaryTax) summaryTax.textContent = `+$${taxValue.toFixed(2)}`;
    if (summaryTotal) summaryTotal.textContent = `$${totalValue.toFixed(2)}`;
}

function initCartPage() {
    renderCartPage();

    const pageItemsContainer = document.getElementById("cart-page-items-container");
    if (!pageItemsContainer) return;

    pageItemsContainer.addEventListener("change", (e) => {
        if (e.target.classList.contains("cart-page-qty-select")) {
            const id = e.target.dataset.id;
            const color = e.target.dataset.color;
            const newQty = parseInt(e.target.value);
            const item = cart.find(item => item.id === id && item.color === color);
            if (item) {
                item.qty = newQty;
                saveCart();
                updateCartBadge();
                renderCart();
                renderCartPage();
            }
        }
    });

    pageItemsContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("cart-page-remove-btn")) {
            removeFromCart(e.target.dataset.id, e.target.dataset.color);
        }
        if (e.target.classList.contains("cart-page-save-btn")) {
            const id = e.target.dataset.id;
            const color = e.target.dataset.color;
            cart = cart.filter(item => !(item.id === id && item.color === color));
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
            showToast("Item saved for later!", "success");
        }
    });

    const clearAllBtn = document.getElementById("cart-clear-all-btn");
    if (clearAllBtn) {
        clearAllBtn.addEventListener("click", () => {
            if (cart.length === 0) return;
            cart = [];
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
            showToast("All items removed from cart.", "success");
        });
    }

    const couponForm = document.getElementById("cart-coupon-form");
    const couponMessage = document.getElementById("coupon-message");
    if (couponForm) {
        couponForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const couponInput = document.getElementById("coupon-input");
            if (!couponInput) return;
            const code = couponInput.value.trim().toUpperCase();
            if (!code) return;

            appliedCouponCode = code;
            if (couponMessage) {
                couponMessage.style.color = "#00B517";
                couponMessage.innerHTML = `Coupon <strong>"${code}"</strong> applied! You saved $60.00.`;
            }
            couponInput.value = "";
            renderCartPage();
            showToast(`Coupon "${code}" applied!`, "success");
        });
    }

    const checkoutPageBtn = document.getElementById("cart-page-checkout-btn");
    if (checkoutPageBtn) {
        checkoutPageBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                showToast("Your cart is empty.", "error");
                return;
            }
            showToast("Proceeding to checkout... Thank you for your order!", "success");
            cart = [];
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
        });
    }

    document.querySelectorAll(".move-to-cart-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const price = parseFloat(btn.dataset.price);
            const name = btn.dataset.name;
            const image = btn.dataset.image;

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ id, name, price, image, qty: 1, color: "Default", colorCode: "#DEE2E7", size: "Regular", material: "Standard", seller: "Brand Store" });
            }
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
            showToast(`${name} moved to cart!`, "success");
        });
    });
}

/* ==========================================================================
   TOAST NOTIFICATIONS
   ========================================================================== */

function showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.style.cssText = "position:fixed; bottom:24px; right:24px; z-index:9999; display:flex; flex-direction:column; gap:10px; max-width:360px;";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    const bgColor = type === "success" ? "#FFFFFF" : "#FFF5F5";
    const borderColor = type === "success" ? "#E0E7EF" : "#FFA0A0";
    const iconColor = type === "success" ? "#00B517" : "#FA3434";
    
    const icon = type === "success"
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

    toast.style.cssText = `background:${bgColor}; border:1px solid ${borderColor}; border-radius:8px; padding:12px 16px; display:flex; align-items:center; gap:10px; box-shadow:0 4px 20px rgba(0,0,0,0.12); animation:slideInToast 0.3s ease-out; font-family:'Inter', sans-serif; font-size:14px; color:#1C1C1C;`;
    toast.innerHTML = `${icon}<span style="flex:1;">${message}</span>`;

    if (!document.getElementById("toast-keyframes")) {
        const style = document.createElement("style");
        style.id = "toast-keyframes";
        style.textContent = `@keyframes slideInToast { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } } @keyframes slideOutToast { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }`;
        document.head.appendChild(style);
    }

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "slideOutToast 0.3s ease-in forwards";
        toast.addEventListener("animationend", () => toast.remove());
    }, 3500);
}

// Global exposures
window.handleAddToCart = function(productId) { addToCart(productId, 1); };
window.showToast = showToast;
window.addToCart = addToCart;
window.initCartPage = initCartPage;
window.renderCartPage = renderCartPage;
window.updateCartBadge = updateCartBadge;
window.renderCart = renderCart;
