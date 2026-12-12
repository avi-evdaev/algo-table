// Source: Algorithms 1 booklet (pp. 75-77, p. 87) and formula page.
CATALOG.algorithms.push({
  id: 'flow-matching',
  problem: 'matching',
  row: 'nm',
  name: 'Matching via max flow (Ford-Fulkerson)',
  constraints: ['bipartite'],
  complexity: String.raw`$O(nm)$`,
  summary: String.raw`Reduce to maximum flow on a unit-capacity network. Integral flows correspond exactly to matchings, and $|f| = |M|$.`,
  pseudocode: [
    String.raw`\textbf{Input: } \text{bipartite } G = (L \cup R, E)`,
    String.raw`\textbf{1. } \text{Build the flow network } N' = (G', s, t, c):`,
    String.raw`    V' = L \cup R \cup \{s, t\}`,
    String.raw`    E' = \{(s,u) : u \in L\} \cup \{(u,v) : \{u,v\} \in E,\ u \in L,\ v \in R\} \cup \{(v,t) : v \in R\}`,
    String.raw`    c(e) = 1 \text{ for every } e \in E'`,
    String.raw`\textbf{2. } \text{Run Ford-Fulkerson on } N' \text{ to obtain an integral maximum flow } f`,
    String.raw`\textbf{3. } \textbf{return } M = \{\{u,v\} : f(u,v) = 1\}`
  ],
  notes: String.raw`The maximum flow value is at most $\min\{|L|, |R|\} = O(n)$, and every Ford-Fulkerson iteration raises the flow by at least 1 and costs $O(m)$. Total: $O(nm)$.`
});
