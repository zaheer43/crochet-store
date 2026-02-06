let products = JSON.parse(localStorage.getItem("products")) || [];

/* ADD PRODUCT */
function addProduct() {
  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value.trim();
  const img = document.getElementById("img").value.trim();

  if (!name || !price || !img) {
    alert("Please fill all fields");
    return;
  }

  products.push({
    name: name,
    price: Number(price),
    img: img
  });

  localStorage.setItem("products", JSON.stringify(products));
  clearInputs();
  renderProducts();
}

/* SHOW PRODUCTS */
function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach((p, index) => {
    list.innerHTML += `
      <div class="product-row">
        <span>${p.name} - ₹${p.price}</span>
        <button class="delete-btn" onclick="deleteProduct(${index})">❌</button>
      </div>
    `;
  });
}

/* DELETE PRODUCT */
function deleteProduct(index) {
  if (!confirm("Delete this product?")) return;

  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}

/* CLEAR INPUTS */
function clearInputs() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("img").value = "";
}

/* LOAD ON START */
renderProducts();
