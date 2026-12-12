// Source: Algorithms 1 booklet (p. 24, remark on Fibonacci heaps) and formula page.
CATALOG.algorithms.push({
  id: 'prim-fibonacci',
  problem: 'mst',
  row: 'm-plus-n-log-n',
  name: 'Prim (Fibonacci heap)',
  constraints: ['undirected', 'connected', 'any real weights'],
  complexity: String.raw`$O(m + n \log n)$`,
  summary: String.raw`Same algorithm as Prim (binary heap), with $Q$ stored as a Fibonacci heap: decrease-key takes $O(1)$ amortized time instead of $O(\log n)$.`,
  pseudocode: [
    String.raw`\text{Same as Prim (binary heap), with } Q \text{ a Fibonacci heap:}`,
    String.raw`    \text{extract-min: } O(\log n) \text{ amortized}`,
    String.raw`    \text{decrease-key: } O(1) \text{ amortized}`
  ],
  notes: String.raw`$n$ extract-mins cost $O(n \log n)$ and at most $m$ decrease-keys cost $O(m)$, amortized. A Fibonacci heap is a separate data structure and is not described here.`
});
