// Source: recitation 4, section 1.1 (relay routing, Lenzen's routing lemma) and section 1.2 (randomized routing).

CATALOG.algorithms.push({
  id: 'd-routing-direct',
  view: 'distributed',
  problem: 'd-routing',
  row: 'd-cc',
  name: 'Direct (v_i to v_{i+1})',
  constraints: ['the instance v_i to v_{i+1}', 'simple'],
  complexity: String.raw`$O(n)$ rounds`,
  summary: String.raw`Each $v_i$ sends its $r$-th message to $v_{i+1}$ in round $r$ over the single edge $(v_i, v_{i+1})$. It uses only $O(n)$ of the $O(n^2)$ links of the clique.`,
  pseudocode: [
    String.raw`\textbf{for } r = 1, \dots, n:`,
    String.raw`    v_i \text{ sends its } r\text{-th message to } v_{i+1}`
  ],
  notes: String.raw`$n$ messages over one link, one message per round.`
});

CATALOG.algorithms.push({
  id: 'd-routing-relay',
  view: 'distributed',
  problem: 'd-routing',
  row: 'd-cc',
  name: 'Two-round relay routing',
  constraints: ['the instance v_i to v_{i+1}', 'deterministic'],
  complexity: String.raw`$O(1)$ rounds`,
  summary: String.raw`Use every node as a relay. Node $v_i$ sends its $j$-th message to the relay $v_j$, and each relay forwards what it received to the destination. Every link carries one message per round.`,
  pseudocode: [
    String.raw`\textbf{1. } v_i \text{ numbers its messages } M^i_1, \dots, M^i_n`,
    String.raw`\textbf{2. } v_i \text{ sends } M^i_j \text{ to node } v_j \text{, for every } j \in [n] \quad \triangleright\ \text{round 1}`,
    String.raw`\textbf{3. } v_j \text{ receives } M^i_j \text{ from } v_i \text{ and sends it to } v_{i+1} \text{, for every } i \in [n] \quad \triangleright\ \text{round 2}`
  ],
  notes: String.raw`In step 2 each node sends one message to each node, and in step 3 each relay $v_j$ sends one message to each $v_{i+1}$. So both steps are a single round. Lenzen's routing lemma (Lenzen 2013) generalizes this: any routing problem in which every node is the source of at most $n$ messages and the destination of at most $n$ messages can be solved deterministically in $O(1)$ rounds.`
});

CATALOG.algorithms.push({
  id: 'd-routing-random',
  view: 'distributed',
  problem: 'd-routing',
  row: 'd-cc',
  name: 'Random relays',
  constraints: ['any routing instance', 'randomized (w.h.p.)'],
  complexity: String.raw`$O(\log n)$ rounds`,
  summary: String.raw`Every message first goes to a uniformly random relay, and the relays then forward everything to the destinations. With high probability no link carries more than $O(\log n)$ messages in a phase.`,
  pseudocode: [
    String.raw`\textbf{Phase 1: } v \text{ sends its } i\text{-th message to a uniformly random node } w_i`,
    String.raw`\textbf{Phase 2: } \text{every node } w \text{ sends all messages it received in Phase 1 to their destinations}`
  ],
  notes: String.raw`Let $X_{v,w}$ be the number of messages $v$ sends to $w$ in Phase 1, and $Y_{w,u}$ the number $w$ sends to $u$ in Phase 2. Both are binomial with $n$ trials and success probability $1/n$, so each exceeds $10\log n$ with probability at most $1/n^5$. By a union bound over the $2n^2$ variables, with probability at least $1 - 2/n^3$ every phase takes $O(\log n)$ rounds (a phase takes as many rounds as its largest $X_{v,w}$ or $Y_{w,u}$). The algorithm is Las Vegas: it is always correct, and its running time is $O(\log n)$ with high probability.`
});
