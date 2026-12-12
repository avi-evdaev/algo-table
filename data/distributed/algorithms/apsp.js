// Source: recitations 1-3, section 2 (APSP in CONGEST, [PRT12]) and the bonus lower bound ([FHW12, Nanongkai 14]).
CATALOG.algorithms.push({
  id: 'd-apsp-sequential',
  view: 'distributed',
  problem: 'd-apsp',
  row: 'd-congest',
  name: 'n BFS runs, one after the other',
  constraints: ['unweighted', 'simple'],
  complexity: String.raw`$O(nD)$ rounds`,
  summary: String.raw`Run the SSSP (BFS) algorithm from every vertex, one source after the other, so that no two explorations ever share an edge in the same round.`,
  pseudocode: [
    String.raw`\textbf{for each } \text{vertex } s \in V,\ \text{one after the other}:`,
    String.raw`    \text{run the SSSP (BFS) algorithm from } s \quad \triangleright\ O(D) \text{ rounds}`,
    String.raw`\textbf{return } d(v, u) \text{ for all } u \quad \triangleright\ \text{recorded by } v \text{ in the BFS from } u`
  ],
  notes: String.raw`$n$ runs of $O(D)$ rounds each. When $D = \Theta(n)$ this is $\Theta(n^2)$, which the recitation calls trivial.`
});

CATALOG.algorithms.push({
  id: 'd-apsp-pipelined',
  view: 'distributed',
  problem: 'd-apsp',
  row: 'd-congest',
  name: 'Pipelined BFS (Peleg-Roditty-Tal)',
  constraints: ['unweighted', 'deterministic'],
  complexity: String.raw`$O(n)$ rounds`,
  summary: String.raw`All BFS explorations run at the same time, but exploration number $v$ starts at time $s_0 + 2t(v)$, where $t(v)$ is the discovery time of $v$ in a DFS of a spanning tree. This staggering makes sure that two explorations never send over the same edge in the same round (no collision).`,
  pseudocode: [
    String.raw`\textbf{1. } \text{compute a BFS tree } T \text{ from a fixed vertex } v_0 \quad \triangleright\ \text{every vertex learns } n`,
    String.raw`\textbf{2. } \text{run a DFS exploration on } T`,
    String.raw`\textbf{3. } t(v) \gets \text{the discovery time of } v \text{ in the DFS}`,
    String.raw`\textbf{4. } \text{each vertex } v \text{ starts a BFS exploration from itself at time } s_0 + 2\,t(v),\ \ s_0 = 10n`,
    String.raw`\textbf{return } d(v, u) \text{ for all } u \quad \triangleright\ \text{learned from the BFS explorations}`
  ],
  notes: String.raw`Time: step 1 takes $O(D)$, step 2 takes $O(n)$, and every BFS starts by time $s_0 + 2t(v) \le 10n + 4n$ (since $t(v) \le 2n$) and finishes within $D \le n$ more rounds, so $O(n)$ in total. No collision: if explorations from $x$ and $y$ ($t(x) < t(y)$) reached $u$ in the same round, then $d_{xu} - d_{yu} = 2(t(y) - t(x))$. But $d_{xu} - d_{yu} \le d_{xy} < 2d_{xy} \le 2(t(y) - t(x))$ (triangle inequality, and $d(x,y) \le t(y) - t(x)$ for DFS times), a contradiction.`
});

CATALOG.algorithms.push({
  id: 'd-apsp-lower-bound',
  view: 'distributed',
  problem: 'd-apsp',
  row: 'd-congest',
  name: 'Lower bound (Frischknecht-Holzer-Wattenhofer, Nanongkai)',
  constraints: ['lower bound'],
  complexity: String.raw`$\Omega(n / \log n)$ rounds`,
  summary: String.raw`Any CONGEST algorithm for APSP needs $\Omega(n / \log n)$ rounds, so the $O(n)$ algorithm is nearly optimal. Idea (as presented in the recitation): build a graph $G(X)$ from a $k$-bit string $X$ held by $v_1$, such that the distances $d(s, u_i)$ reveal $X$: $d(s, u_i) = 2$ if $X_i = 1$ and $2\ell$ if $X_i = 0$. Then $s$ learning all its distances means $s$ learned $X$, which takes $\Omega(k / \log n)$ rounds because $v_1$ can send only $O(\log n)$ bits per round.`
});
