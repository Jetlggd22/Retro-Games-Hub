document.getElementById('registrationForm').addEventListener('submit', async function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const birthdate = new Date(document.getElementById('birthdate').value);
  const today = new Date();
  const age = today.getFullYear() - birthdate.getFullYear();
  const password = document.getElementById('password').value;

  if (name.length === 0 || name.length > 50) {
    alert("Length of name must be between 1 and 50 characters.");
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    alert("Enter a valid email address.");
    return;
  }

  if (age < 18) {
    alert("You must be at least 18 years old to register.");
    return;
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters long.");
    return;
  }

  const user = {
    title: document.getElementById('title').value,
    name: name,
    password: password,
    email: email,
    address: document.getElementById('address').value,
    houseNumber: document.getElementById('houseNumber').value,
    postalCode: document.getElementById('postalCode').value,
    city: document.getElementById('city').value,
    birthdate: birthdate.toISOString().split('T')[0], 
    notes: document.getElementById('notes').value
  };

  try {
    const response = await fetch('http://localhost:3000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    const message = await response.text();
    alert(message);
    window.location.href = "Login.html"; 
  } catch (error) {
    alert('Error occurred during registration. Please try again.');
    console.error('Error:', error);
  }
});

