// Source: Kőnig's theorem (constructive proof). https://en.wikipedia.org/wiki/K%C5%91nig%27s_theorem_(graph_theory)
CATALOG.algorithms.push({
  id: 'vc-konig',
  problem: 'vertex-cover',
  row: 'm-sqrt-n',
  name: 'König (from maximum matching)',
  constraints: ['exact', 'bipartite'],
  complexity: String.raw`$O(m \sqrt{n})$`,
  summary: String.raw`Turns a maximum matching into a minimum vertex cover of the same size, which proves $|C^*| = |M^*|$ in bipartite graphs.`,
  pseudocode: [
    String.raw`\textbf{Input: } \text{bipartite } G = (L \cup R, E)`,
    String.raw`\textbf{1. } M \gets \text{maximum matching of } G \quad \triangleright\ \text{e.g. Hopcroft-Karp}`,
    String.raw`\textbf{2. } U \gets \text{the free (unmatched) vertices of } L`,
    String.raw`\textbf{3. } Z \gets \text{all vertices reachable from } U \text{ by alternating paths:}`,
    String.raw`    \text{non-matching edges from } L \text{ to } R, \text{ matching edges from } R \text{ to } L \quad \triangleright\ \text{BFS or DFS}`,
    String.raw`\textbf{4. } C \gets (L \setminus Z) \cup (R \cap Z)`,
    String.raw`\textbf{5. } \textbf{return } C \quad \triangleright\ |C| = |M|`
  ],
  notes: String.raw`Step 1 costs $O(m\sqrt{n})$ with Hopcroft-Karp ($O(nm)$ with the flow-based algorithm). Steps 2-4 are a single graph search, $O(n+m)$.`
});
