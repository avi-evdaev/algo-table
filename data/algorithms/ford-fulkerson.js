// Source: Algorithms 1 booklet (p. 87, "generic Ford-Fulkerson") and the formula page
// ("every algorithm that fits the generic Ford-Fulkerson scheme: O(E|f*|); the bound is guaranteed only for integral flows").
CATALOG.algorithms.push({
  id: 'ford-fulkerson',
  problem: 'maxflow',
  row: 'm-fstar',
  name: 'Ford-Fulkerson (generic)',
  constraints: ['integer capacities', 'any augmenting path', 'pseudo-polynomial'],
  complexity: String.raw`$O(m \cdot |f^*|)$`,
  summary: String.raw`Start from the zero flow and, as long as the residual graph $G_f$ has a path from $s$ to $t$, push flow along it. The path is chosen arbitrarily. (Edmonds-Karp is the special case that always picks a shortest path.)`,
  pseudocode: [
    String.raw`f(e) \gets 0 \text{ for every edge } e`,
    String.raw`\textbf{while } \text{there is an augmenting path } p \text{ from } s \text{ to } t \text{ in } G_f:`,
    String.raw`    \text{augment } f \text{ along } p \text{ by the minimum residual capacity on } p`,
    String.raw`\textbf{return } f`
  ],
  notes: String.raw`<b>Running time.</b> $|f^*|$ is the value of a maximum flow. With integer capacities every augmentation raises the flow value by at least $1$, so there are at most $|f^*|$ iterations, and finding a path in $G_f$ (BFS or DFS) costs $O(m)$, which gives $O(m \cdot |f^*|)$. This is pseudo-polynomial: $|f^*|$ can be exponential in the size of the input. <b>The integrality condition.</b> The bound, and even termination, are guaranteed only for integer capacities (flows). With arbitrary real capacities and an unlucky choice of paths the algorithm may run forever, or converge to a value that is not the maximum. <b>Correctness.</b> When no augmenting path exists, the flow is maximum (max-flow min-cut theorem).`
});
