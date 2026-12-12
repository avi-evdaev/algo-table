// Source: Algorithms 1 booklet (p. 44-46) and formula page.
CATALOG.algorithms.push({
  id: 'floyd-warshall',
  problem: 'apsp',
  row: 'n3',
  name: 'Floyd-Warshall',
  constraints: ['directed', 'negative weights allowed', 'no negative cycles'],
  complexity: String.raw`$O(n^3)$`,
  summary: String.raw`Dynamic programming over the set of allowed intermediate vertices. Assume $V = \{1, \dots, n\}$. Let $dist^{(k)}(i,j)$ be the minimum weight of an $i \to j$ path whose intermediate vertices all lie in $\{1, \dots, k\}$. Then $dist^{(k)}(i,j) = \min\{\, dist^{(k-1)}(i,j),\ dist^{(k-1)}(i,k) + dist^{(k-1)}(k,j) \,\}$.`,
  pseudocode: [
    String.raw`\textbf{for all pairs } i, j:`,
    String.raw`    d(i,j) \gets \overline{w}(i,j) \quad \triangleright\ 0 \text{ if } i = j;\ w(i,j) \text{ if } (i,j) \in E;\ \infty \text{ otherwise}`,
    String.raw`\textbf{for } k = 1 \textbf{ to } n:`,
    String.raw`    \textbf{for all pairs } i, j:`,
    String.raw`        \textbf{if } d(i,k) + d(k,j) < d(i,j):\quad \triangleright\ \text{relax}(i,k,j)`,
    String.raw`            d(i,j) \gets d(i,k) + d(k,j)`,
    String.raw`\textbf{return } d`
  ],
  notes: String.raw`Each iteration of the outer loop costs $O(n^2)$, and there are $n$ iterations. To also recover paths: initialize $parent_i(j) \leftarrow i$ if $(i,j) \in E$, else $nil$, and on every relax(i,k,j) set $parent_i(j) \leftarrow parent_k(j)$.`
});
