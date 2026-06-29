const STORAGE_KEYS = {
  jobs: 'freshhire-jobs',
  companies: 'freshhire-companies',
  applications: 'freshhire-applications',
  notes: 'freshhire-notes',
  referrals: 'freshhire-referrals',
  resume: 'freshhire-resume',
  savedJobs: 'freshhire-saved-jobs',
  notifications: 'freshhire-notifications',
  user: 'freshhire-user'
};

const seedData = {
  jobs: [
    { id: 1, title: 'Product Analyst', company: 'Stripe', location: 'Remote', salary: 92000, experience: 'Entry-level', category: 'Analytics', tags: ['SQL', 'Excel', 'Analytics'], type: 'Full-time', bookmarked: false },
    { id: 2, title: 'Associate Software Engineer', company: 'Linear', location: 'New York', salary: 78000, experience: 'Internship', category: 'Engineering', tags: ['JavaScript', 'React', 'APIs'], type: 'Internship', bookmarked: false },
    { id: 3, title: 'Customer Success Associate', company: 'Notion', location: 'Remote', salary: 70000, experience: 'Entry-level', category: 'Customer Success', tags: ['Communication', 'CRM', 'Support'], type: 'Full-time', bookmarked: false },
    { id: 4, title: 'Operations Analyst', company: 'Airbnb', location: 'Austin', salary: 86000, experience: 'Entry-level', category: 'Operations', tags: ['Operations', 'Excel', 'Reporting'], type: 'Full-time', bookmarked: false },
    { id: 5, title: 'Data Coordinator', company: 'Dropbox', location: 'Hybrid', salary: 74000, experience: 'Entry-level', category: 'Data', tags: ['Python', 'SQL', 'Dashboards'], type: 'Hybrid', bookmarked: false },
    { id: 6, title: 'Growth Marketing Intern', company: 'Plaid', location: 'Remote', salary: 64000, experience: 'Internship', category: 'Marketing', tags: ['Campaigns', 'Social', 'Analytics'], type: 'Internship', bookmarked: false }
  ],
  companies: [
    { id: 1, name: 'Stripe', industry: 'Fintech', location: 'San Francisco', size: '2000+', rating: 4.9, openRoles: 12 },
    { id: 2, name: 'Linear', industry: 'Productivity', location: 'New York', size: '500+', rating: 4.8, openRoles: 8 },
    { id: 3, name: 'Notion', industry: 'SaaS', location: 'Remote', size: '1000+', rating: 4.7, openRoles: 6 },
    { id: 4, name: 'Airbnb', industry: 'Travel', location: 'Austin', size: '5000+', rating: 4.9, openRoles: 15 },
    { id: 5, name: 'Dropbox', industry: 'Cloud', location: 'Seattle', size: '3000+', rating: 4.6, openRoles: 9 },
    { id: 6, name: 'Plaid', industry: 'Fintech', location: 'Remote', size: '1000+', rating: 4.8, openRoles: 5 }
  ],
  applications: [
    { id: 1, company: 'Stripe', role: 'Product Analyst', status: 'Interview', interviewDate: '2026-07-04', appliedDate: '2026-06-21' },
    { id: 2, company: 'Linear', role: 'Software Engineer Intern', status: 'Applied', interviewDate: '', appliedDate: '2026-06-22' },
    { id: 3, company: 'Notion', role: 'Customer Success Associate', status: 'Offer', interviewDate: '2026-07-08', appliedDate: '2026-06-17' },
    { id: 4, company: 'Airbnb', role: 'Operations Analyst', status: 'Pending', interviewDate: '', appliedDate: '2026-06-24' },
    { id: 5, company: 'Dropbox', role: 'Data Coordinator', status: 'Rejected', interviewDate: '', appliedDate: '2026-06-14' }
  ],
  notes: [
    { id: 1, company: 'Stripe', round: 'Round 1', questions: 'Tell me about your projects.', answers: 'Focused on analytics and SQL.', feedback: 'Good clarity and energy.', mistakes: 'Need stronger product framing.', pinned: true },
    { id: 2, company: 'Linear', round: 'Round 2', questions: 'How do you build maintainable UI?', answers: 'Use modular components and testing.', feedback: 'Excellent systems thinking.', mistakes: 'Be more concise.', pinned: false }
  ],
  referrals: [
    { id: 1, company: 'Shopify', employee: 'Manya Singh', linkedin: 'https://linkedin.com/in/manya', message: 'Excited to apply for your product analyst program.', reason: 'Strong fit for the role', status: 'Pending' },
    { id: 2, company: 'Stripe', employee: 'Dev Patel', linkedin: 'https://linkedin.com/in/dev', message: 'Would love to be considered for the data team.', reason: 'Relevant project experience', status: 'Accepted' }
  ],
  notifications: Array.from({ length: 6 }, (_, index) => ({ id: index + 1, title: `Update ${index + 1}`, message: 'Recruiter activity or referral progress', read: index % 2 === 0 }))
};

function initializeStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.jobs)) localStorage.setItem(STORAGE_KEYS.jobs, JSON.stringify(seedData.jobs));
  if (!localStorage.getItem(STORAGE_KEYS.companies)) localStorage.setItem(STORAGE_KEYS.companies, JSON.stringify(seedData.companies));
  if (!localStorage.getItem(STORAGE_KEYS.applications)) localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(seedData.applications));
  if (!localStorage.getItem(STORAGE_KEYS.notes)) localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(seedData.notes));
  if (!localStorage.getItem(STORAGE_KEYS.referrals)) localStorage.setItem(STORAGE_KEYS.referrals, JSON.stringify(seedData.referrals));
  if (!localStorage.getItem(STORAGE_KEYS.notifications)) localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(seedData.notifications));
  if (!localStorage.getItem(STORAGE_KEYS.savedJobs)) localStorage.setItem(STORAGE_KEYS.savedJobs, JSON.stringify([]));
  if (!localStorage.getItem(STORAGE_KEYS.resume)) localStorage.setItem(STORAGE_KEYS.resume, JSON.stringify({ name: 'freshers-resume.pdf', score: 86 }));
  if (!localStorage.getItem(STORAGE_KEYS.user)) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify({ name: 'Ananya Sharma', email: 'ananya@freshhire.dev' }));
}

initializeStorage();

function getStoredData(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveStoredData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function addApplication(application) {
  const list = getStoredData(STORAGE_KEYS.applications);
  list.unshift(application);
  saveStoredData(STORAGE_KEYS.applications, list);
}

function addNote(note) {
  const list = getStoredData(STORAGE_KEYS.notes);
  list.unshift(note);
  saveStoredData(STORAGE_KEYS.notes, list);
}

function saveResume(fileName, score) {
  saveStoredData(STORAGE_KEYS.resume, { name: fileName, score });
}

function toggleSavedJob(jobId) {
  const saved = getStoredData(STORAGE_KEYS.savedJobs);
  const exists = saved.includes(jobId);
  const next = exists ? saved.filter((id) => id !== jobId) : [...saved, jobId];
  saveStoredData(STORAGE_KEYS.savedJobs, next);
  return next;
}
