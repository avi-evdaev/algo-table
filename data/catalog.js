// Global registry. Every data file pushes its entries here.
// Data lives in .js files (not .json/.md) because browsers block fetch() on file://,
// and this way the page works by double-clicking index.html.
window.CATALOG = {
  // Tabs at the top of the page. Rows, problems and algorithms carry `view: '<id>'`
  // (default 'classic') and appear only on that tab.
  views: [
    // showCourse: every algorithm gets a colored dot for the course it comes from, and a legend is shown.
    // layout 'columns': each problem is a column with its own cells, sorted by complexity (best first, worst last).
    { id: 'classic',     name: 'Classic model',     rowsTitle: 'Complexity', showDiagram: true,  cellShowsComplexity: true,  showCourse: true, layout: 'columns' },
    // Distributed: rows are models, so the complexity itself must be visible in the cell.
    { id: 'distributed', name: 'Distributed model', rowsTitle: 'Model',      showDiagram: false, cellShowsComplexity: true,  showCourse: false }
  ],
  // An algorithm's `course` field is one of these ids (default 1).
  courses: [
    { id: 1, name: 'Algorithms 1', color: '#d93025' },   // red
    { id: 2, name: 'Algorithms 2', color: '#1a73e8' }    // blue
  ],
  files: [],      // set by manifest.js: data files to load, in order
  classes: [],    // { id, name, definition }   complexity-class definitions (P, NP, NP-hard, NP-complete)
  rows: [],       // { id, view, label, name?, definition?, alwaysShow? }   order here = row order in the table
  problems: [],   // { id, view, name, definition }   order here = column order in the table
  algorithms: []  // { id, view, problem, row, name, constraints, complexity, summary, pseudocode, notes }
};
