import React, { useState } from "react";
import Folder from "./components/Folder";
import explorer from "./data/folderData";
import useTraverseTree from "./hooks/useTraverseTree";

const App = () => {
  const [explorerData, setExplorerData] = useState(explorer);

  const { insertNode } = useTraverseTree();

  const handleInsertNode = (folderId, item, isFolder) => {
    console.log("Item from app.jsx", item);
    const finalTree = insertNode(explorerData, folderId, item, isFolder);
    console.log("Final tree: ",finalTree);
    setExplorerData(finalTree);
  };

  return (  
    <div className="App">
      <Folder handleInsertNode={handleInsertNode} explorerData={explorer} />
    </div>
  );
};

export default App;
