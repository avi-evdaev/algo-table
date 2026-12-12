// Source: Algorithms 2 lecture notes, section 1.2 (matching in general graphs), course Algorithms 2.
CATALOG.algorithms.push({
  id: 'matching-generic',
  course: 2,
  problem: 'matching',
  row: 'aug-search',
  name: 'Generic augmenting-path algorithm',
  constraints: ['general graphs'],
  complexity: String.raw`$O(n \cdot T_{\mathrm{aug}})$`,
  summary: String.raw`Start from the empty matching and repeatedly flip an <i>augmenting path</i>. An <i>alternating path</i> alternates between edges of $M$ and edges not in $M$; an <i>augmenting path</i> is an alternating path whose two endpoints are free vertices. Flipping it (swapping matched and unmatched edges along it) gives a matching with one more edge.`,
  pseudocode: [
    String.raw`M \gets \emptyset`,
    String.raw`\textbf{while } M \text{ is not a maximum matching:}`,
    String.raw`    \text{find an augmenting path } P \text{ (an alternating path between two free vertices)}`,
    String.raw`    M \gets M \oplus P \quad \triangleright\ \text{swap matched and unmatched edges along } P`,
    String.raw`\textbf{return } M`
  ],
  notes: String.raw`<b>Why it is correct (Berge).</b> A matching $M$ is maximum if and only if the graph has no augmenting path with respect to $M$. If there is one, flipping it enlarges $M$ by $1$. Conversely, if $M$ is not maximum, let $M^*$ be a larger matching: in the symmetric difference $M^* \oplus M$ every vertex has degree at most $2$, so it consists of alternating paths and cycles, and since $|M^*| > |M|$ some path has more edges of $M^*$ than of $M$, which is an augmenting path for $M$. <b>Running time.</b> $|M|$ grows by $1$ per iteration, so there are at most $n/2$ iterations; $T_{\mathrm{aug}}$ is the time to find one augmenting path. The lecture notes do not detail how to find the path in a general graph (in bipartite graphs it is the flow reduction); they only describe this generic scheme.`
});
