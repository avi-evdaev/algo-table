// Rows = complexity classes, in display order (top to bottom).
// Free-form on purpose: bounds in n and m don't form a clean total order, so you choose the order.
// `label` is LaTeX between $...$. Algorithms point at a row by `id`.
// Convention everywhere: n = |V|, m = |E|. Parameterized rows say what k is in the algorithm's notes.
CATALOG.rows.push(
  { id: 'one-eval',      label: String.raw`$1$ evaluation of $p$` },
  { id: 'n-plus-m',      label: String.raw`$O(n+m)$` },
  { id: 'n2',            label: String.raw`$O(n^2)$` },
  { id: 'n2-log-n',      label: String.raw`$O(n^2 \log n)$` },
  { id: 'n2-log3-n',     label: String.raw`$O(n^2 \log^3 n)$` },
  { id: 'm-plus-n-log-n', label: String.raw`$O(m + n \log n)$` },
  { id: 'm-log-n',       label: String.raw`$O(m \log n)$` },
  { id: 'm-sqrt-n',      label: String.raw`$O(m \sqrt{n})$` },
  { id: 'nm',            label: String.raw`$O(nm)$` },
  { id: 'nm-log-n',      label: String.raw`$O(nm \log n)$` },
  { id: 'nm-log-nM',     label: String.raw`$O(nm \log(nM))$` },
  { id: 'n3',            label: String.raw`$O(n^3)$` },
  { id: 'n2m',           label: String.raw`$O(n^2 m)$` },
  { id: 'n-m2',          label: String.raw`$O(nm^2)$` },
  { id: 'n4',            label: String.raw`$O(n^4)$` },
  { id: 'n4-log-n',      label: String.raw`$O(n^4 \log n)$` },
  { id: 'mn3-log-n',     label: String.raw`$O(m n^3 \log n)$` },
  { id: 'mcf-strong',    label: String.raw`$O(n^2 m^3 \log n)$` },
  { id: 'aug-search',    label: String.raw`$O(n \cdot T_{\mathrm{aug}})$` },
  { id: 'pseudo-poly',   label: String.raw`pseudo-polynomial` },
  { id: 'm-fstar',       label: String.raw`$O(m \cdot |f^*|)$` },
  { id: 'fpt-2k',        label: String.raw`$O(2^k \cdot m)$` }
);
