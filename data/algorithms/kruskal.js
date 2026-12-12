// Source: Algorithms 1 booklet (pp. 24-25) and formula page.
CATALOG.algorithms.push({
  id: 'kruskal',
  problem: 'mst',
  row: 'm-log-n',
  name: 'Kruskal (union-find)',
  constraints: ['undirected', 'any real weights'],
  complexity: String.raw`$O(m \log n)$`,
  summary: String.raw`Scans edges by increasing weight and keeps an edge iff it joins two different components of the forest built so far (it is then the lightest edge crossing some cut). Components are kept in a union-find structure.`,
  pseudocode: [
    String.raw`\text{sort } E \text{ by weight, non-decreasing}`,
    String.raw`T \gets \emptyset`,
    String.raw`\textbf{for each } v \in V:\ \text{make-set}(v) \quad \triangleright\ \text{each vertex is its own component}`,
    String.raw`\textbf{for each edge } e = (u,v) \text{ in sorted order}:`,
    String.raw`    \textbf{if } \text{find-set}(u) \neq \text{find-set}(v):`,
    String.raw`        T \gets T \cup \{e\} \quad \triangleright\ \text{color } e \text{ blue}`,
    String.raw`        \text{union}(u, v)`,
    String.raw`\textbf{return } T \quad \triangleright\ \text{edges skipped are colored red}`
  ],
  notes: String.raw`Sorting costs $O(m \log m) = O(m \log n)$. With the list representation from the booklet (each vertex stores its set name, and the smaller set is relabeled on a union), all $n-1$ unions cost $O(n \log n)$ in total and every find-set costs $O(1)$. The input need not be connected: the output is then a minimum spanning forest.`
});
