import { useState, useEffect } from "react";
import "./NotesArea.css";

function NotesArea({ activeGroup, groups, setGroups, onBack }) {
  const [text, setText] = useState("");
  const [currentGroup, setCurrentGroup] = useState(activeGroup);

  useEffect(() => {
    if (activeGroup) {
      const updatedGroup = groups.find(g => g.id === activeGroup.id);
      setCurrentGroup(updatedGroup);
    }
  }, [groups, activeGroup]);

  if (!currentGroup) {
    return (
      <div className="empty-state">
        <div className="empty-content">
          <img src=".././bg_image.png" alt="Pocket Notes" className="empty-image"/>
          <h1 className="empty-title">Pocket Notes</h1>
          
        </div>
       
      </div>
    );
  }

  function addNote() {
    if (!text.trim()) return;

    const now = new Date();
    const newNote = {
      text: text,
      date: now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
    };

    setGroups(prevGroups =>
      prevGroups.map(group =>
        group.id === currentGroup.id
          ? { ...group, notes: [...group.notes, newNote] }
          : group
      )
    );

    setText("");
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  }

  return (
    <div className="notes-area">
      <div className="notes-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="notes-header-avatar" style={{ backgroundColor: currentGroup.color }}>
          {currentGroup.name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()}
        </div>
        <h2 className="notes-header-title">{currentGroup.name}</h2>
      </div>

      <div className="notes-content">
        {currentGroup.notes.map((note, index) => (
          <div key={index} className="note-item">
            <p className="note-text">{note.text}</p>
            <div className="note-meta">
              {note.date} • {note.time}
            </div>
          </div>
        ))}
      </div>

      <div className="notes-input-container">
        <textarea
          className="notes-input"
          placeholder="Enter your text here..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="send-btn" 
          onClick={addNote}
          disabled={!text.trim()}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12L19 12M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default NotesArea;