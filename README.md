# Tech Vault – Gadget Store

Tech Vault is a front-end gadget store website for exploring technology products. Visitors can browse product categories and product details, search the catalog, add items to a shopping cart, and complete a client-side checkout flow that displays an order confirmation.

The project is built with plain HTML, CSS, and JavaScript. It does not require a package manager, backend, or database to run.

## Features

- **Homepage and navigation:** A landing page with links to the categories, product details, account pages, and cart.
- **Product categories and catalog:** Browse the Smartphones, Laptops, Headphones, Smartwatches, and Accessories category cards, then view the product collection on the Categories page.
- **Product browsing:** View product cards with images, names, prices, and cart controls. The Products page contains five featured product detail sections.
- **Product search:** Search by product name without regard to letter case. Matching products are displayed in the catalog; an empty search restores the full collection.
- **Shopping cart:** Add products, change item quantities, remove items, and see the subtotal and grand total. Cart contents are saved in the browser's `localStorage`.
- **Checkout:** Review the order summary and enter delivery information (name, email, phone number, and address). The form validates the required fields and phone number.
- **Order confirmation:** A successful demo checkout displays a generated order ID and total, then clears the cart stored in the browser.
- **Account pages:** Login and sign-up forms are present as front-end demonstrations. Sign-up checks that the password fields match.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (no application libraries or frameworks)
- Browser `localStorage` for cart persistence

There is no `package.json` or dependency installation step.

## Project structure

```text
Tech-Volt-Gadget-Store/
├── index.html             # Homepage and featured product cards
├── categories.html        # Category cards and searchable product catalog
├── functionality.html    # Product detail sections
├── cart.html              # Shopping cart
├── checkout.html          # Delivery form, order summary, and confirmation
├── login.html             # Demo login form
├── signup.html            # Demo sign-up form
├── script.js              # Product data, search, cart, and demo form logic
├── style.css              # Shared styles for the pages
├── images/                # Product and page image assets
├── .vscode/
│   └── launch.json        # Optional VS Code Chrome launch configuration
└── images.rar             # Archive present in the repository; not needed to run
```

The `images/` directory contains the image files used by the pages, including:

```text
4 in 1 retractable charger.jpg
Latest Technology Gadgets.jpg
accessories.jpg
breathing airtester kit.jpg
car bluetooth.jpg
earbuds.jpg
headphones.jpg
iphone.jpg
laptop.jpg
laptops.jpg
promogadget.jpg
smart phones.jpg
smartphone.jpg
watch.jpg
watches.jpg
```

Keep the image filenames and folder paths unchanged unless you also update their references in the HTML or JavaScript.

## Requirements and compatibility

- A modern web browser with JavaScript and `localStorage` enabled (for example, current Chrome, Firefox, Edge, or Safari).
- Git and Visual Studio Code are needed only if you want to clone and edit the project.
- No backend server, database, build tool, or required browser extension is needed.
- The cart is saved per browser and website origin. It is not shared across browsers or devices.

**Demo limitations:** Orders are not sent to a store or saved on a server. Checkout only creates a confirmation in the current page and clears the local cart. Login and sign-up are not connected to account storage or authentication. Payment processing and newsletter subscriptions are not implemented.

## Installation and running

### 1. Download the project

Clone the GitHub repository from a terminal:

```bash
git clone https://github.com/Syedakhadijazahra/Tech-Volt-Gadget-Store.git
```

Or use GitHub's **Code** button to download the repository as a ZIP file, then extract it.

### 2. Open it in Visual Studio Code

1. Start Visual Studio Code.
2. Select **File > Open Folder...**.
3. Choose the `Tech-Volt-Gadget-Store` folder you cloned or extracted.

No additional VS Code extensions are required.

### 3. Launch the website

The entry point is **`index.html`**.

**Option A — Open directly:** In File Explorer, open `index.html` with a browser. You can also right-click the file in VS Code and select **Reveal in File Explorer**, then open it in a browser.

**Option B — Use Live Server (optional):**

1. In VS Code, open **Extensions** and install **Live Server** (by Ritwick Dey).
2. In the Explorer, right-click `index.html`.
3. Select **Open with Live Server**. Your browser will open the local site, typically at `http://127.0.0.1:5500/index.html`.

Live Server is a convenience for serving and refreshing local files; the application does not depend on it.

### 4. Navigate the application

Use the navigation at the top of the pages:

- **Home** opens `index.html`.
- **Categories** opens `categories.html`, with category cards and the full product catalog.
- **Products** opens `functionality.html`, with the featured product details.
- **Cart** opens `cart.html`.
- **Login** and **Sign Up** open the demonstration account forms.

## How to use the store

1. **Open the site** by launching `index.html` in a browser.
2. **Browse categories** by selecting **Categories** in the navigation. Category cards link to the product collection on that page.
3. **View products** in the catalog. On the homepage, featured product cards also provide **View Details** links to the product details page.
4. **Add an item to your cart** by selecting **Add to Cart** on a product card or product details section. The cart count updates in the header.
5. **Review your cart** by opening **Cart**. Use **+** and **-** to change quantities, or **Remove** to delete an item. The subtotal and grand total update automatically.
6. **Search the catalog** using the search field in the header. Enter part or all of a product name and press **Search** or Enter. Matching names are searched case-insensitively. Select **Clear** to restore the complete catalog.
7. **Proceed to checkout** from the cart when it contains at least one product.
8. **Enter delivery information** on the checkout page: full name, email address, phone number, and complete delivery address. The phone number must contain 7 to 15 digits.
9. **Place the demo order** by selecting **Place Order**. After valid information is entered, the page displays the customer name, generated order ID, and order total. The browser's saved cart is then cleared.

## Project information

- **Project name:** Tech Vault – Gadget Store
- **Contributors:**
  - [Contributor Name]
  - [Add contributor names here]

Replace the contributor placeholders with the appropriate names.
