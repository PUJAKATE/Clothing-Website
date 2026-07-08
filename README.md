# C&C Clothing & Cosmetic 👗💄

A fully responsive, dynamic frontend E-commerce website developed using **HTML5, CSS3, and modern JavaScript**. This project focuses on seamless user navigation, dynamic product rendering, and interactive cart management using client-side storage.

---

## ✨ Key Features

- **Dynamic Product Navigation:** Clicking on any product card from category pages (`Kids.html`, `Men.html`, `Women.html`) passes the product data dynamically to a single product detail page (`sproduct.html`).
- **Size & Quantity Selection:** Users can custom-select their preferred clothing size and change the quantity dynamically before adding items to the cart.
- **Robust Cart Management (CRUD):** Users can add multiple products to the cart, review real-time subtotal prices based on quantity, and instantly remove items.
- **Dynamic Order Checkout:** The cart automatically calculates the grand total of all selected items. Users can navigate to `checkout.html` to fill in shipping details and confirm orders.
- **Fully Responsive UI:** Built with a mobile-first approach, ensuring the entire layout adapts flawlessly across mobile devices, tablets, and desktops.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Icons:** Font Awesome Icons
- **Fonts:** Google Fonts
- **State Management:** JavaScript LocalStorage (No external database or heavy backend used)

---

## ⚙️ Technical Architecture & Logic

### 1. Data Transfer Mechanism
To pass data between pages without a backend, I attached an `onclick` event to the product cards passing the `this` keyword. This captures the specific card's image source, title, and price, saving them into `localStorage`. When `sproduct.html` loads, its script reads these values and renders them onto the DOM dynamically.

### 2. Cart Handling Logic
The cart items are managed using an array of JavaScript objects. Every time an item is added, the array updates, converts into a string using `JSON.stringify()`, and stores in `localStorage`. For item deletion, the `splice()` method is used to modify the array, which instantly re-renders the DOM and automatically updates the bill totals.

---

## 💡 Challenges Faced & Solutions

**The Problem:** Initially, whenever a user clicked the 'Remove' icon to delete an item from the cart, the entire page would refresh or jump back to the top because the icon was wrapped inside an anchor (`<a>`) tag, harming the user experience.

**The Solution:** I passed the browser event to the `removeItem(event, index)` function and applied **`event.preventDefault()`**. This effectively stopped the anchor tag's default scrolling behavior, allowing items to be removed smoothly and dynamically without disturbing the user's scroll position.

---

## 🧑‍💻 Author
- **Puja Kate** - [GitHub Profile](https://github.com/PUJAKATE)
