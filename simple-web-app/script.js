const gymForm = document.getElementById('gym-form');
const resultDiv = document.getElementById('result');

gymForm.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const plan = document.getElementById('plan').value;
  
  if (!name || !phone || !plan) {
    alert('Please fill in all fields');
    return;
  }
  
  const planNames = {
    basic: 'Basic - 30/month',
    premium: 'Premium - 50/month',
    vip: 'VIP - 80/month'
  };
  
  resultDiv.innerHTML = `
    <strong>Thank you, ${name}!</strong><br>
    Phone: ${phone}<br>
    Plan: ${planNames[plan]}
  `;
  resultDiv.classList.add('show');
  
  gymForm.reset();
});
