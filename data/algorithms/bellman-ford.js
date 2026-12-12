// Source: Algorithms 1 booklet (p. 31-32, p. 84) and formula page.
CATALOG.algorithms.push({
  id: 'bellman-ford',
  problem: 'sssp',
  row: 'nm',
  name: 'Bellman-Ford',
  constraints: ['directed', 'negative weights allowed', 'no negative cycles'],
  complexity: String.raw`$O(nm)$`,
  summary: String.raw`Relaxes every edge, and repeats this $n-1$ times. After iteration $k$, every vertex whose shortest path from $s$ has at most $k$ edges has $d(v) = dist(s,v)$.`,
  pseudocode: [
    String.raw`\textbf{for each } v \in V \setminus \{s\}:`,
    String.raw`    d(v) \gets \infty;\ \ \mathit{parent}(v) \gets \mathit{nil}`,
    String.raw`d(s) \gets 0`,
    String.raw`\textbf{for } i = 1 \textbf{ to } n - 1:`,
    String.raw`    \textbf{for each edge } (u,v) \in E:`,
    String.raw`        \textbf{if } d(v) > d(u) + w(u,v):\quad \triangleright\ \text{relax}(u,v)`,
    String.raw`            d(v) \gets d(u) + w(u,v)`,
    String.raw`            \mathit{parent}(v) \gets u`
  ],
  notes: String.raw`Correctness (booklet Lemmas 6.2, 6.3): with no negative cycle reachable from $s$, every reachable $v$ has a shortest path with at most $n-1$ edges. Initialization costs $O(n)$, the loops cost $O(nm)$.`
});
