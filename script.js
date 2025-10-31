const products = [
  { id: 1, name: "Apple", price: 1.2, category: "Fruits", image: "image/apple.png" },
  { id: 2, name: "Banana", price: 0.8, category: "Fruits", image: "image/banana.png" },
  { id: 3, name: "Carrot", price: 0.6, category: "Vegetables", image: "image/carrots.jpg" },
  { id: 4, name: "Tomato", price: 1.0, category: "Vegetables", image: "image/tomato.png" },
  { id: 5, name: "Mango", price: 2.0, category: "Fruits", image: "image/mango.png" },
  { id: 6, name: "Onion", price: 0.9, category: "Vegetables", image: "image/onion.png" }
];



const productList = document.getElementById("product-list");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cart-count");

let cart = [];

// ==== DISPLAY PRODUCTS ====
function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">$${p.price.toFixed(2)}</p>
      <p>${p.category}</p>
      <button class="add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

displayProducts(products);

// ==== SEARCH FILTER ====
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
});

// ==== CATEGORY FILTER ====
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    if (category === "all") {
      displayProducts(products);
    } else {
      const filtered = products.filter(p => p.category === category);
      displayProducts(filtered);
    }
  });
});

// ==== ADD TO CART ====
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  cartCount.textContent = cart.length;
  alert(`${item.name} added to cart!`);
}
