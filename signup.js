let userInfo = JSON.parse(localStorage.getItem('info'))|| []
let messageTimeout;

function showSignupMessage(message, isSuccess) {
  let errorMsg = document.getElementById('errorMsg');
  clearTimeout(messageTimeout);
  errorMsg.textContent = message;
  errorMsg.classList.toggle('success-message', Boolean(isSuccess));
  errorMsg.style.display = 'block';

  if (!isSuccess) {
    messageTimeout = setTimeout(() => {
      errorMsg.style.display = 'none';
    }, 5000);
  }
}

const signUp = () => {
  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let email= document.getElementById("email").value.trim();
  let password= document.getElementById('password').value.trim();
  let  confirmPassword = document.getElementById("confirmpassword").value.trim();
  
  if ( !firstName  || !lastName  ||!email  || !password ||!confirmPassword) {
    showSignupMessage('Please fill in all fields.');
    return;
  } else if(password.length < 6){
    showSignupMessage('Password must be at least 6 characters.');
    return;
  }else if(password !== confirmPassword){
    showSignupMessage('Passwords do not match.');
    return;
  }else{
    let user = { firstName, lastName, email, password };
    const found = userInfo.find((u) => u.email === email);
    if(found){
      showSignupMessage('An account with this email already exists.');
    }else{
      userInfo.push(user);
      localStorage.setItem('info',  JSON.stringify(userInfo))
      showSignupMessage('Account created successfully. Redirecting to sign in...', true);
      
      document.getElementById('firstName').value = ''
      document.getElementById('lastName').value = ''
      document.getElementById('email').value = ''
      document.getElementById('password').value = ''
      document.getElementById('confirmpassword').value = ''
      setTimeout(() => {
        window.location.href = "sign in.html";
      }, 3000);
    }
  }
}

