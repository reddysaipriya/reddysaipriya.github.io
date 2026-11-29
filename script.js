/* =====================================================================
   script.js  -  builds the resume page from config.js
   You normally never need to edit this file.
   ===================================================================== */
(function () {
  'use strict';

  var cfg = window.RESUME_CONFIG;
  if (!cfg) {
    document.getElementById('sections').textContent = 'config.js did not load.';
    return;
  }
  var site = cfg.site || {};

  /* ---------- colour themes ----------
     Each theme gives every section its own colour (by section id).
     "hero" is the gradient behind your name. Pick the default in
     config.js -> site.colorTheme. A section's own "color" in config.js
     always wins over the theme. */
  var THEMES = {
    vibrant: {
      label: 'Vibrant', swatch: '#e2366b',
      hero: ['#0b1026', '#1d1450', '#3a0f4f'],
      colors: {
        summary: '#6d4aff', experience: '#0f9d8a', 'lab-projects': '#e2366b', 'python-tools': '#2f6fe0',
        'academic-projects': '#9b4dca', skills: '#0891b2', 'core-knowledge': '#16a34a', training: '#ea7a0c',
        education: '#c58a00', certifications: '#d63aa0', strengths: '#65a30d', languages: '#0284c7'
      }
    },
    cyber: {
      label: 'Cyber', swatch: '#14d3c3',
      hero: ['#020812', '#04203a', '#002a2a'],
      colors: {
        summary: '#14b8a6', experience: '#06b6d4', 'lab-projects': '#ef4444', 'python-tools': '#3b82f6',
        'academic-projects': '#8b5cf6', skills: '#22d3ee', 'core-knowledge': '#10b981', training: '#f59e0b',
        education: '#eab308', certifications: '#ec4899', strengths: '#84cc16', languages: '#0ea5e9'
      }
    },
    ocean: {
      label: 'Ocean', swatch: '#1e6fd9',
      hero: ['#03132b', '#062e5c', '#0a4a7a'],
      colors: {
        summary: '#1e6fd9', experience: '#0e7490', 'lab-projects': '#1d4ed8', 'python-tools': '#0369a1',
        'academic-projects': '#4f46e5', skills: '#0891b2', 'core-knowledge': '#0d9488', training: '#2563eb',
        education: '#0284c7', certifications: '#4338ca', strengths: '#0f766e', languages: '#1e40af'
      }
    },
    sunset: {
      label: 'Sunset', swatch: '#f0632a',
      hero: ['#1f0a12', '#4a1023', '#6b2a12'],
      colors: {
        summary: '#e8502e', experience: '#d9480f', 'lab-projects': '#c2255c', 'python-tools': '#e67700',
        'academic-projects': '#a61e4d', skills: '#f08c00', 'core-knowledge': '#d6336c', training: '#e8590c',
        education: '#b45309', certifications: '#be185d', strengths: '#c2410c', languages: '#db2777'
      }
    },
    forest: {
      label: 'Forest', swatch: '#2f9e44',
      hero: ['#04140c', '#0b2e1b', '#1d3a14'],
      colors: {
        summary: '#2f9e44', experience: '#087f5b', 'lab-projects': '#5c940d', 'python-tools': '#0b7285',
        'academic-projects': '#2b8a3e', skills: '#099268', 'core-knowledge': '#37b24d', training: '#74a120',
        education: '#8a6d12', certifications: '#1c7c54', strengths: '#66a80f', languages: '#0c8599'
      }
    },
    mono: {
      label: 'Classic', swatch: '#334155',
      hero: ['#0b0f17', '#1e2533', '#2a3242'],
      colors: {}  // every section uses the classic slate colour
    }
  };
  var MONO_COLOR = '#334155';
  // website headings borrow the colour of a related content section
  var ALIAS = { about: 'summary', projects: 'lab-projects', contact: 'certifications' };
  var FALLBACK = ['#6d4aff', '#0f9d8a', '#e2366b', '#2f6fe0', '#ea7a0c', '#16a34a', '#d63aa0', '#0891b2'];

  /* ---------- icons (simple line drawings, 24x24) ---------- */
  var ICONS = {
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6',
    briefcase: 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
    code: 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16',
    bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
    chip: 'M5 5h14v14H5z M9 9h6v6H9z M9 2v3 M15 2v3 M9 19v3 M15 19v3 M2 9h3 M2 15h3 M19 9h3 M19 15h3',
    lock: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    cap: 'M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5 M22 9v6',
    award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M8.5 13.5L7 22l5-3 5 3-1.5-8.5',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z',
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
    mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
    phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z',
    pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    download: 'M12 3v12 M7 10l5 5 5-5 M4 21h16',
    moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
    sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
    menu: 'M4 6h16 M4 12h16 M4 18h16',
    arrow: 'M5 12h14 M13 6l6 6-6 6',
    close: 'M6 6l12 12 M18 6L6 18',
    copy: 'M9 9h11v11H9z M5 15H4V4h11v1',
    check: 'M5 12l5 5 9-10'
  };
  var DEFAULT_ICON = {
    summary: 'user', experience: 'briefcase', 'lab-projects': 'shield', 'python-tools': 'code',
    'academic-projects': 'bulb', skills: 'chip', 'core-knowledge': 'lock', training: 'target',
    education: 'cap', certifications: 'award', strengths: 'star', languages: 'globe',
    about: 'user', projects: 'shield', contact: 'mail'
  };

  /* ---------- helpers ---------- */
  function isOn(x) { return !!x && x.enabled !== false; }
  function safeUrl(u) { return u && /^(https?:|mailto:|tel:)/i.test(u) ? u : ''; }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function el(tag, opts, kids) {
    var n = document.createElement(tag);
    opts = opts || {};
    if (opts.cls) n.className = opts.cls;
    if (opts.text != null) n.textContent = opts.text;
    if (opts.attrs) Object.keys(opts.attrs).forEach(function (k) { n.setAttribute(k, opts.attrs[k]); });
    (kids || []).forEach(function (k) { if (k) n.appendChild(k); });
    return n;
  }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function icon(name, cls) {
    var d = ICONS[name] || ICONS.link;
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('class', 'ic' + (cls ? ' ' + cls : ''));
    var p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', d);
    s.appendChild(p);
    return s;
  }

  /* ---------- sections ---------- */
  var sectionNodes = [];   // {node, section(group), index}
  var DATA = {};
  (cfg.sections || []).filter(isOn).forEach(function (s) { DATA[s.id] = s; });

  function shell(g, index) {
    var card = typeof g.card === 'boolean' ? g.card : site.sectionCards !== false;
    var node = el('section', { cls: 'sec reveal' + (card ? '' : ' sec-plain'), attrs: { id: g.id } });
    node.appendChild(el('div', { cls: 'sec-head' }, [
      el('span', { cls: 'sec-icon' }, [icon(g.icon || DEFAULT_ICON[g.id] || 'star')]),
      el('h2', { cls: 'sec-title', text: g.title })
    ]));
    sectionNodes.push({ node: node, section: g, index: index });
    return node;
  }
  function subTitle(s) { return el('h3', { cls: 'sub-title', text: s.shortTitle || s.title }); }

  /* content builders: return a node, or null if there is nothing to show */
  var C = {};
  C.text = function (s) {
    var paras = (s.paragraphs || (s.text ? [s.text] : [])).filter(Boolean);
    if (!paras.length) return null;
    return el('div', { cls: 'lead-wrap' }, paras.map(function (p) { return el('p', { cls: 'lead', text: p }); }));
  };
  function logoNode(company, file) {
    var mono = el('span', { cls: 'logo logo-mono', text: (company || '?').trim().charAt(0).toUpperCase(), attrs: { 'aria-hidden': 'true' } });
    if (!file) return mono;
    var img = el('img', { cls: 'logo', attrs: { src: file, alt: company + ' logo' } });
    img.addEventListener('error', function () { img.replaceWith(mono); });
    return img;
  }
  C.timeline = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    var line = el('div', { cls: 'timeline' });
    items.forEach(function (it) {
      if (Array.isArray(it.roles)) {           // a company with one or more roles
        var roles = it.roles.filter(isOn);
        if (!roles.length) return;
        var loc = site.showLocations ? it.location : '';
        var box = el('article', { cls: 'tl-item company' }, [
          el('span', { cls: 'tl-dot', attrs: { 'aria-hidden': 'true' } }),
          el('div', { cls: 'tl-card' }, [
            el('div', { cls: 'co-head' }, [
              logoNode(it.company, it.logo),
              el('div', {}, [
                el('h3', { cls: 'co-name', text: it.company || '' }),
                el('div', { cls: 'item-sub', text: [roles.length > 1 ? roles.length + ' roles' : '', loc].filter(Boolean).join(' · ') })
              ])
            ]),
            el('div', { cls: 'roles' + (roles.length > 1 ? ' roles-multi' : '') }, roles.map(function (r) {
              var role = el('div', { cls: 'role-item' }, [
                el('div', { cls: 'tl-head' }, [el('h4', { cls: 'item-title', text: r.title || '' }), r.period ? el('span', { cls: 'badge', text: r.period }) : null])
              ]);
              var bl = (r.bullets || []).filter(Boolean);
              if (bl.length) role.appendChild(el('ul', { cls: 'bullets' }, bl.map(function (b) { return el('li', { text: b }); })));
              return role;
            }))
          ])
        ]);
        line.appendChild(box);
        return;
      }
      var sub = [it.subtitle, site.showLocations ? it.location : ''].filter(Boolean).join(' · ');
      var card = el('article', { cls: 'tl-item' }, [
        el('span', { cls: 'tl-dot', attrs: { 'aria-hidden': 'true' } }),
        el('div', { cls: 'tl-card' }, [
          el('div', { cls: 'tl-head' }, [el('h3', { cls: 'item-title', text: it.title || '' }), it.period ? el('span', { cls: 'badge', text: it.period }) : null]),
          sub ? el('div', { cls: 'item-sub', text: sub }) : null
        ])
      ]);
      var bullets = (it.bullets || []).filter(Boolean);
      if (bullets.length) card.lastChild.appendChild(el('ul', { cls: 'bullets' }, bullets.map(function (b) { return el('li', { text: b }); })));
      line.appendChild(card);
    });
    return line.children.length ? line : null;
  };
  function projectCard(it, s, k) {
    var card = el('button', { cls: 'card', attrs: { type: 'button', 'data-cat': s.id, 'aria-haspopup': 'dialog' } }, [
      el('div', { cls: 'card-top' }, [
        el('span', { cls: 'card-num', text: String(k + 1).padStart(2, '0') }),
        el('h3', { cls: 'item-title', text: it.title || '' })
      ]),
      it.description ? el('p', { cls: 'card-desc', text: it.description }) : null
    ]);
    var tags = (it.tags || []).filter(Boolean);
    if (tags.length) card.appendChild(el('div', { cls: 'tags' }, tags.map(function (t) { return el('span', { cls: 'tag', text: t }); })));
    card.appendChild(el('span', { cls: 'card-more no-print' }, [document.createTextNode('View details '), icon('arrow')]));
    card.addEventListener('click', function () { openProject(it, s); });
    return card;
  }
  C.cards = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    return el('div', { cls: 'cards' }, items.map(function (it, k) { return projectCard(it, s, k); }));
  };
  C.tagGroups = function (s) {
    var groups = (s.groups || []).filter(isOn).map(function (g) { return { title: g.title, items: (g.items || []).filter(isOn) }; }).filter(function (g) { return g.items.length; });
    if (!groups.length) return null;
    return el('div', { cls: 'groups' }, groups.map(function (g) {
      return el('div', { cls: 'group' }, [
        g.title ? el('h3', { cls: 'sub-title', text: g.title }) : null,
        el('div', { cls: 'tags' }, g.items.map(function (x) { return el('span', { cls: 'tag', text: x.name }); }))
      ]);
    }));
  };
  C.pills = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    return el('div', { cls: 'tags' }, items.map(function (x) { return el('span', { cls: 'tag tag-soft', text: x.name }); }));
  };
  C.list = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    return el('ul', { cls: 'plain-list' }, items.map(function (x) {
      return el('li', {}, [el('span', { cls: 'li-title', text: x.title || '' }), x.meta ? el('span', { cls: 'li-meta', text: x.meta }) : null]);
    }));
  };
  function content(id) {
    var s = DATA[id];
    if (!s || !C[s.type]) return null;
    var n = C[s.type](s);
    return n ? { s: s, node: n } : null;
  }
  /* every content section is drawn on its own; short ones (pills, lists) sit side by side as tiles */
  function renderSections() {
    var root = document.getElementById('sections');
    var rendered = [];
    var tileRow = null;
    (cfg.sections || []).filter(isOn).forEach(function (s, i) {
      var inner = C[s.type] ? C[s.type](s) : null;
      if (!inner) return;                              // nothing to show: no heading, no gap
      var tile = s.type === 'pills' || s.type === 'list';
      var node = shell(s, i);
      if (tile) node.classList.add('sec-tile');
      node.appendChild(inner);
      if (tile) {
        if (!tileRow) { tileRow = el('div', { cls: 'tile-row' }); root.appendChild(tileRow); }
        tileRow.appendChild(node);
      } else {
        tileRow = null;
        root.appendChild(node);
      }
      rendered.push(s.id);
    });

    // rows of 3 or more short sections: keep the first on the left and stack the rest on the right,
    // so a short box (e.g. Languages) sits right under another (Strengths) instead of leaving a gap
    Array.prototype.forEach.call(root.querySelectorAll('.tile-row'), function (row) {
      if (row.children.length < 3) return;
      var stack = el('div', { cls: 'tile-stack' });
      Array.prototype.slice.call(row.children, 1).forEach(function (n) { stack.appendChild(n); });
      row.appendChild(stack);
    });

    var c = cfg.contact;
    if (isOn(c)) {
      var node = shell({ id: 'contact', title: c.title || 'Contact', card: c.card }, rendered.length);
      node.classList.add('no-print');
      if (c.text) node.appendChild(el('p', { cls: 'lead', text: c.text }));
      var mail = ((cfg.header && cfg.header.contacts) || []).filter(function (x) { return isOn(x) && /^mailto:/i.test(x.href || ''); })[0];
      var form = typeof c.formUrl === 'string' && /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/i.test(c.formUrl) ? c.formUrl : '';
      if (form) node.appendChild(el('div', { cls: 'form-wrap' }, [el('iframe', { cls: 'form-frame', attrs: { src: form, title: 'Contact form', loading: 'lazy', height: String(c.formHeight || 820) } })]));
      if (mail) node.appendChild(el('div', { cls: 'contact-actions' }, [
        el('a', { cls: 'btn btn-solid', attrs: { href: mail.href } }, [icon('mail'), document.createTextNode(' ' + mail.value)]),
        copyButton(mail.value)
      ]));
      root.appendChild(node);
      rendered.push('contact');
    }

    // top menu: one short link per group in config "menu"; it jumps to the group's first section
    var items = [];
    (cfg.menu || []).filter(isOn).forEach(function (g) {
      var ids = (g.include || []).filter(function (id) { return rendered.indexOf(id) > -1; });
      if (ids.length) items.push({ id: ids[0], title: g.title, members: ids });
    });
    var grouped = [].concat.apply([], items.map(function (x) { return x.members; }));
    rendered.forEach(function (id) {               // sections not in any group still get a link
      if (grouped.indexOf(id) > -1) return;
      var s = DATA[id] || { title: (cfg.contact && cfg.contact.title) || 'Contact' };
      items.push({ id: id, title: s.navLabel || s.title, members: [id] });
    });
    return items;
  }

  /* resume download: real file first, print-to-PDF as the fallback */
  function saveFile(file) {
    var a = el('a', { attrs: { href: file, download: file.split('/').pop() } });
    document.body.appendChild(a); a.click(); a.remove();
  }
  // true/false via callback: does a file next to index.html exist? (works for file:// pages)
  function fileExistsLocally(file, cb) {
    var link = document.createElement('link');
    if (!(link.relList && link.relList.supports && link.relList.supports('preload'))) { cb(true); return; }  // cannot check: just try the download
    var finished = false;
    function end(ok) { if (finished) return; finished = true; link.remove(); cb(ok); }
    link.rel = 'preload'; link.as = 'fetch'; link.href = file + (file.indexOf('?') > -1 ? '&' : '?') + 't=' + Date.now();
    link.onload = function () { end(true); };
    link.onerror = function () { end(false); };
    setTimeout(function () { end(true); }, 3000);                 // no answer: try the download anyway
    document.head.appendChild(link);
  }
  function downloadResume(file) {
    if (!file) { window.print(); return; }
    if (location.protocol === 'file:' || !window.fetch) {
      // opened from your computer: fetch() cannot read local files, so ask the browser to preload it instead
      fileExistsLocally(file, function (ok) { if (ok) saveFile(file); else window.print(); });
      return;
    }
    fetch(file, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var type = (r.headers.get('content-type') || '').toLowerCase();
      if (r.ok && !/text\/html/.test(type)) saveFile(file); else window.print();
    }).catch(function () { window.print(); });
  }

  /* copy-to-clipboard button (used for the email in Contact) */
  function copyButton(textToCopy) {
    var label = el('span', { text: 'Copy email' });
    var b = el('button', { cls: 'btn btn-copy', attrs: { type: 'button', 'aria-label': 'Copy email address ' + textToCopy } }, [icon('copy'), label]);
    var live = el('span', { cls: 'sr-only', attrs: { 'aria-live': 'polite' } });
    function done(ok) {
      b.replaceChild(icon(ok ? 'check' : 'copy'), b.firstChild);
      label.textContent = ok ? 'Copied!' : 'Press Ctrl+C';
      live.textContent = ok ? 'Email address copied' : '';
      b.classList.toggle('copied', ok);
      clearTimeout(b._t);
      b._t = setTimeout(function () { b.replaceChild(icon('copy'), b.firstChild); label.textContent = 'Copy email'; b.classList.remove('copied'); }, 2000);
    }
    function fallback() {
      var ta = el('textarea', { attrs: { readonly: '', 'aria-hidden': 'true' } });
      ta.value = textToCopy; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      done(ok);
    }
    b.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(textToCopy).then(function () { done(true); }, fallback);
      else fallback();
    });
    var wrap = el('span', { cls: 'copy-wrap' }, [b, live]);
    return wrap;
  }

  /* ---------- project details pop-up ---------- */
  var modal;
  function openProject(it, s) {
    if (!modal) {
      modal = el('dialog', { cls: 'modal', attrs: { 'aria-labelledby': 'modal-title' } });
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
      document.body.appendChild(modal);
    }
    var hit = sectionNodes.filter(function (x) { return x.section.id === s.id; })[0];
    modal.style.setProperty('--c', hit ? getComputedStyle(hit.node).getPropertyValue('--c') : 'var(--accent)');
    modal.textContent = '';
    var d = it.details || {};
    var close = el('button', { cls: 'icon-btn modal-close', attrs: { type: 'button', 'aria-label': 'Close' } }, [icon('close')]);
    close.addEventListener('click', function () { modal.close(); });
    var body = el('div', { cls: 'modal-body' }, [
      el('span', { cls: 'card-cat', text: s.shortTitle || s.title }),
      el('h3', { cls: 'modal-title', text: it.title || '', attrs: { id: 'modal-title' } }),
      it.description ? el('p', { cls: 'modal-lead', text: it.description }) : null,
      d.problem ? el('div', { cls: 'm-block' }, [el('h4', { text: 'The problem' }), el('p', { text: d.problem })]) : null,
      (d.points || []).length ? el('div', { cls: 'm-block' }, [el('h4', { text: 'What I built' }), el('ul', { cls: 'bullets' }, d.points.map(function (p) { return el('li', { text: p }); }))]) : null,
      d.outcome ? el('div', { cls: 'm-block' }, [el('h4', { text: 'Result' }), el('p', { text: d.outcome })]) : null,
      ((d.tech || it.tags || []).length) ? el('div', { cls: 'm-block' }, [el('h4', { text: 'Tools and topics' }), el('div', { cls: 'tags' }, (d.tech || it.tags).map(function (t) { return el('span', { cls: 'tag', text: t }); }))]) : null
    ]);
    var href = safeUrl(it.link);
    if (href) body.appendChild(el('a', { cls: 'btn btn-solid', attrs: { href: href, target: '_blank', rel: 'noopener noreferrer' } }, [document.createTextNode('View project '), icon('arrow')]));
    modal.appendChild(close);
    modal.appendChild(body);
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
    close.focus();
  }

  /* ---------- theme ---------- */
  function sectionColor(theme, s, i) {
    if (s.color) return s.color;
    if (theme === THEMES.mono) return MONO_COLOR;
    return theme.colors[s.id] || theme.colors[ALIAS[s.id]] || FALLBACK[i % FALLBACK.length];
  }
  function applyTheme(name) {
    var t = THEMES[name] ? name : 'vibrant';
    var theme = THEMES[t];
    var root = document.documentElement;
    root.setAttribute('data-palette', t);
    root.style.setProperty('--hero-a', theme.hero[0]);
    root.style.setProperty('--hero-b', theme.hero[1]);
    root.style.setProperty('--hero-c', theme.hero[2]);
    root.style.setProperty('--accent', theme === THEMES.mono ? MONO_COLOR : theme.swatch);
    sectionNodes.forEach(function (x) { x.node.style.setProperty('--c', sectionColor(theme, x.section, x.index)); });
    Array.prototype.forEach.call(document.querySelectorAll('.nav-link, .sub-link'), function (a) {
      var hit = sectionNodes.filter(function (x) { return x.section.id === a.getAttribute('data-target'); })[0];
      if (hit) a.style.setProperty('--c', sectionColor(theme, hit.section, hit.index));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.swatch'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme') === t ? 'true' : 'false');
    });
    store('resume-palette', t);
  }
  function buildThemePicker() {
    var box = document.getElementById('theme-picker');
    if (site.showThemePicker === false) { box.remove(); return; }
    Object.keys(THEMES).forEach(function (k) {
      var b = el('button', { cls: 'swatch', attrs: { type: 'button', 'data-theme': k, title: THEMES[k].label + ' theme', 'aria-label': THEMES[k].label + ' theme' } });
      b.style.setProperty('--sw', THEMES[k].swatch);
      b.addEventListener('click', function () { applyTheme(k); });
      box.appendChild(b);
    });
  }

  /* ---------- light / dark ---------- */
  function setMode(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    var btn = document.getElementById('mode-btn');
    btn.textContent = '';
    btn.appendChild(icon(mode === 'dark' ? 'sun' : 'moon'));
    store('resume-mode', mode);
  }
  function initMode() {
    var saved = store('resume-mode');
    var pref = site.mode === 'dark' || site.mode === 'light' ? site.mode
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setMode(saved === 'dark' || saved === 'light' ? saved : pref);
    document.getElementById('mode-btn').addEventListener('click', function () {
      setMode(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- hero ---------- */
  function contactIcon(label) {
    var l = (label || '').toLowerCase();
    if (l.indexOf('mail') > -1) return icon('mail');
    if (l.indexOf('phone') > -1 || l.indexOf('mobile') > -1) return icon('phone');
    if (l.indexOf('location') > -1 || l.indexOf('address') > -1) return icon('pin');
    if (l.indexOf('github') > -1) return icon('code');
    if (l.indexOf('linkedin') > -1) return el('span', { cls: 'ic ic-text', text: 'in', attrs: { 'aria-hidden': 'true' } });
    return icon('link');
  }
  function countItems(ids) {
    var total = 0;
    (cfg.sections || []).filter(isOn).forEach(function (s) {
      if (ids.indexOf(s.id) === -1) return;
      if (s.groups) (s.groups || []).filter(isOn).forEach(function (g) { total += (g.items || []).filter(isOn).length; });
      else total += (s.items || []).filter(isOn).length;
    });
    return total;
  }
  function renderHero() {
    var hero = document.getElementById('hero');
    var h = cfg.header;
    if (!isOn(h)) { document.getElementById('top').remove(); return; }

    var text = el('div', { cls: 'hero-text' });
    if (h.greeting) text.appendChild(el('p', { cls: 'hello', text: h.greeting }));
    text.appendChild(el('h1', { cls: 'name', text: h.name || '' }));
    if (h.title) text.appendChild(el('p', { cls: 'role', text: h.title }));
    var lines = (h.taglines || []).filter(Boolean);
    if (lines.length) {
      var typed = el('span', { cls: 'typed' });
      text.appendChild(el('p', { cls: 'tagline' }, [el('span', { cls: 'prompt', text: '> ' }), typed, el('span', { cls: 'caret', attrs: { 'aria-hidden': 'true' } })]));
      typeLoop(typed, lines);
    }

    // contacts: public ones plus PRIVATE ones from config.private.js (local only)
    var contacts = (h.contacts || []).slice();
    var priv = window.RESUME_PRIVATE;
    if (priv && Array.isArray(priv.contacts)) {
      priv.contacts.forEach(function (c) {
        var pos = typeof c.insertAt === 'number' ? Math.min(c.insertAt, contacts.length) : contacts.length;
        contacts.splice(pos, 0, c);
      });
    }
    contacts = contacts.filter(function (c) { return isOn(c) && c.website !== false; });
    if (contacts.length) {
      text.appendChild(el('ul', { cls: 'contacts' }, contacts.map(function (c) {
        var href = safeUrl(c.href);
        var inner = [contactIcon(c.label), el('span', { cls: 'contact-value', text: c.value })];
        var node = href ? el('a', { cls: 'chip', attrs: Object.assign({ href: href, title: c.label }, /^https?:/i.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, inner)
          : el('span', { cls: 'chip', attrs: { title: c.label } }, inner);
        return el('li', {}, [node]);
      })));
    }

    // buttons
    var actions = el('div', { cls: 'hero-actions no-print' });
    // Download Resume: your own resume file (site.resumeFile) if it exists, otherwise print this page as a PDF
    var file = [site.resumeFile, site.pdfFile].filter(function (f) { return typeof f === 'string' && /^[\w\-./ ]+\.(pdf|docx?)$/i.test(f) && f.indexOf('..') === -1; })[0] || '';
    var pbtn = el('button', { cls: 'btn btn-primary', attrs: { type: 'button', title: file ? 'Downloads my resume' : 'Opens the print dialog. Choose "Save as PDF".' } }, [icon('download'), document.createTextNode(' Download Resume')]);
    pbtn.addEventListener('click', function () { downloadResume(file); });
    actions.appendChild(pbtn);
    var mail = contacts.filter(function (c) { return /^mailto:/i.test(c.href || ''); })[0];
    if (mail) actions.appendChild(el('a', { cls: 'btn btn-ghost', attrs: { href: mail.href } }, [icon('mail'), document.createTextNode(' Contact me')]));
    text.appendChild(actions);

    // stats (counted from config.js, so they are always true)
    var stats = (h.stats || []).filter(isOn).map(function (st) {
      var v = typeof st.value === 'number' ? st.value : countItems(st.countSections || []);
      return v ? { v: v, label: st.label } : null;
    }).filter(Boolean);
    if (stats.length) {
      text.appendChild(el('div', { cls: 'stats no-print' }, stats.map(function (st) {
        var num = el('span', { cls: 'stat-num', text: '0' });
        num.dataset.target = st.v;
        return el('div', { cls: 'stat' }, [num, el('span', { cls: 'stat-label', text: st.label })]);
      })));
    }
    hero.appendChild(text);

    // photo (config: header.photo) or initials badge
    var photoWrap = el('div', { cls: 'hero-photo' });
    if (h.photo) {
      var img = el('img', { attrs: { src: h.photo, alt: 'Photo of ' + (h.name || ''), loading: 'eager' } });
      img.addEventListener('error', function () { img.replaceWith(initials(h.name)); });
      photoWrap.appendChild(img);
    } else photoWrap.appendChild(initials(h.name));
    hero.appendChild(photoWrap);

    document.getElementById('brand').textContent = h.name || '';
  }
  function initials(name) {
    var t = (name || '').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
    return el('div', { cls: 'initials', text: t, attrs: { 'aria-hidden': 'true' } });
  }

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function typeLoop(node, lines) {
    if (reduced) { node.textContent = lines.join(' · '); return; }
    var li = 0, ci = 0, del = false;
    (function tick() {
      var full = lines[li];
      ci += del ? -1 : 1;
      node.textContent = full.slice(0, ci);
      var wait = del ? 35 : 75;
      if (!del && ci === full.length) { del = true; wait = 1600; }
      else if (del && ci === 0) { del = false; li = (li + 1) % lines.length; wait = 350; }
      setTimeout(tick, wait);
    })();
  }

  function countUp() {
    Array.prototype.forEach.call(document.querySelectorAll('.stat-num'), function (n) {
      var target = +n.dataset.target;
      if (reduced) { n.textContent = target; return; }
      var start = null;
      requestAnimationFrame(function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / 1200);
        n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      });
    });
  }

  /* ---------- animated network background (hero) ---------- */
  function heroCanvas() {
    var c = document.getElementById('hero-bg');
    if (!c || !c.getContext || site.animatedBackground === false) { if (c) c.remove(); return; }
    var ctx = c.getContext('2d'), pts = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), running = true;
    function size() {
      var r = c.getBoundingClientRect();
      W = r.width; H = r.height;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, Math.max(28, W * H / 16000)));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var col = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6d4aff';
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduced) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 14000) {
            ctx.globalAlpha = (1 - d / 14000) * .5;
            ctx.strokeStyle = col; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.globalAlpha = .9; ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (running && !reduced) requestAnimationFrame(draw);
    }
    size();
    window.addEventListener('resize', function () { size(); if (reduced) draw(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        var was = running; running = e[0].isIntersecting;
        if (running && !was && !reduced) requestAnimationFrame(draw);
      }).observe(c);
    }
    draw();
  }

  /* ---------- navigation ---------- */
  function buildNav(visible) {
    var nav = document.getElementById('nav');
    visible.forEach(function (s) {
      var members = s.members || [s.id];
      var item = el('div', { cls: 'nav-item' + (members.length > 1 ? ' has-sub' : '') });
      var top = el('a', { cls: 'nav-link', attrs: { href: '#' + s.id, 'data-target': s.id } }, [el('span', { cls: 'nav-dot' }), document.createTextNode(s.navLabel || s.title)]);
      item.appendChild(top);
      if (members.length > 1) {
        // drop-down list of the sections inside this group
        top.setAttribute('aria-haspopup', 'true');
        top.appendChild(el('span', { cls: 'caret-down', attrs: { 'aria-hidden': 'true' } }));
        item.appendChild(el('div', { cls: 'dropdown', attrs: { role: 'menu', 'aria-label': (s.navLabel || s.title) + ' sections' } }, members.map(function (id) {
          var sec = DATA[id];
          var label = sec ? sec.title : ((cfg.contact && cfg.contact.title) || 'Contact');
          return el('a', { cls: 'sub-link', attrs: { href: '#' + id, 'data-target': id, role: 'menuitem' } }, [el('span', { cls: 'nav-dot' }), document.createTextNode(label)]);
        })));
      }
      nav.appendChild(item);
    });
    var menuBtn = document.getElementById('menu-btn');
    menuBtn.appendChild(icon('menu'));
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a) { document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); if (a.classList.contains('sub-link')) a.blur(); }
    });
    if ('IntersectionObserver' in window) {
      var links = {}, owner = {};
      Array.prototype.forEach.call(nav.querySelectorAll('.nav-link'), function (a) { links[a.getAttribute('data-target')] = a; });
      visible.forEach(function (g) { (g.members || [g.id]).forEach(function (id) { owner[id] = links[g.id]; }); });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          var a = owner[en.target.id];
          if (a) a.classList.add('active');
          Array.prototype.forEach.call(nav.querySelectorAll('.sub-link'), function (x) { x.classList.toggle('active', x.getAttribute('data-target') === en.target.id); });
        });
      }, { rootMargin: '-35% 0px -60% 0px' });
      Object.keys(owner).forEach(function (id) { var n = document.getElementById(id); if (n) io.observe(n); });
    }

    var bar = document.getElementById('navbar');
    function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 10); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) { Array.prototype.forEach.call(nodes, function (n) { n.classList.add('shown'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('shown'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
    // printing must show everything, even sections not yet scrolled to
    window.addEventListener('beforeprint', function () { Array.prototype.forEach.call(nodes, function (n) { n.classList.add('shown'); }); });
  }

  function renderFooter() {
    var f = document.getElementById('footer');
    if (site.showFooter === false) { f.remove(); return; }
    f.textContent = '© ' + new Date().getFullYear() + ' ' + ((cfg.header && cfg.header.name) || '');
  }

  /* ---------- go ---------- */
  if (site.title) document.title = site.title;
  var meta = document.querySelector('meta[name="description"]');
  if (meta && site.description) meta.setAttribute('content', site.description);

  initMode();
  renderHero();
  var visible = renderSections();
  buildNav(visible);
  buildThemePicker();
  var savedPalette = store('resume-palette');
  applyTheme(site.showThemePicker !== false && THEMES[savedPalette] ? savedPalette : (site.colorTheme || 'vibrant'));
  renderFooter();
  heroCanvas();
  reveal();
  countUp();
})();
