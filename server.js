const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'notes.json');
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
function readNotes() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeNotes(notes) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}
app.get('/notes', (req, res) => {
  res.json(readNotes());
});
app.post('/notes', (req, res) => {
  const text = (req.body.text || '').trim();
  if (!text) {
    return res.status(400).json({ error: 'Note text is required' });
  }
  const notes = readNotes();
  const note = { id: Date.now(), text: text };
  notes.push(note);
  writeNotes(notes);
  res.status(201).json(note);
});
app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const notes = readNotes();
  const remaining = notes.filter(note => note.id !== id);
  if (remaining.length === notes.length) {
    return res.status(404).json({ error: 'Note not found' });
  }
  writeNotes(remaining);
  res.json({ success: true });
});
app.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});