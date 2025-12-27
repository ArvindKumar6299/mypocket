import { useState } from "react";
import CreateGroupModal from "./CreateGroupModal";
import "./Sidebar.css";

function Sidebar({ groups, setGroups, activeGroup, setActiveGroup }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="sidebar">
      <h1 className="sidebar-title">Pocket Notes</h1>
      
      <div className="groups-list">
        {groups.map(group => (
          <div
            key={group.id}
            className={`group-item ${activeGroup?.id === group.id ? 'active' : ''}`}
            onClick={() => setActiveGroup(group)}
          >
            <div className="group-avatar" style={{ backgroundColor: group.color }}>
              {group.name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()}
            </div>
            <span className="group-name">{group.name}</span>
          </div>
        ))}
      </div>

      <button className="add-group-btn" onClick={() => setShowModal(true)}>
        +
      </button>

      {showModal && (
        <CreateGroupModal
          setGroups={setGroups}
          close={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default Sidebar;