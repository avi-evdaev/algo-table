// Source: Algorithms 1 booklet (p. 24) and formula page.
CATALOG.algorithms.push({
  id: 'prim-heap',
  problem: 'mst',
  row: 'm-log-n',
  name: 'Prim (binary heap)',
  constraints: ['undirected', 'connected', 'any real weights'],
  complexity: String.raw`$O(m \log n)$`,
  summary: String.raw`Same algorithm as Prim (array), with $Q$ stored as a binary min-heap keyed by $key$.`,
  pseudocode: [
    String.raw`\textbf{for each } v \in V:\ \ \mathit{key}[v] \gets \infty;\ \ p[v] \gets \mathit{nil}`,
    String.raw`\mathit{key}[r] \gets 0`,
    String.raw`Q \gets V \quad \triangleright\ \text{binary min-heap keyed by } \mathit{key}`,
    String.raw`\textbf{while } Q \neq \emptyset:`,
    String.raw`    u \gets \text{extract-min}(Q)`,
    String.raw`    \textbf{for each } \text{neighbor } v \text{ of } u \text{ with } v \in Q:`,
    String.raw`        \textbf{if } w(u,v) < \mathit{key}[v]:`,
    String.raw`            p[v] \gets u`,
    String.raw`            \text{decrease-key}(Q, v, w(u,v)) \quad \triangleright\ \mathit{key}[v] \gets w(u,v)`,
    String.raw`\textbf{return } T = \{(p[u], u) : u \neq r\}`
  ],
  notes: String.raw`Building the heap costs $O(n)$, the $n$ extract-mins cost $O(n \log n)$, and the at most $m$ decrease-keys cost $O(m \log n)$. Total $O(m \log n)$, using $m \ge n-1$ since $G$ is connected.`
});
