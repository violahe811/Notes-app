// NoteCard component — receives note data and onDelete via props
function NoteCard({ note, onDelete }) {
  return (
    <div className="note-card">
      <div className="note-bullet" />
      <div className="note-body">
        <p className="note-text">{note.text}</p>
        <p className="note-timestamp">{note.time}</p>
      </div>
      <button
        className="delete-btn"
        onClick={() => onDelete(note.id)}
        title="Remove note"
        aria-label="Delete note"
      >
        ×
      </button>
    </div>
  );
}

export default NoteCard;
