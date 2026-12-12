// `definition` is HTML with LaTeX in $...$ (inline) or $$...$$ (display).
// String.raw keeps backslashes as written, so type LaTeX normally.
CATALOG.problems.push({
  id: 'maxflow',
  complexityClass: 'P',
  name: 'Maximum Flow',
  definition: String.raw`
<p><b>Input.</b> A directed graph $G = (V, E)$ with $n = |V|$, $m = |E|$, a source $s \in V$, a sink $t \in V$ with $s \neq t$, and a capacity function $c : E \to \mathbb{R}_{\ge 0}$.</p>
<p><b>Feasible flow.</b> A function $f : E \to \mathbb{R}$ such that</p>
<ul>
  <li>capacity: $0 \le f(e) \le c(e)$ for every $e \in E$,</li>
  <li>conservation: $\sum_{(u,v) \in E} f(u,v) = \sum_{(v,w) \in E} f(v,w)$ for every $v \in V \setminus \{s, t\}$.</li>
</ul>
<p><b>Value.</b> $|f| = \sum_{(s,v) \in E} f(s,v) - \sum_{(u,s) \in E} f(u,s)$.</p>
<p><b>Output.</b> A feasible flow $f$ maximizing $|f|$.</p>
`
});
