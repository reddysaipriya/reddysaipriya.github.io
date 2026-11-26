/* =====================================================================
   script.js  -  builds the resume page from config.js
   You normally never need to edit this file.
   ===================================================================== */
(function () {
  'use strict';

  var cfg = window.RESUME_CONFIG;
  if (!cfg) {
    document.getElementById('page').textContent = 'config.js did not load.';
    return;
  }

  /* ---------- helpers ---------- */

  // An item/section is shown unless it is explicitly set to enabled: false
  function isOn(x) { return !!x && x.enabled !== false; }

  // Only allow safe link types
  function safeUrl(u) {
    if (!u) return '';
    return /^(https?:|mailto:|tel:)/i.test(u) ? u : '';
  }

  // Tiny DOM builder (uses textContent, never innerHTML)
  function el(tag, opts, kids) {
    var n = document.createElement(tag);
    opts = opts || {};
    if (opts.cls) n.className = opts.cls;
    if (opts.text != null) n.textContent = opts.text;
    if (opts.attrs) Object.keys(opts.attrs).forEach(function (k) { n.setAttribute(k, opts.attrs[k]); });
    (kids || []).forEach(function (k) { if (k) n.appendChild(k); });
    return n;
  }

  function sectionShell(section) {
    var node = el('section', { cls: 'section', attrs: { id: section.id } });
    node.appendChild(el('h2', { cls: 'section-title', text: section.title }));
    return node;
  }

  /* ---------- section renderers ----------
     Each returns a DOM node, or null when there is nothing to show
     (so empty sections never leave a gap or a dead nav link). */

  var renderers = {};

  renderers.text = function (s) {
    if (!s.text) return null;
    var node = sectionShell(s);
    node.appendChild(el('p', { cls: 'text', text: s.text }));
    return node;
  };

  renderers.timeline = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    var node = sectionShell(s);
    items.forEach(function (it) {
      var head = el('div', { cls: 'item-head' }, [
        el('h3', { cls: 'item-title', text: it.title || '' }),
        it.period ? el('span', { cls: 'period', text: it.period }) : null
      ]);
      var subParts = [it.subtitle, it.location].filter(Boolean).join(' · ');
      var article = el('article', { cls: 'item' }, [
        head,
        subParts ? el('div', { cls: 'item-sub', text: subParts }) : null
      ]);
      var bullets = (it.bullets || []).filter(Boolean);
      if (bullets.length) {
        article.appendChild(el('ul', { cls: 'bullets' }, bullets.map(function (b) {
          return el('li', { text: b });
        })));
      }
      node.appendChild(article);
    });
    return node;
  };

  renderers.cards = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    var node = sectionShell(s);
    var grid = el('div', { cls: 'cards' });
    items.forEach(function (it) {
      var card = el('article', { cls: 'item card' }, [
        el('h3', { cls: 'item-title', text: it.title || '' }),
        it.description ? el('p', { cls: 'card-desc', text: it.description }) : null
      ]);
      var tags = (it.tags || []).filter(Boolean);
      if (tags.length) {
        card.appendChild(el('div', { cls: 'tags' }, tags.map(function (t) { return el('span', { cls: 'tag', text: t }); })));
      }
      var href = safeUrl(it.link);
      if (href) {
        card.appendChild(el('a', { cls: 'card-link', text: 'View project', attrs: { href: href, target: '_blank', rel: 'noopener noreferrer' } }));
      }
      grid.appendChild(card);
    });
    node.appendChild(grid);
    return node;
  };

  renderers.tagGroups = function (s) {
    var groups = (s.groups || []).filter(isOn).map(function (g) {
      return { title: g.title, items: (g.items || []).filter(isOn) };
    }).filter(function (g) { return g.items.length; });
    if (!groups.length) return null;
    var node = sectionShell(s);
    groups.forEach(function (g) {
      if (g.title) node.appendChild(el('h3', { cls: 'group-title', text: g.title }));
      node.appendChild(el('div', { cls: 'tags' }, g.items.map(function (i) {
        return el('span', { cls: 'tag', text: i.name });
      })));
    });
    return node;
  };

  renderers.pills = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    var node = sectionShell(s);
    node.appendChild(el('div', { cls: 'tags' }, items.map(function (i) {
      return el('span', { cls: 'tag tag-soft', text: i.name });
    })));
    return node;
  };

  renderers.list = function (s) {
    var items = (s.items || []).filter(isOn);
    if (!items.length) return null;
    var node = sectionShell(s);
    node.appendChild(el('ul', { cls: 'plain-list' }, items.map(function (i) {
      var li = el('li', { cls: 'plain-item' }, [
        el('span', { cls: 'li-title', text: i.title || '' }),
        i.meta ? el('span', { cls: 'li-meta', text: i.meta }) : null
      ]);
      return li;
    })));
    return node;
  };

  /* ---------- header ---------- */

  function renderHeader() {
    var hero = document.getElementById('hero');
    var h = cfg.header;
    if (!isOn(h)) { hero.remove(); return; }

    hero.appendChild(el('h1', { cls: 'name', text: h.name || '' }));
    if (h.title) hero.appendChild(el('p', { cls: 'role', text: h.title }));

    // Public contacts from config.js, plus optional PRIVATE ones from config.private.js
    // (that file exists only on your computer and is never published).
    var contacts = (h.contacts || []).slice();
    var priv = window.RESUME_PRIVATE;
    if (priv && Array.isArray(priv.contacts)) {
      priv.contacts.forEach(function (c) {
        var pos = typeof c.insertAt === 'number' ? Math.min(c.insertAt, contacts.length) : contacts.length;
        contacts.splice(pos, 0, c);
      });
    }
    contacts = contacts.filter(isOn);
    if (contacts.length) {
      hero.appendChild(el('ul', { cls: 'contacts' }, contacts.map(function (c) {
        var href = safeUrl(c.href);
        var value = href
          ? el('a', { text: c.value, attrs: Object.assign({ href: href }, /^https?:/i.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}) })
          : el('span', { text: c.value });
        return el('li', { cls: 'contact' }, [el('span', { cls: 'contact-label', text: c.label }), value]);
      })));
    }
  }

  /* ---------- sections, navigation, layout ---------- */

  function renderSections() {
    var cols = { main: document.getElementById('col-main'), side: document.getElementById('col-side') };
    var visible = [];

    (cfg.sections || []).filter(isOn).forEach(function (s) {
      var render = renderers[s.type];
      var node = render ? render(s) : null;
      if (!node) return;                              // nothing to show: skip entirely
      var colName = s.column === 'side' ? 'side' : 'main';
      cols[colName].appendChild(node);
      visible.push({ id: s.id, title: s.title });
    });

    // If one column ends up empty, remove it so the other fills the width
    var layout = document.getElementById('layout');
    var mainEmpty = !cols.main.children.length;
    var sideEmpty = !cols.side.children.length;
    if (mainEmpty) cols.main.remove();
    if (sideEmpty) cols.side.remove();
    if (mainEmpty && sideEmpty) layout.remove();
    else if (mainEmpty || sideEmpty) layout.classList.add('single');

    buildNav(visible);
  }

  function buildNav(visible) {
    var nav = document.getElementById('nav');
    var topbar = document.getElementById('topbar');
    if (!visible.length) { nav.remove(); }
    visible.forEach(function (v) {
      nav.appendChild(el('a', { cls: 'nav-link', text: v.title, attrs: { href: '#' + v.id, 'data-target': v.id } }));
    });

    // Highlight the link of the section currently in view
    if ('IntersectionObserver' in window && visible.length) {
      var links = {};
      Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) { links[a.getAttribute('data-target')] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
            var link = links[e.target.id];
            if (link) link.classList.add('active');
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      visible.forEach(function (v) { var n = document.getElementById(v.id); if (n) io.observe(n); });
    }
    return topbar;
  }

  /* ---------- actions (print / download) ---------- */

  function renderActions() {
    var box = document.getElementById('actions');
    var pdf = safeUrl(cfg.site && cfg.site.pdfFile) || (cfg.site && cfg.site.pdfFile && /^[\w\-./ ]+\.pdf$/i.test(cfg.site.pdfFile) ? cfg.site.pdfFile : '');
    if (pdf) {
      box.appendChild(el('a', { cls: 'btn btn-ghost', text: 'Download', attrs: { href: pdf, download: '' } }));
    }
    var btn = el('button', { cls: 'btn', text: 'Download / Print PDF', attrs: { type: 'button', title: 'Opens the print dialog. Choose "Save as PDF".' } });
    btn.addEventListener('click', function () { window.print(); });
    box.appendChild(btn);
  }

  /* ---------- footer ---------- */

  function renderFooter() {
    var f = document.getElementById('footer');
    if (cfg.site && cfg.site.showFooter === false) { f.remove(); return; }
    var name = (cfg.header && cfg.header.name) || '';
    f.textContent = '© ' + new Date().getFullYear() + ' ' + name;
  }

  /* ---------- site-wide settings ---------- */

  function applySite() {
    var site = cfg.site || {};
    if (site.title) document.title = site.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && site.description) meta.setAttribute('content', site.description);
    if (site.accentColor) document.documentElement.style.setProperty('--accent', site.accentColor);
  }

  /* ---------- go ---------- */
  applySite();
  renderHeader();
  renderSections();
  renderActions();
  renderFooter();
})();
