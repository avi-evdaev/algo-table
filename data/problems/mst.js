CATALOG.problems.push({
  id: 'mst',
  complexityClass: 'P',
  name: 'MST',
  definition: String.raw`
<p><b>Minimum Spanning Tree</b></p>
<p><b>Input.</b> A connected, undirected, simple graph $G = (V, E)$ with $n = |V|$, $m = |E|$, and a weight function $w : E \to \mathbb{R}$.</p>
<p><b>Spanning tree.</b> A subgraph $T = (V, E')$ with $E' \subseteq E$ that is connected and acyclic (so $|E'| = n - 1$). Its weight is $w(T) = \sum_{e \in E'} w(e)$.</p>
<p><b>Output.</b> A spanning tree $T$ of minimum weight: $w(T) \le w(T')$ for every spanning tree $T'$ of $G$.</p>
<p><b>Notes.</b></p>
<ul>
  <li>Weights may be negative: the algorithms below only compare weights.</li>
  <li>If all weights are distinct, the MST is unique. Otherwise there may be several, and any one is a valid output.</li>
  <li>If $G$ is not connected, the same algorithms compute a minimum spanning <i>forest</i> (an MST of each component).</li>
  <li>Because $G$ is connected, $m \ge n - 1$, so bounds like $O(m \log n + n)$ simplify to $O(m \log n)$.</li>
</ul>
`
});
