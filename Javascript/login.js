document.getElementById("loginForm").addEventListener("submit", async function(event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const loginMessage = document.getElementById("loginMessage");
    
    loginMessage.textContent = "Logging in...";
    
    try {
    
      const response = await fetch('http://localhost:3000/userDB', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        sessionStorage.setItem('user', JSON.stringify(data.user));
        loginMessage.textContent = data.message;
        window.location.href = "Index.html";
      } else {
        loginMessage.textContent = data.message;
      }
    } catch (error) {
      loginMessage.textContent = "Login failed. Please try again.";
      console.error('Login error:', error);
    }
  });