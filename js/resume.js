document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  renderResume();
  bindResumeUpload();
});

function renderResume() {
  const preview = document.getElementById('resumePreview');
  if (!preview) return;
  const resume = getStoredData(STORAGE_KEYS.resume);
  preview.innerHTML = `
    <h3>Current resume</h3>
    <p><strong>${resume?.name || 'No resume uploaded yet'}</strong></p>
    <p>Resume score: <strong>${resume?.score || 0}/100</strong></p>
    <div class="progress-track"><div class="progress-fill" style="width:${resume?.score || 0}%"></div></div>
    <div class="upload-actions">
      <button class="btn btn-primary" id="downloadResumeBtn">Download</button>
      <button class="btn btn-outline" id="replaceResumeBtn">Replace</button>
      <button class="btn btn-danger" id="deleteResumeBtn">Delete</button>
    </div>`;

  document.getElementById('downloadResumeBtn')?.addEventListener('click', () => showToast('Resume downloaded locally')); 
  document.getElementById('replaceResumeBtn')?.addEventListener('click', () => document.getElementById('resumeFileInput').click());
  document.getElementById('deleteResumeBtn')?.addEventListener('click', () => {
    saveResume('No resume uploaded', 0);
    renderResume();
    showToast('Resume removed');
  });
}

function bindResumeUpload() {
  const dropzone = document.getElementById('resumeDropzone');
  const input = document.getElementById('resumeFileInput');
  const browseBtn = document.getElementById('resumeBrowseBtn');
  const saveBtn = document.getElementById('resumeSaveBtn');

  const handleFile = (file) => {
    if (!file) return;
    saveResume(file.name, 86);
    renderResume();
    showToast('Resume uploaded successfully');
  };

  ['dragenter', 'dragover'].forEach((eventName) => {
    dropzone?.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((eventName) => {
    dropzone?.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
    });
  });
  dropzone?.addEventListener('drop', (e) => handleFile(e.dataTransfer?.files?.[0]));
  input?.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
  browseBtn?.addEventListener('click', () => input?.click());
  saveBtn?.addEventListener('click', () => {
    showToast('Resume saved locally');
  });
}
