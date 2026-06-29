document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  bindPasswordToggles();
  bindAuthForms();
});

function bindPasswordToggles() {
  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      button.innerHTML = isHidden ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
    });
  });
}

function bindAuthForms() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const forgotForm = document.getElementById('forgotForm');

  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    if (!email || !password) {
      showToast('Please fill in your email and password', 'error');
      return;
    }
    const user = { name: 'Ananya Sharma', email };
    saveStoredData(STORAGE_KEYS.user, user);
    sessionStorage.setItem('freshhire-session', 'active');
    showToast('Login successful');
    window.location.href = 'dashboard.html';
  });

  signupForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    if (!firstName || !lastName || !email || password.length < 6) {
      showToast('Please enter a valid profile and password', 'error');
      return;
    }
    const user = { name: `${firstName} ${lastName}`, email };
    saveStoredData(STORAGE_KEYS.user, user);
    sessionStorage.setItem('freshhire-session', 'active');
    showToast('Account created successfully');
    window.location.href = 'dashboard.html';
  });

  forgotForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('forgotEmail').value.trim();
    if (!email) {
      showToast('Please enter your email', 'error');
      return;
    }
    showToast('Reset link sent to your inbox');
  });
}
