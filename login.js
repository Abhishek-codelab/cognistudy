const email = document.querySelector('input[type="email"]').value;

// store ONLY username (not full object)
localStorage.setItem("username", email.split("@")[0]);