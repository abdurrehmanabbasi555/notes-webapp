import { useState, useEffect } from "react";
const API_URL = "http://localhost:5146/api/notes";
//NOTE: 'noteId' is used here instead of 'NotesId' like we have in the model of our web api
export default function useNotesInfo() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    //Get all notes
    useEffect(() => {
        fetch(API_URL)
            .then((res) => res.json())
            .then(data => {
                setNotes(data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, []);


    //delete function
    const deleteNote = (id) => {
        fetch(`${API_URL}/${id}`, { method: "DELETE" })//just call this method for deleting
            .then(() => {
                setNotes(notes.filter(n => n.notesId !== id));
            });//then filter for that id of note that is to delete
    };

    const fetchNotes = async () => {
        setLoading(true);

        const res = await fetch(API_URL);
        const data = await res.json();

        setNotes(data);   // ← UI updates here
        setLoading(false);
    };

    //create function
    const createNote = async (note) => {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(note)
        });

        if (!res.ok) {
            throw new Error("Failed to create note");
        }

        // THIS IS THE FIX
        fetchNotes(); // re-load notes list
    };

    //update function
    const updateNote = (id, updatedNote) => {
        fetch(`${API_URL}/${id}`, {
            method: "PUT",//update k liye PUT
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedNote),
        })
            .then(res => res.json())
            .then(savedNote => {
                setNotes(notes.map(n => n.notesId === id ? savedNote : n));
            });
    }

    return { notes, loading, deleteNote, createNote, updateNote };

}
