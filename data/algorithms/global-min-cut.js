// Source: Algorithms 2 lecture notes, section 1.4 (global minimum cut): the max-flow reduction, random contraction, and the improved recursive algorithm. Course Algorithms 2.
CATALOG.algorithms.push({
  id: 'gmc-flow',
  course: 2,
  problem: 'global-min-cut',
  row: 'n4',
  name: 'Via maximum flow (fix s, try every t)',
  constraints: ['deterministic', 'exact'],
  complexity: String.raw`$n - 1$ maximum-flow computations: $O(n^4)$ with an $O(n^3)$ flow algorithm`,
  summary: String.raw`The value of a minimum $s$-$t$ cut equals the maximum $s$-$t$ flow. In a global minimum cut $(S, V \setminus S)$, any fixed vertex $s$ lies on one side, and some vertex $t$ lies on the other, so it is enough to fix $s$ and compute the minimum $s$-$t$ cut for each of the other $n-1$ vertices $t$.`,
  pseudocode: [
    String.raw`\text{replace every undirected edge by two opposite directed edges of capacity } 1`,
    String.raw`\text{fix an arbitrary vertex } s`,
    String.raw`\textbf{for each } t \in V \setminus \{s\}:`,
    String.raw`    \text{compute a maximum } s\text{-}t \text{ flow and the corresponding minimum } s\text{-}t \text{ cut } C_t`,
    String.raw`\textbf{return } \text{the smallest of the cuts } C_t`
  ],
  notes: String.raw`Trying all $\binom{n}{2}$ pairs $(s,t)$ would be $O(n^2)$ flow computations; fixing $s$ reduces it to $n - 1$. With the $O(n^3)$ highest-label push-relabel algorithm of the Maximum Flow column the total is $O(n^4)$. The weighted version uses the edge weights as capacities.`
});

// The contraction algorithm, its repetition, and the improved recursive version share the same operation.
CATALOG.algorithms.push({
  id: 'gmc-karger',
  course: 2,
  problem: 'global-min-cut',
  row: 'n2',
  name: 'Random contraction (one run)',
  constraints: ['randomized (Monte Carlo)', 'success ≥ 2/(n(n-1)) = Ω(1/n²)'],
  complexity: String.raw`$O(n^2)$, success probability $\ge \dfrac{2}{n(n-1)}$`,
  summary: String.raw`Repeatedly pick a uniformly random edge and <i>contract</i> it (identify its two endpoints into one vertex; parallel edges are kept, self-loops are removed), until only two vertices remain. The edges between the two remaining vertices form a cut. Contracting an edge that is not in a minimum cut $C$ does not destroy $C$, and the chance of hitting $C$ is small.`,
  pseudocode: [
    String.raw`\textbf{while } G \text{ has more than two vertices:}`,
    String.raw`    \text{choose an edge } e \in E \text{ uniformly at random} \quad \triangleright\ \text{weighted version: with probability proportional to } w(e)`,
    String.raw`    G \gets G / e \quad \triangleright\ \text{contract } e`,
    String.raw`\textbf{return } \text{the cut between the two remaining vertices}`
  ],
  notes: String.raw`<b>Contraction lemma.</b> If $C$ is a global minimum cut and $e \notin C$, then $C$ is a minimum cut of $G/e$ too (a cut of $G/e$ is a cut of $G$ of the same size, and a smaller one would be a smaller cut of $G$). <b>Success probability.</b> Let $C$ be a minimum cut. Every vertex has degree at least $|C|$ (otherwise the edges of that vertex would be a smaller cut), so $|E| \ge \frac{1}{2} n |C|$, and the probability that the chosen edge is in $C$ is at most $\frac{|C|}{|E|} \le \frac{2}{n}$. With $n, n-1, \dots, 3$ vertices left, $\Pr[\text{success}] \ge \left(1 - \frac{2}{n}\right)\left(1 - \frac{2}{n-1}\right) \cdots \left(1 - \frac{2}{3}\right) = \frac{n-2}{n}\cdot\frac{n-3}{n-1} \cdots \frac{1}{3} = \frac{2}{n(n-1)} = \Omega(1/n^2)$. <b>Time.</b> There are $n - 2$ contractions. Each needs $O(n)$: picking an edge uniformly is done by choosing a vertex $v$ with probability $d(v)/2|E|$ and then one of its edges uniformly, and a contraction updates the adjacency representation in $O(n)$. So one run costs $O(n^2)$. <b>Number of minimum cuts.</b> The algorithm returns any fixed minimum cut with probability at least $\binom{n}{2}^{-1}$ and the events for different minimum cuts are disjoint, so a graph has at most $\binom{n}{2} = O(n^2)$ minimum cuts.`
});

CATALOG.algorithms.push({
  id: 'gmc-karger-repeated',
  course: 2,
  problem: 'global-min-cut',
  row: 'n4-log-n',
  name: 'Random contraction, repeated n² log n times',
  constraints: ['randomized (Monte Carlo)', 'failure ≤ 1/n'],
  complexity: String.raw`$O(n^4 \log n)$, failure probability $\le 1/n$`,
  summary: String.raw`Run the contraction algorithm $n^2 \log n$ times independently and return the smallest cut found. The probability that none of the runs finds a minimum cut is small.`,
  pseudocode: [
    String.raw`\textbf{for } i = 1, \dots, n^2 \log n:`,
    String.raw`    C_i \gets \text{the cut returned by one run of random contraction}`,
    String.raw`\textbf{return } \text{the smallest of the cuts } C_i`
  ],
  notes: String.raw`<b>Probability.</b> Each run fails with probability at most $1 - \frac{2}{n(n-1)} \le 1 - \frac{1}{n^2}$, independently, so all $n^2 \log n$ runs fail with probability at most $\left(1 - \frac{1}{n^2}\right)^{n^2 \log n} \approx e^{-\log n} = \frac{1}{n}$. The algorithm never returns a cut smaller than the minimum, so a failure means only that the returned cut may be larger than the minimum. <b>Time.</b> $n^2 \log n$ runs of $O(n^2)$ each.`
});

CATALOG.algorithms.push({
  id: 'gmc-karger-stein',
  course: 2,
  problem: 'global-min-cut',
  row: 'n2-log-n',
  name: 'Improved recursive contraction (one run)',
  constraints: ['randomized (Monte Carlo)', 'success = Ω(1/log n)'],
  complexity: String.raw`$O(n^2 \log n)$, success probability $\Omega(1/\log n)$`,
  summary: String.raw`Early contractions are very unlikely to hit the minimum cut; later ones are risky. So contract only down to $t = \lceil n/\sqrt{2} + 1 \rceil$ vertices, where the survival probability is still above $1/2$, and then branch: do it twice independently and recurse on both results.`,
  pseudocode: [
    String.raw`\textbf{Improved}(G): \quad \triangleright\ G \text{ has } n \text{ vertices}`,
    String.raw`    \textbf{if } n \text{ is a small constant}:\ \textbf{return } \text{the minimum cut by exhaustive search}`,
    String.raw`    t \gets \lceil n / \sqrt{2} + 1 \rceil`,
    String.raw`    G_1 \gets G \text{ after random edge contractions down to } t \text{ vertices}`,
    String.raw`    G_2 \gets G \text{ after an independent run of random contractions down to } t \text{ vertices}`,
    String.raw`    C_1 \gets \textbf{Improved}(G_1);\ \ C_2 \gets \textbf{Improved}(G_2)`,
    String.raw`    \textbf{return } \text{the smaller of } C_1, C_2`
  ],
  notes: String.raw`<b>Survival.</b> By the same product as before, a minimum cut survives the contraction from $n$ to $t$ vertices with probability at least $\frac{t(t-1)}{n(n-1)} \ge \frac{1}{2}$. <b>Time.</b> A sequence of contractions from $n$ to $n/\sqrt{2}$ vertices does $O(n)$ contractions of $O(n)$ each, so $O(n^2)$. The recursion depth is $2\log n$ and $T(n) = 2\,T\!\left(\frac{n}{\sqrt{2}}\right) + O(n^2) = O(n^2 \log n)$. <b>Success probability.</b> Let $P(t)$ be the success probability on a graph with $t$ vertices. A branch survives the contraction with probability $\ge 1/2$ and then succeeds with probability $P(t/\sqrt{2})$, so one branch succeeds with probability at least $P(t/\sqrt{2})/2$, and $P(t) \ge 1 - \left(1 - \tfrac{1}{2}P(t/\sqrt{2})\right)^2 = P(t/\sqrt{2}) - \tfrac{1}{4}P(t/\sqrt{2})^2$. Writing $P_k$ for $P$ at depth $k$ from the bottom, $P_k \ge P_{k-1} - P_{k-1}^2/4$, and by induction $P_k \ge \frac{1}{k}$, hence $P(n) \ge \Omega(1/\log n)$ (the depth is $2\log n$).`
});

CATALOG.algorithms.push({
  id: 'gmc-karger-stein-repeated',
  course: 2,
  problem: 'global-min-cut',
  row: 'n2-log3-n',
  name: 'Improved recursive contraction, repeated log² n times',
  constraints: ['randomized (Monte Carlo)', 'failure ≈ 1/n'],
  complexity: String.raw`$O(n^2 \log^3 n)$, failure probability about $1/n$`,
  summary: String.raw`Run the improved algorithm $\log^2 n$ times independently and return the smallest cut found.`,
  pseudocode: [
    String.raw`\textbf{for } i = 1, \dots, \log^2 n:`,
    String.raw`    C_i \gets \textbf{Improved}(G)`,
    String.raw`\textbf{return } \text{the smallest of the cuts } C_i`
  ],
  notes: String.raw`<b>Probability.</b> Each run fails with probability at most $1 - \Omega(1/\log n)$, so all $\log^2 n$ runs fail with probability about $\left(1 - \frac{1}{\log n}\right)^{\log^2 n} \approx e^{-\log n} = \frac{1}{n}$ (the constant hidden in $\Omega$ makes this $n^{-c}$ for a constant $c > 0$). <b>Time.</b> $\log^2 n$ runs of $O(n^2 \log n)$. The lecture notes also mention that an $O(m \log^3 n)$ algorithm of this kind is known today.`
});
