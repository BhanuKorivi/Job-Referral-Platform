document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initTheme();
  initAccordions();
  initToasts();
  initNavigation();
  initModals();
  initFab();
});

function initLoading() {
  const loader = document.getElementById('loadingScreen');
  if (loader) {
    window.setTimeout(() => loader.classList.add('hidden'), 550);
  }
}

function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const switchEl = document.getElementById('themeSwitch');
  const storedTheme = localStorage.getItem('freshhire-theme') || 'light';
  document.body.classList.toggle('dark', storedTheme === 'dark');
  if (toggle) {
    toggle.innerHTML = document.body.classList.contains('dark') ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    toggle.addEventListener('click', () => {
      const dark = document.body.classList.toggle('dark');
      localStorage.setItem('freshhire-theme', dark ? 'dark' : 'light');
      toggle.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
      showToast(dark ? 'Dark mode enabled' : 'Light mode enabled');
    });
  }
  if (switchEl) {
    switchEl.checked = storedTheme === 'dark';
    switchEl.addEventListener('change', () => {
      document.body.classList.toggle('dark', switchEl.checked);
      localStorage.setItem('freshhire-theme', switchEl.checked ? 'dark' : 'light');
    });
  }
}

function initAccordions() {
  document.querySelectorAll('.accordion-item').forEach((item) => {
    const header = item.querySelector('.accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    }
  });
}

function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      showToast('Navigation menu opened');
    });
  }
}

function initModals() {
  const modalBackdrop = document.getElementById('noteModal');
  const closeButton = document.getElementById('closeNoteModal');
  const newNoteButton = document.getElementById('newNoteBtn');
  if (modalBackdrop && closeButton) {
    const close = () => modalBackdrop.classList.remove('open');
    closeButton.addEventListener('click', close);
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) close();
    });
    if (newNoteButton) {
      newNoteButton.addEventListener('click', () => modalBackdrop.classList.add('open'));
    }
  }
}

function initFab() {
  const fab = document.querySelector('.fab');
  if (fab) {
    fab.addEventListener('click', () => showToast('Quick action ready — choose a job or note to start.'));
  }
}

function initToasts() {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  window.showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<strong>${message}</strong>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };
}

function confirmAction(message, callback) {
  const confirmModal = document.createElement('div');
  confirmModal.className = 'modal-backdrop open';
  confirmModal.innerHTML = `
    <div class="modal">
      <div class="modal-header"><h3>Confirm action</h3></div>
      <p>${message}</p>
      <div class="job-actions">
        <button class="btn btn-primary" id="confirmYes">Yes</button>
        <button class="btn btn-outline" id="confirmNo">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(confirmModal);
  document.getElementById('confirmYes').addEventListener('click', () => {
    callback();
    confirmModal.remove();
  });
  document.getElementById('confirmNo').addEventListener('click', () => confirmModal.remove());
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

function createTag(text) {
  const span = document.createElement('span');
  span.className = 'tag';
  span.textContent = text;
  return span;
}
