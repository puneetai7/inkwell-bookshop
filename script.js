document.getElementById('signupForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  
  // Store in localStorage for demo (in production, send to Mailchimp/your backend)
  let signups = JSON.parse(localStorage.getItem('inkwellSignups') || '[]');
  signups.push({
    email: email,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('inkwellSignups', JSON.stringify(signups));
  
  // Show success message
  document.getElementById('successMessage').style.display = 'block';
  document.getElementById('signupForm').style.display = 'none';
  
  console.log('New signup:', email);
});
