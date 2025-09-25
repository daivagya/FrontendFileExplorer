import React, { useState } from "react";

const Folder = ({ explorerData, handleInsertNode }) => {
  const [expanded, setExpanded] = useState(false);
  const [showInput, setShowInput] = useState({
    isFolder: false,
    visible: false,
  });

  const handleAddButton = (e, isFolder) => {
    e.stopPropagation();
    setExpanded(true);
    setShowInput({
      isFolder,
      visible: true,
    });
  };

  const handleAddFolder = (e) => {
    if (e.key === "Enter") {
      console.log("Item:", e.target.value);
      handleInsertNode(explorerData.id, e.target.value, showInput.isFolder); //add LOGIC

      setShowInput({ ...showInput, visible: false });
    }
  };

  if (explorerData.isFolder === false) {
    return (
      <div style={{ marginTop: 5 }}>
        <span>📄 {explorerData.name}</span>
      </div>
    );
  } else {
    return (
      <div style={{ marginTop: 5 }}>
        <div
          className="folder flex items-space-between cursor-pointer p-2 bg-gray-200 w-[220px] rounded-md gap-10"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="font-bold">📁 {explorerData.name}</span>

          <div className="flex gap-2">
            <button
              onClick={(e) => handleAddButton(e, true)}
              className="font-bold"
            >
              +📁
            </button>
            <button
              onClick={(e) => handleAddButton(e, false)}
              className="font-bold"
            >
              +📄
            </button>
          </div>
        </div>

        <div style={{ marginLeft: 20, display: expanded ? "block" : "none" }}>
          {showInput.visible && (
            <div className="inputContainer flex gap-2">
              <div>{showInput.isFolder ? "📁" : "📄"}</div>
              <div className="flex gap-1">
                <input
                  onBlur={() => setShowInput({ visible: false })}
                  onKeyDown={(e) => {
                    handleAddFolder(e);
                  }}
                  autoFocus
                  className="inputContainer__input"
                  type="text"
                  placeholder={showInput.isFolder ? "Folder name" : "File name"}
                />
              </div>
            </div>
          )}

          {explorerData.items.map((item) => {
            return (
              <Folder
                key={item.id}
                explorerData={item}
                handleInsertNode={handleInsertNode}
              />
            );
          })}
        </div>
      </div>
    );
  }
};

export default Folder;
