const NotesList = ({ notes, deleteNote }) => {
  return (
    <ul className="space-y-2">
      {notes.map(note => (
        <li key={note.notesId} className="border p-2 flex justify-between">
          <span>{note.notesTitle}</span>
          <button
            onClick={() => deleteNote(note.notesId)}
            className="text-red-500"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default NotesList;
