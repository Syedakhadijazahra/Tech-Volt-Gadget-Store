document.addEventListener("DOMContentLoaded", () => {
  // Home page: search products
  const searchForm = document.querySelector(".header-actions form");
  const searchInput = searchForm?.querySelector('input[type="search"]');
  const products = document.querySelectorAll(".product-card");

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = searchInput.value.trim().toLowerCase();

      products.forEach((product) => {
        product.hidden = !product.textContent.toLowerCase().includes(query);
      });
    });
  }

  // Categories page: Explore links open product details
  if (window.location.pathname.endsWith("categories.html")) {
    document.querySelectorAll(".category-card a").forEach((link) => {
      link.href = "functionality.html";
    });
  }

  // Signup page: check that both passwords match
  const signupForm = document.querySelector(".signup-section form");

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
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
      window.location.href = "index.html";
    });

    signupForm.querySelector('[name="confirm-password"]')
      ?.addEventListener("input", (event) => {
        event.target.setCustomValidity("");
      });
  }

  // Login page: demo redirect to home
  const loginForm = document.querySelector(".login-section form");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Login demo complete. Returning to the home page.");
      window.location.href = "index.html";
    });
  }
});
