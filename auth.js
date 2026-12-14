// 1. Check if the user is logged in
let currentUser = JSON.parse(localStorage.getItem('currentUser'));

// 2. Get the current page filename (e.g., "cart.html", "index.html")
let currentPage = window.location.pathname.split('/').pop();

// 3. List of pages that require authentication
let protectedPages = ['index.html', 'product.html', 'cart.html', ''];

// 4. Redirect to login page if currentUser does not exist on a protected page
if (protectedPages.includes(currentPage) && !currentUser) {
  window.location.href = 'login.html'; // Change if your login file has a different name
}

// 5. Handle the Logout button in your <nav>
let logoutBtn = document.querySelector('nav button');

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  });
}
