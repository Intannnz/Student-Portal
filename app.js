const form = document.getElementById('loginForm');
const alertBox = document.getElementById('alertBox');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value.trim();

  if (u === 'admin' && p === '123456') {
    window.location.href = 'dashboard.html';
  } else {
    alertBox.textContent = 'Invalid username or password. Try admin / 123456.';
    alertBox.classList.remove('d-none');
  }
});