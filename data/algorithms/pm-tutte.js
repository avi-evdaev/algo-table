// Source: Algorithms 2 lecture notes, section 1.3.2 (perfect matching in a general graph, the Tutte matrix) and recitation 3 (IsZero).
CATALOG.algorithms.push({
  id: 'pm-tutte',
  course: 2,
  problem: 'perfect-matching',
  row: 'n3',
  name: 'Existence: Tutte matrix + random evaluation',
  constraints: ['existence (YES/NO)', 'general graphs', 'randomized (Monte Carlo)', 'error ≤ 1/2, one-sided', 'error ≤ 2^-t after t runs'],
  complexity: String.raw`$O(n^3)$ per run (decision)`,
  summary: String.raw`Number the vertices $1, \dots, n$ and orient every edge from the smaller to the larger number. The <i>Tutte matrix</i> has $a_{ij} = x_{ij}$ if $i < j$ and $(i,j) \in E$, $a_{ij} = -x_{ji}$ if $i > j$ and $(j,i) \in E$, and $0$ otherwise. $G$ has a perfect matching if and only if $\det A \not\equiv 0$ (as a polynomial). Test this by evaluating at a random point (algorithm IsZero).`,
  pseudocode: [
    String.raw`A \gets \text{the Tutte matrix of } G:\quad a_{ij} = x_{ij},\ \ a_{ji} = -x_{ij} \text{ for every edge } \{i,j\} \in E \text{ with } i < j;\ \ 0 \text{ otherwise}`,
    String.raw`\text{choose } U \subseteq \mathbb{F} \text{ with } |U| \ge 2n \quad \triangleright\ \text{the degree of } \det A \text{ is } n`,
    String.raw`\text{draw every variable } x_{ij} \text{ independently and uniformly from } U`,
    String.raw`\textbf{if } \det A \neq 0 \text{ at this point}:\ \textbf{return } \text{YES, a perfect matching exists}`,
    String.raw`\textbf{else}:\ \textbf{return } \text{NO}`
  ],
  notes: String.raw`<b>Why the determinant works.</b> A permutation $\pi$ is a disjoint union of cycles, and $\mathrm{value}(\pi) = \mathrm{sign}(\pi)\, a_{1,\pi(1)} \cdots a_{n,\pi(n)}$ is non-zero only if every $\{i, \pi(i)\}$ is an edge. (1) If $\pi$ has an odd cycle (of length $\ge 3$), then its contribution cancels: reverse the orientation of the odd cycle with the smallest minimal index to get $\pi'$; the product changes sign (an odd number of entries get a minus sign) while $\mathrm{sign}(\pi)$ is unchanged, so $\mathrm{value}(\pi) = -\mathrm{value}(\pi')$. Hence only permutations whose cycles are all even contribute. (2) If $G$ has a perfect matching, take the permutation that swaps the two endpoints of every matching edge (all cycles of length $2$): its monomial $\prod -x_{ij}^2$ cannot be cancelled by any other permutation, because no other permutation with only even cycles produces exactly the same variables. So $\det A \not\equiv 0$. (3) Conversely, if $\det A \not\equiv 0$, some permutation with only even cycles survives, and picking every second edge of each cycle gives a perfect matching. <b>Probability.</b> If there is no perfect matching, $\det A \equiv 0$ and the answer is always NO. If there is one, the answer is wrong with probability at most $n/|U| \le 1/2$ (Schwartz-Zippel), and after $t$ independent runs at most $2^{-t}$. <b>Cost.</b> One evaluation is a determinant of numbers: $O(n^3)$ arithmetic operations (Gaussian elimination), for example modulo a prime $p \ge 2n$.`
});
