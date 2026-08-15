# 🛒 Amazon Clone - JavaScript Project

A fully functional Amazon.com clone built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools. This project demonstrates modern JavaScript concepts including ES6 modules, classes, OOP, async/await, and DOM manipulation.

> Built while following the [SuperSimpleDev JavaScript Course](https://www.youtube.com/watch?v=EerdGm-ehJQ)

## 🌟 Features

### Main Store Page (`amazon.html`)
- **Dynamic product grid** loaded from a backend API
- **Search functionality** — filter products by name and keywords
- **Quantity selector** — choose how many items to add
- **"Added to Cart" animation** — visual feedback with fade in/out
- **Responsive grid** — adapts from 8 columns to 1 based on screen size

### Checkout Page (`checkout.html`)
- **Interactive order summary** — view all cart items with delivery options
- **Delivery option selection** — choose between Free (7-day), $4.99 (3-day), or $9.99 (1-day) shipping
- **Live payment summary** — totals update dynamically when changing items or delivery options
- **Update quantity** — edit item quantities inline
- **Delete items** — remove items with instant UI update
- **Place your order** — saves order and redirects to orders page

### Orders Page (`orders.html`)
- **Dynamic order history** — all placed orders rendered from localStorage
- **Search orders** — filter orders by product name
- **Buy it again** — quickly re-add products to your cart
- **Track package** — links to individual product tracking

### Tracking Page (`tracking.html`)
- **Delivery progress visualization** — progress bar showing Preparing → Shipped → Delivered
- **Dynamic status** — calculates progress based on order date vs. delivery date

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Responsive design with CSS Grid, Flexbox, and media queries
- **JavaScript (ES6+)** — Modules, Classes, Inheritance, Promises, Async/Await
- **Google Fonts** — Roboto typeface
- **dayjs** — Date formatting and calculations
- **localStorage** — Client-side data persistence for cart and orders

## 📁 Project Structure

```
├── amazon.html              # Main product listing page
├── checkout.html            # Shopping cart / checkout page
├── orders.html              # Order history page
├── tracking.html            # Package tracking page
├── data/
│   ├── cart.js              # Cart data module (localStorage)
│   ├── cart-class.js        # OOP version of cart (class-based)
│   ├── cart-oop.js          # OOP cart exploration
│   ├── deliveryOption.js    # Delivery option data
│   ├── orders.js            # Orders data module (localStorage)
│   └── products.js          # Product data with classes & inheritance
├── scripts/
│   ├── amazon.js            # Main page logic (product grid, search, add to cart)
│   ├── checkout.js          # Checkout page initialization
│   ├── orders.js            # Orders page rendering
│   ├── tracking.js          # Tracking page rendering
│   ├── checkout/
│   │   ├── orderSummary.js  # Checkout order summary component
│   │   └── paymentSummary.js # Payment summary with place order
│   └── utils/
│       └── money.js         # Currency formatting utility
├── styles/
│   ├── shared/
│   │   ├── general.css      # Global styles, buttons, links
│   │   └── amazon-header.css # Header styles (shared across pages)
│   └── pages/
│       ├── amazon.css       # Product grid styles
│       ├── orders.css       # Orders page styles
│       ├── tracking.css     # Tracking page styles
│       └── checkout/
│           ├── checkout.css       # Checkout page styles
│           └── checkout-header.css # Checkout header styles
├── images/                  # Product images, icons, ratings
└── backend/
    └── products.json        # Local product data reference
```

## 🚀 How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/javascript-amazon-project.git
   ```

2. **Open in browser**  
   Simply open `amazon.html` in your browser. No build step or server needed!
   
   Alternatively, use a local server:
   ```bash
   # Using Python
   python3 -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. **Start shopping!** 🛍️

## 📚 JavaScript Concepts Demonstrated

| Concept | Implementation |
|---------|---------------|
| ES6 Modules | `import`/`export` across all JS files |
| Classes & Inheritance | `Product` → `Clothing` (with size charts) |
| Private Fields | `#localStorageKey` in Cart class |
| Promises & Async/Await | Fetching products from backend API |
| DOM Manipulation | Dynamic HTML generation for all pages |
| Event Handling | Click, keyboard, and change events |
| localStorage | Persisting cart and order data |
| URL Parameters | Passing order/product IDs between pages |
| Template Literals | Building HTML strings dynamically |
| Array Methods | `forEach`, `filter`, `map`, `find` |
| Responsive Design | CSS Grid + media queries for all screen sizes |
| Date Handling | dayjs for delivery date calculations |

## 🙏 Credits

- Course by [SuperSimpleDev](https://www.youtube.com/@SuperSimpleDev)
- Product data served from [SuperSimple Backend](https://supersimplebackend.dev)
