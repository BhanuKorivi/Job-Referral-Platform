document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  renderTracker();
  bindTrackerFilters();
});

function renderTracker() {
  const applications = getStoredData(STORAGE_KEYS.applications);
  const search = document.getElementById('trackerSearch')?.value.toLowerCase() || '';
  const status = document.getElementById('trackerStatus')?.value || '';
  const sort = document.getElementById('trackerSort')?.value || 'date';
  const perPage = Number(document.getElementById('trackerPerPage')?.value || 10);

  let filtered = applications.filter((app) => {
    const bySearch = `${app.company} ${app.role}`.toLowerCase().includes(search);
    const byStatus = status ? app.status === status : true;
    return bySearch && byStatus;
  });

  if (sort === 'company') filtered = filtered.sort((a, b) => a.company.localeCompare(b.company));
  if (sort === 'status') filtered = filtered.sort((a, b) => a.status.localeCompare(b.status));
  else filtered = filtered.sort((a, b) => b.appliedDate.localeCompare(a.appliedDate));

  document.getElementById('totalApplications').textContent = applications.length;
  document.getElementById('interviewCount').textContent = applications.filter((app) => app.status === 'Interview').length;
  document.getElementById('pendingCount').textContent = applications.filter((app) => app.status === 'Pending' || app.status === 'Applied').length;
  document.getElementById('offerCount').textContent = applications.filter((app) => app.status === 'Offer').length;

  const tableBody = document.getElementById('applicationsTable');
  const pagination = document.getElementById('trackerPagination');
  if (!tableBody) return;

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = 1;
  const visible = filtered.slice(0, perPage);

  tableBody.innerHTML = visible.map((app) => `
    <tr>
      <td>${app.company}</td>
      <td>${app.role}</td>
      <td><span class="badge ${app.status === 'Offer' ? 'success' : app.status === 'Interview' ? 'warning' : ''}">${app.status}</span></td>
      <td>${app.interviewDate || '—'}</td>
      <td>${app.appliedDate}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-secondary" data-action="edit">Edit</button>
          <button class="btn btn-danger" data-action="delete">Delete</button>
        </div>
      </td>
    </tr>`).join('');

  pagination.innerHTML = Array.from({ length: pages }, (_, index) => `<button class="page-btn ${index === 0 ? 'active' : ''}">${index + 1}</button>`).join('');

  tableBody.querySelectorAll('[data-action="delete"]').forEach((button, index) => {
    button.addEventListener('click', () => {
      confirmAction('Delete this application history entry?', () => {
        const item = visible[index];
        const updated = applications.filter((app) => app.id !== item.id);
        saveStoredData(STORAGE_KEYS.applications, updated);
        renderTracker();
        showToast('Application entry removed');
      });
    });
  });
}

function bindTrackerFilters() {
  ['trackerSearch', 'trackerStatus', 'trackerSort', 'trackerPerPage'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', renderTracker);
      el.addEventListener('change', renderTracker);
    }
  });
}
