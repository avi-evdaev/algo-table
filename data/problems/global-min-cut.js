// Source: Algorithms 2 lecture notes, section 1.4 (global minimum cut).
CATALOG.problems.push({
  id: 'global-min-cut',
  complexityClass: 'P',
  name: 'Global Min Cut',
  definition: String.raw`
<p><b>Global Minimum Cut</b> (undirected graph)</p>
<p><b>Input.</b> An undirected graph $G = (V, E)$ with $n = |V|$, $m = |E|$. Parallel edges are allowed. (In the weighted version every edge has a weight $w(e)$.)</p>
<p><b>Cut.</b> A partition of $V$ into two non-empty sets $(S, V \setminus S)$. A <i>cut edge</i> is an edge with one endpoint in each set. The <i>size</i> of the cut is the number of cut edges (in the weighted version, the sum of their weights).</p>
<p><b>Output.</b> A cut of minimum size.</p>
<p><b>Notes.</b></p>
<ul>
  <li>There is no source or sink, unlike the $s$-$t$ minimum cut, whose value equals the maximum $s$-$t$ flow.</li>
  <li>A graph has at most $\binom{n}{2} = O(n^2)$ minimum cuts.</li>
  <li>The algorithms with a probability in their tag are Monte Carlo: they always return a cut, but it is a minimum cut only with the stated probability.</li>
</ul>
`
});
