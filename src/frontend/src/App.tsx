import React, { useEffect, useState } from "react";
import axios from "axios";

interface Note {
  id: number;
  title: string;
  content: string;
  created_at: string;
}

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const { data } = await axios.get("/notes");
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    await axios.post("/notes", { title, content });
    setTitle("");
    setContent("");
    fetchNotes();
  };

  return (
    <div className="container mt-4">
      <h1>Notes</h1>
      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          className="form-control mt-2"
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <button className="btn btn-primary mt-2" onClick={addNote}>
          Save
        </button>
      </div>
      <ul className="list-group">
        {notes.map(n => (
          <li key={n.id} className="list-group-item">
            <h5>{n.title}</h5>
            <p>{n.content}</p>
            <small>{new Date(n.created_at).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;