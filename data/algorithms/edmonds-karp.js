// SAMPLE entry to test the page. Edit or replace freely.
// `problem` = problem id, `row` = row id. `constraints` = free-form tags shown on the cell.
// `pseudocode` = array of lines; leading spaces are kept; $...$ math works inside.
CATALOG.algorithms.push({
  id: 'edmonds-karp',
  problem: 'maxflow',
  row: 'n-m2',
  name: 'Edmonds-Karp',
  constraints: ['directed', 'real capacities'],
  complexity: String.raw`$O(nm^2)$`,
  summary: String.raw`Ford-Fulkerson where each augmenting path is a shortest path (fewest edges) in the residual graph $G_f$.`,
  pseudocode: [
    String.raw`f(e) \gets 0 \text{ for all } e \in E`,
    String.raw`\textbf{while } \text{there is an } s\text{-}t \text{ path in the residual graph } G_f:`,
    String.raw`    P \gets \text{shortest } s\text{-}t \text{ path in } G_f \text{ by number of edges} \quad \triangleright\ \text{BFS from } s`,
    String.raw`    \delta \gets \text{minimum residual capacity on } P`,
    String.raw`    \text{push } \delta \text{ units of flow along } P \text{, update } G_f`,
    String.raw`\textbf{return } f`
  ],
  notes: String.raw`Each BFS costs $O(m)$; there are $O(nm)$ augmentations, since every augmentation saturates a critical edge and each edge can be critical $O(n)$ times.`
});
