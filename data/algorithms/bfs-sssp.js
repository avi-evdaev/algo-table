// Source: Algorithms 1 booklet (p. 4, p. 27) and formula page.
CATALOG.algorithms.push({
  id: 'bfs-sssp',
  problem: 'sssp',
  row: 'n-plus-m',
  name: 'BFS',
  constraints: ['unweighted (all weights equal)', 'directed or undirected'],
  complexity: String.raw`$O(n+m)$`,
  summary: String.raw`Explores the graph in layers using a FIFO queue. If all weights equal a constant $c > 0$, then $dist(s,v) = c \cdot d(v)$, where $d(v)$ is the number of edges on a shortest path.`,
  pseudocode: [
    String.raw`\textbf{BFS}(G, s):`,
    String.raw`    \textbf{for each } u \in V:`,
    String.raw`        d(u) \gets \infty;\ \ \mathit{parent}(u) \gets \mathit{nil}`,
    String.raw`    d(s) \gets 0;\ \ Q \gets [s]`,
    String.raw`    \textbf{while } Q \neq \emptyset:`,
    String.raw`        u \gets \text{dequeue}(Q)`,
    String.raw`        \textbf{for each } v \in \mathit{adj}(u):`,
    String.raw`            \textbf{if } d(v) = \infty:`,
    String.raw`                d(v) \gets d(u) + 1`,
    String.raw`                \mathit{parent}(v) \gets u`,
    String.raw`                \text{enqueue}(Q, v)`
  ],
  notes: String.raw`The parent pointers form a BFS tree, which is a shortest-paths tree.`
});
