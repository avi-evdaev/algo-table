// Source: Algorithms 2 recitation 3 (algorithm IsZero, Schwartz-Zippel theorem), course Algorithms 2.
CATALOG.algorithms.push({
  id: 'poly-iszero',
  course: 2,
  problem: 'poly-identity',
  row: 'one-eval',
  name: 'IsZero (random evaluation)',
  constraints: ['randomized (Monte Carlo)', 'error ≤ 1/2, one-sided', 'error ≤ 2^-t after t runs'],
  complexity: String.raw`one evaluation of $p$ (plus $O(n)$ to draw the point)`,
  summary: String.raw`Evaluate $p$ at a uniformly random point of $U^n$, where $U \subseteq \mathbb{F}$ is a set with $|U| \ge 2d$. If the value is $0$ answer "True" ($p \equiv 0$), otherwise "False". The error is one-sided: if $p \equiv 0$ the answer is always correct; if $p \not\equiv 0$ the answer is wrong (a non-zero polynomial vanishing at the chosen point) with probability at most $d/|U| \le 1/2$.`,
  pseudocode: [
    String.raw`\textbf{IsZero}(p): \quad \triangleright\ p \text{ of degree} \le d \text{ over } \mathbb{F}, \text{ given as an oracle}`,
    String.raw`    \text{choose } U \subseteq \mathbb{F} \text{ with } |U| \ge 2d \quad \triangleright\ \text{e.g. } U = \{1, 2, \dots, 2d\}`,
    String.raw`    \text{draw } \bar{a} = (a_1, \dots, a_n) \text{ uniformly at random from } U^n`,
    String.raw`    \textbf{if } p(\bar{a}) = 0:\ \textbf{return } \text{True}`,
    String.raw`    \textbf{else}:\ \textbf{return } \text{False}`,
    String.raw``,
    String.raw`\textbf{Amplification:} \text{ run IsZero } t \text{ times with independent random points;}`,
    String.raw`    \textbf{return } \text{True} \text{ only if all } t \text{ runs return True}`
  ],
  notes: String.raw`<b>Probability.</b> $\Pr[\text{error}] = \Pr[\text{IsZero}(p) = \text{True} \mid p \not\equiv 0] = \Pr_{\bar{a} \in U^n}[p(\bar{a}) = 0] \le \dfrac{d \cdot |U|^{n-1}}{|U|^n} = \dfrac{d}{|U|} \le \dfrac{1}{2}$. A "False" answer is always right, because it comes with a point $\bar{a}$ where $p(\bar{a}) \neq 0$. With $t$ independent runs the error drops to $2^{-t}$ at the cost of $t$ evaluations. <b>Schwartz-Zippel theorem.</b> A non-zero polynomial of degree at most $d$ over $\mathbb{F}$ has at most $d \cdot |U|^{n-1}$ roots in $U^n$. Proof by induction on $n$: for $n = 1$ a non-zero polynomial of degree $\le d$ in one variable has at most $d$ roots. For the step, write $p = p_0 + p_1 x_n + \dots + p_k x_n^k$ with $p_k \not\equiv 0$ the leading coefficient, a polynomial in $n-1$ variables of degree at most $d-k$. A point $(a_1, \dots, a_n)$ is a root in two cases. (1) $p_k(a_1, \dots, a_{n-1}) = 0$: by induction at most $(d-k)|U|^{n-2}$ such prefixes, each with $|U|$ choices of $a_n$, so at most $(d-k)|U|^{n-1}$ roots. (2) $p_k(a_1, \dots, a_{n-1}) \neq 0$: then $p$ is a non-zero polynomial of degree $k$ in $x_n$, so at most $k$ roots for $a_n$, giving at most $k\,|U|^{n-1}$ roots. Total at most $d\,|U|^{n-1}$.`
});
