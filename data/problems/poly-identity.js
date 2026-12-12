// Source: Algorithms 2 recitation 3 ("IsZero": randomized algorithms, Schwartz-Zippel).
CATALOG.problems.push({
  id: 'poly-identity',
  // Not drawn in the diagram: it is in coRP (a randomized class), and it is not known to be in P or in NP.
  complexityClass: 'none',
  name: 'Is p ≡ 0',
  definition: String.raw`
<p><b>Polynomial Identity Testing</b> ("is $p \equiv 0$?")</p>
<p><b>Input.</b> Oracle (black-box) access to a polynomial $p(x_1, \dots, x_n)$ of degree at most $d$ over a field $\mathbb{F}$: the algorithm may choose a point $\bar{a} \in \mathbb{F}^n$ and receive $p(\bar{a})$. The polynomial itself is not written out. For example, $p$ may be the determinant of a matrix of variables, like the Tutte matrix: expanding that determinant into monomials could take exponential time, but its value at a given point can be computed in polynomial time.</p>
<p><b>Output.</b> Is $p$ identically zero, i.e., are all the coefficients of $p$ zero after expanding the products and collecting the monomials?</p>
<p><b>Terminology.</b> A <i>monomial</i> is $c \cdot x_1^{e_1} x_2^{e_2} \cdots x_n^{e_n}$ with $c \neq 0$ and integers $e_i \ge 0$; its degree is $e_1 + \dots + e_n$. The degree of $p$ is the largest degree of a monomial in it. Note that $(x_1 + x_2)^2 - x_1^2 - 2x_1x_2 - x_2^2 \equiv 0$ although it does not look like zero.</p>
<p><b>Why it matters.</b> It is a decision problem with an easy randomized algorithm (one-sided error), but no deterministic polynomial-time algorithm is known for it. If $\mathrm{BPP} = \mathrm{P}$ then there is one, which is open. It is placed outside the diagram for that reason.</p>
`
});
