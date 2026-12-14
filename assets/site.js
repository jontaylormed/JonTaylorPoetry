(function () {
  var S = window.SITE, byId = {};
  S.poems.forEach(function (p) { byId[p.slug] = p; });
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  document.getElementById('artist-name').textContent = S.artist.name;
  document.getElementById('artist-role').textContent = S.artist.role;
  var bio = document.getElementById('artist-bio');
  S.artist.bio.forEach(function (t) { bio.appendChild(el('p', null, t)); });

  var main = document.getElementById('collections');
  S.collections.forEach(function (c) {
    var sec = el('section', 'collection');
    sec.id = c.id;
    var head = el('div', 'collection-head');
    head.appendChild(el('h2', 'collection-title', c.title));
    if (c.note) head.appendChild(el('p', 'collection-note', c.note));
    var nav = el('nav');
    c.poems.forEach(function (slug) {
      var a = el('a', null, byId[slug].title); a.href = '#' + slug; nav.appendChild(a);
    });
    head.appendChild(nav);
    sec.appendChild(head);
    c.poems.forEach(function (slug, i) {
      var p = byId[slug], art = el('article', 'poem');
      art.id = slug;
      var v = el('video');
      v.controls = true; v.playsInline = true; v.preload = 'none'; v.poster = p.poster;
      var src = el('source'); src.src = p.video; src.type = 'video/mp4'; v.appendChild(src);
      art.appendChild(v);
      var t = el('div', 'text');
      t.appendChild(el('p', 'num', 'Poem ' + (i + 1) + ' of ' + c.poems.length));
      t.appendChild(el('h3', null, p.title));
      if (p.subtitle) t.appendChild(el('p', 'sub', p.subtitle));
      var meta = [p.duration, 'by ' + p.by];
      if (p.music) meta.push('Music: ' + p.music);
      t.appendChild(el('p', 'meta', meta.join(' · ')));
      t.appendChild(el('p', 'desc', p.description));
      art.appendChild(t);
      sec.appendChild(art);
    });
    main.appendChild(sec);
  });
  document.getElementById('footer').textContent = 'Animated poems written and performed by Jon Taylor.';
  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); }
})();
