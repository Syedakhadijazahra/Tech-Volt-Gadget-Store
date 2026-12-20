const products = [
  { id: "premium-smartphone", name: "Premium Smartphone", category: "Smartphones", price: 85000, image: "images/iphone.jpg" },
  { id: "professional-laptop", name: "Professional Laptop", category: "Laptops", price: 145000, image: "images/laptops.jpg" },
  { id: "wireless-earbuds", name: "Wireless Earbuds", category: "Audio", price: 5000, image: "images/earbuds.jpg" },
  { id: "smart-watch", name: "Smart Watch", category: "Wearables", price: 8000, image: "images/watches.jpg" },
  { id: "car-bluetooth", name: "Car Bluetooth", category: "Accessories", price: 10000, image: "images/car bluetooth.jpg" },
  { id: "retractable-charger", name: "4 in 1 Retractable Charger", category: "Accessories", price: 7000, image: "images/4 in 1 retractable charger.jpg" },
  { id: "air-tester", name: "Air Tester", category: "Accessories", price: 15000, image: "images/breathing airtester kit.jpg" },
  { id: "samsung-galaxy", name: "Samsung Galaxy Smartphone", category: "Smartphones", price: 85000, image: "images/smartphone.jpg" },
  { id: "modern-pro-laptop", name: "Modern Pro Laptop", category: "Laptops", price: 145000, image: "images/laptops.jpg" },
  { id: "studio-headphones", name: "Wireless Studio Headphones", category: "Audio", price: 25000, image: "images/headphones.jpg" },
  { id: "fitness-watch", name: "Smart Fitness Watch", category: "Wearables", price: 8000, image: "images/watch.jpg" },
  { id: "accessories-kit", name: "Essential Tech Accessories Kit", category: "Accessories", price: 10000, image: "images/accessories.jpg" }
];

const cartStorageKey = "techvault-cart";

function getProduct(productId) {
  return products.find(function (product) {
    return product.id === productId;
  });
}

function getCart() {
  const savedCart = localStorage.getItem(cartStorageKey);

  if (!savedCart) {
    return [];
  }

  try {
    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      return [];
    }

    if (!parsedCart.every(function (item) {
      return item && typeof item.id === "string" && getProduct(item.id) &&
        Number.isInteger(item.quantity) && item.quantity > 0;
    })) {
      console.error("The saved TechVault cart contains invalid items.");
      return [];
    }

    return parsedCart.reduce(function (uniqueItems, item) {
      const existingItem = uniqueItems.find(function (savedItem) {
        return savedItem.id === item.id;
      });

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        uniqueItems.push({ id: item.id, quantity: item.quantity });
      }

      return uniqueItems;
    }, []);
  } catch (error) {
    console.error("Could not read the saved TechVault cart.", error);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  updateCartCount(cart);
  renderCart(cart);
}

function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-PK");
}

function updateCartCount(cart) {
  const count = cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  document.querySelectorAll(".cart-count").forEach(function (countElement) {
    countElement.textContent = String(count);
  });
}

function showCartMessage(message) {
  let notice = document.querySelector("[data-cart-notice]");

  if (!notice) {
    notice = document.createElement("div");
    notice.className = "cart-notice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    notice.dataset.cartNotice = "";
    document.body.appendChild(notice);
  }

  notice.textContent = message;
  notice.classList.add("is-visible");
  window.clearTimeout(showCartMessage.timeoutId);
  showCartMessage.timeoutId = window.setTimeout(function () {
    notice.classList.remove("is-visible");
  }, 2600);
}

function addToCart(productId) {
  const product = getProduct(productId);
  if (!product) {
    console.error("Cannot add an unknown product to the cart:", productId);
    return;
  }

  const cart = getCart();
  const existingItem = cart.find(function (item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  showCartMessage(product.name + " added to your cart.");
}

function renderProductList(searchText) {
  const productList = document.querySelector("[data-product-list]");
  if (!productList) {
    return;
  }

  const normalizedSearch = searchText.trim().toLowerCase();
  const matchingProducts = products.filter(function (product) {
    return product.name.toLowerCase().includes(normalizedSearch);
  });

  productList.replaceChildren();
  matchingProducts.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    card.appendChild(image);

    const category = document.createElement("p");
    category.textContent = product.category.toUpperCase();
    card.appendChild(category);

    const name = document.createElement("h3");
    name.textContent = product.name;
    card.appendChild(name);

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price);
    card.appendChild(price);

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.dataset.addProduct = product.id;
    addButton.textContent = "Add to Cart";
    card.appendChild(addButton);

    productList.appendChild(card);
  });

  const status = document.querySelector("[data-search-status]");
  if (status) {
    status.textContent = matchingProducts.length ? matchingProducts.length + " product(s) found." : "No products found. Try another search.";
  }
}

function renderCart(cart) {
  const cartItems = document.querySelector("[data-cart-items]");
  const cartSummary = document.querySelector("[data-cart-summary]");

  if (!cartItems || !cartSummary) {
    return;
  }

  cartItems.replaceChildren();
  let subtotal = 0;

  cart.forEach(function (item) {
    const product = getProduct(item.id);
    if (!product) {
      return;
    }

    subtotal += product.price * item.quantity;

    const row = document.createElement("article");
    row.className = "cart-item";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    row.appendChild(image);

    const details = document.createElement("div");
    details.className = "cart-item-details";

    const name = document.createElement("h2");
    name.textContent = product.name;
    details.appendChild(name);

    const unitPrice = document.createElement("p");
    unitPrice.textContent = formatPrice(product.price) + " each";
    details.appendChild(unitPrice);

    const quantityControls = document.createElement("div");
    quantityControls.className = "quantity-controls";

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.dataset.cartAction = "decrease";
    decreaseButton.dataset.productId = product.id;
    decreaseButton.textContent = "-";
    decreaseButton.setAttribute("aria-label", "Decrease quantity of " + product.name);
    decreaseButton.disabled = item.quantity <= 1;
    quantityControls.appendChild(decreaseButton);

    const quantity = document.createElement("span");
    quantity.textContent = String(item.quantity);
    quantity.setAttribute("aria-label", "Quantity");
    quantityControls.appendChild(quantity);

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.dataset.cartAction = "increase";
    increaseButton.dataset.productId = product.id;
    increaseButton.textContent = "+";
    increaseButton.setAttribute("aria-label", "Increase quantity of " + product.name);
    quantityControls.appendChild(increaseButton);
    details.appendChild(quantityControls);
    row.appendChild(details);

    const itemTotal = document.createElement("p");
    itemTotal.className = "cart-item-total";
    itemTotal.textContent = formatPrice(product.price * item.quantity);
    row.appendChild(itemTotal);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-item";
    removeButton.dataset.cartAction = "remove";
    removeButton.dataset.productId = product.id;
    removeButton.textContent = "Remove";
    row.appendChild(removeButton);

    cartItems.appendChild(row);
  });

  if (!cartItems.children.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-cart-message";
    emptyMessage.textContent = "Your cart is empty.";
    cartItems.appendChild(emptyMessage);
    cartSummary.replaceChildren();
    const checkoutButton = document.querySelector("[data-checkout]");
    const checkoutMessage = document.querySelector("[data-checkout-message]");
    if (checkoutButton) {
      checkoutButton.disabled = true;
    }
    if (checkoutMessage) {
      checkoutMessage.hidden = false;
      checkoutMessage.textContent = "Add products to your cart before proceeding to checkout.";
    }
    return;
  }

  const checkoutButton = document.querySelector("[data-checkout]");
  const checkoutMessage = document.querySelector("[data-checkout-message]");
  if (checkoutButton) {
    checkoutButton.disabled = false;
  }
  if (checkoutMessage) {
    checkoutMessage.hidden = true;
    checkoutMessage.textContent = "";
  }

  cartSummary.replaceChildren();
  const subtotalLine = document.createElement("p");
  const subtotalLabel = document.createElement("span");
  subtotalLabel.textContent = "Subtotal";
  subtotalLine.appendChild(subtotalLabel);
  const subtotalValue = document.createElement("strong");
  subtotalValue.textContent = formatPrice(subtotal);
  subtotalLine.appendChild(subtotalValue);
  cartSummary.appendChild(subtotalLine);

  const totalLine = document.createElement("p");
  totalLine.className = "grand-total";
  const totalLabel = document.createElement("span");
  totalLabel.textContent = "Grand Total";
  totalLine.appendChild(totalLabel);
  const totalValue = document.createElement("strong");
  totalValue.textContent = formatPrice(subtotal);
  totalLine.appendChild(totalValue);
  cartSummary.appendChild(totalLine);
}

function renderCheckout(cart) {
  const checkoutItems = document.querySelector("[data-checkout-items]");
  const checkoutTotal = document.querySelector("[data-checkout-total]");
  const checkoutLayout = document.querySelector("[data-checkout-layout]");
  const checkoutEmpty = document.querySelector("[data-checkout-empty]");

  if (!checkoutItems || !checkoutTotal || !checkoutLayout || !checkoutEmpty) {
    return;
  }

  checkoutItems.replaceChildren();
  let total = 0;

  cart.forEach(function (item) {
    const product = getProduct(item.id);
    if (!product) {
      return;
    }

    const lineTotal = product.price * item.quantity;
    total += lineTotal;

    const row = document.createElement("article");
    row.className = "checkout-summary-item";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    row.appendChild(image);

    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = product.name;
    details.appendChild(name);

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price) + " x " + item.quantity;
    details.appendChild(price);
    row.appendChild(details);

    const lineAmount = document.createElement("strong");
    lineAmount.textContent = formatPrice(lineTotal);
    row.appendChild(lineAmount);
    checkoutItems.appendChild(row);
  });

  checkoutTotal.textContent = formatPrice(total);
  const isEmpty = checkoutItems.children.length === 0;
  checkoutLayout.hidden = isEmpty;
  checkoutEmpty.hidden = !isEmpty;
}

function createOrderId() {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");
  return "TV-" + Date.now().toString(36).toUpperCase() + "-" + randomPart;
}

document.addEventListener("DOMContentLoaded", function () {
  const cart = getCart();
  updateCartCount(cart);
  renderCart(cart);
  renderCheckout(cart);

  const searchInput = document.querySelector("[data-product-search] input[name='search']");
  const productList = document.querySelector("[data-product-list]");

  if (productList) {
    const initialSearch = new URLSearchParams(window.location.search).get("search") || "";
    if (searchInput) {
      searchInput.value = initialSearch;
    }
    renderProductList(initialSearch);
    if (initialSearch) {
      productList.scrollIntoView();
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        renderProductList(searchInput.value);
      });
    }
  }

  document.querySelectorAll("[data-product-search]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      const input = form.querySelector("input[name='search']");
      if (productList) {
        event.preventDefault();
        renderProductList(input.value);
        productList.scrollIntoView();
      } else {
        event.preventDefault();
        window.location.href = "categories.html?search=" + encodeURIComponent(input.value) + "#products";
      }
    });
  });

  document.querySelectorAll("[data-clear-search]").forEach(function (button) {
    button.addEventListener("click", function () {
      const input = button.closest("form").querySelector("input[name='search']");
      input.value = "";
      input.focus();
      if (productList) {
        renderProductList("");
        window.history.replaceState(null, "", window.location.pathname);
      }
    });
  });

  document.addEventListener("click", function (event) {
    const checkoutButton = event.target.closest("[data-checkout]");
    if (checkoutButton) {
      const currentCart = getCart();
      if (!currentCart.length) {
        const checkoutMessage = document.querySelector("[data-checkout-message]");
        if (checkoutMessage) {
          checkoutMessage.hidden = false;
          checkoutMessage.textContent = "Add products to your cart before proceeding to checkout.";
        }
        return;
      }

      window.location.href = "checkout.html";
      return;
    }

    const addButton = event.target.closest("[data-add-product]");
    if (addButton) {
      addToCart(addButton.dataset.addProduct);
      return;
    }

    const actionButton = event.target.closest("[data-cart-action]");
    if (!actionButton) {
      return;
    }

    const updatedCart = getCart();
    const item = updatedCart.find(function (cartItem) {
      return cartItem.id === actionButton.dataset.productId;
    });

    if (actionButton.dataset.cartAction === "remove") {
      saveCart(updatedCart.filter(function (cartItem) {
        return cartItem.id !== actionButton.dataset.productId;
      }));
      return;
    }

    if (!item) {
      return;
    }

    if (actionButton.dataset.cartAction === "increase") {
      item.quantity += 1;
    } else if (actionButton.dataset.cartAction === "decrease" && item.quantity > 1) {
      item.quantity -= 1;
    }
    saveCart(updatedCart);
  });

  window.addEventListener("storage", function (event) {
    if (event.key === cartStorageKey) {
      const latestCart = getCart();
      updateCartCount(latestCart);
      renderCart(latestCart);
      renderCheckout(latestCart);
    }
  });

  const checkoutForm = document.querySelector("[data-checkout-form]");
  if (checkoutForm) {
    const nameInput = checkoutForm.querySelector("[name='full-name']");
    const phoneInput = checkoutForm.querySelector("[name='phone']");
    const addressInput = checkoutForm.querySelector("[name='address']");
    const placeOrderButton = document.querySelector(".place-order-button");
    let orderPlaced = false;

    function updateCheckoutValidity() {
      nameInput.setCustomValidity(nameInput.value.trim() ? "" : "Please enter your full name.");
      addressInput.setCustomValidity(addressInput.value.trim() ? "" : "Please enter your complete delivery address.");

      const phoneValue = phoneInput.value.trim();
      const digitCount = phoneValue.replace(/\D/g, "").length;
      const validCharacters = /^[+\d().\s-]+$/.test(phoneValue);
      const validDigitCount = digitCount >= 7 && digitCount <= 15;
      phoneInput.setCustomValidity(
        !phoneValue || (validCharacters && validDigitCount)
          ? ""
          : "Enter a phone number containing 7 to 15 digits."
      );
    }

    [nameInput, phoneInput, addressInput].forEach(function (input) {
      input.addEventListener("input", updateCheckoutValidity);
    });

    checkoutForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (orderPlaced) {
        return;
      }

      updateCheckoutValidity();
      if (!checkoutForm.reportValidity()) {
        return;
      }

      const orderCart = getCart();
      if (!orderCart.length) {
        renderCheckout(orderCart);
        return;
      }

      const orderTotal = orderCart.reduce(function (total, item) {
        const product = getProduct(item.id);
        return total + product.price * item.quantity;
      }, 0);

      document.querySelector("[data-order-customer]").textContent = nameInput.value.trim();
      document.querySelector("[data-order-id]").textContent = createOrderId();
      document.querySelector("[data-order-total]").textContent = formatPrice(orderTotal);
      document.querySelector("[data-order-confirmation]").hidden = false;
      document.querySelector("[data-checkout-layout]").hidden = true;
      orderPlaced = true;
      placeOrderButton.disabled = true;

      localStorage.removeItem(cartStorageKey);
      updateCartCount([]);
    });
  }

  // Signup page: validate passwords
  const signupForm = document.querySelector(".signup-section form");
  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      const password = signupForm.querySelector('[name="password"]');
      const confirmPassword = signupForm.querySelector('[name="confirm-password"]');

      if (password.value !== confirmPassword.value) {
        event.preventDefault();
        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPassword.reportValidity();
        return;
      }

      event.preventDefault();
      alert("Signup demo complete. Returning to the home page.");
      window.location.href = "./index.html";
    });

    signupForm.querySelector('[name="confirm-password"]')
      .addEventListener("input", function () {
        this.setCustomValidity("");
      });
  }

  // Login page: demo redirect
  const loginForm = document.querySelector(".login-section form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Login demo complete. Returning to the home page.");
      window.location.href = "./index.html";
    });
  }
});
