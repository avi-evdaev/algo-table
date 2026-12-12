// Distributed tab: rows are the computation MODELS (they are fixed, so alwaysShow keeps them even when a model has no entry).
// Sources: lecture slides "Intro+BFS", "AsynchBFS", "MSTcont"; recitations 1-3 and 4.
// Convention: n = |V|, m = |E|, D = diameter of the input graph, Delta = maximum degree.
CATALOG.rows.push(
  {
    id: 'd-local', view: 'distributed', alwaysShow: true,
    label: 'LOCAL', name: 'The LOCAL model',
    definition: String.raw`
<p><b>Synchronous message passing</b> on the input graph $G = (V, E)$, $n = |V|$. The communication network is $G$ itself.</p>
<p><b>Knowledge.</b> Every node has a unique ID. Initially it knows its own ID, the IDs of its neighbors $N(v)$, and the number $N$ bounding the ID range (polynomial in $n$). The topology of $G$ is otherwise unknown.</p>
<p><b>A round.</b> Every node (1) computes locally, (2) sends a message to each of its neighbors (the messages may differ), (3) receives the messages of its neighbors.</p>
<p><b>Message size:</b> unbounded. Local computation is free.</p>
<p><b>Complexity measure:</b> the number of rounds.</p>
<p><b>The Local Claim.</b> After $i$ rounds a node knows nothing about nodes at distance more than $i$ from it. So many problems need $\Omega(D)$ rounds, and, since a node can gather the entire graph in $D$ rounds, every "natural" problem can be solved in $O(D)$ rounds in LOCAL.</p>
`
  },
  {
    id: 'd-congest', view: 'distributed', alwaysShow: true,
    label: 'CONGEST', name: 'The CONGEST model',
    definition: String.raw`
<p><b>Synchronous message passing</b> on the input graph $G = (V, E)$, exactly as in LOCAL (same knowledge, same round structure), with one restriction:</p>
<p><b>Message size:</b> every message has $O(\log n)$ bits, per edge and direction, per round. Motivation: a node ID fits in a single message.</p>
<p>For weighted problems, weights are assumed to be integers in $\{0, 1, \dots, \mathrm{poly}(n)\}$ so that a weight also fits in one message.</p>
<p><b>Complexity measure:</b> the number of rounds. Local computation is free.</p>
<p>Congestion is the new difficulty: many pieces of information may need to cross the same edge, so for problems like APSP, MST and exact diameter the answer is no longer $\Theta(D)$.</p>
`
  },
  {
    id: 'd-cc', view: 'distributed', alwaysShow: true,
    label: 'Congested Clique (CC)', name: 'The Congested Clique model',
    definition: String.raw`
<p><b>Synchronous message passing</b> where the communication graph is the <i>complete</i> graph on the $n$ nodes, independent of the input graph.</p>
<p><b>Input.</b> Each node $v$ is given its unique ID and the IDs of its neighbors in the input graph $G$ (plus the weights of its incident edges, for weighted problems).</p>
<p><b>A round.</b> Every node (1) sends a possibly different $O(\log n)$-bit message to every other node, (2) receives one $O(\log n)$-bit message from every other node, (3) performs arbitrary local computation.</p>
<p><b>Complexity measure:</b> the number of rounds.</p>
<p>A node can receive $\Theta(n)$ messages per round, so the graph can be learned in $O(\Delta)$ rounds.</p>
`
  },
  {
    id: 'd-async', view: 'distributed', alwaysShow: true,
    label: 'Async', name: 'The asynchronous model',
    definition: String.raw`
<p><b>Message passing on the input graph $G$ with no timing guarantees</b> on the delivery of messages: a message is delivered after an arbitrary finite delay, and nodes have no common clock.</p>
<p><b>Complexity measures</b> (two of them):</p>
<ul>
  <li><i>Message complexity:</i> the total number of messages sent.</li>
  <li><i>Time complexity:</i> the worst-case number of time units of an execution, where each message is assumed to take at most one time unit to be delivered.</li>
</ul>
<p>Algorithms that rely on rounds (like the synchronous BFS) can break: the first message a node receives may come from a neighbor that is not on a shortest path.</p>
`
  }
);
