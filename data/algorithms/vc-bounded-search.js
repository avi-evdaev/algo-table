// Source: standard bounded search tree for Vertex Cover (parameterized complexity textbooks).
CATALOG.algorithms.push({
  id: 'vc-bounded-search',
  problem: 'vertex-cover',
  row: 'fpt-2k',
  name: 'Bounded search tree',
  constraints: ['exact', 'general graphs', 'k = size of the minimum cover'],
  complexity: String.raw`$O(2^k \cdot m)$`,
  summary: String.raw`Any cover must contain $u$ or $v$ for an edge $\{u,v\}$, so branch on the two choices. The recursion depth is at most $k$, so the tree has at most $2^k$ leaves.`,
  pseudocode: [
    String.raw`\text{VC}(G, k): \quad \triangleright\ \text{returns a vertex cover of size at most } k \text{, or "no"}`,
    String.raw`    \textbf{if } G \text{ has no edges}: \textbf{return } \emptyset`,
    String.raw`    \textbf{if } k = 0: \textbf{return } \text{"no"}`,
    String.raw`    \text{pick any edge } \{u,v\} \text{ of } G`,
    String.raw`    C \gets \text{VC}(G - u,\ k - 1) \quad \triangleright\ G - u \text{: delete } u \text{ and its incident edges}`,
    String.raw`    \textbf{if } C \neq \text{"no"}: \textbf{return } C \cup \{u\}`,
    String.raw`    C \gets \text{VC}(G - v,\ k - 1)`,
    String.raw`    \textbf{if } C \neq \text{"no"}: \textbf{return } C \cup \{v\}`,
    String.raw`    \textbf{return } \text{"no"}`,
    String.raw``,
    String.raw`\text{To get a minimum cover: call } \text{VC}(G, k) \text{ for } k = 0, 1, 2, \dots \text{ until it returns a cover.}`
  ],
  notes: String.raw`Each node of the tree costs $O(m)$. Trying $k = 0, 1, \dots, k^*$ costs $\sum_{k \le k^*} 2^k \cdot m = O(2^{k^*} m)$ in total. Faster parameterized algorithms exist, for example $O(1.2738^k + kn)$ by Chen, Kanj and Xia (2006), but they rely on a long case analysis and are not listed here.`
});
