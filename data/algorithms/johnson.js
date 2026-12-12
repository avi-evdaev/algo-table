// Source: Algorithms 1 booklet (p. 85, p. 91) and formula page.
CATALOG.algorithms.push({
  id: 'johnson',
  problem: 'apsp',
  row: 'nm-log-n',
  name: 'Johnson',
  constraints: ['directed', 'negative weights allowed', 'no negative cycles'],
  complexity: String.raw`$O(nm \log n)$`,
  summary: String.raw`Reweights the graph so all weights are non-negative without changing which paths are shortest, then runs Dijkstra from every vertex.`,
  pseudocode: [
    String.raw`\textbf{1. } \text{Build } G' = (V', E'):\ \ V' = V \cup \{s'\},\ \ E' = E \cup \{(s',v) : v \in V\},`,
    String.raw`    w'(s',v) = 0,\ \ w'(e) = w(e) \text{ for } e \in E`,
    String.raw`\textbf{2. } \text{Run Bellman-Ford on } G' \text{ from } s':\ \ \delta(v) \gets \mathit{dist}_{G'}(s', v)`,
    String.raw`\textbf{3. } \textbf{for each edge } (u,v) \in E:\ \ w_\delta(u,v) \gets \delta(u) + w(u,v) - \delta(v) \quad \triangleright\ \ge 0`,
    String.raw`\textbf{4. } \textbf{for each } u \in V:`,
    String.raw`    \text{run Dijkstra from } u \text{ on } G \text{ with weights } w_\delta,`,
    String.raw`    \text{obtaining } d'(u,v) \text{ for all } v`,
    String.raw`\textbf{5. } \textbf{for all } u, v \in V:\ \ \text{output } d(u,v) \gets d'(u,v) + \delta(v) - \delta(u)`
  ],
  notes: String.raw`Bellman-Ford on $G'$ costs $O(nm)$, and $n$ runs of Dijkstra with a min-heap cost $O(nm \log n)$. Any $u \to v$ path $p$ has $w_\delta(p) = w(p) + \delta(u) - \delta(v)$, so shortest paths are preserved and the correction in step 5 restores the true distance. Here $s'$ is the new source vertex (named $s$ in the booklet).`
});
