// Source: lecture slides "Intro+BFS" (synchronous BFS) and "AsynchBFS" (two asynchronous algorithms).

// The same synchronous algorithm is a LOCAL and a CONGEST algorithm: the only message is the round number i <= n,
// which fits in O(log n) bits.
['local', 'congest'].forEach(function (model) {
  CATALOG.algorithms.push({
    id: 'd-bfs-sync-' + model,
    view: 'distributed',
    problem: 'd-bfs',
    row: 'd-' + model,
    name: 'Layer-by-layer BFS',
    constraints: ['synchronous', 'optimal'],
    complexity: String.raw`$\Theta(D)$ rounds`,
    summary: String.raw`The root activates in round 1. A node that is activated in a round sends the round number to all its neighbors; a node that hears a message for the first time takes the sender as its parent and activates for the next round.`,
    pseudocode: [
      String.raw`\textbf{Variables of } v:\ \ \mathit{state} \in \{\text{activated}, \text{deactivated}\}\ \ (\text{initially deactivated, except } v = r)`,
      String.raw`\mathit{parent} \gets v;\ \ \mathit{dist} \gets \infty\ \ (\text{initially } 0 \text{ for } v = r)`,
      String.raw`\textbf{for } i = 1, 2, \dots:`,
      String.raw`    \textbf{if } \mathit{state} = \text{activated}:`,
      String.raw`        \text{send } i \text{ to all neighbors}`,
      String.raw`        \mathit{state} \gets \text{deactivated}`,
      String.raw`    \textbf{else if } \text{a message is received for the first time (from } w \text{)}:`,
      String.raw`        \mathit{parent} \gets w`,
      String.raw`        \mathit{dist} \gets i`,
      String.raw`        \mathit{state} \gets \text{activated}`
    ],
    notes: String.raw`Upper bound: a node at distance $i$ from $r$ finishes after $i$ rounds, so the number of rounds is the depth of the tree, $O(D)$. Lower bound $\Omega(D)$ (indistinguishability): by the Local Claim a node at distance $D$ from $r$ cannot, in fewer than $D$ rounds, tell $G$ from the graph $G'$ in which a new node $r'$ is attached to $r$ and is the root; its correct distance differs in the two graphs.`
  });
});

CATALOG.algorithms.push({
  id: 'd-bfs-async-update',
  view: 'distributed',
  problem: 'd-bfs',
  row: 'd-async',
  name: 'Update-based BFS',
  constraints: ['asynchronous', 'Bellman-Ford style'],
  complexity: String.raw`time $O(D)$, messages $O(nm)$`,
  summary: String.raw`A distributed Bellman-Ford: whenever a node learns a smaller distance, it adopts the sender as its parent and tells all its neighbors. A node may therefore be updated several times.`,
  pseudocode: [
    String.raw`\textbf{Variables of } v:\ \ \mathit{parent} \gets v;\ \ \mathit{dist} \gets \infty\ \ (\text{initially } 0 \text{ for } v = r)`,
    String.raw`\textbf{if } v = r:`,
    String.raw`    \text{send } \mathit{dist} \text{ to all neighbors}`,
    String.raw`\textbf{for each } \text{distance } i \text{ received from } w:`,
    String.raw`    \textbf{if } i + 1 < \mathit{dist}:`,
    String.raw`        \mathit{parent} \gets w`,
    String.raw`        \mathit{dist} \gets i + 1`,
    String.raw`        \text{send } \mathit{dist} \text{ to all neighbors}`
  ],
  notes: String.raw`Eventually no node is active and no message is in transit, and then $\mathit{dist}(v) = d(v,r)$ and $\mathit{parent}(v)$ points into a BFS tree. Messages: each received message may cause a node to send on every edge, and this can happen at most $n$ times per node (as in the analysis of Bellman-Ford), so $O(nm)$. Time: after $O(D)$ time units all shortest paths have sent their messages.`
});

CATALOG.algorithms.push({
  id: 'd-bfs-async-root',
  view: 'distributed',
  problem: 'd-bfs',
  row: 'd-async',
  name: 'Root-controlled BFS',
  constraints: ['asynchronous', 'level by level'],
  complexity: String.raw`time $O(D^2)$, messages $O(m + nD)$`,
  summary: String.raw`The root releases the BFS one level at a time: a new level is explored only after acknowledgements from the previous level have been collected up the tree and the root has sent a continue message down. So a node is activated exactly once, with its true parent and distance.`,
  pseudocode: [
    String.raw`\textbf{Variables of } v:\ \ \mathit{state} \in \{\text{activated}, \text{deactivated}, \text{done}\}\ \ (\text{initially deactivated, except } r \text{: activated})`,
    String.raw`\mathit{parent} \gets v;\ \ \mathit{dist} \gets \infty\ \ (0 \text{ for } r);\ \ \mathit{next} \gets \text{false}`,
    String.raw`\textbf{if } v = r:`,
    String.raw`    \text{send } \mathit{dist} \text{ to all neighbors};\ \ \mathit{state} \gets \text{done}`,
    String.raw`\textbf{for each } \text{message } i \notin \{\text{ack}, \text{continue}\} \text{ received from } w:`,
    String.raw`    \textbf{if } \mathit{state} = \text{deactivated}:`,
    String.raw`        \mathit{state} \gets \text{activated};\ \ \mathit{parent} \gets w;\ \ \mathit{dist} \gets i + 1`,
    String.raw`        \text{send ack to } w`,
    String.raw`\textbf{for each } \text{message ack received from } w:`,
    String.raw`    \textbf{if } \text{acks were received from all neighbors since the last time } \mathit{next} \text{ was set to false}:`,
    String.raw`        \mathit{next} \gets \text{true}`,
    String.raw`        \textbf{if } v \neq r:\ \text{send ack to } \mathit{parent}`,
    String.raw`        \textbf{else}:\ \text{send continue to all neighbors}`,
    String.raw`        \mathit{next} \gets \text{false}`,
    String.raw`\textbf{for each } \text{message continue received from } w:`,
    String.raw`    \textbf{if } \mathit{state} = \text{done}:\ \text{send continue to all neighbors}`,
    String.raw`    \textbf{if } \mathit{state} = \text{activated}:`,
    String.raw`        \text{send } \mathit{dist} \text{ to all neighbors};\ \ \mathit{state} \gets \text{done}`
  ],
  notes: String.raw`Messages: a distance message crosses each edge once; an ack or continue message is forwarded at most $D$ times by each node. If nodes learn which neighbors are their children and send continue only on tree edges, the total is $O(m + nD)$. Time: level $i$ costs an additional $O(i)$ time units, so the total is $O\bigl(\sum_{i=1}^{D} i\bigr) = O(D^2)$.`
});
