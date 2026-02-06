/*********************************
 * LOAD PRODUCTS FROM ADMIN
 *********************************/
const products = JSON.parse(localStorage.getItem("products")) || [];

/*********************************
 * GET ELEMENTS
 *********************************/
const container = document.getElementById("products");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const miniCart = document.getElementById("miniCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

/*********************************
 * CART STATE
 *********************************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cartCount.innerText = cart.length;

/*********************************
 * RENDER PRODUCTS
 *********************************/
function renderProducts() {
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = "<p>No products added yet.</p>";
    return;
  }

  products.forEach((p, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}" onclick="openModal('${p.img}')">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <div class="btns">
          <button class="add" onclick="addToCart('${p.name}', ${p.price})">
            Add to Cart
          </button>
          <button class="buy" onclick="buyNow('${p.name}', ${p.price})">
            Buy
          </button>
        </div>
      </div>
    `;
  });
}

/*********************************
 * CART FUNCTIONS
 *********************************/
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  cartCount.innerText = cart.length;
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  cartCount.innerText = cart.length;
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} - ₹${item.price}</span>
        <button class="remove-btn" onclick="removeItem(${index})">✖</button>
      </div>
    `;
  });

  cartTotal.innerText = total;
  cartCount.innerText = cart.length;
}

/*********************************
 * MINI CART TOGGLE
 *********************************/
function toggleCart() {
  miniCart.style.display =
    miniCart.style.display === "block" ? "none" : "block";
  renderCart();
}

/*********************************
 * CHECKOUT
 *********************************/
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty 🛒");
    return;
  }

  alert("Checkout page coming soon 💳");
  cart = [];
  localStorage.removeItem("cart");
  cartCount.innerText = 0;
  renderCart();
}

/*********************************
 * BUY NOW
 *********************************/
function buyNow(name, price) {
  alert(`Thank you ❤️\n\nProduct: ${name}\nPrice: ₹${price}`);
}

/*********************************
 * IMAGE MODAL
 *********************************/
function openModal(src) {
  document.getElementById("imgModal").style.display = "flex";
  document.getElementById("modalImg").src = src;
}

function closeModal() {
  document.getElementById("imgModal").style.display = "none";
}

/*********************************
 * DARK MODE
 *********************************/
function toggleDark() {
  document.body.classList.toggle("dark");
}

/*********************************
 * INITIAL LOAD
 *********************************/
renderProducts();
renderCart();

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

