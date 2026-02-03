import { useState } from "react";

const EditNote = ({ note, updateNote, onClose }) => {
  const [title, setTitle] = useState(note.notesTitle);
  const [content, setContent] = useState(note.notesContent);

  const submitHandler = (e) => {
    e.preventDefault();

    updateNote(note.notesId, {
      ...note,
      notesTitle: title,
      notesContent: content
    });

    onClose();
  };

  return (
    <form onSubmit={submitHandler} className="border p-4 rounded bg-gray-100">
      <input
        className="w-full border p-2 mb-2"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2 mb-2"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <div className="space-x-2">
        <button className="bg-blue-600 text-white px-4 py-1 rounded">
          Update
        </button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-400 px-4 py-1 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditNote;
