let userInfo = JSON.parse(localStorage.getItem('info'))|| []

const signUp = () => {
  let errorMsg = document.getElementById('errorMsg');
  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let email= document.getElementById("email").value.trim();
  let password= document.getElementById('password').value.trim();
  let  confirmPassword = document.getElementById("confirmpassword").value.trim();
  
  if ( !firstName  || !lastName  ||!email  || !password ||!confirmPassword) {
    errorMsg.style.display = "block";
    setTimeout(() => {
      errorMsg.style.display = "none";
    }, 5000); return
  } else if(password.length < 6){
     errorMsg.textContent='password must be at least 6 character'
      errorMsg.style.display = "block";
  }else if(password !== confirmPassword){
      errorMsg.textContent=  'password do not match'
       errorMsg.style.display = "block";
  }else{
    let user = { firstName, lastName, email, password };
    const found = userInfo.find((u) => u.email === email);
    if(found){
      alert('User already exists');
    }else{
      userInfo.push(user);
      localStorage.setItem('info',  JSON.stringify(userInfo))
      displayUser()
      console.log(userInfo);
      
      document.getElementById('firstName').value = ''
      document.getElementById('lastName').value = ''
      document.getElementById('email').value = ''
      document.getElementById('password').value = ''
      document.getElementById('confirmpassword').value = ''
      setTimeout(() => {
        window.location.href = "index.html";
      }, 5000);
    }
  }
}


// displayUser()
 window.location.href = "signin.html";