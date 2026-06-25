// ==========================================================================
// MAIN APPLICATION JAVASCRIPT
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Load header & footer components
    loadComponents();
});

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem("aura_cart_v2"));
if (cart === null) {
    cart = [
        {
            id: "polo-shirt-demo",
            name: "T-shirts with multiple colors, for men and lady",
            price: 78.99,
            image: "assets/images/polo_shirt.png",
            qty: 9,
            color: "Blue",
            colorCode: "#0D6EFD",
            size: "Medium",
            material: "Plastic",
            seller: "Artel Market"
        },
        {
            id: "backpack-demo",
            name: "Super travel backpack with dual zip locks",
            price: 39.00,
            image: "assets/images/backpack.png",
            qty: 3,
            color: "Blue",
            colorCode: "#0D6EFD",
            size: "Medium",
            material: "Plastic",
            seller: "Best factory LLC"
        },
        {
            id: "table-lamp-demo",
            name: "Modern minimalist metal desk lamp",
            price: 170.50,
            image: "assets/images/table_lamp.png",
            qty: 1,
            color: "Blue",
            colorCode: "#0D6EFD",
            size: "Medium",
            material: "Plastic",
            seller: "Artel Market"
        }
    ];
    localStorage.setItem("aura_cart_v2", JSON.stringify(cart));
}

/**
 * Loads header and footer HTML components dynamically
 */
async function loadComponents() {
    // 1. Check if loaded via file:// protocol (CORS block) and add warning banner
    if (window.location.protocol === 'file:') {
        console.warn("CORS block warning: Running from file:// protocol.");
        const warningBar = document.createElement("div");
        warningBar.id = "cors-warning-bar";
        warningBar.style.cssText = "background: #FFF3CD; color: #856404; padding: 14px 20px; text-align: center; font-family: 'Inter', sans-serif; font-size: 14px; border-bottom: 1px solid #FFEEBA; position: sticky; top: 0; z-index: 10000; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; justify-content: center; align-items: center; gap: 10px; flex-wrap: wrap;";
        warningBar.innerHTML = `
            <span style="font-size: 16px;">⚠️</span>
            <span><strong>Local Preview Warning:</strong> Browsers block dynamic headers/footers when opened via double-click (CORS policy).</span>
            <span style="background: rgba(0,0,0,0.05); padding: 4px 8px; border-radius: 4px;">Please open <strong>http://localhost:8000</strong> to preview properly.</span>
        `;
        document.body.insertBefore(warningBar, document.body.firstChild);
    }

    try {
        // Find injection hooks
        const headerHook = document.getElementById("main-header");
        const footerHook = document.getElementById("main-footer");

        if (headerHook) {
            const headerRes = await fetch("components/header.html?v=3");
            if (headerRes.ok) {
                headerHook.innerHTML = await headerRes.text();
            }
        }

        if (footerHook) {
            const footerRes = await fetch("components/footer.html?v=3");
            if (footerRes.ok) {
                footerHook.innerHTML = await footerRes.text();
            }
        }

        // Initialize features that depend on injected HTML
        initNavigation();
        initSearch();
        initCartDrawer();
        initNewsletter();
        updateCartBadge();
        
        // Dispatch custom event to notify page-specific scripts that components are ready
        window.dispatchEvent(new Event("componentsLoaded"));

    } catch (error) {
        console.error("Error loading reusable components:", error);
        // Dispatch event anyway so page-specific scripts can run even without header/footer
        window.dispatchEvent(new Event("componentsLoaded"));
    }
}

/**
 * Highlighting active nav link based on current page and set up mobile hamburger menu toggle
 */
function initNavigation() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf("/") + 1);

    const homeLink = document.getElementById("nav-home");
    const productsLink = document.getElementById("nav-products");
    const aboutLink = document.getElementById("nav-about");
    const contactLink = document.getElementById("nav-contact");

    // Clear active classes first
    if (homeLink) homeLink.classList.remove("active");
    if (productsLink) productsLink.classList.remove("active");
    
    if (homeLink && (page === "index.html" || page === "")) {
        homeLink.classList.add("active");
    } else if (productsLink && (page === "product-list.html" || page === "product-detail.html")) {
        productsLink.classList.add("active");
    }

    // Mobile Hamburger Toggle
    const burgerBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("header-nav-menu");
    
    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener("click", () => {
            burgerBtn.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    // Connect mock clicks for About and Contact pages
    if (aboutLink) {
        aboutLink.addEventListener("click", (e) => {
            e.preventDefault();
            showToast("Aura & Co. is a luxury design lab founded in 2026.", "success");
        });
    }
    if (contactLink) {
        contactLink.addEventListener("click", (e) => {
            e.preventDefault();
            showToast("Contact us at support@auradesign.co or call 1-800-AURA", "success");
        });
    }
}

/**
 * Search logic - Redirect to catalog page with search parameter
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
        if (query) {
            params.push(`search=${encodeURIComponent(query)}`);
        }
        if (category) {
            params.push(`category=${encodeURIComponent(category)}`);
        }
        if (params.length > 0) {
            url += `?${params.join("&")}`;
        }
        window.location.href = url;
    }

    if (searchInput) {
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                executeSearch();
            }
        });
        
        // Auto-fill from URL params if present
        const urlParams = new URLSearchParams(window.location.search);
        const searchParam = urlParams.get("search");
        if (searchParam) {
            searchInput.value = searchParam;
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", executeSearch);
    }
}

/**
 * Setup Cart Drawer slide-out overlays and close handlers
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

    if (closeBtn && cartOverlay) {
        closeBtn.addEventListener("click", () => {
            closeCart();
        });
    }

    // Continue Shopping button inside drawer footer
    const continueBtn = document.getElementById("drawer-continue-btn");
    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            closeCart();
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", (e) => {
            if (e.target === cartOverlay) {
                closeCart();
            }
        });
    }

    // Bind event delegation for quantity buttons and remove buttons in the cart drawer
    const cartItemsContainer = document.getElementById("cart-items");
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", (e) => {
            const itemElement = e.target.closest(".cart-item");
            if (!itemElement) return;

            const itemId = itemElement.dataset.id;
            const itemColor = itemElement.dataset.color;

            // Delete action
            if (e.target.closest(".cart-item-remove")) {
                removeFromCart(itemId, itemColor);
                return;
            }

            // Quantity increment
            if (e.target.classList.contains("qty-plus")) {
                changeQuantity(itemId, itemColor, 1);
                return;
            }

            // Quantity decrement
            if (e.target.classList.contains("qty-minus")) {
                changeQuantity(itemId, itemColor, -1);
                return;
            }
        });
    }

    // Checkout button
    const checkoutBtn = document.getElementById("cart-checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                showToast("Your shopping cart is empty.", "error");
                return;
            }
            showToast("Proceeding to checkout... (Demonstration)", "success");
            // Clear cart for demo
            cart = [];
            saveCart();
            updateCartBadge();
            renderCart();
            closeCart();
        });
    }
}

/**
 * Submits newsletter emails with aesthetic confirmation toasts
 */
function initNewsletter() {
    const form = document.getElementById("footer-newsletter-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = form.querySelector("input[type='email']");
            if (emailInput && emailInput.value) {
                showToast(`Thank you! ${emailInput.value} has been subscribed to our journal.`, "success");
                emailInput.value = "";
            }
        });
    }
}

/* ==========================================================================
   CART OPERATIONS LOGIC
   ========================================================================== */

function openCart() {
    // If we are on cart.html, do NOT open the sidebar drawer, just refresh the main cart page
    if (window.location.pathname.includes("cart.html")) {
        renderCartPage();
        return;
    }
    const cartOverlay = document.getElementById("cart-overlay");
    if (cartOverlay) {
        renderCart();
        cartOverlay.classList.add("open");
        document.body.style.overflow = "hidden"; // Prevent scrolling behind
    }
}

function closeCart() {
    const cartOverlay = document.getElementById("cart-overlay");
    if (cartOverlay) {
        cartOverlay.classList.remove("open");
        document.body.style.overflow = ""; // Restore scrolling
    }
}

function saveCart() {
    localStorage.setItem("aura_cart_v2", JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) {
        const totalItems = cart.reduce((total, item) => total + item.qty, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? "flex" : "none";
    }
}

function addToCart(id, qty = 1, colorName = "", colorCode = "") {
    if (typeof getProductById === "function") {
        const product = getProductById(id);
        if (!product) return;

        if (!product.inStock) {
            showToast(`Sorry, ${product.name} is currently out of stock.`, "error");
            return;
        }

        const selectedColorName = colorName || (product.colors && product.colors[0] ? product.colors[0].name : "");
        const selectedColorCode = colorCode || (product.colors && product.colors[0] ? product.colors[0].code : "");

        // Find existing match
        const existingItem = cart.find(item => item.id === id && item.color === selectedColorName);

        if (existingItem) {
            existingItem.qty += qty;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                qty: qty,
                color: selectedColorName,
                colorCode: selectedColorCode
            });
        }

        saveCart();
        updateCartBadge();
        showToast(`${product.name} (${selectedColorName}) added to cart.`, "success");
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
        cartContainer.innerHTML = `<div class="cart-empty-message">Your bag is currently empty.</div>`;
        if (subtotalValue) subtotalValue.textContent = "$0.00";
        return;
    }

    let subtotal = 0;
    cartContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        return `
            <div class="cart-item" data-id="${item.id}" data-color="${item.color}">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="price">$${item.price.toFixed(2)}</div>
                    <div style="font-size: 0.8rem; color: var(--color-text-secondary); margin-bottom: 6px;">
                        Color: <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background-color:${item.colorCode}; margin-right:4px;"></span> ${item.color}
                    </div>
                    <div class="cart-item-qty">
                        <button class="qty-minus" aria-label="Decrease quantity">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-plus" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <button class="cart-item-remove btn-icon" aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            </div>
        `;
    }).join("");

    if (subtotalValue) {
        subtotalValue.textContent = `$${subtotal.toFixed(2)}`;
    }
}

// ==========================================================================
// DEDICATED CART PAGE ACTIONS
// ==========================================================================

let couponDiscount = 0;
let appliedCouponCode = "";

function renderCartPage() {
    const pageItemsContainer = document.getElementById("cart-page-items-container");
    const pageTitle = document.getElementById("cart-page-title");
    
    const summarySubtotal = document.getElementById("summary-subtotal");
    const summaryDiscount = document.getElementById("summary-discount");
    const summaryTax = document.getElementById("summary-tax");
    const summaryTotal = document.getElementById("summary-total");

    if (!pageItemsContainer) return; // Not on cart.html

    const totalQty = cart.reduce((total, item) => total + item.qty, 0);
    if (pageTitle) {
        pageTitle.textContent = `My cart (${totalQty})`;
    }

    if (cart.length === 0) {
        pageItemsContainer.innerHTML = `
            <div class="cart-empty-message" style="text-align: center; padding: 60px var(--spacing-md); color: var(--color-text-muted); background-color: #FFFFFF;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:16px; opacity:0.5; color:#0D6EFD;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <h3 style="font-family: var(--font-primary); font-size:20px; font-weight:600; color:#1C1C1C; margin-bottom:8px;">Your cart is empty</h3>
                <p style="font-size:14px; margin-bottom:20px; color:#8B96A5;">You haven't added any products to your cart yet.</p>
                <a href="product-list.html" class="btn btn-blue" style="background: linear-gradient(180deg, #127FFF 0%, #0067FF 100%); border-radius: 6px; height: 40px; display: inline-flex; align-items: center; justify-content: center; color:#FFFFFF; font-weight: 500; padding: 0 24px;">Start Shopping</a>
            </div>
        `;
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
        
        // Mock default attributes if they don't exist
        const sizeText = item.size || "Medium";
        const colorText = item.color || "Blue";
        const materialText = item.material || "Plastic";
        const sellerText = item.seller || "Artel Market";

        // Generate quantity option elements 1 to 10
        let qtyOptions = "";
        for (let i = 1; i <= 10; i++) {
            qtyOptions += `<option value="${i}" ${item.qty === i ? 'selected' : ''}>Qty: ${i}</option>`;
        }

        return `
            <div class="cart-item-row" data-id="${item.id}" data-color="${item.color}" style="display: flex; gap: 16px; padding: 20px 0; border-bottom: 1px solid #DEE2E7; flex-wrap: wrap; align-items: flex-start; background-color:#FFFFFF;">
                
                <!-- Image Box -->
                <div class="cart-item-image-box flex-center" style="width: 80px; height: 80px; background-color: #F7F7F7; border: 1px solid #E0E0E0; border-radius: 6px; flex-shrink: 0; overflow:hidden; padding: 6px;">
                    <img src="${item.image}" alt="${item.name}" style="max-height: 100%; max-width: 100%; object-fit: contain; mix-blend-mode: multiply;">
                </div>

                <!-- Info Details -->
                <div style="flex: 1; min-width: 200px;">
                    <h3 style="font-family: var(--font-primary); font-size: 16px; font-weight: 500; color: #1C1C1C; line-height: 22px; margin-bottom: 6px;">
                        <a href="product-detail.html?id=${item.id}" style="color: inherit;">${item.name}</a>
                    </h3>
                    <div style="font-size: 14px; color: #8B96A5; line-height: 20px; margin-bottom: 12px; display:flex; flex-wrap:wrap; gap:8px;">
                        <span>Size: ${sizeText},</span>
                        <span>Color: ${colorText},</span>
                        <span>Material: ${materialText}</span>
                        <span style="color: #DEE2E7;">|</span>
                        <span>Seller: ${sellerText}</span>
                    </div>
                    <!-- Action buttons -->
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <button type="button" class="cart-page-remove-btn" data-id="${item.id}" data-color="${item.color}" style="color: #FA3434; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid #DEE2E7; border-radius: 6px; padding: 5px 10px; background-color:#FFFFFF; box-shadow: 0px 1px 2px rgba(56, 56, 56, 0.08);">
                            Remove
                        </button>
                        <button type="button" class="cart-page-save-btn" data-id="${item.id}" data-color="${item.color}" style="color: #0D6EFD; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid #DEE2E7; border-radius: 6px; padding: 5px 10px; background-color:#FFFFFF; box-shadow: 0px 1px 2px rgba(56, 56, 56, 0.08);">
                            Save for later
                        </button>
                    </div>
                </div>

                <!-- Qty and Price Alignment -->
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 12px; min-width: 120px; margin-left: auto;">
                    <!-- Price -->
                    <span style="font-size: 16px; font-weight: 500; color: #1C1C1C; line-height: 22px;">$${item.price.toFixed(2)}</span>
                    
                    <!-- Qty Select -->
                    <div style="position: relative; width: 110px;">
                        <select class="cart-page-qty-select" data-id="${item.id}" data-color="${item.color}" style="width: 100%; padding: 8px 12px; font-size: 14px; border: 1px solid #DEE2E7; border-radius: 6px; color: #1C1C1C; cursor: pointer; background-color: #FFFFFF; outline: none; appearance: none; -webkit-appearance: none;">
                            ${qtyOptions}
                        </select>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B96A5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 10px; top: calc(50% - 7px); pointer-events: none;"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                </div>

            </div>
        `;
    }).join("");

    // Calculate Summary Totals
    const taxValue = 14.00; // Flat tax like mockup
    let discountValue = 0.00;

    if (appliedCouponCode !== "") {
        discountValue = 60.00; // Mockup coupon discount
    }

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

    // 1. Delegate Quantity Dropdown Changes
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
                renderCart(); // updates sidebar drawer too
                renderCartPage();
            }
        }
    });

    // 2. Delegate Button Clicks (Remove & Save)
    pageItemsContainer.addEventListener("click", (e) => {
        // Remove button
        if (e.target.classList.contains("cart-page-remove-btn")) {
            const id = e.target.dataset.id;
            const color = e.target.dataset.color;
            removeFromCart(id, color);
            renderCartPage();
        }
        
        // Save for later button
        if (e.target.classList.contains("cart-page-save-btn")) {
            const id = e.target.dataset.id;
            const color = e.target.dataset.color;
            
            // Remove from cart
            cart = cart.filter(item => !(item.id === id && item.color === color));
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
            
            showToast("Item saved for later successfully!", "success");
        }
    });

    // 3. Clear All Button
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

    // 4. Coupon Code Submission
    const couponForm = document.getElementById("cart-coupon-form");
    const couponMessage = document.getElementById("coupon-message");
    if (couponForm) {
        couponForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const couponInput = document.getElementById("coupon-input");
            if (!couponInput) return;
            const code = couponInput.value.trim().toUpperCase();
            
            if (code === "") return;

            // Seed coupon SUMMER20 or any coupon codes
            appliedCouponCode = code;
            couponMessage.style.color = "#00B517";
            couponMessage.innerHTML = `Coupon <strong>"${code}"</strong> applied! You saved $60.00.`;
            couponInput.value = "";
            renderCartPage();
            showToast(`Coupon "${code}" applied successfully!`, "success");
        });
    }

    // 5. Checkout Button
    const checkoutPageBtn = document.getElementById("cart-page-checkout-btn");
    if (checkoutPageBtn) {
        checkoutPageBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                showToast("Your cart is empty.", "error");
                return;
            }
            showToast("Proceeding to checkout... thank you for ordering!", "success");
            cart = [];
            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
        });
    }

    // 6. Move to Cart Buttons (Saved for later list)
    document.querySelectorAll(".move-to-cart-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const price = parseFloat(btn.dataset.price);
            const name = btn.dataset.name;
            const image = btn.dataset.image;

            // Check if already in cart
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    image: image,
                    qty: 1,
                    color: "Default",
                    colorCode: "#DEE2E7",
                    size: "Regular",
                    material: "Steel",
                    seller: "Aura Premium"
                });
            }

            saveCart();
            updateCartBadge();
            renderCart();
            renderCartPage();
            showToast(`${name} moved to cart successfully!`, "success");
        });
    });
}

/* ==========================================================================
   TOAST NOTIFICATION UTILITIES
   ========================================================================== */

function showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    const icon = type === "success" 
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-success)"><polyline points="20 6 9 17 4 12"></polyline></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-error)"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

    toast.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "fadeInUp 0.3s reverse forwards";
        toast.addEventListener("animationend", () => {
            toast.remove();
        });
    }, 3500);
}

// Global exposes for easy click attachments on static cards
window.handleAddToCart = function(productId) {
    addToCart(productId, 1);
};
window.showToast = showToast;
window.addToCart = addToCart;
window.initCartPage = initCartPage;
window.renderCartPage = renderCartPage;
