// Source: recitations 1-3, Claim 1 ("SSSP in O(D) rounds"); on an unweighted graph SSSP is the BFS of the lecture.
CATALOG.algorithms.push({
  id: 'd-sssp-bfs',
  view: 'distributed',
  problem: 'd-sssp',
  row: 'd-congest',
  name: 'BFS from the source',
  constraints: ['unweighted', 'optimal'],
  complexity: String.raw`$\Theta(D)$ rounds`,
  summary: String.raw`Run the synchronous BFS with root $s$. The distance $\mathit{dist}(v)$ that $v$ computes is exactly $d(s, v)$. All messages are round numbers, so they fit in $O(\log n)$ bits.`,
  pseudocode: [
    String.raw`\textbf{Variables of } v:\ \ \mathit{state} \in \{\text{activated}, \text{deactivated}\}\ \ (\text{initially deactivated, except } v = s)`,
    String.raw`\mathit{dist} \gets \infty\ \ (\text{initially } 0 \text{ for } v = s)`,
    String.raw`\textbf{for } i = 1, 2, \dots:`,
    String.raw`    \textbf{if } \mathit{state} = \text{activated}:`,
    String.raw`        \text{send } i \text{ to all neighbors}`,
    String.raw`        \mathit{state} \gets \text{deactivated}`,
    String.raw`    \textbf{else if } \text{a message is received for the first time}:`,
    String.raw`        \mathit{dist} \gets i`,
    String.raw`        \mathit{state} \gets \text{activated}`,
    String.raw`\textbf{return } \mathit{dist}`
  ],
  notes: String.raw`$O(D)$ rounds because a node at distance $i$ from $s$ finishes after $i$ rounds. $\Omega(D)$ is the same indistinguishability lower bound as for BFS, so the bound is tight.`
});
