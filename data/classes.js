// Complexity-class definitions shown when a class name in the diagram is clicked.
// `id` must match the class labels used by the diagram: P, NP, NP-hard, NP-complete.
CATALOG.classes.push(
  {
    id: 'P',
    name: 'P',
    definition: String.raw`
<p><b>Polynomial time.</b> The class of decision problems that a deterministic Turing machine solves in polynomial time:</p>
$$\mathrm{P} = \bigcup_{k \ge 1} \mathrm{DTIME}(n^k)$$
<p>A decision problem is a language $L \subseteq \{0,1\}^*$. It is in P if some algorithm decides, for every input $x$, whether $x \in L$, in time $O(|x|^k)$ for a constant $k$.</p>
<p><b>In this table.</b> A problem with an optimization output (a shortest path, a maximum flow) is placed according to its decision version, for example "is there a flow of value at least $k$?".</p>
`
  },
  {
    id: 'NP',
    name: 'NP',
    definition: String.raw`
<p><b>Nondeterministic polynomial time.</b> The class of decision problems whose "yes" answers can be <i>verified</i> in polynomial time. A language $L$ is in NP if there are a polynomial $p$ and a deterministic polynomial-time verifier $V$ such that</p>
$$x \in L \iff \exists\, y,\ |y| \le p(|x|),\ V(x, y) = 1.$$
<p>The string $y$ is a <i>certificate</i> (witness). Example: for Vertex Cover with parameter $k$, a certificate is a set $C$ of at most $k$ vertices, and checking that every edge has an endpoint in $C$ takes $O(n+m)$ time.</p>
<p>Equivalently, NP is the class of problems decided in polynomial time by a nondeterministic Turing machine.</p>
<p><b>Relations.</b> $\mathrm{P} \subseteq \mathrm{NP}$. Whether $\mathrm{P} = \mathrm{NP}$ is open. The diagram assumes $\mathrm{P} \neq \mathrm{NP}$. Under that assumption NP also contains problems that are neither in P nor NP-complete (Ladner, 1975); the diagram shows them in the part of NP outside P and outside NP-hard.</p>
`
  },
  {
    id: 'NP-hard',
    name: 'NP-hard',
    definition: String.raw`
<p><b>At least as hard as every problem in NP.</b> A problem $H$ is NP-hard if every language $L \in \mathrm{NP}$ reduces to it in polynomial time, $L \le_p H$.</p>
<p><b>Polynomial-time (Karp) reduction</b> $A \le_p B$: a function $f$ computable in polynomial time such that $x \in A \iff f(x) \in B$. For problems whose output is not yes/no (optimization problems), polynomial-time Turing (Cook) reductions are used instead: $A$ is solved by a polynomial-time algorithm that may call an algorithm for $B$ polynomially many times.</p>
<p><b>Notes.</b></p>
<ul>
  <li>$H$ does not have to be in NP. The optimization version of Vertex Cover is NP-hard, and a problem that is NP-hard but not in NP lies outside the NP ellipse in the diagram.</li>
  <li>If some NP-hard problem has a polynomial-time algorithm, then $\mathrm{P} = \mathrm{NP}$.</li>
</ul>
`
  },
  {
    id: 'NP-complete',
    name: 'NP-complete',
    definition: String.raw`
<p><b>The hardest problems in NP.</b> A decision problem is NP-complete if it is both</p>
<ul>
  <li>in NP, and</li>
  <li>NP-hard.</li>
</ul>
<p>In the diagram this is the overlap of the NP and NP-hard ellipses: $\mathrm{NP\text{-}complete} = \mathrm{NP} \cap \mathrm{NP\text{-}hard}$.</p>
<p><b>How to show a problem $B$ is NP-complete.</b> Show $B \in \mathrm{NP}$ (give a polynomial-time verifier), and reduce a known NP-complete problem $A$ to it: $A \le_p B$.</p>
<p><b>Examples.</b> SAT (Cook-Levin theorem, the first NP-complete problem), and Vertex Cover (Karp, 1972; decision version: is there a vertex cover of size at most $k$?).</p>
<p><b>Consequence.</b> If any NP-complete problem is in P, then $\mathrm{P} = \mathrm{NP}$.</p>
`
  }
);
