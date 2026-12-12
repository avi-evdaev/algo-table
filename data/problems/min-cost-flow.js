// Source: Algorithms 2 lecture notes, section 1.5 ("flow at minimum cost") and recitation 5.
CATALOG.problems.push({
  id: 'min-cost-flow',
  complexityClass: 'P',
  name: 'Min-Cost Flow',
  definition: String.raw`
<p><b>Minimum-Cost Flow</b> (in the circulation form used in the lecture)</p>
<p><b>Input.</b> A directed graph $G = (V, E)$ with $n = |V|$, $m = |E|$, a capacity $u(e) \ge 0$ and a cost $c(e) \in \mathbb{R}$ for every edge. Costs may be negative. (Capacities and costs are integers in the analyses below.)</p>
<p><b>Circulation.</b> A function $f : E \to \mathbb{R}$ with $0 \le f(e) \le u(e)$ for every edge, and conservation at <i>every</i> vertex: the flow into $v$ equals the flow out of $v$. There is no source or sink.</p>
<p><b>Cost.</b> $c(f) = \sum_{e \in E} f(e)\, c(e)$.</p>
<p><b>Output.</b> A circulation $f$ of minimum cost.</p>
<p><b>Residual graph $G_f$.</b> For an edge $e = (a, b)$ with flow $f(e)$: a forward edge $(a, b)$ with residual capacity $u(e) - f(e)$ and cost $c(e)$, and a backward edge $(b, a)$ with residual capacity $f(e)$ and cost $-c(e)$.</p>
<p><b>Klein's theorem.</b> A circulation $f$ has minimum cost if and only if $G_f$ has no negative-cost cycle.</p>
<p><b>Relation to maximum flow.</b> A maximum $s$-$t$ flow is a minimum-cost circulation in the network with an added edge $t \to s$ of capacity $\infty$ and cost $-1$.</p>
`
});
