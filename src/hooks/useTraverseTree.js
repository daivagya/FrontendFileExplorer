const useTraverseTree = () => {
  function insertNode(tree, folderId, item, isFolder) {
    if (tree.id === folderId && tree.isFolder) {
      tree.items.unshift({
        id: Date.now(),
        name: item,
        isFolder: isFolder,
        items: [],
      });

      console.log("Node successfully added");
      return tree;
    }

    let latestItemsAfterNewNodeInsert = [];
    latestItemsAfterNewNodeInsert = tree.items.map((obj) => {
      return insertNode(obj, folderId, item, isFolder);
    });
    return { ...tree, items: latestItemsAfterNewNodeInsert};
  }
  return { insertNode };

  function deleteNode(tree, folderId) {
    if (tree.id === folderId) {
      return null;
    }

    let latestItemsAfterNewNodeInsert = [];
    latestItemsAfterNewNodeInsert = tree.items.map((obj) => {
      return deleteNode(obj, folderId);
    });
    return { ...tree, items: latestItemsAfterNewNodeInsert };
  }
};

export default useTraverseTree;
