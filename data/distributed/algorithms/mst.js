// Sources: lecture slides "MST" (BFS-based), "MSTcont" (GHS, GKP, lower bound), "LowerBounds" (Das Sarma et al.),
// recitation 4 (Congested Clique, O(log log n)). All CONGEST algorithms assume distinct weights in {0, ..., poly(n)}.

CATALOG.algorithms.push({
  id: 'd-mst-bfs-based',
  view: 'distributed',
  problem: 'd-mst',
  row: 'd-congest',
  name: 'BFS-based (simulates Kruskal)',
  constraints: ['distinct weights'],
  complexity: String.raw`$O(n)$ rounds`,
  summary: String.raw`One node $r$ (say, the minimum ID) simulates Kruskal. Edges travel to $r$ over a BFS tree, in increasing order of weight, and each node forwards only edges that do not close a cycle among the edges it already knows.`,
  pseudocode: [
    String.raw`\textbf{Variables of } v:\ \ E_v \gets \{\{v,u\} \in E\},\ \ S_v \gets \emptyset`,
    String.raw`\textbf{1. } \text{compute an unweighted BFS tree } T \text{ from } r`,
    String.raw`\textbf{2. } \textbf{for } i = 1, \dots, n + D - 2:`,
    String.raw`        e \gets \arg\min_{e' \in E_v \setminus S_v} w(e')`,
    String.raw`        \text{send } (e, w(e)) \text{ to the parent in } T`,
    String.raw`        S_v \gets S_v \cup \{e\}`,
    String.raw`        \textbf{for each } \text{received } (e, w(e)):\ \ E_v \gets E_v \cup \{e\}`,
    String.raw`        \textbf{for each } \text{cycle } C \text{ in } E_v:`,
    String.raw`            e \gets \arg\max_{e' \in C} w(e');\ \ E_v \gets E_v \setminus \{e\}`,
    String.raw`\textbf{3. } r \text{ downcasts } E_r \text{ over } T`,
    String.raw`\textbf{return } \{\{v, u\} \in E_r\}`
  ],
  notes: String.raw`Correctness: an edge that never reaches $r$ was the heaviest edge on some cycle, so correctness follows from Kruskal's algorithm. Time: for every $v$, the $k$ lightest edges of the lightest maximal forest of its subtree reach $v$ by iteration $d_v + k - 1$, so $r$ has the MST after $O(n)$ iterations, plus $O(D)$ rounds for the downcast.`
});

CATALOG.algorithms.push({
  id: 'd-mst-ghs',
  view: 'distributed',
  problem: 'd-mst',
  row: 'd-congest',
  name: 'GHS (Gallager-Humblet-Spira)',
  constraints: ['distinct weights'],
  complexity: String.raw`$O(n \log n)$ rounds`,
  summary: String.raw`Simulates Boruvka/Prim: components grow by adding the lightest edge leaving them. By the cut property, the lightest edge from any set $S$ to $V \setminus S$ is in the MST. Each phase at least doubles the size of every component.`,
  pseudocode: [
    String.raw`T \gets \emptyset`,
    String.raw`\textbf{repeat:} \quad \triangleright\ \text{one phase}`,
    String.raw`    F \gets \text{the set of connected components of } T`,
    String.raw`    \textbf{for each } C \in F:`,
    String.raw`        \text{add to } T \text{ the lightest edge leaving } C`,
    String.raw`\textbf{until } T \text{ is a spanning subgraph (a single component)}`,
    String.raw`\textbf{return } T`
  ],
  notes: String.raw`Implementation of "$C$ chooses an edge": the root $r_C$ of a component is its node with the smallest ID, and that ID is the component's ID. Every node $v$ sends its neighbors the triplet $(u, w(e), C')$ for its lightest edge $e = \{v,u\}$ to a different component $C'$. Each node forwards the lightest triplet it has seen toward $r_C$ along $T$; $r_C$ picks the lightest triplet and sends it back to the component. The chosen node $v$ sends a message to $u$, which forwards it through $C'$, and the minimum-ID root among the merged components becomes the new root. (The slides call this "not a formal pseudocode".) At least $2^i$ nodes per component after phase $i$, so $O(\log n)$ phases. A phase takes $O(n)$ rounds (the largest possible diameter of a component), so $O(n \log n)$ in total; the slides note this can be reduced to $O(n)$.`
});

CATALOG.algorithms.push({
  id: 'd-mst-gkp',
  view: 'distributed',
  problem: 'd-mst',
  row: 'd-congest',
  name: 'GKP (Garay-Kutten-Peleg)',
  constraints: ['distinct weights'],
  complexity: String.raw`$O(D + \sqrt{n}\,\log^* n)$ rounds`,
  summary: String.raw`Like GHS, but it merges components carefully so that their diameter stays small: only components of small diameter add an edge, and merging is done through a maximal matching (found in $O(\log^* n)$ rounds in a graph of outdegree 1). After $\log\sqrt{n}$ iterations at most $\sqrt{n}$ components remain, and the BFS-based algorithm finishes the job.`,
  pseudocode: [
    String.raw`T \gets \emptyset`,
    String.raw`\textbf{for } i = 1, \dots, \log \sqrt{n}:`,
    String.raw`    F \gets \text{the set of connected components of } T;\ \ S \gets \emptyset`,
    String.raw`    \textbf{for each } C \in F \text{ with } \mathit{diam}(C) \le 2^{i-1}:`,
    String.raw`        \text{add the lightest outgoing edge of } C \text{ to } S`,
    String.raw`    \text{add a maximal matching } S_M \text{ in } S \text{ to } T`,
    String.raw`    \textbf{if } C \text{ is not matched}:\ \text{add its edge to } T`,
    String.raw`\text{contract the edges of } T,\ \text{run the BFS-based algorithm, and add the resulting edges to } T`,
    String.raw`\textbf{return } T`
  ],
  notes: String.raw`At the end of iteration $i$ every component has diameter at most $6 \cdot 2^i$ and at least $2^i$ nodes. Iteration $i$ costs $O(2^i \log^* n)$ rounds, in total $O(\sqrt{n}\,\log^* n)$. The final step has at most $\sqrt{n}$ components of diameter $O(\sqrt{n})$, so it costs $O(D + \sqrt{n})$.`
});

CATALOG.algorithms.push({
  id: 'd-mst-lower-bound',
  view: 'distributed',
  problem: 'd-mst',
  row: 'd-congest',
  name: 'Lower bound (Das Sarma et al.)',
  constraints: ['lower bound'],
  complexity: String.raw`$\Omega(\sqrt{n} / \log n)$ rounds`,
  summary: String.raw`Any MST algorithm in CONGEST needs $\Omega(\sqrt{n}/\log n)$ rounds (together with the trivial $\Omega(D)$, this is $\tilde{\Omega}(D + \sqrt{n})$), so GKP is nearly optimal. Proof structure: (1) an MST algorithm that runs in $T$ rounds gives a $O(T + D)$-round algorithm for verifying that a subgraph $H$ is a connected spanning subgraph: give weight $0$ to the edges of $H$ and $1$ to the others, then $w(\mathrm{MST}) = 0$ iff $H$ is connected and spanning. (2) That verification problem needs $\Omega(\sqrt{n}/\log n)$ rounds, by a reduction from 2-party set disjointness on a graph of diameter $D = 2q + 2$ built from a complete $d$-ary tree and $k$ paths.`
});

CATALOG.algorithms.push({
  id: 'd-mst-cc-ghs',
  view: 'distributed',
  problem: 'd-mst',
  row: 'd-cc',
  name: 'Boruvka phases (GHS template)',
  constraints: ['distinct weights'],
  complexity: String.raw`$O(\log n)$ rounds`,
  summary: String.raw`The GHS template with every phase implemented in $O(1)$ rounds, using the clique links: members send to their leader, the leaders send their choices to one node, and that node broadcasts the merged components. The number of components at least halves per phase.`,
  pseudocode: [
    String.raw`\mathit{comp}(v) \gets v;\ \ T \gets \emptyset \quad \triangleright\ \text{component ID; the leader of a component is the node with that ID}`,
    String.raw`\textbf{repeat:} \quad \triangleright\ \text{one phase, } O(1) \text{ rounds}`,
    String.raw`    \text{send } \mathit{comp}(v) \text{ to all nodes}`,
    String.raw`    e_v \gets \text{the lightest edge from } v \text{ to a different component}`,
    String.raw`    \text{send } (e_v, w(e_v)) \text{ to the leader of } \mathit{comp}(v)`,
    String.raw`    \text{each leader picks the lightest edge it received and sends it to node } 1`,
    String.raw`    \text{node } 1 \text{ adds all received edges to } T \text{ and computes the merged components}`,
    String.raw`    \text{node } 1 \text{ sends every node its new component ID}`,
    String.raw`\textbf{until } \text{there is a single component}`,
    String.raw`\textbf{return } T`
  ],
  notes: String.raw`Each phase uses only one message per link in each step: a leader receives at most one message from each member, node $1$ receives one message per leader, and node $1$ sends one message to each node. Every added edge is the lightest leaving a component, so it is in the MST. Each component merges with at least one other, so there are $O(\log n)$ phases. This is the $O(\log n)$ bound in the slides; the slides also state that $O(1)$ rounds are possible (see the next entry's notes). This phase implementation is a sketch of the details the slides leave out.`
});

CATALOG.algorithms.push({
  id: 'd-mst-cc-loglog',
  view: 'distributed',
  problem: 'd-mst',
  row: 'd-cc',
  name: 'Sparsification (d-partitions)',
  constraints: ['distinct weights', 'weights in [1, n^3]'],
  complexity: String.raw`$O(\log\log n)$ rounds`,
  summary: String.raw`Maintain a $d$-partition of the vertices (at most $n/d$ vertices per part, $O(n/d)$ edges between any two parts), which implies $O(nd)$ edges. One step turns a $d$-partition into a $\sqrt{d}$-partition of a sparser graph with the same MST in $O(1)$ rounds. Starting from $d = n$ (singletons), $2\log\log n$ steps reach $d = O(1)$, i.e., $O(n)$ edges, and one node computes the MST.`,
  pseudocode: [
    String.raw`G_0 \gets G;\ \ \mathcal{V}_0 \gets \text{the partition into singletons} \quad \triangleright\ \text{an } n\text{-partition}`,
    String.raw`\textbf{for } j = 1, \dots, 2\log\log n:`,
    String.raw`    (G_j, \mathcal{V}_j) \gets \textsf{Sparsify}(G_{j-1}, \mathcal{V}_{j-1}) \quad \triangleright\ O(1) \text{ rounds}`,
    String.raw`\text{gather } G_t \text{ at one node (it has } O(n) \text{ edges) and compute its MST there}`,
    String.raw`\textbf{return } \text{the MST of } G_t \quad \triangleright\ \text{it is an MST of } G`,
    String.raw``,
    String.raw`\textsf{Sparsify}(G, \mathcal{V} = (V_1, \dots, V_d)):`,
    String.raw`    U_j \gets \bigcup \{V_i : \lceil i / \sqrt{d} \rceil = j\} \quad \text{for } j = 1, \dots, \sqrt{d}`,
    String.raw`    \textbf{for each } 1 \le a \le b \le \sqrt{d}:`,
    String.raw`        G_{a,b} \gets G[U_a \cup U_b]`,
    String.raw`        \text{a distinct coordinator of } (a,b) \text{ collects } G_{a,b} \text{ and computes its minimum spanning forest } F_{a,b}`,
    String.raw`    E' \gets \bigcup_{a \le b} F_{a,b}`,
    String.raw`    \textbf{return } G' = (V, E') \text{ and the partition } \mathcal{U} = (U_1, \dots, U_{\sqrt{d}})`
  ],
  notes: String.raw`Every edge dropped is the heaviest edge on a cycle (the red rule), so the MST is unchanged. Each coordinator receives $O(n)$ messages and each node sends $O(n)$ messages, so the collecting step and the reply step are routing problems solved in $O(1)$ rounds by Lenzen's routing lemma. After $j$ steps there are $n^{1/2^j}$ parts. The recitation also cites a deterministic $O(1)$-round MST algorithm in the Congested Clique (Nowicki 2021), which is not described there.`
});
