import { useState } from "react";

const CreateNote = ({ createNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    createNote({
      notesTitle: title,
      notesContent: content,
      isArchive: false
    });

    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={submitHandler} className="space-y-3 border p-4 rounded">
      <input
        className="w-full border p-2"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2"
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Add Note
      </button>
    </form>
  );
};

export default CreateNote;
