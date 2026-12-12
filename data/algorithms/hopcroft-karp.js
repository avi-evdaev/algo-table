// Source: Hopcroft & Karp, "An n^{5/2} algorithm for maximum matchings in bipartite graphs", SIAM J. Comput. 1973.
// https://en.wikipedia.org/wiki/Hopcroft%E2%80%93Karp_algorithm
CATALOG.algorithms.push({
  id: 'hopcroft-karp',
  problem: 'matching',
  row: 'm-sqrt-n',
  name: 'Hopcroft-Karp',
  constraints: ['bipartite'],
  complexity: String.raw`$O(m \sqrt{n})$`,
  summary: String.raw`Augments along many shortest augmenting paths per phase instead of one. An augmenting path alternates between non-matching and matching edges, and starts and ends at free vertices.`,
  pseudocode: [
    String.raw`\textbf{Input: } \text{bipartite } G = (L \cup R, E)`,
    String.raw`M \gets \emptyset`,
    String.raw`\textbf{repeat:}`,
    String.raw`    \textbf{1. } \text{BFS from all free vertices of } L, \text{ using non-matching edges } L \to R \text{ and matching edges } R \to L,`,
    String.raw`        \text{building layers until a layer contains a free vertex of } R.`,
    String.raw`        \textbf{if } \text{no such layer exists: } \textbf{return } M`,
    String.raw`    \textbf{2. } \text{DFS in the layered graph: find a maximal set } \mathcal{P} = \{P_1, \dots, P_t\}`,
    String.raw`        \text{of vertex-disjoint shortest augmenting paths}`,
    String.raw`    \textbf{3. } M \gets M \oplus P_1 \oplus \cdots \oplus P_t \quad \triangleright\ \text{flip matched/unmatched edges on each path}`
  ],
  notes: String.raw`There are $O(\sqrt{n})$ phases, and each phase (one BFS and one DFS) costs $O(m)$. The bound $O((m+n)\sqrt{n})$ in the original paper equals $O(m\sqrt{n})$ when there are no isolated vertices.`
});
