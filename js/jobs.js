document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  renderJobs();
  renderCompanies();
  renderDashboard();
  bindJobInteractions();
  bindCompanyInteractions();
  bindSavedJobs();
});

function renderJobs() {
  const container = document.getElementById('jobsList');
  const pagination = document.getElementById('pagination');
  const savedList = document.getElementById('savedJobsList');
  if (!container) return;
  const jobs = getStoredData(STORAGE_KEYS.jobs);
  const search = document.getElementById('jobSearch')?.value.toLowerCase() || '';
  const category = document.getElementById('categoryFilter')?.value || '';
  const location = document.getElementById('locationFilter')?.value || '';
  const experience = document.getElementById('experienceFilter')?.value || '';
  const sort = document.getElementById('jobSort')?.value || 'recent';

  let filtered = jobs.filter((job) => {
    const bySearch = `${job.title} ${job.company} ${job.tags.join(' ')}`.toLowerCase().includes(search);
    const byCategory = category ? job.category === category : true;
    const byLocation = location ? job.location === location : true;
    const byExperience = experience ? job.experience === experience : true;
    return bySearch && byCategory && byLocation && byExperience;
  });

  if (sort === 'salary') filtered = filtered.sort((a, b) => b.salary - a.salary);

  if (savedList) {
    const savedIds = getStoredData(STORAGE_KEYS.savedJobs);
    savedList.innerHTML = filtered.filter((job) => savedIds.includes(job.id)).length
      ? filtered.filter((job) => savedIds.includes(job.id)).map((job) => createJobCard(job, true)).join('')
      : '<div class="empty-state">No saved jobs yet. Bookmark a role to revisit it later.</div>';
  }

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = 1;
  const pageJobs = filtered.slice(0, pageSize);

  container.innerHTML = pageJobs.map((job) => createJobCard(job)).join('');
  if (pagination) {
    pagination.innerHTML = Array.from({ length: totalPages }, (_, i) => `<button class="page-btn ${i === 0 ? 'active' : ''}">${i + 1}</button>`).join('');
  }

  bindJobInteractions();
}

function createJobCard(job, savedView = false) {
  const savedIds = getStoredData(STORAGE_KEYS.savedJobs);
  const isSaved = savedIds.includes(job.id);
  return `
    <div class="job-card card">
      <div class="job-top">
        <div>
          <h3>${job.title}</h3>
          <p class="company-meta">${job.company} • ${job.location} • ${job.type}</p>
        </div>
        <span class="badge">${formatCurrency(job.salary)}</span>
      </div>
      <div class="job-meta">
        <span><i class="fa-solid fa-briefcase"></i> ${job.experience}</span>
        <span><i class="fa-solid fa-location-dot"></i> ${job.location}</span>
        <span><i class="fa-solid fa-star"></i> ${job.category}</span>
      </div>
      <div class="job-tags">${job.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
      <div class="job-actions">
        <a class="btn btn-primary" href="job-details.html">View details</a>
        <button class="btn btn-outline save-job" data-id="${job.id}">${isSaved ? 'Saved' : 'Save'}</button>
        <a class="btn btn-outline" href="referral.html">Referral</a>
      </div>
    </div>`;
}

function bindJobInteractions() {
  document.querySelectorAll('.save-job').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.id);
      const next = toggleSavedJob(id);
      const saved = next.includes(id);
      button.textContent = saved ? 'Saved' : 'Save';
      button.classList.toggle('btn-primary', saved);
      button.classList.toggle('btn-outline', !saved);
      showToast(saved ? 'Job saved to your shortlist' : 'Job removed from saved jobs');
      renderJobs();
    });
  });

  ['jobSearch', 'categoryFilter', 'locationFilter', 'experienceFilter', 'jobSort'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', renderJobs);
      el.addEventListener('change', renderJobs);
    }
  });
}

function renderCompanies() {
  const container = document.getElementById('companiesList');
  if (!container) return;
  const companies = getStoredData(STORAGE_KEYS.companies);
  const search = document.getElementById('companySearch')?.value.toLowerCase() || '';
  const industry = document.getElementById('industryFilter')?.value || '';
  const location = document.getElementById('locationFilter')?.value || '';
  const size = document.getElementById('sizeFilter')?.value || '';
  const sort = document.getElementById('companySort')?.value || 'rating';
  let filtered = companies.filter((company) => {
    const bySearch = `${company.name} ${company.industry}`.toLowerCase().includes(search);
    const byIndustry = industry ? company.industry === industry : true;
    const byLocation = location ? company.location === location : true;
    const bySize = size ? company.size === size : true;
    return bySearch && byIndustry && byLocation && bySize;
  });
  if (sort === 'name') filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
  else filtered = filtered.sort((a, b) => b.rating - a.rating);
  container.innerHTML = filtered.map((company) => `
    <div class="company-card card">
      <div class="company-top">
        <div>
          <h3>${company.name}</h3>
          <p class="company-meta">${company.industry} • ${company.location}</p>
        </div>
        <span class="badge">${company.rating} ★</span>
      </div>
      <p>${company.openRoles} open roles</p>
      <div class="company-actions">
        <a class="btn btn-secondary" href="company.html">View company</a>
        <button class="btn btn-outline follow-company">Follow</button>
      </div>
    </div>`).join('');
  bindCompanyInteractions();
}

function bindCompanyInteractions() {
  document.querySelectorAll('.follow-company').forEach((button) => {
    button.addEventListener('click', () => {
      showToast('Company followed');
    });
  });
  ['companySearch', 'industryFilter', 'locationFilter', 'sizeFilter', 'companySort'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', renderCompanies);
      el.addEventListener('change', renderCompanies);
    }
  });
}

function renderDashboard() {
  const table = document.getElementById('recentApplicationsTable');
  const interviews = document.getElementById('upcomingInterviews');
  const recommended = document.getElementById('recommendedJobs');
  if (!table && !interviews && !recommended) return;
  const applications = getStoredData(STORAGE_KEYS.applications).slice(0, 4);
  const jobs = getStoredData(STORAGE_KEYS.jobs).slice(0, 3);
  if (table) {
    table.innerHTML = applications.map((app) => `<tr><td>${app.company}</td><td>${app.role}</td><td>${app.status}</td><td>${app.appliedDate}</td></tr>`).join('');
  }
  if (interviews) {
    interviews.innerHTML = [
      { title: 'Notion round 2', date: 'Tomorrow, 11:00 AM' },
      { title: 'Airbnb recruiter call', date: 'Thursday, 3:30 PM' },
      { title: 'Stripe final screening', date: 'Friday, 10:00 AM' }
    ].map((item) => `<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${item.title}</strong><div class="subtext">${item.date}</div></div></div>`).join('');
  }
  if (recommended) {
    recommended.innerHTML = jobs.map((job) => `
      <div class="job-card card" style="padding:16px; margin-top:12px;">
        <h4>${job.title}</h4>
        <p class="company-meta">${job.company} • ${job.location}</p>
        <div class="job-tags">${job.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
      </div>`).join('');
  }
}

function bindSavedJobs() {
  const saved = getStoredData(STORAGE_KEYS.savedJobs);
  if (saved.length === 0) return;
}
