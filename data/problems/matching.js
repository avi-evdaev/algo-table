CATALOG.problems.push({
  id: 'matching',
  complexityClass: 'P', // P | NP-complete | NP-hard | NP-intermediate (decision version); drives the diagram
  name: 'Matching',
  definition: String.raw`
<p><b>Maximum Cardinality Matching</b></p>
<p><b>Input.</b> An undirected graph $G = (V, E)$ with $n = |V|$, $m = |E|$.</p>
<p><b>Matching.</b> A set $M \subseteq E$ such that every vertex $v \in V$ is incident to at most one edge of $M$. A vertex incident to an edge of $M$ is <i>matched</i>, otherwise <i>free</i>.</p>
<p><b>Output.</b> A matching $M$ of maximum size: $|M'| \le |M|$ for every matching $M'$ of $G$.</p>
<p><b>Terminology.</b></p>
<ul>
  <li><i>Maximal</i> matching: no edge can be added to it. A maximum matching is maximal, but not the other way around.</li>
  <li><i>Perfect</i> matching: every vertex is matched (so $|M| = n/2$).</li>
  <li><i>Bipartite</i> graph: $V = L \cup R$, $L \cap R = \emptyset$, and every edge has one endpoint in $L$ and one in $R$. This is a special case of the input; algorithms that need it say so in their tags.</li>
</ul>
<p>The weighted version (maximum total edge weight) is a different problem and is not covered by this column.</p>
`
});
