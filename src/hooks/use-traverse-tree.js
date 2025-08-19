const useTraverseTree = () => {
  const dpCache = new Map();
  // Can be optimised using Dynamic Programming
  const insertNode = function (tree, folderId, item, isFolder) {
    const cacheKey = `insert-${tree.id}-${folderId}-${item}-${isFolder}`;
    if (dpCache.has(cacheKey)) return dpCache.get(cacheKey);

    if (tree.id === folderId && tree.isFolder) {
      tree.items.unshift({
        id: new Date().getTime(),
        name: item,
        isFolder: isFolder,
        items: [],
      });

      dpCache.Set(cacheKey, tree);
      return tree;
    }

    let latestNode = [];
    latestNode = tree.items.map((ob) => {
      return insertNode(ob, folderId, item, isFolder);
    });

    const updatedTree = { ...tree, items: latestNode };
    dpCache.set(cacheKey, updatedTree);
    return updatedTree;
  };

  const deleteNode = function (tree, nodeId) {
    const cacheKey = `delete-${tree.id}-${nodeId}`;
    if (dpCache.has(cacheKey)) return dpCache.get(cacheKey);

    // If children contain the node → remove it
    const filteredItems = tree.items.filter((ob) => ob.id !== nodeId);

    // Recursively traverse further
    const updatedItems = filteredItems.map((ob) => deleteNode(ob, nodeId));

    const updatedTree = { ...tree, items: updatedItems };
    dpCache.set(cacheKey, updatedTree);
    return updatedTree;
  };

  const renameNode = function (tree, nodeId, newName) {
    const cacheKey = `rename-${tree.id}-${nodeId}-${newName}`;
    if (dpCache.has(cacheKey)) return dpCache.get(cacheKey);

    if (tree.id === nodeId) {
      const updatedTree = { ...tree, name: newName };
      dpCache.set(cacheKey, updatedTree);
      return updatedTree;
    }

    const updatedItems = tree.items.map((ob) =>
      renameNode(ob, nodeId, newName)
    );

    const updatedTree = { ...tree, items: updatedItems };
    dpCache.set(cacheKey, updatedTree);
    return updatedTree;
  };

  return { insertNode, deleteNode, renameNode };
};

export default useTraverseTree;
