# TBite | Artisan Café & Recipe Dashboard

TBite is a premium, single-page web application (SPA) featuring two distinct sub-dashboards (Customer Storefront and Kitchen Staff Recipe Board) built under **The Responsive Architecture** design principles.

This project showcases a clean, responsive mobile-first design system utilizing only Vanilla CSS3 and robust state management powered by Vanilla JavaScript without external framework dependencies.

---

## 🌟 Key Features

### 1. View A: Customer Storefront (Mobile-First Focus)
* **Responsive Offerings Grid**: Beautifully styled grid cards showcasing beverages, pastries, and sandwiches.
* **Live Search & Category Filter**: Real-time filtering of items dynamically through Javascript based on tags (e.g., "Classic", "Glazed", "Healthy") or categories.
* **Interactive Cart Drawer**: A slide-out cart overlay that calculates item quantities, subtotals, tax (8%), and grand totals in real-time. Cart selections are persistent via `localStorage`.

### 2. View B: Kitchen Staff Recipe Board (Desktop/Tablet Focus)
* **Master Recipes Board**: Displays master recipes detailing all batch preparation specifications.
* **Dynamic Servings Scaler**: An input multiplier that dynamically scales ingredients (e.g. flour, milk, butter) instantly in the DOM.
* **Inventory Alerts Center**: An aggregated notification panel highlighted in **Ethereal Blue** displaying all low-stock ingredients and identifying the affected recipes.

---

## 🎨 Design System

We have constructed a premium, modern aesthetic using the following color palette:
* **Moonlight Grey** (`#F3F4F6`): Sleek background canvas and subtle card borders.
* **Mocha Mousse** (`#A47864`): Primary warm cozy branding, interactive elements, and headers.
* **Ethereal Blue** (`#5CA6CE`): Accent active states, notification badges, and inventory highlights.
* **Text Dark** (`#1F2937`): Contrast body content.
* **White** (`#FFFFFF`): Premium card blocks.

### Typography
* **Headings (h1, h2, h3, h4)**: Montserrat (Font weight 700+ for a bold, elegant feel).
* **Body text & Controls**: Roboto (Clean, modern, and highly legible).

---

## 📁 Project Structure

```text
tbite/
├── index.html   # HTML5 Semantic structure & layout placeholders
├── style.css    # Mobile-first CSS3 layout, custom properties, and animations
├── app.js       # App State management, cart operations, scaler calculations, and local storage bindings
└── README.md    # Documentation and setup guide
```

---

## 🚀 Setup & Running Instructions

Since this is a lightweight frontend application running entirely on native browser features, it requires no compilation or build steps.

### Method 1: Local Development Server (Recommended)
Running a local development server ensures proper file loading and standard web browser features.

1. Navigate to the project folder:
   ```bash
   cd C:\Users\user\.gemini\antigravity\scratch\tbite
   ```
2. Start a simple HTTP server using Node.js:
   ```bash
   npx serve .
   ```
   Or if you prefer Python:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:3000` (or `http://localhost:8000`) in your browser.

### Method 2: Direct File Execution
Simply double-click the [index.html](file:///C:/Users/user/.gemini/antigravity/scratch/tbite/index.html) file to launch it directly in any modern web browser.

---

## 🛠️ Technical Details & Best Practices

* **No Div-Soup**: The markup relies exclusively on HTML5 structural components (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, and `<footer>`) to promote SEO excellence and accessibility.
* **Mobile-First Responsive Layout**: Standard screen widths default to a single-column layout. Media queries (`@media (min-width: 768px)` and `@media (min-width: 1024px)`) transform the interface dynamically into complex double/triple columns for desktop and tablet screens.
* **Performance Optimizations**:
  * Utilizes lazy-loading on images.
  * Replaces heavy external icons with lightweight, native SVG vector graphics.
  * Integrates event delegation patterns for fast DOM rendering.
