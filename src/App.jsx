import { useEffect, useState } from "react";
// import "./index.css";

const API_URL = "http://localhost:5146/api/notes";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchNotes = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        notesTitle: title,
        notesContent: content,
      }),
    });

    setTitle("");
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  const startEdit = (note) => {
    setEditingId(note.notesId);
    setTitle(note.notesTitle);
    setContent(note.notesContent);
  };

  const updateNote = async () => {
    await fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        notesTitle: title,
        notesContent: content,
      }),
    });

    setEditingId(null);
    setTitle("");
    setContent("");
    fetchNotes();
  };

  return (
    <div className="bg-black min-h-screen bg-zinc-900 text-zinc-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <h1 className="text-xl font-semibold text-red-300 tracking-tight">
          My Notes
        </h1>

        {/* FORM */}
        <div className="bg-zinc-800 rounded-xl p-5 space-y-3 shadow">
          <input
            className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 min-h-[100px] outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {editingId ? (
            <button
              onClick={updateNote}
              className="bg-indigo-600 hover:bg-indigo-500 transition px-4 py-2 rounded text-sm font-medium"
            >
              Update Note
            </button>
          ) : (
            <button
              onClick={addNote}
              className="bg-emerald-600 hover:bg-emerald-500 transition px-4 py-2 rounded text-sm font-medium"
            >
              Add Note
            </button>
          )}
        </div>

        {/* NOTES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.notesId}
              className="bg-zinc-800 rounded-xl p-4 shadow flex flex-col justify-between"
            >
              <div>
                <h3 className="font-semibold text-lg mb-1">
                  {note.notesTitle}
                </h3>
                <p className="text-sm text-zinc-300 whitespace-pre-wrap">
                  {note.notesContent}
                </p>
              </div>

              <div className="flex justify-end gap-3 mt-4 text-sm">
                <button
                  onClick={() => startEdit(note)}
                  className="text-indigo-400 hover:text-indigo-300"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.notesId)}
                  className="text-red-400 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
