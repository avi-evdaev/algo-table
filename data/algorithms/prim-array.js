// Source: Algorithms 1 booklet (pp. 21-23) and formula page.
CATALOG.algorithms.push({
  id: 'prim-array',
  problem: 'mst',
  row: 'n2',
  name: 'Prim (array)',
  constraints: ['undirected', 'connected', 'any real weights'],
  complexity: String.raw`$O(n^2)$`,
  summary: String.raw`Grows a single tree from a root $r$. Each step adds the lightest edge leaving the current tree (the blue rule applied to the cut $(U, V \setminus U)$). $key[v]$ is the weight of the lightest edge connecting $v$ to the tree.`,
  pseudocode: [
    String.raw`\textbf{for each } v \in V:\ \ \mathit{key}[v] \gets \infty;\ \ p[v] \gets \mathit{nil}`,
    String.raw`\mathit{key}[r] \gets 0`,
    String.raw`Q \gets V \quad \triangleright\ \text{vertices not yet in the tree, stored in an array}`,
    String.raw`\textbf{while } Q \neq \emptyset:`,
    String.raw`    u \gets \text{vertex in } Q \text{ with minimal } \mathit{key}[u] \quad \triangleright\ \text{linear scan}`,
    String.raw`    Q \gets Q \setminus \{u\}`,
    String.raw`    \textbf{for each } \text{neighbor } v \text{ of } u \text{ with } v \in Q:`,
    String.raw`        \textbf{if } w(u,v) < \mathit{key}[v]:`,
    String.raw`            p[v] \gets u;\ \ \mathit{key}[v] \gets w(u,v)`,
    String.raw`\textbf{return } T = \{(p[u], u) : u \neq r\}`
  ],
  notes: String.raw`Extract-min costs $O(n)$ and happens $n$ times; the key updates cost $O(m)$ in total. Overall $O(n^2 + m) = O(n^2)$.`
});
