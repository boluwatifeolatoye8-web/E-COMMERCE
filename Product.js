const products = [
  {
    "id": 1,
    "name": "Wireless Noise-Canceling Headphones",
    "price": 129.99,
    "category": "Electronics",
    "image": "https://picsum.photos/seed/nuvora-headphones/640/520"
  },
  {
    "id": 2,
    "name": "Minimalist Leather Backpack",
    "price": 85.00,
    "category": "Accessories",
    "image": "https://picsum.photos/seed/nuvora-backpack/640/520"
  },
  {
    "id": 3,
    "name": "Stainless Steel Insulated Water Bottle",
    "price": 24.50,
    "category": "Home & Kitchen",
    "image": "https://picsum.photos/seed/nuvora-bottle/640/520"
  },
  {
    "id": 4,
    "name": "Ergonomic Mesh Office Chair",
    "price": 219.99,
    "category": "Furniture",
    "image": "https://picsum.photos/seed/nuvora-chair/640/520"
  },
  {
    "id": 5,
    "name": "Organic Cotton Crewneck T-Shirt",
    "price": 28.00,
    "category": "Apparel",
    "image": "https://picsum.photos/seed/nuvora-shirt/640/520"
  },
  {
    "id": 6,
    "name": "Smart Fitness Watch",
    "price": 149.00,
    "category": "Electronics",
    "image": "https://picsum.photos/seed/nuvora-watch/640/520"
  },
  {
    "id": 7,
    "name": "Ceramic Pour-Over Coffee Maker",
    "price": 34.99,
    "category": "Home & Kitchen",
    "image": "https://picsum.photos/seed/nuvora-coffee-maker/640/520"
  },
  {
    "id": 8,
    "name": "Mechanical Gaming Keyboard",
    "price": 95.50,
    "category": "Electronics",
    "image": "https://picsum.photos/seed/nuvora-keyboard/640/520"
  },
  {
    "id": 9,
    "name": "Non-Slip Yoga Mat",
    "price": 39.00,
    "category": "Sports & Outdoors",
    "image": "https://picsum.photos/seed/nuvora-yoga-mat/640/520"
  },
  {
    "id": 10,
    "name": "Polarized Classic Sunglasses",
    "price": 55.00,
    "category": "Accessories",
    "image": "https://picsum.photos/seed/nuvora-sunglasses/640/520"
  },
  {
    "id": 11,
    "name": "Portable Bluetooth Speaker",
    "price": 69.99,
    "category": "Electronics",
    "image": "https://picsum.photos/seed/nuvora-speaker/640/520"
  },
  {
    "id": 12,
    "name": "Cast Iron Skillet (12-Inch)",
    "price": 44.95,
    "category": "Home & Kitchen",
    "image": "https://picsum.photos/seed/nuvora-skillet/640/520"
  },
  
]
// Get existing cart from localStorage or start with an empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Runs on <body onload="getInfo()"> in product.html
function getInfo() {
  let display = document.getElementById('display');
  if (!display) return; // Prevents errors when Project.js loads on cart.html

  // Higher-order function (.map) to generate HTML cards for every product
  display.innerHTML = products.map(product => `
    <div class="card">
      <img class="card-img-top" src="${product.image}" alt="${product.name}" />
      <div class="card-body">
        <h4 class="card-title">${product.name}</h4>
        <p class="card-text">₦${product.price.toFixed(2)}</p>
        <button onclick="addToCart(${product.id})">Add to cart</button>
      </div>
    </div>
  `).join('');
}

// Adds a product to the cart array and saves to localStorage
function addToCart(productId) {
  // Higher-order function (.find) to locate the clicked product
  let selectedProduct = products.find(item => item.id === productId);
  let existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...selectedProduct, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${selectedProduct.name} added to cart!`);
}

