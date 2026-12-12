// Source: recitations 1-3 ("every natural problem can be solved in O(D) rounds in LOCAL by gathering the entire
// graph at every vertex, and then solving the problem locally"); the matching lower bound is the Local Claim.
// One entry per problem, same algorithm. `local` is the TeX line for the free local computation.
[
  { problem: 'd-sssp',     id: 'sssp',     bound: String.raw`$\Theta(D)$ rounds`,
    local: String.raw`\text{compute } d(s, u) \text{ for all } u \text{ (BFS from } s \text{)}` },
  { problem: 'd-apsp',     id: 'apsp',     bound: String.raw`$\Theta(D)$ rounds`,
    local: String.raw`\text{compute } d(u, w) \text{ for all pairs } u, w` },
  { problem: 'd-count',    id: 'count',    bound: String.raw`$O(D)$ rounds`,
    local: String.raw`\text{compute } n = |V|` },
  { problem: 'd-mst',      id: 'mst',      bound: String.raw`$\Theta(D)$ rounds`,
    local: String.raw`\text{compute the (unique) MST } T \text{ with Kruskal's algorithm}` },
  { problem: 'd-diameter', id: 'diameter', bound: String.raw`$\Theta(D)$ rounds`,
    local: String.raw`\text{compute } D = \max_{u, w} d(u, w)` }
].forEach(function (spec) {
  CATALOG.algorithms.push({
    id: 'd-gather-' + spec.id,
    view: 'distributed',
    problem: spec.problem,
    row: 'd-local',
    name: 'Gather the graph',
    constraints: ['solve locally'],
    complexity: spec.bound,
    summary: String.raw`Every node collects the whole input (the graph, with weights if any) within $D$ rounds, and then solves the problem by a free local computation.`,
    pseudocode: [
      String.raw`\text{gather the whole input at } v \quad \triangleright\ D \text{ rounds, as in "Learn the graph" (LOCAL)}`,
      spec.local,
      String.raw`\textbf{return } \text{the part of the output that } v \text{ must produce}`
    ],
    notes: String.raw`Upper bound $O(D)$ because messages are unbounded in LOCAL. The lower bound $\Omega(D)$ follows from the Local Claim (an indistinguishability argument): in fewer than $D$ rounds a node cannot know anything about nodes at distance $D$.`
  });
});
