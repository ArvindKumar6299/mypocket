
import { useState } from "react";
import "./CreateGroupModal.css";

function CreateGroupModal({ setGroups, close }) {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState("#B38BFA");

  const colors = ["#B38BFA", "#FF79F2", "#43E6FC", "#F19576", "#0047FF", "#6691FF"];

  function createGroup() {
    if (!groupName.trim()) return;

    setGroups(prev => [
      ...prev,
      {
        id: Date.now(),
        name: groupName,
        color: selectedColor,
        notes: []
      }
    ]);

    close();
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      createGroup();
    }
  }

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2 className="modal-title">Create New group</h2>
        
        <div className="modal-field">
          <label className="modal-label">Group Name</label>
          <input
            type="text"
            className="modal-input"
            placeholder="Enter group name"
            value={groupName}
            onChange={e => setGroupName(e.target.value)}
            onKeyPress={handleKeyPress}
            autoFocus
          />
        </div>

        <div className="modal-field">
          <label className="modal-label">Choose colour</label>
          <div className="color-picker">
            {colors.map(color => (
              <div
                key={color}
                className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>

        <button className="create-btn" onClick={createGroup}>
          Create
        </button>
      </div>
    </div>
  );
}

export default CreateGroupModal;
