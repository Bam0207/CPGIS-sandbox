/* Step-by-step lessons with a storybook progress walk and review questions.
   Markdown:  <div class="lesson" markdown>
                <section class="lesson-step" data-step="Short label" markdown> ... </section>
                ...
              </div>
   Questions: <div class="quiz" data-answer="2" markdown>   (answer counts from 1)
                <p class="quiz-q">Question?</p>
                - option
                - option
                <p class="quiz-why">Why the answer is right.</p>
              </div>                                                          */
(function () {
  var SVGNS = 'http://www.w3.org/2000/svg';

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function svg(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function buildQuiz(q, onCorrect) {
    var answer = parseInt(q.getAttribute('data-answer'), 10) - 1;
    var list = q.querySelector('ul, ol');
    var why = q.querySelector('.quiz-why');
    if (!list) return;
    var tag = el('p', 'quiz-tag', 'Check your understanding');
    q.insertBefore(tag, q.firstChild);
    var opts = el('div', 'quiz-options');
    var items = Array.prototype.slice.call(list.children);
    var buttons = items.map(function (li, i) {
      var b = el('button', 'quiz-option');
      b.type = 'button';
      var letter = el('span', 'quiz-letter', 'ABCDEFG'[i]);
      var text = el('span', 'quiz-text');
      text.innerHTML = li.innerHTML;
      b.appendChild(letter); b.appendChild(text);
      opts.appendChild(b);
      return b;
    });
    list.parentNode.replaceChild(opts, list);
    var verdict = el('p', 'quiz-verdict');
    verdict.setAttribute('aria-live', 'polite');
    opts.parentNode.insertBefore(verdict, why || null);
    if (why) why.hidden = true;
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        buttons.forEach(function (o, j) {
          o.classList.remove('is-right', 'is-wrong');
          if (j === answer) o.classList.add('is-right');
        });
        if (i !== answer) b.classList.add('is-wrong');
        verdict.textContent = i === answer ? 'Correct!' : 'Not quite. The answer is ' + 'ABCDEFG'[answer] + '.';
        if (why) why.hidden = false;
        if (i === answer) onCorrect();
      });
    });
  }

  function buildLesson(lesson) {
    var steps = Array.prototype.slice.call(lesson.querySelectorAll(':scope > .lesson-step'));
    if (!steps.length) return;
    var key = 'cp-lesson:' + location.pathname;
    var saved = store(key) || { at: 0, done: [] };
    var done = {};
    (saved.done || []).forEach(function (i) { done[i] = true; });
    var at = Math.min(saved.at || 0, steps.length - 1);

    // ---- the walk
    var walk = el('nav', 'lesson-walk');
    walk.setAttribute('aria-label', 'Steps in this topic');
    var W = 1000, H = 150, n = steps.length;
    var pts = steps.map(function (s, i) {
      return [60 + i * (W - 120) / Math.max(1, n - 1), i % 2 ? 98 : 62];
    });
    var art = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'none', 'aria-hidden': 'true', 'class': 'lesson-walk__art' });
    art.appendChild(svg('ellipse', { cx: 160, cy: 140, rx: 200, ry: 46, fill: '#c4e58f' }));
    art.appendChild(svg('ellipse', { cx: 760, cy: 10, rx: 240, ry: 40, fill: '#c4e58f' }));
    function seg(a, b) {
      var mx = (a[0] + b[0]) / 2;
      return ' C' + mx + ' ' + a[1] + ' ' + mx + ' ' + b[1] + ' ' + b[0] + ' ' + b[1];
    }
    var d = 'M-10 ' + pts[0][1] + ' L' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < n; i++) d += seg(pts[i - 1], pts[i]);
    d += ' L' + (W + 10) + ' ' + pts[n - 1][1];
    art.appendChild(svg('path', { d: d, fill: 'none', stroke: '#fbf1d6', 'stroke-width': 18, 'stroke-linecap': 'round' }));
    var trails = [];
    for (i = 0; i < n; i++) {
      var sd = i === 0 ? 'M-10 ' + pts[0][1] + ' L' + pts[0][0] + ' ' + pts[0][1] : 'M' + pts[i - 1][0] + ' ' + pts[i - 1][1] + seg(pts[i - 1], pts[i]);
      var t = svg('path', { d: sd, fill: 'none', stroke: '#BD8B13', 'stroke-width': 5, 'stroke-linecap': 'round', 'class': 'lesson-walk__done' });
      art.appendChild(t); trails.push(t);
    }
    art.appendChild(svg('path', { d: d, fill: 'none', stroke: '#3a2416', 'stroke-width': 1.5, 'stroke-dasharray': '5 7', opacity: 0.45 }));
    [[24, 44], [40, 50], [W * 0.42, 138], [W * 0.62, 34], [W - 36, 140]].forEach(function (p) {
      art.appendChild(svg('path', { d: 'M' + p[0] + ' ' + p[1] + ' l9 -20 l9 20 Z', fill: '#2e6b45', stroke: '#1f2a24', 'stroke-width': 1.3 }));
    });
    [[W * 0.23, 26, '#d9553a'], [W * 0.82, 132, '#e8743b']].forEach(function (c) {
      art.appendChild(svg('circle', { cx: c[0], cy: c[1], r: 8, fill: c[2], stroke: '#1f2a24', 'stroke-width': 1.3 }));
    });
    walk.appendChild(art);

    var stations = steps.map(function (s, i) {
      var b = el('button', 'lesson-station');
      b.type = 'button';
      b.style.left = (pts[i][0] / W * 100) + '%';
      b.style.top = (pts[i][1] / H * 100) + '%';
      var dot = el('span', 'lesson-station__dot');
      var label = el('span', 'lesson-station__label', s.getAttribute('data-step') || ('Step ' + (i + 1)));
      b.appendChild(dot); b.appendChild(label);
      b.addEventListener('click', function () { go(i, true); });
      walk.appendChild(b);
      return b;
    });
    var sheep = el('span', 'lesson-walk__sheep');
    sheep.setAttribute('aria-hidden', 'true');
    sheep.innerHTML = '<svg width="34" height="26" viewBox="0 0 34 26"><ellipse cx="16" cy="13" rx="11" ry="8" fill="#fff" stroke="#3a2416" stroke-width="1.6"/><circle cx="9" cy="9" r="4" fill="#fff" stroke="#3a2416" stroke-width="1.4"/><circle cx="20" cy="7" r="4.5" fill="#fff" stroke="#3a2416" stroke-width="1.4"/><ellipse cx="28" cy="13" rx="4.5" ry="4" fill="#3a2416"/><path d="M11 20 v5 M21 20 v5" stroke="#3a2416" stroke-width="2"/></svg>';
    walk.appendChild(sheep);
    var count = el('p', 'lesson-count');
    var bar = el('div', 'lesson-bar');
    bar.appendChild(walk); bar.appendChild(count);
    lesson.insertBefore(bar, lesson.firstChild);

    // ---- step controls
    steps.forEach(function (s, i) {
      s.setAttribute('aria-label', 'Step ' + (i + 1) + ' of ' + n + ': ' + (s.getAttribute('data-step') || ''));
      var quizzes = Array.prototype.slice.call(s.querySelectorAll('.quiz'));
      quizzes.forEach(function (q) {
        buildQuiz(q, function () { done[i] = true; save(); paint(); });
      });
      // two columns: the reading on the left, the question and buttons on the right
      var main = el('div', 'lesson-main');
      var side = el('aside', 'lesson-side');
      Array.prototype.slice.call(s.childNodes).forEach(function (c) {
        if (quizzes.indexOf(c) === -1) main.appendChild(c);
      });
      quizzes.forEach(function (q) { side.appendChild(q); });
      s.appendChild(main); s.appendChild(side);
      var nav = el('div', 'lesson-nav');
      var back = el('button', 'lesson-btn lesson-btn--back', 'Back');
      back.type = 'button'; back.disabled = i === 0;
      back.addEventListener('click', function () { go(i - 1, true); });
      var next = el('button', 'lesson-btn lesson-btn--next', i === n - 1 ? 'Finish topic' : 'Next: ' + (steps[i + 1].getAttribute('data-step') || 'next step'));
      next.type = 'button';
      next.addEventListener('click', function () {
        done[i] = true;
        if (i < n - 1) go(i + 1, true); else { save(); paint(); }
      });
      nav.appendChild(back); nav.appendChild(next);
      side.appendChild(nav);
    });

    function save() {
      store(key, { at: at, done: Object.keys(done).map(Number) });
    }
    var dir = '';
    function paint() {
      steps.forEach(function (s, i) {
        s.hidden = i !== at;
        s.classList.remove('is-enter-next', 'is-enter-back');
        if (i === at && dir) { void s.offsetWidth; s.classList.add(dir === 'next' ? 'is-enter-next' : 'is-enter-back'); }
      });
      dir = '';
      stations.forEach(function (b, i) {
        b.classList.toggle('is-current', i === at);
        b.classList.toggle('is-done', !!done[i] && i !== at);
        b.setAttribute('aria-current', i === at ? 'step' : 'false');
        b.querySelector('.lesson-station__dot').textContent = done[i] && i !== at ? '✓' : String(i + 1);
      });
      trails.forEach(function (t, i) { t.style.opacity = i <= at ? 1 : 0; });
      sheep.style.left = 'calc(' + (pts[at][0] / W * 100) + '% - 17px)';
      sheep.style.top = 'calc(' + (pts[at][1] / H * 100) + '% - 50px)';
      count.textContent = 'Step ' + (at + 1) + ' of ' + n;
    }
    function go(i, focus) {
      var to = Math.max(0, Math.min(n - 1, i));
      dir = to > at ? 'next' : to < at ? 'back' : '';
      at = to;
      save(); paint();
      window.dispatchEvent(new Event('resize'));          // lets maps inside a step size themselves
      if (focus) {
        var h = steps[at].querySelector('h2, h3');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        var top = lesson.getBoundingClientRect().top + window.scrollY - 60;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }
    function openHash() {
      if (!location.hash) return;
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      for (var k = 0; k < steps.length; k++) {
        if (steps[k].contains(target)) { go(k, false); target.scrollIntoView(); return; }
      }
    }
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (e.altKey || e.ctrlKey || e.metaKey || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) return;
      if (e.key === 'ArrowRight' && at < n - 1) { done[at] = true; go(at + 1, true); }
      else if (e.key === 'ArrowLeft' && at > 0) go(at - 1, true);
    });
    lesson.classList.add('is-ready');
    paint();
    openHash();
    window.addEventListener('hashchange', openHash);
  }

  function init() {
    document.querySelectorAll('.lesson:not(.is-ready)').forEach(buildLesson);
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(init);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
