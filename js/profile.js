document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  renderProfile();
  bindProfileActions();
});

function renderProfile() {
  const user = getStoredData(STORAGE_KEYS.user);
  const resume = getStoredData(STORAGE_KEYS.resume);
  document.getElementById('profileName')?.textContent = user?.name || 'Ananya Sharma';
  document.getElementById('profileEmail')?.textContent = user?.email || 'ananya@freshhire.dev';
  document.getElementById('resumeStatus')?.textContent = resume?.name || 'No resume uploaded';
  document.getElementById('applicationCount')?.textContent = getStoredData(STORAGE_KEYS.applications).length;
}

function bindProfileActions() {
  document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
    showToast('Profile saved locally');
  });
}
