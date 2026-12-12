// Source: Algorithms 1 booklet (p. 33, p. 85) and formula page.
CATALOG.algorithms.push({
  id: 'dijkstra-heap',
  problem: 'sssp',
  row: 'm-log-n',
  name: 'Dijkstra (min-heap)',
  constraints: ['directed', 'non-negative weights'],
  complexity: String.raw`$O(m \log n)$`,
  summary: String.raw`Same algorithm as Dijkstra (array), with $Q$ stored as a min-heap keyed by $d$.`,
  pseudocode: [
    String.raw`d(s) \gets 0`,
    String.raw`\textbf{for each } v \in V \setminus \{s\}:\ d(v) \gets \infty`,
    String.raw`\textbf{for each } v \in V:\ \mathit{parent}(v) \gets \mathit{nil}`,
    String.raw`Q \gets \text{vertices reachable from } s \quad \triangleright\ \text{min-heap keyed by } d \text{; found by BFS in } O(m)`,
    String.raw`\textbf{while } Q \neq \emptyset:`,
    String.raw`    u \gets \text{extract-min}(Q)`,
    String.raw`    \textbf{for each edge } (u,v):`,
    String.raw`        \textbf{if } d(v) > d(u) + w(u,v):\quad \triangleright\ \text{relax}(u,v)`,
    String.raw`            d(v) \gets d(u) + w(u,v) \quad \triangleright\ \text{decrease-key in } Q`,
    String.raw`            \mathit{parent}(v) \gets u`
  ],
  notes: String.raw`Each of the $n$ extract-mins and up to $m$ decrease-keys costs $O(\log n)$. Only the vertices reachable from $s$ are put into $Q$ (found by BFS in $O(m)$), so $Q$ holds at most $m+1$ vertices and the total is $O(m \log n)$. The booklet writes this bound as $O(m \log n + n)$. If $Q$ is initialized with all of $V$ instead, the bound is $O((n+m) \log n)$.`
});
