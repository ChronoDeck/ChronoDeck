export const findPath = (targetId, selectionTree) => {
    const getNodeById = (id) => selectionTree.find(node => node.id === id);

    const traceToRoot = (nodeId, path = []) => {
        const node = getNodeById(nodeId);
        if (node) {
            path.unshift(node.id); 
            if (node.parent_id !== 0) {
                traceToRoot(node.parent_id, path); 
            }
        }
        return path;
    };

    const expandToLeaves = (nodeId, basePath, allPaths) => {
        const node = getNodeById(nodeId);
        if (node) {
            const newPath = basePath.concat(node.id); 
            if (node.children_id.length === 0) {
                allPaths.push(newPath); 
            } else {
                node.children_id.forEach(childId => {
                    expandToLeaves(childId, newPath, allPaths); 
                });
            }
        }
    };


    const pathToRoot = traceToRoot(targetId);
    const allPaths = [];
    expandToLeaves(targetId, pathToRoot.slice(0, -1), allPaths); 

    return allPaths;
}

export const findLevelList = (selectionTree, path) => {
    const levelList = [];
    path.forEach(nodeId => {
        const node = selectionTree.find(n => n.id === nodeId);
        if (node) {
            levelList.push(node.level);
        }
    });
    return levelList;
}




