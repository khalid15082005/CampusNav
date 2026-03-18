// Dijkstra Algorithm for shortest path

function dijkstra(graph, start, end) {
  const distances = {};
  const visited = {};
  const previous = {};

  // Step 1: Initialize distances
  for (let node in graph) {
    distances[node] = Infinity;
    previous[node] = null;
  }

  distances[start] = 0;

  // Step 2: Process nodes
  while (true) {
    let closestNode = null;

    // Find unvisited node with smallest distance
    for (let node in distances) {
      if (!visited[node]) {
        if (
          closestNode === null ||
          distances[node] < distances[closestNode]
        ) {
          closestNode = node;
        }
      }
    }

    // Stop if no node found
    if (closestNode === null) break;

    // Stop if reached destination
    if (closestNode === end) break;

    visited[closestNode] = true;

    // Update neighbors
    for (let neighbor of graph[closestNode]) {
      const newDistance =
        distances[closestNode] + neighbor.distance;

      if (newDistance < distances[neighbor.node]) {
        distances[neighbor.node] = newDistance;
        previous[neighbor.node] = closestNode;
      }
    }
  }

  // Step 3: Build shortest path
  const path = [];
  let current = end;

  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }

  return path;
}

export default dijkstra;