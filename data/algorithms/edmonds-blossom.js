// Source: Edmonds, "Paths, trees, and flowers", 1965. https://en.wikipedia.org/wiki/Blossom_algorithm
// The O(n^3) bound is the Gabow / Lawler implementation (per lecture notes by K. Mehlhorn, MPI).
CATALOG.algorithms.push({
  id: 'edmonds-blossom',
  problem: 'matching',
  row: 'n3',
  name: 'Edmonds (blossom)',
  constraints: ['general graphs'],
  complexity: String.raw`$O(n^3)$`,
  summary: String.raw`Repeatedly finds an augmenting path with respect to the current matching $M$ and flips it. In general graphs an odd cycle (a <i>blossom</i>) can hide augmenting paths, so blossoms are contracted to a single vertex during the search.`,
  pseudocode: [
    String.raw`M \gets \emptyset`,
    String.raw`\textbf{repeat:}`,
    String.raw`    P \gets \text{FindAugmentingPath}(G, M)`,
    String.raw`    \textbf{if } P = \mathit{none}: \textbf{return } M`,
    String.raw`    M \gets M \oplus P`,
    String.raw``,
    String.raw`\text{FindAugmentingPath}(G, M):`,
    String.raw`    F \gets \text{forest whose roots are the free vertices of } G \quad \triangleright\ \text{roots are "even"}`,
    String.raw`    \textbf{while } \text{there is an even vertex } v \in F \text{ with an unprocessed edge } \{v,w\} \notin M:`,
    String.raw`        \textbf{if } w \notin F:`,
    String.raw`            x \gets \text{the vertex matched to } w`,
    String.raw`            \text{add } \{v,w\} \text{ and } \{w,x\} \text{ to } F \quad \triangleright\ w \text{ becomes odd, } x \text{ becomes even}`,
    String.raw`        \textbf{else if } w \text{ is odd}: \text{skip}`,
    String.raw`        \textbf{else} \quad \triangleright\ w \text{ is even}`,
    String.raw`            \textbf{if } w \text{ is in a different tree than } v:`,
    String.raw`                \textbf{return } \text{the path } \mathit{root}(v) \to v,\ w \to \mathit{root}(w) \quad \triangleright\ \text{augmenting path}`,
    String.raw`            \textbf{else} \quad \triangleright\ \text{same tree: the cycle } B \text{ is a blossom}`,
    String.raw`                G' \gets G / B,\ \ M' \gets M / B \quad \triangleright\ \text{contract } B \text{ to one vertex}`,
    String.raw`                P' \gets \text{FindAugmentingPath}(G', M')`,
    String.raw`                \textbf{if } P' \neq \mathit{none}: \textbf{return } P' \text{ lifted back to } G \text{ (expand } B \text{)}`,
    String.raw`    \textbf{return } \mathit{none}`
  ],
  notes: String.raw`At most $n/2$ augmentations are needed. A direct implementation of Edmonds' algorithm runs in $O(mn^2)$ (often cited as $O(n^4)$ for dense graphs); Gabow and Lawler improved it to $O(n^3)$. Faster algorithms for general graphs exist (Micali-Vazirani, $O(m\sqrt{n})$) but are considerably more involved.`
});
