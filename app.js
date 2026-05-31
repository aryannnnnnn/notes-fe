// API base URL.
//   - Same-origin "/api"  works when nginx proxies /api -> backend (recommended).
//   - Or override at deploy time by setting window.API_BASE in a small config.js,
//     or by editing this constant from your Ansible template.
const API_BASE = (window.API_BASE || "") + "/api";

const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("notes");
const status = document.getElementById("status");

function setStatus(msg) {
  status.textContent = msg;
}

async function loadNotes() {
  try {
    const res = await fetch(`${API_BASE}/notes`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    render(await res.json());
    setStatus("");
  } catch (err) {
    setStatus(`Could not reach the API: ${err.message}`);
  }
}

function render(notes) {
  list.innerHTML = "";
  for (const note of notes) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = note.text;
    const del = document.createElement("button");
    del.textContent = "✕";
    del.title = "Delete";
    del.addEventListener("click", () => deleteNote(note.id));
    li.append(span, del);
    list.appendChild(li);
  }
}

async function deleteNote(id) {
  await fetch(`${API_BASE}/notes/${id}`, { method: "DELETE" });
  loadNotes();
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const res = await fetch(`${API_BASE}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (res.ok) {
    input.value = "";
    loadNotes();
  } else {
    const body = await res.json().catch(() => ({}));
    setStatus(body.error || `Failed to add note (HTTP ${res.status})`);
  }
});

loadNotes();
