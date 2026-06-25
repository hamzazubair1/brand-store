# Brand store - Premium E-Commerce Frontend Design

A stunning, responsive, luxury minimalist e-commerce frontend built using semantic HTML5, custom vanilla CSS variables, and native JavaScript.

## 🌟 Features
- **Dynamic Component Injection**: Client-side header and footer templates are loaded dynamically via `fetch` requests in `main.js`, keeping the templates clean and maintaining a single source of truth.
- **Centred Flexbox Header**: A modern sticky header featuring a left-aligned logo, a centered interactive search bar, a responsive navigation menu, and a right-aligned cart button with a dynamic count badge.
- **Slide-out Cart Drawer**: Fully functional local-storage synchronized shopping bag drawer that slides in from the right. Supports item adding, quantity scaling, item deletion, and live subtotal summing.
- **Catalog Search & Filtering**: A responsive, sidebar-driven listing layout. Users can filter by categories, price range, and search parameters simultaneously. Includes filter tag badges for quick removals and active sorting dropdowns.
- **Interactive Details Gallery**: Dynamic product detail views containing selectable color swatches, active thumbnail image swaps, tabbed detailed specifications/reviews, and a dynamic "Similar Items" recommended products grid.
- **Micro-Animations & Toasts**: Subtle fade-ins, hover state underlines, cart pops, and slide-in notifications (toasts) for user feedback.

---

## 📁 File Structure
```
ecommerce-frontend-design/
├── index.html              (Home Page)
├── product-list.html       (Product Listing)
├── product-detail.html     (Product Details)
├── assets/
│   ├── css/
│   │   ├── style.css       (Global styles, header, footer, page grid)
│   │   └── variables.css   (Typography, spacing tokens, luxury colors)
│   ├── js/
│   │   ├── main.js         (Component loaders, cart operations, search, toasts)
│   │   └── products.js     (Mock product database, search and filter logic)
│   └── images/             (High-quality generated product photos)
├── components/
│   ├── header.html         (Dynamic glassmorphic header + cart drawer overlay)
│   └── footer.html         (Dynamic information footer + subscription form)
├── copy_images.py          (Script helper to copy generated image assets)
└── README.md
```

---

## 🚀 How to Run Locally

Because the layout loads the header and footer dynamically using client-side `fetch()` APIs, modern web browsers will restrict local files (`file:///c:/...`) due to CORS security policies. **You must run a local development server** to view this website.

Here are a few quick ways to start a local server:

### Option 1: Using VS Code extension (Recommended)
1. Open the `ecommerce-frontend-design` folder in Visual Studio Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Click the **"Go Live"** button in the bottom right status bar of VS Code.

### Option 2: Using Python (Pre-installed on most machines)
1. Open a terminal/command prompt in the project root directory.
2. Run the following command:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to `http://localhost:8000`.

### Option 3: Using Node.js (`npx`)
1. Open a terminal in the project root directory.
2. Run:
   ```bash
   npx http-server -p 8000
   ```
3. Open `http://localhost:8000`.

---

## 🎨 Design Tokens & Customization
To adjust the branding, theme colors, typography, or spacing scales, edit [variables.css](file:///c:/Users/Admin/Desktop/ecommerce-frontend-design/assets/css/variables.css). It uses standard CSS Custom Properties that immediately propagate changes globally.
