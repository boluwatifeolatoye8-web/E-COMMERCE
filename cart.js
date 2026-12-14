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
let checkBtn = document.getElementById('checkBtn');
let order = document.getElementById('order');
let displayArea = document.getElementById('displayOrder');
let closeBtn = document.getElementById('closeBtn');

// 2. Get cart array from localStorage (or use sample items if empty for testing)
let cart = JSON.parse(localStorage.getItem('cart')) || [
  { name: 'Sample Item 1', price: 5000, quantity: 2 },
  { name: 'Sample Item 2', price: 3500, quantity: 1 }
];

let shippingFee = 1500; // Set your shipping fee in Naira (₦)

// 3. Function to display cart items and calculate totals
function renderCart() {
  // Create a container for the list of items so we don't wipe out the subtotal/button
  let itemsList = document.createElement('div');

  // Higher-order function (.forEach) to loop through the array and display items
  cart.forEach((item, index) => {
    let itemDiv = document.createElement('div');
    itemDiv.innerHTML = `
      <p><strong>${item.name}</strong> - ₦${item.price} x ${item.quantity} 
      <button onclick="removeItem(${index})">Remove</button></p>
    `;
    itemsList.appendChild(itemDiv);
  });

  // Insert the items list at the very top of the cartItem div
  cartItem.prepend(itemsList);

  // Higher-order function (.reduce) to calculate the subtotal
  let calculatedSubTotal = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  let calculatedTotal = calculatedSubTotal > 0 ? calculatedSubTotal + shippingFee : 0;

  // Update the HTML text
  subTotal.textContent = `₦${calculatedSubTotal}`;
  Total.textContent = `₦${calculatedTotal}`;
}

// 4. Function to remove an item using .filter()
function removeItem(indexToRemove) {
  cart = cart.filter((_, index) => index !== indexToRemove);
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload(); // Refresh to update the view
}

// 5. Checkout button event listener
checkBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }

  // Show the hidden order confirmation div
  order.style.display = 'block';

  // Higher-order function (.map) to format the receipt summary
  let receiptHTML = cart.map(item => 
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
