const input = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('notesList');
async function loadNotes() {
  const res = await fetch('/notes');
  const notes = await res.json();
  list.innerHTML = '';

  notes.forEach(note => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = note.text;

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', () => deleteNote(note.id));

    li.append(span, del);
    list.appendChild(li);
  });
}
async function addNote() {
  const text = input.value.trim();
  if (!text) return;

  await fetch('/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: text })
  });

  input.value = '';
  loadNotes();
}
async function deleteNote(id) {
  await fetch('/notes/' + id, { method: 'DELETE' });
  loadNotes();
}
addBtn.addEventListener('click', addNote);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') addNote();
});

loadNotes();