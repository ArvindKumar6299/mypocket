import { useState } from "react";
import Sidebar from "./components/Sidebar";
import NotesArea from "./components/NotesArea";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

function App() {
  const [groups, setGroups] = useLocalStorage("pocketNotes", []);
  const [activeGroup, setActiveGroup] = useState(null);
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div className="app">
      <div className={`sidebar-wrapper ${showNotes ? 'hide-mobile' : ''}`}>
        <Sidebar
          groups={groups}
          setGroups={setGroups}
          activeGroup={activeGroup}
          setActiveGroup={(group) => {
            setActiveGroup(group);
            setShowNotes(true);
          }}
        />
      </div>

      <div className={`notes-wrapper ${showNotes ? 'show-mobile' : ''}`}>
        <NotesArea
          activeGroup={activeGroup}
          groups={groups}
          setGroups={setGroups}
          onBack={() => setShowNotes(false)}
        />
      </div>
    </div>
  );
}

export default App;