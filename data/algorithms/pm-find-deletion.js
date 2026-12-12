// Source: Algorithms 2 lecture notes, remark after section 1.3.2 ("one way to find the perfect matching itself is to delete
// edges one at a time and check whether a perfect matching still exists"). The cost analysis is derived here, not in the notes.
CATALOG.algorithms.push({
  id: 'pm-find-deletion',
  course: 2,
  problem: 'perfect-matching',
  row: 'mn3-log-n',
  name: 'Finding: delete edges, test existence',
  constraints: ['finding (search)', 'general graphs', 'randomized (Las Vegas wrapper)', 'uses the Tutte existence test'],
  complexity: String.raw`$O(m\, n^3 \log n)$`,
  summary: String.raw`Use the existence test to find the matching: go over the edges, and delete an edge whenever the graph still has a perfect matching without it. The edges that remain are exactly a perfect matching.`,
  pseudocode: [
    String.raw`\textbf{if } \text{Existence}(G) = \text{NO}:\ \textbf{return } \text{there is no perfect matching}`,
    String.raw`\textbf{for each } \text{edge } e \in E:`,
    String.raw`    \textbf{if } \text{Existence}(G - e) = \text{YES}:`,
    String.raw`        G \gets G - e \quad \triangleright\ \text{a perfect matching survives without } e`,
    String.raw`\textbf{return } E(G) \quad \triangleright\ \text{if } |E(G)| = n/2 \text{ these edges are a perfect matching; otherwise repeat}`
  ],
  notes: String.raw`Existence is the randomized Tutte-matrix test, run $t = \lceil \log_2 (2m) \rceil = O(\log n)$ times per call (so each call errs with probability at most $1/(2m)$). A YES answer is always correct, so an error can only make the algorithm keep an edge that could have been deleted. When no error occurs, every remaining edge is necessary, so the remaining graph is a single perfect matching with $n/2$ edges (the notes: continue until $n/2$ edges remain). By a union bound over the $m$ calls, no error occurs with probability at least $1/2$; the output is checked ($|E(G)| = n/2$) and the algorithm is repeated if needed, so the expected number of repetitions is at most $2$. Cost: $m$ calls $\times$ $O(\log n)$ runs $\times$ $O(n^3)$ per determinant.`
});
