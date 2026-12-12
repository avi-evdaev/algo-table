// Source: standard maximal-matching 2-approximation, e.g. CMU 15-451 lecture notes on approximation algorithms,
// https://www.cs.cmu.edu/~15451-s21/lectures/lec16-approx.pdf
CATALOG.algorithms.push({
  id: 'vc-2-approx',
  problem: 'vertex-cover',
  row: 'n-plus-m',
  name: 'Maximal matching 2-approximation',
  constraints: ['2-approximation (not exact)', 'general graphs'],
  complexity: String.raw`$O(n+m)$`,
  summary: String.raw`Greedily build a maximal matching $M$ and output all endpoints of its edges. The output $C$ satisfies $|C| = 2|M| \le 2\,|C^*|$, where $C^*$ is a minimum vertex cover.`,
  pseudocode: [
    String.raw`C \gets \emptyset`,
    String.raw`\textbf{for each edge } \{u,v\} \in E:`,
    String.raw`    \textbf{if } u \notin C \textbf{ and } v \notin C:`,
    String.raw`        C \gets C \cup \{u, v\}`,
    String.raw`\textbf{return } C`
  ],
  notes: String.raw`$C$ is a cover: an edge skipped by the loop already had an endpoint in $C$. The edges that were picked form a maximal matching $M$ (they share no vertex), and any cover needs a distinct vertex for each edge of $M$, so $|C^*| \ge |M|$.`
});
