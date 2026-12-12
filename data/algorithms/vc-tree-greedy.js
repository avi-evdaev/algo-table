// Source: standard leaf-greedy argument, e.g. S. Skiena, Algorithm Design lecture notes (vertex cover on trees).
CATALOG.algorithms.push({
  id: 'vc-tree-greedy',
  problem: 'vertex-cover',
  row: 'n-plus-m',
  name: 'Leaf greedy',
  constraints: ['exact', 'trees / forests'],
  complexity: String.raw`$O(n)$`,
  summary: String.raw`For a leaf $\ell$ with neighbor $p$, some optimal cover contains $p$ (it covers $\{\ell,p\}$ and possibly more edges, while $\ell$ covers only that one). Take $p$, delete it, repeat.`,
  pseudocode: [
    String.raw`C \gets \emptyset`,
    String.raw`\textbf{while } \text{the forest has an edge}:`,
    String.raw`    \ell \gets \text{a leaf (degree 1)},\ \ p \gets \text{its unique neighbor}`,
    String.raw`    C \gets C \cup \{p\}`,
    String.raw`    \text{delete } p \text{ and all its incident edges}`,
    String.raw`\textbf{return } C`
  ],
  notes: String.raw`A forest with an edge always has a leaf. With degree counters and a list of current leaves, each vertex and edge is handled $O(1)$ times, so the total time is $O(n+m) = O(n)$ since $m < n$. The row is $O(n+m)$ for this reason.`
});
