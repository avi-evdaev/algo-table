(function () {
  'use strict';
  var C = window.CATALOG;
  var errors = [];
  var SVG_NS = 'http://www.w3.org/2000/svg';

  // Where each class's problem names are stacked in the diagram (viewBox 0 0 900 345).
  // Geometry: NP ellipse and NP-hard ellipse overlap; the overlap is NP-complete.
  // P sits inside NP and does not touch NP-hard (this assumes P != NP).
  var ZONES = {
    'P':                { x: 170, y: 122 },
    'NP-intermediate':  { x: 170, y: 268 },
    'NP-complete':      { x: 475, y: 110 },
    'NP-hard':          { x: 755, y: 110 }
  };
  var ROW_HEIGHT = 21;
  var MAX_SINGLE_COLUMN = 4;  // more problems than this in one zone: use two columns
  var COLUMN_OFFSET = 62;     // horizontal distance of each column from the zone's center

  // Tabs. Items without a `view` belong to the first tab ('classic').
  var DEFAULT_VIEW = 'classic';
  var activeViewId = DEFAULT_VIEW;
  // The selected algorithm: an array with zero or one id (kept as an array so the rendering code stays simple).
  var selectedAlgoIds = [];
  var HINT = '<p class="hint">Click a column name for the exact problem definition, a row name for its definition ' +
             '(where available), or click an algorithm inside a cell to see it. ' +
             'Click the selected algorithm again to deselect it.</p>';
  function viewOf(item) { return item.view || DEFAULT_VIEW; }
  function inView(list, viewId) { return list.filter(function (x) { return viewOf(x) === viewId; }); }
  function currentView() {
    return C.views.filter(function (v) { return v.id === activeViewId; })[0];
  }

  // Sequential load keeps data-file order (= row/column order) deterministic.
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }

  function loadAll() {
    return C.files.reduce(function (chain, file) {
      return chain.then(function () { return loadScript(file); });
    }, Promise.resolve());
  }

  function validate() {
    var rowIds = {}, problemIds = {}, algoIds = {};
    var viewIds = {};
    C.views.forEach(function (v) { viewIds[v.id] = true; });
    C.rows.forEach(function (r) {
      if (rowIds[r.id]) errors.push('Duplicate row id: ' + r.id);
      if (!viewIds[viewOf(r)]) errors.push('Row "' + r.id + '": unknown view "' + r.view + '"');
      rowIds[r.id] = r;
    });
    C.problems.forEach(function (p) {
      if (problemIds[p.id]) errors.push('Duplicate problem id: ' + p.id);
      if (!viewIds[viewOf(p)]) errors.push('Problem "' + p.id + '": unknown view "' + p.view + '"');
      problemIds[p.id] = p;
      // Not fatal: the column still renders, it just is not drawn in the diagram.
      // Only the classic tab has the diagram.
      // complexityClass 'none' = deliberately not drawn (e.g. a randomized problem not known to be in P or NP).
      if (viewOf(p) === 'classic' && p.complexityClass !== 'none' && !ZONES[p.complexityClass]) {
        errors.push('Problem "' + p.id + '": complexityClass must be one of ' + Object.keys(ZONES).join(', ') +
                    ' (got "' + p.complexityClass + '"); it is missing from the diagram');
      }
    });
    // Invalid algorithms are dropped so one typo does not hide the whole table.
    C.algorithms = C.algorithms.filter(function (a) {
      var ok = true;
      if (algoIds[a.id]) { errors.push('Duplicate algorithm id: ' + a.id); ok = false; }
      algoIds[a.id] = true;
      if (!problemIds[a.problem]) { errors.push('Algorithm "' + a.id + '": unknown problem "' + a.problem + '"'); ok = false; }
      if (!rowIds[a.row]) { errors.push('Algorithm "' + a.id + '": unknown row "' + a.row + '"'); ok = false; }
      if (a.course && !C.courses.some(function (c) { return c.id === a.course; })) {
        errors.push('Algorithm "' + a.id + '": unknown course "' + a.course + '"');
        ok = false;
      }
      // A cell exists only inside one tab: problem, row and algorithm must agree on it.
      if (ok && (viewOf(problemIds[a.problem]) !== viewOf(rowIds[a.row]) || viewOf(a) !== viewOf(rowIds[a.row]))) {
        errors.push('Algorithm "' + a.id + '": its view, its problem\'s view and its row\'s view must be the same');
        ok = false;
      }
      return ok;
    });
  }

  function showErrors() {
    var box = document.getElementById('errors');
    box.innerHTML = '';
    errors.forEach(function (msg) {
      var d = document.createElement('div');
      d.textContent = msg;
      box.appendChild(d);
    });
    box.hidden = errors.length === 0;
  }

  function renderMath(el) {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false // a bad formula shows in red instead of breaking the page
    });
  }

  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function algosIn(problemId, rowId) {
    return C.algorithms.filter(function (a) { return a.problem === problemId && a.row === rowId; });
  }

  function svgEl(tag, attrs, text) {
    var e = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // A class name in the diagram opens that class's definition (data/classes.js).
  function addClassLabel(svg, classId, x, y) {
    var cls = C.classes.filter(function (c) { return c.id === classId; })[0];
    var label = svgEl('text', { 'class': 'zone-label', x: x, y: y }, classId);
    if (!cls) {
      errors.push('No definition in data/classes.js for class "' + classId + '"');
      showErrors();
    } else {
      label.setAttribute('class', 'zone-label clickable');
      label.setAttribute('tabindex', 0);
      label.setAttribute('role', 'button');
      var open = function () {
        showClass(cls);
        document.getElementById('detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      label.addEventListener('click', open);
      label.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    }
    svg.appendChild(label);
  }

  function showClass(cls) {
    clearSelection();
    var d = document.getElementById('detail');
    d.innerHTML = '';
    d.appendChild(el('h2', null, cls.name));
    var body = el('div');
    body.innerHTML = cls.definition; // author-controlled content
    d.appendChild(body);
    renderMath(d);
  }

  function renderDiagram() {
    var svg = document.getElementById('diagram');
    svg.innerHTML = '';

    // Drawn back to front; translucent fills make the overlap (NP-complete) visible.
    svg.appendChild(svgEl('ellipse', { 'class': 'zone zone-np',  cx: 330, cy: 180, rx: 300, ry: 150 }));
    svg.appendChild(svgEl('ellipse', { 'class': 'zone zone-nph', cx: 600, cy: 180, rx: 280, ry: 150 }));
    svg.appendChild(svgEl('ellipse', { 'class': 'zone zone-p',   cx: 170, cy: 160, rx: 125, ry: 85 }));

    addClassLabel(svg, 'NP', 330, 20);
    addClassLabel(svg, 'NP-hard', 755, 38);
    addClassLabel(svg, 'NP-complete', 475, 75);
    addClassLabel(svg, 'P', 170, 98);

    // A zone with many problems is laid out in two columns so the names stay inside the ellipse.
    var drawn = inView(C.problems, 'classic').filter(function (p) { return ZONES[p.complexityClass]; });
    var zoneCount = {};
    drawn.forEach(function (p) { zoneCount[p.complexityClass] = (zoneCount[p.complexityClass] || 0) + 1; });
    var nextRow = {};
    drawn.forEach(function (p) {
      var zone = ZONES[p.complexityClass];
      var index = nextRow[p.complexityClass] || 0;
      nextRow[p.complexityClass] = index + 1;
      var total = zoneCount[p.complexityClass];
      var twoColumns = total > MAX_SINGLE_COLUMN;
      var rowsPerColumn = twoColumns ? Math.ceil(total / 2) : total;
      var column = twoColumns ? Math.floor(index / rowsPerColumn) : 0;
      var rowInColumn = twoColumns ? index % rowsPerColumn : index;
      var x = zone.x + (twoColumns ? (column === 0 ? -COLUMN_OFFSET : COLUMN_OFFSET) : 0);

      var label = svgEl('text', {
        'class': 'dprob', x: x, y: zone.y + rowInColumn * ROW_HEIGHT,
        tabindex: 0, role: 'button'
      }, p.name);
      var open = function () {
        var th = document.querySelector('[data-problem="' + p.id + '"]'); // a column header, in either layout
        showProblem(p, th);
        // The detail panel sits beside the table, possibly below the fold.
        document.getElementById('detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      label.addEventListener('click', open);
      label.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
      svg.appendChild(label);
    });
  }

  // Opening a column / row / class definition replaces the panel, so the algorithm selection ends too.
  function clearSelection() {
    selectedAlgoIds = [];
    document.querySelectorAll('.selected').forEach(function (n) { n.classList.remove('selected'); });
    document.querySelectorAll('.chip[aria-pressed="true"]').forEach(function (n) { n.setAttribute('aria-pressed', 'false'); });
  }

  function showProblem(problem, th) {
    clearSelection();
    th.classList.add('selected');
    var d = document.getElementById('detail');
    d.innerHTML = '';
    d.appendChild(el('h2', null, problem.name));
    var body = el('div');
    body.innerHTML = problem.definition; // author-controlled content
    d.appendChild(body);
    renderMath(d);
  }

  function showRow(row, th) {
    clearSelection();
    th.classList.add('selected');
    var d = document.getElementById('detail');
    d.innerHTML = '';
    d.appendChild(el('h2', null, row.name || row.label.replace(/<[^>]*>/g, '')));
    var body = el('div');
    body.innerHTML = row.definition; // author-controlled content
    d.appendChild(body);
    renderMath(d);
  }

  // Each pseudocode line is a TeX math-mode string typeset by KaTeX on its own.
  // Indentation = leading spaces in the data file (4 spaces per level); an empty string is a blank line.
  // Separate lines (not one big formula) so the algorithm keeps its line structure and wraps nowhere.
  var SPACES_PER_LEVEL = 4;
  function renderPseudocode(lines) {
    var box = el('div', 'pseudocode');
    lines.forEach(function (raw) {
      var text = raw.trim();
      var row = el('div', text ? 'pline' : 'pline blank');
      if (text) {
        var level = Math.floor((raw.length - raw.replace(/^ +/, '').length) / SPACES_PER_LEVEL);
        row.style.paddingLeft = (level * 1.6) + 'em';
        if (window.katex) {
          try {
            window.katex.render(text, row, { displayMode: false, throwOnError: true });
          } catch (err) {
            // Show the broken line as plain text and report it, instead of hiding the algorithm.
            row.textContent = text;
            row.classList.add('perror');
            errors.push('Pseudocode TeX error: ' + err.message);
            showErrors();
          }
        } else {
          row.textContent = text;
        }
      }
      box.appendChild(row);
    });
    return box;
  }

  // Shrinks each pseudocode box's font until its widest line fits the popup width.
  // KaTeX cannot wrap inside \text{...}, so scaling is the reliable way to show whole lines.
  var MIN_PSEUDOCODE_SCALE = 0.6; // below this the text is unreadable; the box scrolls sideways instead
  function fitPseudocode(root) {
    root.querySelectorAll('.pseudocode').forEach(function (box) {
      var scale = 1;
      box.style.fontSize = '';
      // Two passes: padding does not scale with the font, so one pass slightly overshoots.
      for (var pass = 0; pass < 2; pass++) {
        if (box.scrollWidth <= box.clientWidth) break;
        scale = Math.max(MIN_PSEUDOCODE_SCALE, scale * (box.clientWidth / box.scrollWidth) * 0.98);
        box.style.fontSize = scale + 'em';
      }
    });
  }

  window.addEventListener('resize', function () { fitPseudocode(document.getElementById('detail')); });
  // KaTeX web fonts load late and change text widths, so measure again once they are ready.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { fitPseudocode(document.getElementById('detail')); });
  }

  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }

  // The course an algorithm comes from; an algorithm without a `course` field is from course 1.
  function courseOf(a) {
    var id = a.course || 1;
    return C.courses.filter(function (c) { return c.id === id; })[0];
  }
  function courseDot(course) {
    var dot = el('span', 'course-dot');
    dot.style.background = course.color;
    dot.title = course.name;
    return dot;
  }
  function viewConfig(viewId) { return C.views.filter(function (v) { return v.id === viewId; })[0]; }

  function renderAlgoBox(a) {
    var problem = byId(C.problems, a.problem), row = byId(C.rows, a.row);
    var box = el('section', 'algo');
    box.appendChild(el('h3', null, a.name));
    var where = el('p', 'where'); // each algorithm says where it sits: the panel may mix several cells
    where.innerHTML = problem.name + ' &middot; ' + row.label;
    if (viewConfig(viewOf(a)).showCourse) {
      var course = courseOf(a);
      where.appendChild(courseDot(course));
      where.appendChild(document.createTextNode(' ' + course.name));
    }
    box.appendChild(where);
    (a.constraints || []).forEach(function (c) {
      box.appendChild(el('span', c.indexOf('lower bound') === 0 ? 'tag lb' : 'tag', c));
    });
    var cx = el('p');
    cx.innerHTML = '<b>Complexity:</b> ' + a.complexity;
    box.appendChild(cx);
    if (a.summary) { var s = el('p'); s.innerHTML = a.summary; box.appendChild(s); }
    if (a.pseudocode && a.pseudocode.length) box.appendChild(renderPseudocode(a.pseudocode));
    if (a.notes) { var n = el('p'); n.innerHTML = a.notes; box.appendChild(n); }
    return box;
  }

  // The panel shows the selected algorithm (at most one; see toggleAlgo).
  function showSelection() {
    var d = document.getElementById('detail');
    if (!selectedAlgoIds.length) { d.innerHTML = HINT; return; }
    d.innerHTML = '';
    C.algorithms.filter(function (a) { return selectedAlgoIds.indexOf(a.id) >= 0; })
      .forEach(function (a) { d.appendChild(renderAlgoBox(a)); });
    renderMath(d);
    fitPseudocode(d); // after renderMath: it must measure the final text
  }

  function markSelectedChips() {
    document.querySelectorAll('.chip').forEach(function (chip) {
      var on = selectedAlgoIds.indexOf(chip.getAttribute('data-algo')) >= 0;
      chip.classList.toggle('selected', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  // Single selection: clicking an algorithm selects it and deselects the previous one;
  // clicking the selected algorithm again deselects it. (Selection is per algorithm, not per cell.)
  function toggleAlgo(id) {
    // A column/row definition in the panel is being replaced, so drop its highlight.
    document.querySelectorAll('.selected:not(.chip)').forEach(function (n) { n.classList.remove('selected'); });
    selectedAlgoIds = selectedAlgoIds.indexOf(id) >= 0 ? [] : [id];
    markSelectedChips();
    showSelection();
  }

  // One clickable block for one algorithm. `complexityHtml`, when given, is shown on its first line.
  function buildChip(a, view, complexityHtml) {
    var chip = el('div', 'chip');
    chip.setAttribute('data-algo', a.id);
    chip.tabIndex = 0; // keyboard access
    chip.setAttribute('role', 'button');
    chip.setAttribute('aria-pressed', selectedAlgoIds.indexOf(a.id) >= 0 ? 'true' : 'false');
    if (selectedAlgoIds.indexOf(a.id) >= 0) chip.classList.add('selected');
    chip.addEventListener('click', function () { toggleAlgo(a.id); });
    chip.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAlgo(a.id); }
    });
    if (view.showCourse) chip.appendChild(courseDot(courseOf(a))); // corner dot: visible without selecting
    if (complexityHtml) {
      var cx = el('span', 'cx');
      cx.innerHTML = complexityHtml;
      chip.appendChild(cx);
      chip.appendChild(document.createElement('br'));
    }
    chip.appendChild(el('span', 'name', a.name));
    chip.appendChild(document.createElement('br'));
    (a.constraints || []).forEach(function (c) {
      chip.appendChild(el('span', c.indexOf('lower bound') === 0 ? 'tag lb' : 'tag', c));
    });
    return chip;
  }

  // "columns" layout: every problem is its own column with its own number of cells (no shared rows, no empty cells).
  // The cells of a column are ordered by complexity, best first, so the worst complexity is at the bottom.
  // The order is the order of the rows in the data (data/rows.js), which is one hand-chosen order for all
  // complexities (asymptotic bounds in n and m are not always comparable); equal rows keep the data-file order.
  function renderColumns(view) {
    var box = document.getElementById('columns');
    box.innerHTML = '';
    var rows = inView(C.rows, view.id);
    var rank = {};
    rows.forEach(function (r, i) { rank[r.id] = i; });
    inView(C.problems, view.id).forEach(function (p) {
      var col = el('div', 'column');
      var head = el('div', 'column-head');
      head.setAttribute('data-problem', p.id);
      var btn = el('button', null, p.name);
      btn.type = 'button';
      btn.addEventListener('click', function () { showProblem(p, head); });
      head.appendChild(btn);
      col.appendChild(head);

      C.algorithms
        .filter(function (a) { return a.problem === p.id; })
        .map(function (a, position) { return { a: a, position: position }; })
        .sort(function (x, y) { return (rank[x.a.row] - rank[y.a.row]) || (x.position - y.position); })
        .forEach(function (item) {
          col.appendChild(buildChip(item.a, view, byId(rows, item.a.row).label));
        });
      box.appendChild(col);
    });
    renderMath(box);
  }

  function renderTable() {
    var view = currentView();
    var isColumns = view.layout === 'columns';
    document.getElementById('table').hidden = isColumns;
    document.getElementById('columns').hidden = !isColumns;
    if (isColumns) { renderColumns(view); return; }

    var problems = inView(C.problems, view.id);
    var rows = inView(C.rows, view.id);
    var table = document.getElementById('table');
    table.innerHTML = '';
    table.className = 'view-' + view.id; // lets the stylesheet style one tab differently

    var head = el('tr');
    head.appendChild(el('th', 'corner', view.rowsTitle + ' \\ Problem'));
    problems.forEach(function (p) {
      var th = el('th', 'problem');
      th.setAttribute('data-problem', p.id);
      var btn = el('button', null, p.name);
      btn.type = 'button';
      btn.addEventListener('click', function () { showProblem(p, th); });
      th.appendChild(btn);
      head.appendChild(th);
    });
    var thead = el('thead');
    thead.appendChild(head);
    table.appendChild(thead);

    var tbody = el('tbody');
    rows.forEach(function (row) {
      var hasAny = problems.some(function (p) { return algosIn(p.id, row.id).length > 0; });
      if (!hasAny && !row.alwaysShow) return;

      var tr = el('tr');
      var rh = el('th');
      rh.innerHTML = row.label;
      if (row.definition) { // e.g. a distributed model: clicking its name shows its definition
        rh.className = 'clickable';
        rh.tabIndex = 0;
        rh.setAttribute('role', 'button');
        var openRow = function () { showRow(row, rh); };
        rh.addEventListener('click', openRow);
        rh.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRow(); }
        });
      }
      tr.appendChild(rh);

      problems.forEach(function (p) {
        var algos = algosIn(p.id, row.id);
        var td = el('td', algos.length ? 'filled' : 'empty');
        algos.forEach(function (a) {
          td.appendChild(buildChip(a, view, view.cellShowsComplexity ? a.complexity : null));
        });
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    renderMath(table);
  }

  // "red = Algorithms 1, blue = Algorithms 2": the meaning of the corner dots, shown above the table.
  function renderLegend(view) {
    var legend = document.getElementById('legend');
    legend.innerHTML = '';
    legend.hidden = !view.showCourse;
    if (!view.showCourse) return;
    legend.appendChild(el('strong', null, 'Course:'));
    C.courses.forEach(function (course) {
      var item = el('span', 'legend-item');
      item.appendChild(courseDot(course));
      item.appendChild(document.createTextNode(course.name));
      legend.appendChild(item);
    });
  }

  function setView(viewId) {
    activeViewId = viewId;
    var view = currentView();
    document.querySelectorAll('#tabs .tab').forEach(function (b) {
      var isActive = b.getAttribute('data-view') === viewId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    document.getElementById('diagram-wrap').hidden = !view.showDiagram;
    renderLegend(view);
    selectedAlgoIds = [];
    document.getElementById('detail').innerHTML = HINT;
    // Remember the tab in the URL so a reload (or a shared link) opens the same tab.
    // Some browsers refuse history changes on file:// pages; the tab then just is not remembered.
    try { history.replaceState(null, '', '#' + viewId); } catch (err) { /* not remembered, harmless */ }
    renderTable();
  }

  function renderTabs() {
    var nav = document.getElementById('tabs');
    nav.innerHTML = '';
    C.views.forEach(function (v) {
      var b = el('button', 'tab', v.name);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('data-view', v.id);
      b.addEventListener('click', function () { setView(v.id); });
      nav.appendChild(b);
    });
  }

  loadAll().then(function () {
    validate();
    showErrors();
    renderDiagram();
    renderMath(document.getElementById('reference')); // the definitions under the table are static HTML with math
    renderTabs();
    var fromHash = location.hash.replace('#', '');
    setView(C.views.some(function (v) { return v.id === fromHash; }) ? fromHash : DEFAULT_VIEW);
  }).catch(function (err) {
    errors.push(err.message);
    showErrors();
  });
})();
