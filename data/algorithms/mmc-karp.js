// Source: Algorithms 2 recitation 5, section 3 (Karp's theorem) and section 4 (computation), course Algorithms 2.
CATALOG.algorithms.push({
  id: 'mmc-karp',
  course: 2,
  problem: 'min-mean-cycle',
  row: 'nm',
  name: 'Karp (dynamic programming)',
  constraints: ['exact', 'deterministic', 'strongly polynomial'],
  complexity: String.raw`$O(nm)$`,
  summary: String.raw`Assume every vertex is reachable from a root $r$ (otherwise solve each strongly connected component separately). Let $f_k(v)$ be the cost of the cheapest walk with exactly $k$ edges from $r$ to $v$ ($\infty$ if there is none). Karp's theorem: $\mu^* = \min_{v \in V} \max_{0 \le k < n} \dfrac{f_n(v) - f_k(v)}{n - k}$, with the convention $\infty - \infty = \infty$. The table $f$ is computed by dynamic programming.`,
  pseudocode: [
    String.raw`f_0(r) \gets 0;\ \ f_0(v) \gets \infty \text{ for every } v \neq r`,
    String.raw`\textbf{for } k = 0, \dots, n - 1:`,
    String.raw`    \textbf{for each } v \in V:`,
    String.raw`        f_{k+1}(v) \gets \min_{(u,v) \in E} \{f_k(u) + c(u,v)\} \quad \triangleright\ \text{remember the minimizing } u`,
    String.raw`\mu^* \gets \min_{v \in V} \max_{0 \le k < n} \dfrac{f_n(v) - f_k(v)}{n - k}`,
    String.raw`v \gets \text{a vertex attaining the minimum}`,
    String.raw`P \gets \text{the } n\text{-edge walk from } r \text{ to } v \text{ of cost } f_n(v) \quad \triangleright\ \text{follow the stored predecessors}`,
    String.raw`\textbf{return } \mu^* \text{ and any cycle contained in } P \quad \triangleright\ \text{it is a critical cycle}`
  ],
  notes: String.raw`<b>Time.</b> Each of the $n$ rounds scans every edge once, so the table costs $O(nm)$. The final min-max is $O(n^2)$, which is $O(nm)$ since $G$ is strongly connected ($m \ge n$), and recovering $P$ is $O(n)$. <b>Why the formula holds.</b> Shifting every cost by $\delta$ ($c'(e) = c(e) - \delta$) changes $f_k(v)$ by exactly $-k\delta$ and the cost of every cycle $C$ by $-\delta|C|$, so $\mu'^* = \mu^* - \delta$ and the right-hand side shifts by $-\delta$ as well. So it is enough to prove the formula when $\mu^* = 0$: then $G$ has no negative cycle and has a cycle of cost $0$. Removing cycles from a walk does not raise its cost, so the cheapest walk to $v$ is a simple path, and $f(v) := \min_{0 \le k < n} f_k(v)$ is the cheapest walk of any length. (a) The denominators are positive, so $\max_k \frac{f_n(v) - f_k(v)}{n-k}$ is $\ge 0$, and it equals $0$ if and only if $f_n(v) = f(v)$. (b) Some $v$ has $f_n(v) = f(v)$: take a vertex $u$ on a zero-cost cycle $C$, a cheapest path to $u$ (fewer than $n$ edges), and walk around $C$ until $n$ edges are used; the walk ends at some $v$ and has cost $f(u)$. Its $n$-edge prefix to $v$ is cheapest for $v$, since a cheaper walk to $v$ could be extended along the rest of the walk to a cheaper walk to $u$. <b>Critical cycle.</b> In the shifted graph the walk $P$ is a cheapest walk to $v$, so a positive-cost cycle in it could be removed to make it cheaper; no cycle is negative, so every cycle in $P$ has cost $0$, i.e., it is critical (and $P$ has $n$ edges on at most $n$ vertices, so it contains a cycle).`
});

CATALOG.algorithms.push({
  id: 'mmc-binary-search',
  course: 2,
  problem: 'min-mean-cycle',
  row: 'nm-log-nM',
  name: 'Binary search + Bellman-Ford',
  constraints: ['weakly polynomial', 'integer costs, |c(e)| ≤ M'],
  complexity: String.raw`$O(nm \log(nM))$`,
  summary: String.raw`Test a guess $\delta$ for $\mu^*$: $\mu^* \ge \delta$ if and only if there is no negative cycle under the costs $c - \delta$, which Bellman-Ford checks in $O(nm)$. Binary search for $\mu^*$ in $[-M, M]$.`,
  pseudocode: [
    String.raw`lo \gets -M;\ \ hi \gets M`,
    String.raw`\textbf{while } hi - lo \ge 1/n^2:`,
    String.raw`    \delta \gets (lo + hi) / 2`,
    String.raw`    \textbf{if } G \text{ has no negative cycle under } c - \delta \quad \triangleright\ \text{Bellman-Ford, } O(nm):`,
    String.raw`        lo \gets \delta \quad \triangleright\ \mu^* \ge \delta`,
    String.raw`    \textbf{else}:`,
    String.raw`        hi \gets \delta`,
    String.raw`\mu^* \gets \text{the unique fraction } p/q \text{ with integer } p \text{ and } q \le n \text{ in } [lo, hi]`
  ],
  notes: String.raw`$\mu^*$ is the mean of a simple cycle, i.e., a fraction with an integer numerator and a denominator at most $n$, and two different such fractions differ by at least $1/n^2$. So $O(\log(nM))$ iterations isolate $\mu^*$, each costing $O(nm)$, in total $O(nm \log(nM))$. Because of the $\log M$ this is only weakly polynomial. Karp's algorithm removes the dependence on $M$.`
});
