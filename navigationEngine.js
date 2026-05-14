class NavigationEngine {
    constructor(data) {
        this.nodes = data.nodes;
        this.edges = data.edges;
        this.adjList = this.buildAdjacencyList();
    }

    buildAdjacencyList() {
        const list = {};
        for (const key in this.nodes) {
            list[key] = [];
        }
        
        this.edges.forEach(edge => {
            if (!list[edge.from]) list[edge.from] = [];
            if (!list[edge.to]) list[edge.to] = [];
            
            list[edge.from].push({ node: edge.to, weight: edge.distance, desc: edge.description });
            list[edge.to].push({ node: edge.from, weight: edge.distance, desc: edge.description }); // Undirected
        });
        
        return list;
    }

    rebuildAdjacencyList() {
        this.adjList = this.buildAdjacencyList();
    }

    // A simple Dijkstra's algorithm for shortest path
    findShortestPath(startNodeId, endNodeId) {
        if (!this.nodes[startNodeId] || !this.nodes[endNodeId]) return null;

        const distances = {};
        const previous = {};
        const unvisited = new Set();

        for (const key in this.nodes) {
            distances[key] = Infinity;
            previous[key] = null;
            unvisited.add(key);
        }

        distances[startNodeId] = 0;

        while (unvisited.size > 0) {
            // Find minimum distance node
            let currNode = null;
            let minDistance = Infinity;
            
            unvisited.forEach(node => {
                if (distances[node] < minDistance) {
                    minDistance = distances[node];
                    currNode = node;
                }
            });

            if (currNode === null) break;
            if (currNode === endNodeId) break;

            unvisited.delete(currNode);

            const neighbors = this.adjList[currNode];
            if (neighbors) {
                neighbors.forEach(neighbor => {
                    if (unvisited.has(neighbor.node)) {
                        const newDist = distances[currNode] + neighbor.weight;
                        if (newDist < distances[neighbor.node]) {
                            distances[neighbor.node] = newDist;
                            previous[neighbor.node] = {
                                node: currNode,
                                edgeDesc: neighbor.desc
                            };
                        }
                    }
                });
            }
        }

        // Reconstruct path
        const path = [];
        let curr = endNodeId;
        let totalDistance = distances[endNodeId];

        while (curr !== null) {
            path.unshift(curr);
            const prevObj = previous[curr];
            curr = prevObj ? prevObj.node : null;
        }

        if (path[0] !== startNodeId) return null; // No path found

        return {
            path: path,
            distance: totalDistance,
            time: Math.ceil(totalDistance / 60) // assuming ~60m per minute walking
        };
    }
}

window.NavigationEngine = NavigationEngine;
