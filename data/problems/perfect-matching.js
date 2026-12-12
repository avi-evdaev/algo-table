// Source: Algorithms 2 lecture notes, section 1.3 (perfect matchings).
CATALOG.problems.push({
  id: 'perfect-matching',
  complexityClass: 'P',
  name: 'Perfect Matching',
  definition: String.raw`
<p><b>Perfect Matching</b></p>
<p><b>Input.</b> An undirected graph $G = (V, E)$ with $n = |V|$ vertices. (In the bipartite case, $G = (U \cup V, E)$ with $|U| = |V| = n$.)</p>
<p><b>Matching.</b> A set $M \subseteq E$ such that no two edges of $M$ share a vertex. A vertex is <i>matched</i> if an edge of $M$ touches it, and <i>free</i> otherwise.</p>
<p><b>Perfect matching.</b> A matching in which every vertex is matched. (So it has $|V|/2$ edges, and only graphs with an even number of vertices can have one.)</p>
<p><b>Output, existence (decision).</b> Does $G$ have a perfect matching? (YES or NO.)</p>
<p><b>Output, finding (search).</b> A perfect matching, if one exists.</p>
<p>Both versions are in P: take a maximum matching and check whether it covers all vertices. The algorithms in this column are different: the existence tests decide by a determinant (algebra plus randomization), and the finding algorithm calls an existence test repeatedly. Each cell says in its tags whether it is an <i>existence</i> or a <i>finding</i> algorithm.</p>
`
});
