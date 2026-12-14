(function () {
  var S = window.SITE, byId = {};
  S.poems.forEach(function (p) { byId[p.slug] = p; });
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function metaLines(p) {
    var lines = ['by ' + p.by, 'Animated poem, ' + p.duration];
    if (p.music) lines.push('Music: ' + p.music);
    var m = el('p', 'meta');
    lines.forEach(function (t, i) { if (i) m.appendChild(el('br')); m.appendChild(document.createTextNode(t)); });
    return m;
  }

  document.getElementById('artist-name').textContent = S.artist.name;
  document.getElementById('artist-role').textContent = S.artist.role;
  var bio = document.getElementById('artist-bio');
  S.artist.bio.forEach(function (t) { bio.appendChild(el('p', null, t)); });
  document.getElementById('footer').textContent = S.footer || 'Animated poems written and performed by Jon Taylor.';

  // Viewer (one shared player)
  var dlg = document.getElementById('viewer'), vid = document.getElementById('viewer-video'),
      vtext = document.getElementById('viewer-text'), lastFocus = null;
  function openPoem(slug, push) {
    var p = byId[slug]; if (!p) return;
    var c = p._collection, i = c.poems.indexOf(slug);
    vtext.textContent = '';
    vtext.appendChild(el('p', 'num', c.title + ' · ' + (i + 1) + ' of ' + c.poems.length));
    vtext.appendChild(el('h3', null, p.title));
    if (p.subtitle) vtext.appendChild(el('p', 'sub', p.subtitle));
    vtext.appendChild(metaLines(p));
    vtext.appendChild(el('p', 'desc', p.description));
    vid.poster = p.poster; vid.src = p.video;
    lastFocus = document.activeElement;
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else { dlg.setAttribute('open', ''); }
    var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
    if (push !== false) history.replaceState(null, '', '#' + slug);
  }
  function closeViewer() {
    vid.pause(); vid.removeAttribute('src'); vid.load();
    if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  }
  dlg.addEventListener('close', function () {
    vid.pause();
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  });
  document.getElementById('viewer-close').onclick = closeViewer;
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeViewer(); });

  // Collections
  var main = document.getElementById('collections'), barNav = document.getElementById('bar-nav');
  S.collections.forEach(function (c) {
    var sec = el('section', 'collection'); sec.id = c.id;
    var head = el('div', 'coll-head');
    head.appendChild(el('h2', null, c.title));
    head.appendChild(el('span', 'count', (c.note ? c.note + ' · ' : '') + c.poems.length + (c.poems.length === 1 ? ' poem' : ' poems')));
    sec.appendChild(head);
    if (c.description) {
      var cd = el('div', 'coll-desc');
      [].concat(c.description).forEach(function (t) { cd.appendChild(el('p', null, t)); });
      sec.appendChild(cd);
    }
    var a = el('a', null, c.title); a.href = '#' + c.id; barNav.appendChild(a);

    var grid = el('div', 'grid');
    c.poems.forEach(function (slug) {
      var p = byId[slug]; p._collection = c;
      var art = el('article', 'poem'); art.id = slug;
      var btn = el('button', 'frame'); btn.type = 'button';
      btn.setAttribute('aria-label', 'Play ' + p.title);
      var img = el('img'); img.src = p.poster; img.alt = ''; img.loading = 'lazy';
      btn.appendChild(img); btn.appendChild(el('span', 'play'));
      btn.onclick = function () { openPoem(slug); };
      art.appendChild(btn);

      var lab = el('div', 'label');
      lab.appendChild(el('h3', null, p.title));
      if (p.subtitle) lab.appendChild(el('p', 'sub', p.subtitle));
      lab.appendChild(metaLines(p));
      var tog = el('button', 'about-toggle', 'About this piece'); tog.type = 'button';
      var d = el('p', 'desc', p.description); d.hidden = true; d.id = slug + '-about';
      tog.setAttribute('aria-expanded', 'false'); tog.setAttribute('aria-controls', d.id);
      tog.onclick = function () {
        d.hidden = !d.hidden; tog.setAttribute('aria-expanded', String(!d.hidden));
        tog.textContent = d.hidden ? 'About this piece' : 'Close';
      };
      lab.appendChild(tog); lab.appendChild(d);
      art.appendChild(lab);
      grid.appendChild(art);
    });
    sec.appendChild(grid);
    main.appendChild(sec);
  });

  // Artist statement
  var st = S.statement, stSec = document.getElementById('about');
  if (st && stSec) {
    if (st.photo) {
      stSec.classList.add('has-photo');
      var fig = el('figure', 'portrait'), pi = el('img');
      pi.src = st.photo.src; pi.alt = st.photo.alt || S.artist.name; pi.loading = 'lazy';
      pi.width = 800; pi.height = 1160;
      fig.appendChild(pi);
      if (st.photo.caption) fig.appendChild(el('figcaption', null, st.photo.caption));
      stSec.appendChild(fig);
    }
    var stBody = el('div', 'statement-body');
    stBody.appendChild(el('h2', null, st.title || 'About'));
    (st.paragraphs || []).forEach(function (t) { stBody.appendChild(el('p', null, t)); });
    if (st.thanks) stBody.appendChild(el('p', 'thanks', st.thanks));
    stSec.appendChild(stBody);
    var ab = el('a', null, 'About'); ab.href = '#about'; barNav.appendChild(ab);
  } else if (stSec) { stSec.remove(); }

  // Deep links: #<poem-slug> opens the player, #<collection-id> scrolls.
  var h = location.hash.slice(1);
  if (h && byId[h]) { document.getElementById(h).scrollIntoView(); openPoem(h, false); }
  else if (h) { var t = document.getElementById(h); if (t) t.scrollIntoView(); }
})();
