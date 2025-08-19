import { useState } from "react";

function Folder({
  handleInsertNode,
  handleDeleteNode,
  handleRenameNode,
  explorer,
}) {
  console.log("Folder ->", explorer);
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: null,
  });

  const [renameMode, setRenameMode] = useState(false);

  const handleNewFolder = (e, isFolder) => {
    e.stopPropagation();
    setExpand(true);
    setShowInput({
      visible: true,
      isFolder,
    });
  };

  const onAddFolder = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      handleInsertNode(explorer.id, e.target.value, showInput.isFolder);

      setShowInput({ ...showInput, visible: false });
    }
  };

  const onRename = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      handleRenameNode(explorer.id, e.target.value);
      setRenameMode(false);
    }
  };

  if (explorer.isFolder)
    return (
      <div style={{ marginTop: 5 }}>
        <div className="folder" onClick={() => setExpand(!expand)}>
          <span> 📁 </span>
          {renameMode ? (
            <input
              type="text"
              defaultValue={explorer.name}
              autoFocus
              onKeyDown={onRename}
              onBlur={() => setRenameMode(false)}
            />
          ) : (
            <span>{explorer.name}</span>
          )}
          <div>
            <button onClick={(e) => handleNewFolder(e, true)}> Folder +</button>
            <button onClick={(e) => handleNewFolder(e, false)}>File +</button>
            <button onClick={() => setRenameMode(true)}>✏️ Rename</button>
            <button onClick={() => handleDeleteNode(explorer.id)}>
              🗑️ Delete
            </button>
          </div>
        </div>

        <div style={{ display: expand ? "block" : "none", paddingLeft: 50 }}>
          {showInput.visible && (
            <div className="inputContainer">
              <span> {showInput.isFolder ? "📁" : "🗒️"} </span>
              <input
                type="text"
                className="inputContainer__input"
                autoFocus
                onKeyDown={onAddFolder}
                onBlur={() => setShowInput({ ...showInput, visible: false })}
              />
            </div>
          )}
          {explorer.items.map((exp) => {
            return (
              <Folder
                handleInsertNode={handleInsertNode}
                handleDeleteNode={handleDeleteNode}
                handleRenameNode={handleRenameNode}
                explorer={exp}
                key={exp.id}
              />
            );
          })}
        </div>
      </div>
    );
  else {
    return (
      <div className="files" style={{ marginLeft: 25 }}>
        <span>🗒️ </span>
        {renameMode ? (
          <input
            type="text"
            defaultValue={explorer.name}
            autoFocus
            onKeyDown={onRename}
            onBlur={() => setRenameMode(false)}
          />
        ) : (
          <span>{explorer.name}</span>
        )}
        <div style={{ marginLeft: "10px" }}>
          <button onClick={() => setRenameMode(true)}>✏️ Rename</button>
          <button onClick={() => handleDeleteNode(explorer.id)}>
            🗑️ Delete
          </button>
        </div>
      </div>
    );
  }
}

export default Folder;
