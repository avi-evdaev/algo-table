CATALOG.problems.push({
  id: 'apsp',
  complexityClass: 'P',
  name: 'APSP',
  definition: String.raw`
<p><b>All-Pairs Shortest Paths</b></p>
<p><b>Input.</b> A directed graph $G = (V, E)$ with $n = |V|$, $m = |E|$, and a weight function $w : E \to \mathbb{R}$ (negative weights allowed).</p>
<p><b>Path weight and distance.</b> As in SSSP: $w(p) = \sum_{e \in p} w(e)$, and $dist(u,v)$ is the minimum weight of a path from $u$ to $v$, $\infty$ if there is no path, and $-\infty$ if there is a path but no shortest path.</p>
<p><b>Output.</b> $dist(u,v)$ for every ordered pair $(u,v) \in V \times V$.</p>
<p><b>Notes.</b></p>
<ul>
  <li>If $G$ has no negative cycle, then $dist(v,v) = 0$ for every $v$.</li>
  <li>An undirected graph is modeled by two opposite arcs of equal weight per edge, as in SSSP.</li>
</ul>
`
});
