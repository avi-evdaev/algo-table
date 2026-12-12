CATALOG.problems.push({
  id: 'vertex-cover',
  complexityClass: 'NP-complete',
  name: 'Vertex Cover',
  definition: String.raw`
<p><b>Minimum Vertex Cover</b></p>
<p><b>Input.</b> An undirected graph $G = (V, E)$ with $n = |V|$, $m = |E|$.</p>
<p><b>Vertex cover.</b> A set $C \subseteq V$ such that for every edge $\{u, v\} \in E$: $u \in C$ or $v \in C$.</p>
<p><b>Output.</b> A vertex cover $C$ of minimum size $|C|$.</p>
<p><b>Notes.</b></p>
<ul>
  <li>The decision version ("is there a vertex cover of size at most $k$?") is NP-complete (Karp, 1972). So there is no polynomial-time algorithm for general graphs unless P = NP. Cells for general graphs are therefore exponential-time exact algorithms or approximations; the tags say which.</li>
  <li>For any matching $M$ and any vertex cover $C$: $|M| \le |C|$, since each edge of $M$ needs its own vertex in $C$. For bipartite graphs, equality holds for maximum $M$ and minimum $C$ (König's theorem).</li>
  <li>$C$ is a vertex cover if and only if $V \setminus C$ is an independent set.</li>
  <li>The weighted version (minimum total vertex weight) is a different problem and is not covered by this column.</li>
</ul>
`
});
