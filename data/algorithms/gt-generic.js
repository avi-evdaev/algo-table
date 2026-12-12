// Source: Algorithms 2 lecture notes, section 1.1 (Goldberg-Tarjan push-relabel), course Algorithms 2.
CATALOG.algorithms.push({
  id: 'gt-generic',
  course: 2,
  problem: 'maxflow',
  row: 'n2m',
  name: 'Goldberg-Tarjan (generic push-relabel)',
  constraints: ['directed', 'preflow'],
  complexity: String.raw`$O(n^2 m)$`,
  summary: String.raw`Maintains a <i>preflow</i> (flow conservation is relaxed: every vertex other than $s$ may have an <i>excess</i> $e(u) = f(V,u) \ge 0$) together with a <i>height</i> function $h$ with $h(s) = n$, $h(t) = 0$ and $h(u) \le h(v) + 1$ for every residual edge $(u,v)$. Excess is pushed downhill, and a vertex that is stuck is lifted. It stops when no vertex other than $s,t$ has excess, and then the preflow is a maximum flow.`,
  pseudocode: [
    String.raw`\textbf{push}(u \to v): \quad \triangleright\ u \neq s,t;\ \ e(u) > 0;\ \ c_f(u,v) > 0;\ \ h(u) = h(v) + 1`,
    String.raw`    \text{send } \min\{e(u),\, c_f(u,v)\} \text{ units of flow from } u \text{ to } v`,
    String.raw`\textbf{lift}(u): \quad \triangleright\ u \neq s,t;\ \ e(u) > 0;\ \ h(u) \le h(v) \text{ for every residual edge } (u,v)`,
    String.raw`    h(u) \gets 1 + \min\{h(v) : (u,v) \in E_f\}`,
    String.raw``,
    String.raw`h(s) \gets n;\ \ h(v) \gets 0 \text{ for every } v \neq s`,
    String.raw`f(u,v) \gets 0 \text{ for every edge, except the edges leaving } s \text{, which are saturated: } f(s,v) \gets c(s,v)`,
    String.raw`\textbf{while } f \text{ is not a legal flow} \quad \triangleright\ \text{some } u \neq s,t \text{ has } e(u) > 0:`,
    String.raw`    \text{perform a push or a lift that is applicable (in any order)}`,
    String.raw`\textbf{return } f`
  ],
  notes: String.raw`<b>Correctness.</b> A vertex $u$ with $e(u) > 0$ always admits a push or a lift: if no push is possible then $h(u) \le h(v)$ for all residual edges, so a lift is possible (some residual edge leaves $u$, because the excess came in along an edge whose reverse is residual). The height function is always legal, so when the algorithm stops there is no $s$-$t$ path in $G_f$ (such a path would have length $< n$, but $h(s) = n$ and $h(t) = 0$ force at least $n$ edges). So the flow is maximum by the max-flow min-cut theorem. <b>Running time.</b> Every height is at most $2n-1$, so there are at most $2n^2$ lifts in total. There are at most $2nm$ saturating pushes (between two such pushes on the same pair $u,v$ the heights $h(u)+h(v)$ must grow by at least 2, and it is bounded by $4n-3$). For the non-saturating pushes, use the potential $\Phi = \sum_{v \text{ with excess}} h(v)$, which starts at $0$. A lift raises $\Phi$ by at most $2n-1$, so all lifts together raise it by at most $4n^3$. A saturating push raises it by at most $2n-1$ (the receiving vertex may start having excess), so all of them together raise it by at most $4mn^2$. A non-saturating push lowers $\Phi$ by at least $1$ (the sender loses its excess, and the receiver is one lower). Hence there are at most $4n^2(m+n)$ non-saturating pushes. Altogether $O(n^2 m)$ operations, since $n = O(m)$.`
});
