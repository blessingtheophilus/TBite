/* ==========================================================================
   TBITE CAFE - APPLICATION LOGIC & STATE ORCHESTRATOR
   Architecture: SPA layout using Vanilla JavaScript DOM State Management
   Data persistence: localStorage-backed selection cart
   ========================================================================== */

/* 1. MOCK DATABASE (ARRAY OF MENU OBJECTS WITH INTEGRATED MASTER RECIPES) */
const MENU_DATA = [
  {
    id: "item-1",
    name: "Artisan Cappuccino",
    category: "coffee",
    price: 4.75,
    image: "data:image/jpeg;base64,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",
    tags: ["Hot", "Classic", "Strong Espresso"],
    description: "Double-shot espresso layered with thick microfoam and lightly dusted with low-stock cocoa dusting.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Espresso Beans", baseQty: 18, unit: "g", lowStock: false },
        { name: "Whole Milk", baseQty: 120, unit: "ml", lowStock: false },
        { name: "Cocoa Dusting", baseQty: 1.5, unit: "g", lowStock: true } /* Low stock item */
      ]
    }
  },
  {
    id: "item-2",
    name: "Matcha Latte",
    category: "coffee",
    price: 5.25,
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80",
    tags: ["Hot or Iced", "Uji Matcha", "Creamy"],
    description: "Premium Japanese stone-ground matcha whisked creamy with organic oat milk and raw agave nectar.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Uji Matcha Powder", baseQty: 4, unit: "g", lowStock: false },
        { name: "Oat Milk", baseQty: 180, unit: "ml", lowStock: false },
        { name: "Agave Nectar", baseQty: 8, unit: "ml", lowStock: false }
      ]
    }
  },
  {
    id: "item-3",
    name: "Decadent Mocha Macchiato",
    category: "coffee",
    price: 5.50,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=80",
    tags: ["Sweet", "Cold Brewed", "Drizzle"],
    description: "Bold espresso layered with Swiss chocolate syrup, chilled milk, and finished with a dark mocha caramel drizzle.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Espresso Beans", baseQty: 18, unit: "g", lowStock: false },
        { name: "Chocolate Syrup", baseQty: 25, unit: "ml", lowStock: false },
        { name: "Whole Milk", baseQty: 150, unit: "ml", lowStock: false },
        { name: "Caramel Drizzle", baseQty: 5, unit: "ml", lowStock: false }
      ]
    }
  },
  {
    id: "item-4",
    name: "Butter Croissant",
    category: "pastries",
    price: 3.75,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    tags: ["Bakery", "Butter-rich", "Warm Servings"],
    description: "Golden, flaky French pastry baked daily with layers of high-quality organic European butter.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Lamination Flour", baseQty: 45, unit: "g", lowStock: false },
        { name: "European Butter", baseQty: 32, unit: "g", lowStock: true }, /* Low stock item */
        { name: "Bakers Yeast", baseQty: 2, unit: "g", lowStock: false }
      ]
    }
  },
  {
    id: "item-5",
    name: "Vanilla Cinnamon Roll",
    category: "pastries",
    price: 4.25,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    tags: ["Sweet", "Glazed", "Soft Baked"],
    description: "Soft leavened dough swirled with Ceylon cinnamon sugar, topped with rich vanilla bean glaze.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Roll Dough Flour", baseQty: 55, unit: "g", lowStock: false },
        { name: "Ceylon Cinnamon", baseQty: 5, unit: "g", lowStock: false },
        { name: "Brown Sugar", baseQty: 15, unit: "g", lowStock: false },
        { name: "Vanilla Bean Glaze", baseQty: 20, unit: "g", lowStock: false }
      ]
    }
  },
  {
    id: "item-6",
    name: "Classic Caprese Panini",
    category: "sandwiches",
    price: 8.95,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80",
    tags: ["Fresh Mozzarella", "Pesto", "Toasted"],
    description: "Artisanal sourdough loaded with thick heirloom tomatoes, fresh basil leaves, and house pine-nut pesto.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Sourdough Slices", baseQty: 2, unit: "slices", lowStock: false },
        { name: "Buffalo Mozzarella", baseQty: 65, unit: "g", lowStock: false },
        { name: "Heirloom Tomato", baseQty: 3, unit: "slices", lowStock: false },
        { name: "Pine-Nut Pesto", baseQty: 15, unit: "g", lowStock: false }
      ]
    }
  },
  {
    id: "item-7",
    name: "Radish Avocado Toast",
    category: "sandwiches",
    price: 9.50,
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=600&auto=format&fit=crop&q=80",
    tags: ["Vegan Option", "Superfood", "Zesty"],
    description: "Rustic whole-grain sourdough topped with hand-smashed Haas avocado, chili flakes, and radish slices.",
    recipe: {
      baseServings: 1,
      ingredients: [
        { name: "Whole-Grain Bread", baseQty: 1, unit: "slice", lowStock: false },
        { name: "Haas Avocado", baseQty: 1.5, unit: "fruits", lowStock: true }, /* Low stock item */
        { name: "Chili Flakes", baseQty: 1.5, unit: "g", lowStock: false },
        { name: "Radish Garnishment", baseQty: 10, unit: "g", lowStock: false }
      ]
    }
  }
];

/* 2. GLOBAL APP STATE */
const appState = {
  currentView: "storefront",
  searchQuery: "",
  activeCategory: "all",
  cart: [],
  servingScale: 20
};

/* 3. DOM ELEMENTS ELEMENT CACHE */
const btnStorefront = document.getElementById("btn-storefront");
const btnKitchen = document.getElementById("btn-kitchen");
const btnCartToggle = document.getElementById("btn-cart-toggle");
const btnCartClose = document.getElementById("btn-cart-close");
const btnCheckout = document.getElementById("btn-checkout");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const storefrontSection = document.getElementById("storefront-section");
const kitchenSection = document.getElementById("kitchen-section");
const storefrontGrid = document.getElementById("storefront-grid");
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const scalePreset = document.getElementById("servings-scale-preset");
const customScaleWrapper = document.getElementById("custom-scale-wrapper");
const customScaleInput = document.getElementById("servings-scale-custom");
const notificationBanner = document.getElementById("notification-banner");

/* 4. UTILITIES & TOAST BANNER */
function showNotification(message) {
  notificationBanner.innerHTML = message;
  notificationBanner.classList.add("show");
  
  if (window.toastTimeout) {
    clearTimeout(window.toastTimeout);
  }
  
  window.toastTimeout = setTimeout(() => {
    notificationBanner.classList.remove("show");
  }, 2500);
}

/* 5. VIEW SWITCHING LOGIC (SPA TAB SWITCHER) */
function setView(viewName) {
  appState.currentView = viewName;
  
  if (viewName === "storefront") {
    // Nav Toggles styling updates
    btnStorefront.classList.add("active");
    btnStorefront.setAttribute("aria-selected", "true");
    btnKitchen.classList.remove("active");
    btnKitchen.setAttribute("aria-selected", "false");
    
    // Swap visible components in the DOM
    storefrontSection.classList.remove("hidden");
    kitchenSection.classList.add("hidden");
    
    // Cart option toggles (only meaningful for checkout actions on menu items)
    btnCartToggle.style.opacity = "1";
    btnCartToggle.style.pointerEvents = "auto";
    
    renderStorefront();
  } else {
    // Nav Toggles styling updates
    btnKitchen.classList.add("active");
    btnKitchen.setAttribute("aria-selected", "true");
    btnStorefront.classList.remove("active");
    btnStorefront.setAttribute("aria-selected", "false");
    
    // Swap visible components in the DOM
    kitchenSection.classList.remove("hidden");
    storefrontSection.classList.add("hidden");
    
    // Hide Cart trigger button in Kitchen view to keep interface clean for staff
    btnCartToggle.style.opacity = "0";
    btnCartToggle.style.pointerEvents = "none";
    closeCartDrawer();
    
    renderKitchen();
  }
}

/* 6. LOCAL STORAGE PERSISTENCE BINDINGS */
function loadCartFromLocalStorage() {
  const localCart = localStorage.getItem("tbite_cart");
  if (localCart) {
    try {
      appState.cart = JSON.parse(localCart);
    } catch (err) {
      console.error("Cart corrupt. Initializing clean cart.", err);
      appState.cart = [];
    }
  }
  updateCartUI();
}

function saveCartToLocalStorage() {
  localStorage.setItem("tbite_cart", JSON.stringify(appState.cart));
}

/* 7. CUSTOMER STOREFRONT VIEW LOGIC */

// Render cards dynamically
function renderStorefront() {
  storefrontGrid.innerHTML = "";
  
  // Apply category tag and string query filters
  const filteredData = MENU_DATA.filter(item => {
    const matchCategory = appState.activeCategory === "all" || item.category === appState.activeCategory;
    
    const searchString = appState.searchQuery.toLowerCase().trim();
    const matchSearch = !searchString || 
      item.name.toLowerCase().includes(searchString) ||
      item.description.toLowerCase().includes(searchString) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchString));
      
    return matchCategory && matchSearch;
  });

  // Empty UI States rendering
  if (filteredData.length === 0) {
    storefrontGrid.innerHTML = `
      <div class="empty-grid-state">
        <svg class="empty-grid-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
        </svg>
        <h3>No matching delicacies found</h3>
        <p>Try matching simple keyword descriptions (e.g. Avocado, Flour, Hot, Bakery).</p>
      </div>
    `;
    return;
  }

  // Draw cards with markup optimization (event-delegation prepped button attributes)
  filteredData.forEach(item => {
    const card = document.createElement("article");
    card.className = "cafe-item-card";
    
    const tagBadges = item.tags.map(t => `<span class="tag-label">${t}</span>`).join("");
    
    card.innerHTML = `
      <div class="card-image-wrapper">
        <img class="card-image" src="${item.image}" alt="${item.name}" loading="lazy">
        <span class="card-category-badge">${item.category}</span>
      </div>
      <div class="card-content">
        <div class="card-header-row">
          <h3 class="card-title">${item.name}</h3>
          <span class="card-price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="card-description">${item.description}</p>
        <div class="card-tags">
          ${tagBadges}
        </div>
        <button class="card-action-btn" data-action="add-to-cart" data-id="${item.id}">
          <svg class="btn-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add to Selection
        </button>
      </div>
    `;
    storefrontGrid.appendChild(card);
  });
}

// Category filter tag action wiring
document.querySelectorAll(".filter-tag-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    // Update states
    document.querySelector(".filter-tag-btn.active").classList.remove("active");
    btn.classList.add("active");
    appState.activeCategory = btn.getAttribute("data-category");
    
    renderStorefront();
  });
});

// Live Search handler
searchInput.addEventListener("input", (e) => {
  appState.searchQuery = e.target.value;
  
  // Toggle the clear icon visibility
  if (appState.searchQuery.length > 0) {
    searchClearBtn.style.display = "flex";
  } else {
    searchClearBtn.style.display = "none";
  }
  
  renderStorefront();
});

// Clear Search box
searchClearBtn.addEventListener("click", () => {
  searchInput.value = "";
  appState.searchQuery = "";
  searchClearBtn.style.display = "none";
  searchInput.focus();
  renderStorefront();
});

/* 8. SHOPPING CART OPERATIONS */

function openCartDrawer() {
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; /* Lock screen scrolls */
}

function closeCartDrawer() {
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; /* Release scrolls */
}

function addToCart(itemId) {
  const targetItem = MENU_DATA.find(i => i.id === itemId);
  if (!targetItem) return;
  
  const existingItemIndex = appState.cart.findIndex(entry => entry.itemId === itemId);
  
  if (existingItemIndex > -1) {
    appState.cart[existingItemIndex].quantity += 1;
  } else {
    appState.cart.push({ itemId: itemId, quantity: 1 });
  }
  
  saveCartToLocalStorage();
  updateCartUI();
  showNotification(`Added **${targetItem.name}** to your order selection.`);
}

function adjustCartQuantity(itemId, increment) {
  const targetItemIndex = appState.cart.findIndex(entry => entry.itemId === itemId);
  if (targetItemIndex === -1) return;
  
  appState.cart[targetItemIndex].quantity += increment;
  
  // Drop item from selections index if count falls to zero
  if (appState.cart[targetItemIndex].quantity <= 0) {
    appState.cart.splice(targetItemIndex, 1);
  }
  
  saveCartToLocalStorage();
  updateCartUI();
}

function removeCartItem(itemId) {
  const targetItem = MENU_DATA.find(i => i.id === itemId);
  const targetItemIndex = appState.cart.findIndex(entry => entry.itemId === itemId);
  if (targetItemIndex === -1) return;
  
  appState.cart.splice(targetItemIndex, 1);
  saveCartToLocalStorage();
  updateCartUI();
  if (targetItem) {
    showNotification(`Removed **${targetItem.name}** from your order selection.`);
  }
}

// Update cart drawer items, totals, and badge count
function updateCartUI() {
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartEmptyMessage = document.getElementById("cart-empty-message");
  const subtotalField = document.getElementById("cart-subtotal");
  const taxField = document.getElementById("cart-tax");
  const grandTotalField = document.getElementById("cart-grand-total");
  const cartBadgeCount = document.getElementById("cart-badge");
  
  let currentSubtotal = 0;
  let totalBadgeCount = 0;
  
  cartItemsContainer.innerHTML = "";
  
  if (appState.cart.length === 0) {
    cartEmptyMessage.classList.remove("hidden");
    cartItemsContainer.classList.add("hidden");
    btnCheckout.disabled = true;
  } else {
    cartEmptyMessage.classList.add("hidden");
    cartItemsContainer.classList.remove("hidden");
    btnCheckout.disabled = false;
    
    appState.cart.forEach(entry => {
      const dbItem = MENU_DATA.find(i => i.id === entry.itemId);
      if (!dbItem) return;
      
      currentSubtotal += dbItem.price * entry.quantity;
      totalBadgeCount += entry.quantity;
      
      const cartItemRow = document.createElement("div");
      cartItemRow.className = "cart-item";
      cartItemRow.innerHTML = `
        <img class="cart-item-thumb" src="${dbItem.image}" alt="${dbItem.name}">
        <div class="cart-item-details">
          <h4 class="cart-item-name">${dbItem.name}</h4>
          <p class="cart-item-price">$${(dbItem.price * entry.quantity).toFixed(2)}</p>
        </div>
        <div class="cart-quantity-selector">
          <button class="qty-btn" data-action="decrement" data-id="${dbItem.id}" aria-label="Subtract one portion">&minus;</button>
          <span class="qty-val">${entry.quantity}</span>
          <button class="qty-btn" data-action="increment" data-id="${dbItem.id}" aria-label="Add one portion">+</button>
        </div>
        <button class="cart-item-remove-btn" data-action="remove" data-id="${dbItem.id}" aria-label="Remove item completely">
          <svg class="remove-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      `;
      cartItemsContainer.appendChild(cartItemRow);
    });
  }
  
  // Real-time currency calculations
  const calculatedTax = currentSubtotal * 0.08;
  const calculatedGrandTotal = currentSubtotal + calculatedTax;
  
  subtotalField.textContent = `$${currentSubtotal.toFixed(2)}`;
  taxField.textContent = `$${calculatedTax.toFixed(2)}`;
  grandTotalField.textContent = `$${calculatedGrandTotal.toFixed(2)}`;
  cartBadgeCount.textContent = totalBadgeCount;
}

// Centralized Cart Action Listening via event-delegation inside drawer
document.getElementById("cart-drawer").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  
  const action = btn.getAttribute("data-action");
  const itemId = btn.getAttribute("data-id");
  if (!action || !itemId) return;
  
  if (action === "decrement") {
    adjustCartQuantity(itemId, -1);
  } else if (action === "increment") {
    adjustCartQuantity(itemId, 1);
  } else if (action === "remove") {
    removeCartItem(itemId);
  }
});

// Checkout action mockup
btnCheckout.addEventListener("click", () => {
  showNotification("🎉 **Order Processed Successfully!** Sending ticket instructions to Kitchen staff.");
  appState.cart = [];
  saveCartToLocalStorage();
  updateCartUI();
  setTimeout(() => {
    closeCartDrawer();
  }, 1000);
});

// Storefront Add To Selection clicks using event delegation on the grid container
storefrontGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn && btn.getAttribute("data-action") === "add-to-cart") {
    const itemId = btn.getAttribute("data-id");
    addToCart(itemId);
  }
});

/* 9. KITCHEN STAFF BOARD & INGREDIENT SCALER LOGIC */

function renderKitchen() {
  const alertContainer = document.getElementById("alert-list-container");
  const alertBadge = document.getElementById("low-stock-count-badge");
  const recipesGrid = document.getElementById("recipes-grid");
  
  recipesGrid.innerHTML = "";
  alertContainer.innerHTML = "";
  
  // 1. Gather all low stock ingredients across our mock database and record unique matches
  const uniqueLowStock = [];
  
  MENU_DATA.forEach(menuItem => {
    menuItem.recipe.ingredients.forEach(ingredient => {
      if (ingredient.lowStock) {
        const found = uniqueLowStock.find(i => i.name.toLowerCase() === ingredient.name.toLowerCase());
        if (found) {
          if (!found.usedIn.includes(menuItem.name)) {
            found.usedIn.push(menuItem.name);
          }
        } else {
          uniqueLowStock.push({
            name: ingredient.name,
            usedIn: [menuItem.name]
          });
        }
      }
    });
  });
  
  // Update inventory notice center DOM elements
  alertBadge.textContent = `${uniqueLowStock.length} warning${uniqueLowStock.length === 1 ? "" : "s"}`;
  
  if (uniqueLowStock.length === 0) {
    alertContainer.innerHTML = `
      <div class="no-alerts-state">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p>All ingredients are stocked.</p>
      </div>
    `;
  } else {
    uniqueLowStock.forEach(item => {
      const alertDiv = document.createElement("div");
      alertDiv.className = "inventory-alert-item";
      alertDiv.innerHTML = `
        <svg class="alert-item-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <div>
          <strong>${item.name}</strong> is critically low.<br>
          <span style="font-size: 0.75rem; opacity: 0.85;">Affected Recipes: ${item.usedIn.join(", ")}</span>
        </div>
      `;
      alertContainer.appendChild(alertDiv);
    });
  }

  // 2. Generate scaled recipes list
  MENU_DATA.forEach(menuItem => {
    const card = document.createElement("article");
    card.className = "recipe-card";
    
    // Header portion of recipe
    const cardHeader = document.createElement("div");
    cardHeader.className = "recipe-card-header";
    cardHeader.innerHTML = `
      <img class="recipe-thumb" src="${menuItem.image}" alt="${menuItem.name}">
      <div class="recipe-card-title">
        <h4>${menuItem.name}</h4>
        <p>Base portion size: ${menuItem.recipe.baseServings} serving(s)</p>
      </div>
    `;
    card.appendChild(cardHeader);
    
    // Ingredients Table drawing
    const tableWrapper = document.createElement("div");
    tableWrapper.className = "recipe-table-wrapper";
    
    const table = document.createElement("table");
    table.className = "recipe-table";
    
    let tableRowsHTML = "";
    menuItem.recipe.ingredients.forEach(ingredient => {
      // Scale calculation dynamically multiplying quantities instantly
      const scaledAmount = ingredient.baseQty * appState.servingScale;
      // Truncate to maximum 2 decimals for floating-point quantities
      const displayAmount = Math.round(scaledAmount * 100) / 100;
      
      const rowClass = ingredient.lowStock ? "row-low-stock" : "";
      const statusBadge = ingredient.lowStock 
        ? `<span class="table-badge low">Low Stock</span>`
        : `<span class="table-badge ok">Healthy</span>`;
      
      tableRowsHTML += `
        <tr class="${rowClass}">
          <td><strong>${ingredient.name}</strong></td>
          <td style="text-align: right; font-weight: 500; font-family: monospace;">${displayAmount}</td>
          <td>${ingredient.unit}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    });
    
    table.innerHTML = `
      <thead>
        <tr>
          <th>Ingredient</th>
          <th style="text-align: right;">Batch Qty</th>
          <th>Unit</th>
          <th>Stock status</th>
        </tr>
      </thead>
      <tbody>
        ${tableRowsHTML}
      </tbody>
    `;
    
    tableWrapper.appendChild(table);
    card.appendChild(tableWrapper);
    recipesGrid.appendChild(card);
  });
}

// Preset and Custom multiplier changes listener
scalePreset.addEventListener("change", (e) => {
  const value = e.target.value;
  
  if (value === "custom") {
    customScaleWrapper.classList.remove("hidden");
    appState.servingScale = Number(customScaleInput.value);
  } else {
    customScaleWrapper.classList.add("hidden");
    appState.servingScale = Number(value);
    customScaleInput.value = value;
  }
  
  renderKitchen();
  showNotification(`Scaled batch sizes to **${appState.servingScale}x** batch servings.`);
});

customScaleInput.addEventListener("input", (e) => {
  let val = Number(e.target.value);
  
  // Range protection controls
  if (val < 1) {
    val = 1;
    customScaleInput.value = 1;
  } else if (val > 500) {
    val = 500;
    customScaleInput.value = 500;
  }
  
  appState.servingScale = val;
  renderKitchen();
});

/* 10. GLOBAL BINDINGS & APP INITIALIZATION */

// Drawer visibility controllers
btnCartToggle.addEventListener("click", openCartDrawer);
btnCartClose.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

// Switcher controls
btnStorefront.addEventListener("click", () => setView("storefront"));
btnKitchen.addEventListener("click", () => setView("kitchen"));

// Keyboard support (Escape key close cart drawer)
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cartDrawer.getAttribute("aria-hidden") === "false") {
    closeCartDrawer();
  }
});

// App Startup sequences
document.addEventListener("DOMContentLoaded", () => {
  loadCartFromLocalStorage();
  setView("storefront");
});
