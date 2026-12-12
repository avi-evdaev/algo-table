// Source: Algorithms 2 lecture notes, section 1.3.1 (perfect matching in a bipartite graph) and recitation 3 (IsZero).
CATALOG.algorithms.push({
  id: 'pm-bipartite-matrix',
  course: 2,
  problem: 'perfect-matching',
  row: 'n3',
  name: 'Existence: Edmonds matrix + random evaluation',
  constraints: ['existence (YES/NO)', 'bipartite', 'randomized (Monte Carlo)', 'error ≤ 1/2, one-sided', 'error ≤ 2^-t after t runs'],
  complexity: String.raw`$O(n^3)$ per run (decision)`,
  summary: String.raw`For $G = (U \cup V, E)$ with $|U| = |V| = n$, a perfect matching exists if and only if the determinant of the matrix of variables $A$ with $a_{ij} = x_{ij}$ for an edge $\{u_i, v_j\} \in E$ (and $0$ otherwise) is not the zero polynomial. Test this by evaluating the determinant at a random point (algorithm IsZero).`,
  pseudocode: [
    String.raw`A \gets \text{the } n \times n \text{ matrix with } a_{ij} = x_{ij} \text{ if } \{u_i, v_j\} \in E,\ \text{ and } a_{ij} = 0 \text{ otherwise}`,
    String.raw`\text{choose } U \subseteq \mathbb{F} \text{ with } |U| \ge 2n \quad \triangleright\ \text{the degree of } \det A \text{ is } n`,
    String.raw`\text{draw every variable } x_{ij} \text{ independently and uniformly from } U`,
    String.raw`\textbf{if } \det A \neq 0 \text{ at this point}:\ \textbf{return } \text{YES, a perfect matching exists}`,
    String.raw`\textbf{else}:\ \textbf{return } \text{NO}`
  ],
  notes: String.raw`<b>Why the determinant works.</b> $\det A = \sum_{\pi} \mathrm{sign}(\pi)\, a_{1,\pi(1)} \cdots a_{n,\pi(n)}$, where $\pi$ ranges over the permutations of $\{1, \dots, n\}$. A term is non-zero exactly when all the edges $\{u_i, v_{\pi(i)}\}$ exist, i.e., when $\pi$ is a perfect matching. Different permutations give different monomials (they differ in at least one variable), so no two terms cancel. Hence $\det A \not\equiv 0$ if and only if $G$ has a perfect matching. The polynomial has $n^2$ variables at most and degree $n$; its explicit expansion has up to $n!$ terms, but its value at a given point is a determinant of numbers, computed by Gaussian elimination in $O(n^3)$ arithmetic operations. <b>Probability.</b> If there is no perfect matching, $\det A \equiv 0$ and the answer is always NO (correct). If there is one, the answer is wrong only if the random point is a root of $\det A$, which by Schwartz-Zippel has probability at most $n/|U| \le 1/2$. After $t$ independent runs the error is at most $2^{-t}$. <b>Finding</b> the matching itself: delete edges one at a time, keeping each deletion only if the graph still has a perfect matching, until $n$ edges remain.`
});
