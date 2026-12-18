# Quick Notes

A single-page full-stack note-taking app built with Node.js, Express and vanilla JavaScript.

**Live demo:** https://quick-notes-elr6.onrender.com/

## Features
- Add a note
- View all notes
- Delete a note
- Notes are saved in a JSON file on the server

## API Routes
| Method | Route | Description |
|---|---|---|
| GET | /notes | Get all notes |
| POST | /notes | Create a note (body: `{ "text": "..." }`) |
| DELETE | /notes/:id | Delete a note by id |

## Run locally
1. `git clone https://github.com/Mneddula Reena/quick-notes.git`
2. `cd quick-notes`
3. `npm install`
4. `npm start`
5. Open http://localhost:3000

## Tech stack
Node.js, Express, HTML, CSS, JavaScript (fetch API)