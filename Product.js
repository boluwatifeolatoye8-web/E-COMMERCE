const products = [
  {
    "id": 1,
    "name": "Wireless Noise-Canceling Headphones",
    "price": 129.99,
    "category": "Electronics",
    "image": "images/headphones.jpg"
  },
  {
    "id": 2,
    "name": "Minimalist Leather Backpack",
    "price": 85.00,
    "category": "Accessories",
    "image": "images/backpack.jpg"
  },
  {
    "id": 3,
    "name": "Stainless Steel Insulated Water Bottle",
    "price": 24.50,
    "category": "Home & Kitchen",
    "image": "images/water-bottle.jpg"
  },
  {
    "id": 4,
    "name": "Ergonomic Mesh Office Chair",
    "price": 219.99,
    "category": "Furniture",
    "image": "images/office-chair.jpg"
  },
  {
    "id": 5,
    "name": "Organic Cotton Crewneck T-Shirt",
    "price": 28.00,
    "category": "Apparel",
    "image": "images/t-shirt.jpg"
  },
  {
    "id": 6,
    "name": "Smart Fitness Watch",
    "price": 149.00,
    "category": "Electronics",
    "image": "images/fitness-watch.jpg"
  },
  {
    "id": 7,
    "name": "Ceramic Pour-Over Coffee Maker",
    "price": 34.99,
    "category": "Home & Kitchen",
    "image": "images/coffee-maker.jpg"
  },
  {
    "id": 8,
    "name": "Mechanical Gaming Keyboard",
    "price": 95.50,
    "category": "Electronics",
    "image": "images/keyboard.jpg"
  },
  {
    "id": 9,
    "name": "Non-Slip Yoga Mat",
    "price": 39.00,
    "category": "Sports & Outdoors",
    "image": "images/yoga-mat.jpg"
  },
  {
    "id": 10,
    "name": "Polarized Classic Sunglasses",
    "price": 55.00,
    "category": "Accessories",
    "image": "images/sunglasses.jpg"
  },
  {
    "id": 11,
    "name": "Portable Bluetooth Speaker",
    "price": 69.99,
    "category": "Electronics",
    "image": "images/speaker.jpg"
  },
  {
    "id": 12,
    "name": "Cast Iron Skillet (12-Inch)",
    "price": 44.95,
    "category": "Home & Kitchen",
    "image": "images/skillet.jpg"
  },
  
]
// Get existing cart from localStorage or start with an empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentSortOrder = 'default';

// Runs on <body onload="getInfo()"> in product.html
function getInfo() {
  let display = document.getElementById('display');
  if (!display) return; // Prevents errors when Project.js loads on cart.html

  let searchInput = document.getElementById('searchInput');
  let searchTerm = new URLSearchParams(window.location.search).get('search');
  if (searchInput && searchTerm) searchInput.value = searchTerm;
  searchProducts();
}

function searchProducts() {
  let display = document.getElementById('display');
  let searchInput = document.getElementById('searchInput');
  if (!display) return;

  let searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
  let matchingProducts = products.filter(product =>
    `${product.name} ${product.category}`.toLowerCase().includes(searchTerm)
  );

  if (currentSortOrder === 'ascending') {
    matchingProducts.sort((firstProduct, secondProduct) => firstProduct.price - secondProduct.price);
  } else if (currentSortOrder === 'descending') {
    matchingProducts.sort((firstProduct, secondProduct) => secondProduct.price - firstProduct.price);
  }

  if (matchingProducts.length === 0) {
    display.innerHTML = '<p class="search-empty">No products found. Try another search.</p>';
    return;
  }

  // Higher-order function (.map) to generate HTML cards for matching products
  display.innerHTML = matchingProducts.map(product => `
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

function sortProducts(sortOrder) {
  currentSortOrder = sortOrder;
  searchProducts();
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

