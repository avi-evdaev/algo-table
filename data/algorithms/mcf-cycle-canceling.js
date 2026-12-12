// Source: Algorithms 2 lecture notes, sections 1.5.2-1.5.6 (min-cost flow), recitation 5; course Algorithms 2.

CATALOG.algorithms.push({
  id: 'mcf-cycle-canceling',
  course: 2,
  problem: 'min-cost-flow',
  row: 'pseudo-poly',
  name: 'Generic cycle canceling (Klein)',
  constraints: ['integer capacities and costs', 'negative costs allowed', 'pseudo-polynomial'],
  complexity: String.raw`pseudo-polynomial: at most $\sum_e u(e)\,|c(e)|$ iterations`,
  summary: String.raw`Start from the zero circulation and keep cancelling negative-cost cycles of the residual graph. By Klein's theorem the circulation is optimal exactly when no negative cycle is left.`,
  pseudocode: [
    String.raw`f \gets 0`,
    String.raw`\textbf{while } f \text{ is not of minimum cost:} \quad \triangleright\ \text{equivalently, } G_f \text{ has a negative-cost cycle}`,
    String.raw`    C \gets \text{a negative-cost cycle in } G_f`,
    String.raw`    \text{augment } f \text{ along } C \text{ by the minimum residual capacity on } C`,
    String.raw`\textbf{return } f`
  ],
  notes: String.raw`<b>Klein's theorem.</b> $f$ has minimum cost iff $G_f$ has no negative cycle. If $G_f$ has one, augmenting along it lowers the cost. Conversely, if $f$ is not minimum and $f^*$ is a cheaper circulation, then $f' = f^* - f$ is a circulation in $G_f$ with $c(f') < 0$; a circulation is a sum of flows on cycles, and by linearity at least one of the cycles has negative cost. <b>Number of iterations.</b> Each iteration lowers the cost by at least $1$ when capacities and costs are integers, and the cost always lies between $-\sum_e u(e)|c(e)|$ and $0$, so there are at most $\sum_e u(e)\,|c(e)|$ iterations: pseudo-polynomial, since the bound depends on the numbers and not on their number of digits. (The lecture notes only state that the algorithm is pseudo-polynomial; this explicit bound is derived here.) <b>Equivalent condition (reduced costs).</b> $f$ has minimum cost iff there are vertex prices $p$ such that $c_p(a \to b) = c(a \to b) + p(a) - p(b) \ge 0$ for every edge of $G_f$.`
});

CATALOG.algorithms.push({
  id: 'mcf-min-mean-cycle',
  course: 2,
  problem: 'min-cost-flow',
  row: 'mcf-strong',
  name: 'Minimum-mean cycle canceling (Goldberg-Tarjan)',
  constraints: ['strongly polynomial', 'negative costs allowed'],
  complexity: String.raw`$O(m^2 n \log n)$ iterations, each $O(nm)$: total $O(n^2 m^3 \log n)$`,
  summary: String.raw`The same scheme, but each step cancels a <i>minimum-mean</i> cycle of $G_f$ instead of an arbitrary negative cycle. A minimum-mean cycle is found by Karp's algorithm in $O(nm)$.`,
  pseudocode: [
    String.raw`f \gets 0`,
    String.raw`\textbf{while } G_f \text{ has a negative-cost cycle:}`,
    String.raw`    C \gets \text{a minimum-mean cycle in } G_f \quad \triangleright\ \mu(C) = c(C)/|C|\text{; Karp's algorithm, } O(nm)`,
    String.raw`    \text{augment } f \text{ along } C \text{ by the minimum residual capacity on } C`,
    String.raw`\textbf{return } f`
  ],
  notes: String.raw`<b>Optimality parameter.</b> A circulation $f$ is $\varepsilon$-optimal if there are prices $p$ with $c_p(e) = c(e) + p(a) - p(b) \ge -\varepsilon$ for every edge $e = (a,b)$ of $G_f$. Let $\varepsilon(f)$ be the smallest such $\varepsilon$, and $\mu(f)$ the mean cost of the minimum-mean cycle of $G_f$; then $\mu(f) = -\varepsilon(f)$. Cancelling a minimum-mean cycle never increases $\varepsilon$. <b>Weakly polynomial bound.</b> After $m$ iterations $\varepsilon$ shrinks by a factor of at least $(1 - 1/n)$ (a cycle whose edges all have negative reduced cost disappears; every iteration removes at least one such edge). Initially $\varepsilon \le C = \max_e |c(e)|$, and with integer costs $\varepsilon < 1/n$ already implies optimality, so $O(mn \log(nC))$ iterations suffice. <b>Strongly polynomial bound.</b> An edge is <i>$\varepsilon$-fixed</i> if the flow on it never changes again. After $K = mn(\lceil \log n \rceil + 1)$ iterations $\varepsilon$ drops by a factor of $2n$, and then at least one more edge becomes fixed (an edge whose reduced cost has absolute value at least $2n\varepsilon$ cannot change its flow). Since at most $m$ edges can become fixed, there are $O(Km) = O(m^2 n \log n)$ iterations, independent of the costs and capacities. With Karp's algorithm (recitation 5), $O(nm)$ per iteration, the total is $O(n^2 m^3 \log n)$. (The per-iteration cost is not stated in the lecture notes.)`
});
