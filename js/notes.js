document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  renderNotes();
  bindNoteForm();
});

function renderNotes() {
  const notes = getStoredData(STORAGE_KEYS.notes);
  const list = document.getElementById('notesList');
  if (!list) return;
  list.innerHTML = notes.map((note) => `
    <div class="note-card card ${note.pinned ? 'pinned' : ''}">
      <div class="job-top">
        <div>
          <h3>${note.company}</h3>
          <p class="company-meta">${note.round}</p>
        </div>
        ${note.pinned ? '<span class="badge success">Pinned</span>' : ''}
      </div>
      <p><strong>Questions</strong><br>${note.questions}</p>
      <p><strong>Answers</strong><br>${note.answers}</p>
      <p><strong>Feedback</strong><br>${note.feedback}</p>
      <p><strong>Mistakes</strong><br>${note.mistakes}</p>
      <div class="note-actions">
        <button class="btn btn-outline" data-action="edit">Edit</button>
        <button class="btn btn-danger" data-action="delete">Delete</button>
      </div>
    </div>`).join('');

  list.querySelectorAll('[data-action="delete"]').forEach((button, index) => {
    button.addEventListener('click', () => {
      confirmAction('Delete this note?', () => {
        const updated = notes.filter((_, i) => i !== index);
        saveStoredData(STORAGE_KEYS.notes, updated);
        renderNotes();
        showToast('Note deleted');
      });
    });
  });
}

function bindNoteForm() {
  const form = document.getElementById('noteForm');
  const modal = document.getElementById('noteModal');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = {
      id: Date.now(),
      company: document.getElementById('noteCompany').value,
      round: document.getElementById('noteRound').value,
      questions: document.getElementById('noteQuestions').value,
      answers: document.getElementById('noteAnswers').value,
      feedback: document.getElementById('noteFeedback').value,
      mistakes: document.getElementById('noteMistakes').value,
      pinned: document.getElementById('notePinned').checked
    };
    addNote(note);
    form.reset();
    modal?.classList.remove('open');
    renderNotes();
    showToast('Interview note saved');
  });
}
