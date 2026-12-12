// Source: Algorithms 2 recitation 2 ("A fast implementation of Goldberg's algorithm"), course Algorithms 2.
CATALOG.algorithms.push({
  id: 'gt-highest-label',
  course: 2,
  problem: 'maxflow',
  row: 'n3',
  name: 'Goldberg-Tarjan (highest-label, discharge)',
  constraints: ['directed', 'preflow'],
  complexity: String.raw`$O(n^3)$`,
  summary: String.raw`The same push-relabel algorithm, but always working on the overflowing vertex of maximum height and discharging it completely (pushing and lifting it until it has no excess). With the data structures described in the notes, every push and lift is $O(1)$, and the number of non-saturating pushes drops to $O(n^3)$.`,
  pseudocode: [
    String.raw`\textbf{discharge}(u):`,
    String.raw`    \textbf{while } e(u) > 0:`,
    String.raw`        \textbf{if } \text{some edge } (u,v) \text{ is admissible } (c_f(u,v) > 0 \text{ and } h(u) = h(v) + 1):`,
    String.raw`            \text{push}(u \to v)`,
    String.raw`        \textbf{else}:`,
    String.raw`            \text{lift}(u)`,
    String.raw``,
    String.raw`\text{initialize } h \text{ and } f \text{ as in the generic algorithm}`,
    String.raw`\textbf{while } \text{there is an overflowing vertex } (u \neq s,t \text{ with } e(u) > 0):`,
    String.raw`    u \gets \text{an overflowing vertex of maximum height}`,
    String.raw`    \text{discharge}(u)`,
    String.raw`\textbf{return } f`
  ],
  notes: String.raw`<b>Implementation (all operations $O(1)$).</b> (1) The overflowing vertices are kept in an array of lists $B[0..2n-1]$ by height, and $H$ is the height of the highest non-empty list. (2) Every vertex $u$ has a list $N(u)$ of all its neighbors in either direction, and a pointer $\mathit{current}(u)$ into it. A push/lift step for $u$ with $v = \mathit{current}(u)$: if $(u,v)$ is admissible, push; else if $v$ is not the last in $N(u)$, advance $\mathit{current}(u)$; else lift $u$ and reset $\mathit{current}(u)$ to the start of $N(u)$. (It is valid because a lift never leaves an admissible edge before the pointer.) <b>Running time.</b> Every call to discharge ends with at most one non-saturating push (the last operation). Between two consecutive calls to $\mathrm{discharge}(u)$ at least one lift happens: when $\mathrm{discharge}(u)$ ends, $u$ has no excess and all overflowing vertices have height at most $h(u)$ (it was the highest). For $u$ to be overflowing again, a vertex of height $h(u)+1$ must push to it, so the maximum height $H$ of an overflowing vertex has to grow, and only a lift can do that (pushes go down). There are at most $2n^2$ lifts, so $O(n^3)$ calls to discharge and $O(n^3)$ non-saturating pushes. Saturating pushes: $O(nm)$. Lifts and pointer scans: $O(nm)$ in total, because $u$ is lifted $O(n)$ times and each lift rescans $N(u)$. Total $O(n^3)$, since $m = O(n^2)$.`
});
