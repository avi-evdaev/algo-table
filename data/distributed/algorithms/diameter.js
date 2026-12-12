// Sources: recitations 1-3 (2-approximation, section 2.2; 3/2-approximation, section 3) and lecture slides "LowerBounds".

CATALOG.algorithms.push({
  id: 'd-diameter-2approx',
  view: 'distributed',
  problem: 'd-diameter',
  row: 'd-congest',
  name: '2-approximation via BFS',
  constraints: ['2-approximation', 'deterministic'],
  complexity: String.raw`$O(D)$ rounds`,
  summary: String.raw`Build a BFS tree from an arbitrary vertex and output twice its depth. Then $D \le \widehat{D} \le 2D$.`,
  pseudocode: [
    String.raw`\textbf{1. } \text{compute a BFS tree } T \text{ from an arbitrary vertex } s`,
    String.raw`\textbf{2. } h \gets \text{the depth of } T \quad \triangleright\ \text{convergecast of the maximum distance, } O(D)`,
    String.raw`\textbf{3. } \widehat{D} \gets 2h`
  ],
  notes: String.raw`$h \le D$, so $\widehat{D} = 2h \le 2D$. For the other direction, let $d(a,b) = D$. Then $h \ge \frac{d_T(a,s) + d_T(s,b)}{2} \ge \frac{d_G(a,s) + d_G(s,b)}{2} \ge \frac{d_G(a,b)}{2} = D/2$.`
});

CATALOG.algorithms.push({
  id: 'd-diameter-exact-apsp',
  view: 'distributed',
  problem: 'd-diameter',
  row: 'd-congest',
  name: 'Exact, via APSP',
  constraints: ['exact', 'deterministic'],
  complexity: String.raw`$O(n)$ rounds`,
  summary: String.raw`Run the $O(n)$-round APSP algorithm. Then every node knows its distance to all others, and a convergecast of the maximum over a BFS tree gives $D$.`,
  pseudocode: [
    String.raw`\textbf{1. } \text{run pipelined-BFS APSP} \quad \triangleright\ O(n) \text{ rounds}`,
    String.raw`\textbf{2. } \mathit{ecc}(v) \gets \max_u d(v, u)`,
    String.raw`\textbf{3. } \text{convergecast the maximum of } \mathit{ecc}(\cdot) \text{ to the root of a BFS tree} \quad \triangleright\ O(D) \text{ rounds}`,
    String.raw`\textbf{return } D = \max_v \mathit{ecc}(v) \text{ at the root}`
  ],
  notes: String.raw`The lecture states that the exact diameter can be computed in $O(n)$ rounds, even APSP; steps 2 and 3 here are the standard way to finish from APSP.`
});

CATALOG.algorithms.push({
  id: 'd-diameter-32approx',
  view: 'distributed',
  problem: 'd-diameter',
  row: 'd-congest',
  name: 'Roditty-Vassilevska Williams style 3/2-approximation',
  constraints: ['randomized', '3/2-approximation (+2)'],
  complexity: String.raw`$O(D + \sqrt{n}\log^2 n)$ rounds`,
  summary: String.raw`Run BFS from a random sample $R_1$ of about $\sqrt{n \log n}$ vertices and from the $k$ vertices closest to the vertex $w$ that is farthest from $R_1$. The deepest BFS tree among them is deep enough: $D \le \widehat{D} \le \tfrac{3}{2}D + 2$ with probability at least $1 - 1/n^3$.`,
  pseudocode: [
    String.raw`k \gets 10\sqrt{n \log n}`,
    String.raw`\textbf{1. } R_1 \gets \text{random sample: every vertex joins independently with probability } p = 10\log n / k`,
    String.raw`\textbf{2. } w \gets \text{a vertex maximizing } d(w, R_1) \quad \triangleright\ d(v, R) = \min_{u \in R} d(v, u)`,
    String.raw`\textbf{3. } R_2 \gets N_k(w) \quad \triangleright\ \text{the } k \text{ closest vertices to } w \text{ (ties by ID)}`,
    String.raw`\textbf{4. } h_{\max} \gets \mathit{Depth}(R_1 \cup R_2) \quad \triangleright\ \text{BFS from every vertex of } R_1 \cup R_2`,
    String.raw`\textbf{5. } \widehat{D} \gets \tfrac{3}{2} h_{\max}`
  ],
  notes: String.raw`Key lemma: with high probability $R_1 \cup R_2$ contains a vertex $r$ with $\mathit{Depth}(r) \ge 2z$ when $D = 3z$. The sample hits $N_k(v)$ for every $v$ (a hitting set) by a union bound. Running BFS from $k$ vertices costs $O((D + k)\log n)$ rounds. The recitation's step 1 writes the sampling probability as $k\log n/n$; the proof of Claim 9 needs $p = 10\log n / k$, which is what is written here. The lecture states a $3/2$-approximation in $O(\sqrt{n/\log n} + D)$ rounds; this recitation presents a slightly weaker variant.`
});

CATALOG.algorithms.push({
  id: 'd-diameter-lb-exact',
  view: 'distributed',
  problem: 'd-diameter',
  row: 'd-congest',
  name: 'Lower bound, exact diameter',
  constraints: ['lower bound', 'exact'],
  complexity: String.raw`$\Omega(n / \log n)$ rounds`,
  summary: String.raw`Any algorithm that computes the exact diameter needs $\Omega(n/\log n)$ rounds, even when $D$ is small. Proof by reduction from 2-party set disjointness with $k = \Theta(n^2)$ input bits: build a graph from two cliques on each side such that $D = 2$ if the inputs are disjoint and $D = 3$ otherwise. At most $O(n \log n)$ bits cross the cut per round, so $\Omega(n^2 / (n \log n)) = \Omega(n/\log n)$ rounds are needed.`
});

CATALOG.algorithms.push({
  id: 'd-diameter-lb-approx',
  view: 'distributed',
  problem: 'd-diameter',
  row: 'd-congest',
  name: 'Lower bound, (3/2 - ε)-approximation',
  constraints: ['lower bound', '(3/2 - ε)-approximation'],
  complexity: String.raw`$\Omega(n / \log^3 n)$ rounds`,
  summary: String.raw`Any algorithm that computes a $(3/2 - \varepsilon)$-approximation of the diameter needs $\Omega(n/\log^3 n)$ rounds, so there is a threshold at $3/2$: a $3/2$-approximation is possible in $\tilde{O}(\sqrt{n} + D)$ rounds.`,
  notes: String.raw`The lecture proves the weaker bound $\Omega(\sqrt{n}/\log n)$ for the base construction (Frischknecht, Holzer, Wattenhofer): reduction from set disjointness with $k = \Theta(n)$, with $O(\sqrt{n}\log n)$ bits crossing the cut per round. The $\Omega(n/\log^3 n)$ figure is the one stated in the lecture's summary slide.`
});
