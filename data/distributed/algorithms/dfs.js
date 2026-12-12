// Source: recitations 1-3, section 2.1 (DFS exploration, "Distributed DFS Implementation").
// Note: the recitation's rules cover (1) the first visit and (2) a revisit with no undiscovered neighbors.
// The version below states the cases uniformly: a token that returns to a node with an undiscovered neighbor continues to it.
CATALOG.algorithms.push({
  id: 'd-dfs-token',
  view: 'distributed',
  problem: 'd-dfs',
  row: 'd-congest',
  name: 'Token DFS',
  constraints: ['token-based'],
  complexity: String.raw`$O(n)$ rounds`,
  summary: String.raw`A single token, carrying the counter $t$, walks over the graph. Exactly one node holds it at any moment. A node discovered for the first time records $t(v)$ and tells all its neighbors that it is discovered.`,
  pseudocode: [
    String.raw`\textbf{Start: } \text{the root } s \text{ holds the token } t = 0`,
    String.raw`\textbf{when } v \text{ holds the token with counter } t:`,
    String.raw`    \textbf{if } \text{this is the first time } v \text{ holds the token}:`,
    String.raw`        \text{mark } v \text{ as discovered};\ \ t(v) \gets t`,
    String.raw`        \text{notify all neighbors that } v \text{ is discovered}`,
    String.raw`    \textbf{if } v \text{ has an undiscovered neighbor } u:`,
    String.raw`        t \gets t + 1;\ \ \text{send the token to } u \quad \triangleright\ u \text{ takes } v \text{ as its parent}`,
    String.raw`    \textbf{else if } v \neq s:`,
    String.raw`        t \gets t + 1;\ \ \text{send the token to } \mathit{parent}(v)`,
    String.raw`    \textbf{else}:\ \text{terminate} \quad \triangleright\ \text{the token is back at } s \text{ and all its neighbors are discovered}`
  ],
  notes: String.raw`Each round either discovers a new node or finishes the subtree of a node. There are at most $n$ discoveries and at most $n$ subtree completions, so $O(n)$ rounds. Consequently $t(v) \le 2(n-1)$, and for $t(u) < t(v)$ we get $d(u,v) \le t(v) - t(u)$, since the search walks from $u$ to $v$ between the two discoveries. This exploration is step 2 of the pipelined APSP algorithm.`
});
