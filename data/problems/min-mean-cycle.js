// Source: Algorithms 2 recitation 5 ("Minimum Mean Cycle") and lecture notes section 1.5.4.
CATALOG.problems.push({
  id: 'min-mean-cycle',
  complexityClass: 'P',
  name: 'Min Mean Cycle (MMC)',
  definition: String.raw`
<p><b>Minimum Mean Cycle (MMC)</b></p>
<p><b>Input.</b> A directed graph $G = (V, E)$ with $n = |V|$, $m = |E|$, and a cost function $c : E \to \mathbb{R}$ (negative costs allowed). Paths and cycles are not necessarily simple unless stated; the length $|P|$ of a path $P$ is its number of edges, counted with repetitions.</p>
<p><b>Mean cost.</b> The mean cost of a cycle $C$ is $\mu(C) = \dfrac{c(C)}{|C|}$, where $c(C)$ is the sum of the costs of its edges.</p>
<p><b>Minimum mean.</b> $\mu^* = \min_{C \text{ a cycle in } G} \mu(C)$. A cycle $C$ with $\mu(C) = \mu^*$ is a <i>critical cycle</i>.</p>
<p><b>Output.</b> The value $\mu^*$ and a critical cycle.</p>
<p><b>Notes.</b></p>
<ul>
  <li>A non-simple cycle decomposes into simple cycles $C_1, \dots, C_t$ with $\mu(C) = \sum_i \frac{|C_i|}{|C|}\mu(C_i) \ge \min_i \mu(C_i)$, so the minimum is attained by a simple cycle (at most $n$ edges).</li>
  <li>MMC is used to speed up min-cost flow: cancelling the minimum-mean cycle in every step gives a (strongly) polynomial algorithm.</li>
  <li>Finding a cycle of minimum <i>total</i> cost is a different problem (it is NP-hard when the cycle must be simple, because a Hamiltonian cycle is the cheapest cycle through all vertices with all costs $-1$).</li>
</ul>
`
});
