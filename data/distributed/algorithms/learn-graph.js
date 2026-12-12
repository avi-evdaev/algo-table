// Source: lecture slides "MST" / "MSTcont": "In O(m) rounds we can learn the graph" (CONGEST) and
// "Learn the graph in O(Delta) rounds" (Congested Clique). The pseudocode is written out here (the slides state only the bounds).

CATALOG.algorithms.push({
  id: 'd-learn-local',
  view: 'distributed',
  problem: 'd-learn',
  row: 'd-local',
  name: 'Flooding',
  constraints: ['unbounded messages'],
  complexity: String.raw`$\Theta(D)$ rounds`,
  summary: String.raw`Every round, every node sends everything it knows to all neighbors. After $i$ rounds a node knows all edges incident to nodes within distance $i$.`,
  pseudocode: [
    String.raw`K \gets \{\{v, u\} : u \in N(v)\} \quad \triangleright\ \text{edges known to } v`,
    String.raw`\textbf{for } i = 1, \dots, D:`,
    String.raw`    \text{send } K \text{ to all neighbors}`,
    String.raw`    K \gets K \cup \text{(the edge sets received)}`,
    String.raw`\textbf{return } K`
  ],
  notes: String.raw`After $D$ rounds every node is within distance $D$ of $v$, so $K = E$. (A bound on $D$, for example $n$, can be used if $D$ is not known.) The lower bound $\Omega(D)$ is the Local Claim.`
});

CATALOG.algorithms.push({
  id: 'd-learn-congest',
  view: 'distributed',
  problem: 'd-learn',
  row: 'd-congest',
  name: 'Pipelined flooding of edges',
  constraints: ['one edge per link per round'],
  complexity: String.raw`$O(m)$ rounds`,
  summary: String.raw`Every edge is a message of $O(\log n)$ bits (two IDs). Each node keeps, for every neighbor, a queue of edges that neighbor has not yet received, and sends one edge per round per link.`,
  pseudocode: [
    String.raw`K \gets \{\{v, u\} : u \in N(v)\};\ \ \text{for each neighbor } u:\ \ \mathit{pending}_u \gets K`,
    String.raw`\textbf{repeat in every round:}`,
    String.raw`    \textbf{for each } \text{neighbor } u \text{ with } \mathit{pending}_u \neq \emptyset:`,
    String.raw`        \text{remove one edge } e \text{ from } \mathit{pending}_u \text{ and send } e \text{ to } u`,
    String.raw`    \textbf{for each } \text{edge } e \text{ received from a neighbor } u:`,
    String.raw`        \textbf{if } e \notin K:`,
    String.raw`            K \gets K \cup \{e\}`,
    String.raw`            \text{add } e \text{ to } \mathit{pending}_{u'} \text{ for every neighbor } u' \neq u`,
    String.raw`\textbf{until } \text{no edge is pending anywhere}`,
    String.raw`\textbf{return } K`
  ],
  notes: String.raw`Every edge crosses each link at most once, and by pipelining all $m$ edges reach all nodes within $O(m + D) = O(m)$ rounds. Detecting that nothing is pending anywhere (for example by a convergecast over a BFS tree) adds $O(D)$ rounds.`
});

CATALOG.algorithms.push({
  id: 'd-learn-cc',
  view: 'distributed',
  problem: 'd-learn',
  row: 'd-cc',
  name: 'Broadcast incident edges',
  constraints: ['uses the clique links'],
  complexity: String.raw`$O(\Delta)$ rounds`,
  summary: String.raw`In round $i$, every node broadcasts its $i$-th incident edge to all nodes. Each node has at most $\Delta$ incident edges, so after $\Delta$ rounds everybody knows all edges.`,
  pseudocode: [
    String.raw`\text{send } \deg(v) \text{ to all nodes};\ \ \Delta \gets \max_u \deg(u)`,
    String.raw`K \gets \{\{v, u\} : u \in N(v)\}`,
    String.raw`\textbf{for } i = 1, \dots, \Delta:`,
    String.raw`    \text{send the } i\text{-th edge incident to } v \text{ (if there is one) to every other node}`,
    String.raw`    K \gets K \cup \text{(all edges received)}`,
    String.raw`\textbf{return } K`
  ],
  notes: String.raw`Each round, a node sends one $O(\log n)$-bit message (an edge) over each clique link, which is allowed in the model. One extra round at the start finds $\Delta$.`
});
