let savedUsers = JSON.parse(localStorage.getItem('info')) || [];

const signIn = () => {
  let email = document.getElementById('email').value.trim();
  let password = document.getElementById('password').value.trim();
  let errorMsg = document.getElementById('errorMsg');

  if (!email || !password) {
    errorMsg.innerText = 'Please enter your email and password.';
    errorMsg.style.display = "block";
    setTimeout(() => {
      errorMsg.style.display = "none";
    }, 5000);
  } else {
    let found = savedUsers.find(
      (user) => user.email === email && user.password === password
    );

    if (!found) {
      errorMsg.innerText = 'Invalid email or password.';
      errorMsg.style.display = "block";
      document.getElementById('email').value = '';
      document.getElementById('password').value = '';
      setTimeout(() => {
        errorMsg.style.display = "none";
      }, 5000);
    } else {
      localStorage.setItem('currentUser', JSON.stringify(found));
      window.location.href = "product.html";
    }
  }
};