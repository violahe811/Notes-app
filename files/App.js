import { useState, useCallback } from "react";
import NoteCard from "./NoteCard";
import StatCard from "./StatCard";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      text: "Welcome to your notes app — add your first thought below!",
      time: "just now",
    },
  ]);
  const [input, setInput] = useState("");

  const getTime = () => {
    const now = new Date();
    return (
      now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
      " · " +
      now.toLocaleDateString([], { month: "short", day: "numeric" })
    );
  };

  // Event handler: add a new note
  const addNote = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      { id: Date.now(), text: trimmed, time: getTime() },
      ...prev,
    ]);
    setInput("");
  }, [input]);

  // Event handler: delete a note by id
  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Allow pressing Enter to add a note
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  };

  // Derived state: average note length
  const avgLen = notes.length
    ? Math.round(notes.reduce((s, n) => s + n.text.length, 0) / notes.length)
    : 0;

  return (
    <div className="app">
      <h1 className="app-title">My Notes</h1>
      <p className="app-subtitle">capture · collect · remember</p>

      {/* Stats row — derived from state */}
      <div className="stats-row">
        <StatCard label="total notes" value={notes.length} />
        <StatCard label="avg length" value={`${avgLen} chars`} />
      </div>

      {/* Input area */}
      <div className="input-row">
        <input
          className="note-input"
          type="text"
          placeholder="Write a note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={300}
          aria-label="New note input"
        />
        <button
          className="add-btn"
          onClick={addNote}
          disabled={!input.trim()}
          aria-label="Add note"
        >
          + Add
        </button>
      </div>

      {/* Notes list rendered with map() */}
      {notes.length === 0 ? (
        <div className="empty-state">
          No notes yet — write something above.
        </div>
      ) : (
        <div className="notes-list">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={deleteNote} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
