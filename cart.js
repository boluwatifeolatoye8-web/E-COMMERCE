// let cartItem = document.getElementById('cartItem').Value.trim()
// let subTotal = document.getElementById('subTotal').value.trim()
// let Total = document.getElementById('total').value.trim()
// let checkBtn = document.getElementById('checkBtn').value.trim()
// let order = document.getElementById('order').value.trim()
// let displayArea = document.getElementById('displayOrder')
// let closeBtn = document.getElementById('closeBtn')


// 1. Grab the HTML elements
let cartItem = document.getElementById('cartItem');
let subTotal = document.getElementById('subTotal');
let Total = document.getElementById('total');
let shippingCost = document.getElementById('shippingCost');
let checkBtn = document.getElementById('checkBtn');
let order = document.getElementById('order');
let displayArea = document.getElementById('displayOrder');
let closeBtn = document.getElementById('closeBtn');

// 2. Get cart array from localStorage or start with an empty cart
let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
cartItems = cartItems.map(item => {
  let product = products.find(product => product.id === item.id);
  return product ? { ...item, image: product.image } : item;
});
localStorage.setItem('cart', JSON.stringify(cartItems));

let shippingFee = 700; // Set your shipping fee in Naira (₦)

// 3. Function to display cart items and calculate totals
function renderCart() {
  // Create a container for the list of items so we don't wipe out the subtotal/button
  let itemsList = document.createElement('div');

  if (cartItems.length === 0) {
    let emptyMessage = document.createElement('p');
    emptyMessage.className = 'cart-empty';
    emptyMessage.textContent = 'Your cart is empty.';
    itemsList.appendChild(emptyMessage);
  }

  cartItems.forEach((item, index) => {
    let itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';

    if (item.image) {
      let image = document.createElement('img');
      image.className = 'cart-item-image';
      image.src = item.image;
      image.alt = item.name;
      itemDiv.appendChild(image);
    }

    let details = document.createElement('div');
    details.className = 'cart-item-details';

    let name = document.createElement('p');
    let itemName = document.createElement('strong');
    itemName.textContent = item.name;
    name.appendChild(itemName);

    let price = document.createElement('p');
    price.className = 'cart-item-price';
    price.textContent = `₦${item.price} x ${item.quantity}`;

    let removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', () => removeItem(index));

    details.append(name, price, removeButton);
    itemDiv.appendChild(details);
    itemsList.appendChild(itemDiv);
  });

  // Insert the items list at the very top of the cartItem div
  cartItem.prepend(itemsList);

  // Higher-order function (.reduce) to calculate the subtotal
  let calculatedSubTotal = cartItems.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  let calculatedTotal = calculatedSubTotal > 0 ? calculatedSubTotal + shippingFee : 0;

  // Update the HTML text
  subTotal.textContent = `₦${calculatedSubTotal}`;
  Total.textContent = `₦${calculatedTotal}`;
  shippingCost.textContent = `₦${calculatedSubTotal > 0 ? shippingFee : 0}`;
}

// 4. Function to remove an item using .filter()
function removeItem(indexToRemove) {
  cartItems = cartItems.filter((_, index) => index !== indexToRemove);
  localStorage.setItem('cart', JSON.stringify(cartItems));
  location.reload(); // Refresh to update the view
}

// 5. Checkout button event listener
checkBtn.addEventListener('click', () => {
  if (cartItems.length === 0) {
    alert('Your cart is empty!');
    return;
  }

  // Show the hidden order confirmation div
  order.style.display = 'block';

  // Higher-order function (.map) to format the receipt summary
  let receiptHTML = cartItems.map(item =>
    `<p>${item.name} (${item.quantity}) - ₦${item.price * item.quantity}</p>`
  ).join('');

  displayArea.innerHTML = `
    ${receiptHTML}
    <p><strong>Total Paid: ${Total.textContent}</strong></p>
  `;

  // Clear the cart after checkout
  localStorage.removeItem('cart');
});

// 6. Close button event listener
closeBtn.addEventListener('click', () => {
  order.style.display = 'none';
  location.reload();
});

// Run the function when the page loads
renderCart();
