// Source: recitation 4 ("every vertex compute the exact number of vertices in a constant number of rounds?" in the
// Congested Clique) and recitations 1-3 (BFS tree from a fixed vertex, "every vertex learns n").
// The two algorithms are the standard convergecast / broadcast, written out here.
CATALOG.algorithms.push({
  id: 'd-count-bfs',
  view: 'distributed',
  problem: 'd-count',
  row: 'd-congest',
  name: 'BFS tree, convergecast, broadcast',
  constraints: ['designated root'],
  complexity: String.raw`$O(D)$ rounds`,
  summary: String.raw`Build a BFS tree, let every node report the size of its subtree to its parent, and let the root broadcast the total.`,
  pseudocode: [
    String.raw`\textbf{1. } \text{compute a BFS tree } T \text{ from a designated vertex } r`,
    String.raw`\textbf{2. } \text{convergecast: each } v \text{ waits for its children's sizes, sets}`,
    String.raw`    \mathit{size}(v) \gets 1 + \sum_{c \text{ child of } v} \mathit{size}(c),\ \ \text{and sends } \mathit{size}(v) \text{ to } \mathit{parent}(v)`,
    String.raw`\textbf{3. } n \gets \mathit{size}(r);\ \ r \text{ broadcasts } n \text{ down } T`
  ],
  notes: String.raw`Each step takes $O(D)$ rounds (the tree has depth at most $D$), and all messages are numbers at most $n$, so they fit in $O(\log n)$ bits.`
});

CATALOG.algorithms.push({
  id: 'd-count-cc',
  view: 'distributed',
  problem: 'd-count',
  row: 'd-cc',
  name: 'Everyone tells everyone',
  constraints: ['one round'],
  complexity: String.raw`$O(1)$ rounds`,
  summary: String.raw`In the Congested Clique every node can talk directly to every other node, so counting is immediate.`,
  pseudocode: [
    String.raw`\text{send a message to every other node}`,
    String.raw`n \gets 1 + \text{(the number of messages received)}`,
    String.raw`\textbf{return } n`
  ],
  notes: String.raw`One round: every node receives exactly one message from each of the other $n - 1$ nodes.`
});
