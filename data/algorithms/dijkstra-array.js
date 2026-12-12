// Source: Algorithms 1 booklet (p. 33, p. 85) and formula page.
CATALOG.algorithms.push({
  id: 'dijkstra-array',
  problem: 'sssp',
  row: 'n2',
  name: 'Dijkstra (array)',
  constraints: ['directed', 'non-negative weights'],
  complexity: String.raw`$O(n^2)$`,
  summary: String.raw`Greedy: repeatedly extract the vertex with the smallest tentative distance $d(u)$ and relax its outgoing edges. $Q$ is stored as a plain array, so each extract-min is a linear scan.`,
  pseudocode: [
    String.raw`d(s) \gets 0`,
    String.raw`\textbf{for each } v \in V \setminus \{s\}:\ d(v) \gets \infty`,
    String.raw`\textbf{for each } v \in V:\ \mathit{parent}(v) \gets \mathit{nil}`,
    String.raw`Q \gets V`,
    String.raw`\textbf{while } Q \neq \emptyset:`,
    String.raw`    u \gets \text{vertex in } Q \text{ with minimal } d(u)`,
    String.raw`    Q \gets Q \setminus \{u\}`,
    String.raw`    \textbf{for each edge } (u,v):`,
    String.raw`        \textbf{if } d(v) > d(u) + w(u,v):\quad \triangleright\ \text{relax}(u,v)`,
    String.raw`            d(v) \gets d(u) + w(u,v)`,
    String.raw`            \mathit{parent}(v) \gets u`
  ],
  notes: String.raw`Requires $w \ge 0$: the proof uses that $d(u)$ never changes after $u$ leaves $Q$ and that extraction order is non-decreasing in $d$. Extract-min costs $O(n)$ and is done $n$ times; relaxations cost $O(m)$ in total.`
});
