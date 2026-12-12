// Distributed tab: columns. `definition` is HTML with LaTeX in $...$.
// Common setting (recitation 1-3): G = (V, E) is a connected, undirected, unweighted graph with n vertices and m edges
// (except for MST); D is its diameter, D = max over u,v of d(u,v). Every node knows its ID and its neighbors' IDs.
CATALOG.problems.push(
  {
    id: 'd-bfs', view: 'distributed', name: 'BFS',
    definition: String.raw`
<p><b>Breadth-First Search tree</b></p>
<p><b>Input.</b> A connected undirected graph $G = (V, E)$ with $n$ nodes and diameter $D$, and a root $r \in V$. Node $v$ is given only an indication whether $v = r$.</p>
<p><b>Output.</b> A tree of shortest paths to $r$: every node $v$ outputs $d(v, r)$ and its parent in the BFS tree. No node needs to know the entire tree.</p>
`
  },
  {
    id: 'd-sssp', view: 'distributed', name: 'SSSP',
    definition: String.raw`
<p><b>Single-Source Shortest Paths</b> (on an unweighted graph)</p>
<p><b>Input.</b> A connected, undirected, unweighted graph $G = (V, E)$. Every node is given the source vertex $s$.</p>
<p><b>Output.</b> Every node $v$ computes the distance $d(s, v)$, i.e., the number of edges of a shortest $s$-$v$ path.</p>
`
  },
  {
    id: 'd-apsp', view: 'distributed', name: 'APSP',
    definition: String.raw`
<p><b>All-Pairs Shortest Paths</b> (on an unweighted graph)</p>
<p><b>Input.</b> A connected, undirected, unweighted graph $G = (V, E)$. No special input.</p>
<p><b>Output.</b> Every node $v$ computes $d(v, u)$ for every node $u \in V$.</p>
`
  },
  {
    id: 'd-dfs', view: 'distributed', name: 'DFS',
    definition: String.raw`
<p><b>Depth-First Search exploration with timestamps</b></p>
<p><b>Input.</b> A connected undirected graph $G = (V, E)$ and a designated root $s$.</p>
<p><b>Process.</b> A counter $t$ starts at $0$. The search traverses edges depth-first, and every time it traverses a tree edge, forward (to discover a new node) or backward (when backtracking), $t$ increases by one.</p>
<p><b>Output.</b> The DFS tree (each node knows its parent) and, for every node $v$, its discovery time $t(v)$: the value of $t$ when $v$ is first discovered. Hence $t(v) \le 2n$, and $d(u,v) \le t(v) - t(u)$ whenever $t(u) < t(v)$.</p>
`
  },
  {
    id: 'd-count', view: 'distributed', name: 'Count n',
    definition: String.raw`
<p><b>Counting the nodes</b></p>
<p><b>Input.</b> A connected undirected graph $G = (V, E)$; nodes do not know $n$ in advance (only a polynomial bound on it).</p>
<p><b>Output.</b> Every node computes the exact number of nodes $n = |V|$.</p>
`
  },
  {
    id: 'd-learn', view: 'distributed', name: 'Learn the graph',
    definition: String.raw`
<p><b>Learning the graph</b></p>
<p><b>Input.</b> A connected undirected graph $G = (V, E)$ with $m = |E|$; each node knows its incident edges.</p>
<p><b>Output.</b> Every node knows the entire edge set $E$ (the whole topology).</p>
<p>Any problem on $G$ can then be solved by a free local computation, so this is the "gather everything" upper bound used throughout the table.</p>
`
  },
  {
    id: 'd-mst', view: 'distributed', name: 'MST',
    definition: String.raw`
<p><b>Minimum Spanning Tree</b></p>
<p><b>Input.</b> A connected undirected graph $G = (V, E)$ and a weight function $w : E \to \mathbb{R}$. Node $v$ is given the weight $w(e)$ of each edge $e$ touching it. In CONGEST, $w : E \to \{0, 1, \dots, \mathrm{poly}(n)\}$, and $w$ is assumed to be one-to-one (all weights distinct), so the MST is unique.</p>
<p><b>Output.</b> A spanning tree $T$ of $G$ with $w(T) \le w(S)$ for every spanning tree $S$, where $w(S) = \sum_{e \in S} w(e)$. Every node outputs which of its incident edges are in $T$. No node needs to know the entire tree.</p>
`
  },
  {
    id: 'd-diameter', view: 'distributed', name: 'Diameter',
    definition: String.raw`
<p><b>Diameter</b></p>
<p><b>Input.</b> A connected undirected unweighted graph $G = (V, E)$.</p>
<p><b>Output (exact diameter).</b> At least one node computes $D = \max_{u,v \in V} d(u,v)$.</p>
<p><b>Output ($c$-approximation).</b> Every node $v$ outputs an estimate $\widehat{D}_v$ with $D \le \widehat{D}_v \le c \cdot D$.</p>
`
  },
  {
    id: 'd-routing', view: 'distributed', name: 'Routing',
    definition: String.raw`
<p><b>Routing</b> (in the Congested Clique)</p>
<p><b>Input.</b> Every node holds a set of messages of $O(\log n)$ bits, each addressed to a destination node. Every node is the source of at most $n$ messages and the destination of at most $n$ messages.</p>
<p><b>Output.</b> Every message reaches its destination.</p>
<p><b>The instance used in the recitation.</b> For $i \in [n]$, node $v_i$ has $n$ messages for $v_{i+1}$ and none for anyone else.</p>
`
  }
);
