/* Navigation, document library and contact form. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id), DOCS = window.WORK, GROUPS = window.GROUPS;

  /* menu */
  const nav = $('nav'), menu = $('menu');
  const toggle = on => { nav.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });
  const links = [...nav.querySelectorAll('a')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = links.find(l => l.hash === '#' + e.target.id);
    if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(l => spy.observe(document.querySelector(l.hash)));

  /* header turns solid once the page moves */
  const head = $('header'), solid = () => head.classList.toggle('down', scrollY > 40);
  addEventListener('scroll', solid, { passive: true }); solid();

  /* one light per minute of waiting */
  $('dots').append(...Array.from({ length: 105 }, (_, i) => { const d = document.createElement('i'); if (i < 3) d.className = 't'; else if (i < 17) d.className = 'o'; return d; }));

  /* the shelf of documents */
  const node = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const day = s => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(s));
  const shelf = $('shelf');
  DOCS.forEach(d => {
    const img = node('img', { src: `pages/${d.pages[(d.cover || 1) - 1]}.webp`, alt: '', width: 1587, height: 1123, loading: 'lazy' });
    shelf.append(node('li', { }, node('a', { href: '#' + d.id },
      node('span', { className: 'ph' }, img), node('b', { textContent: d.title }), node('small', { textContent: d.line }))));
  });
  Object.entries(GROUPS).forEach(([key, name]) => $('index').append(node('div', {},
    node('h3', { textContent: name }), ...DOCS.filter(d => d.group === key).map(d => node('a', { href: '#' + d.id, textContent: d.title })))));
  const ends = () => { $('s-prev').disabled = shelf.scrollLeft < 8; $('s-next').disabled = shelf.scrollLeft > shelf.scrollWidth - shelf.clientWidth - 8; };
  const slide = k => shelf.scrollBy({ left: k * shelf.clientWidth * .7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $('s-prev').addEventListener('click', () => slide(-1)); $('s-next').addEventListener('click', () => slide(1));
  shelf.addEventListener('scroll', ends, { passive: true }); new ResizeObserver(ends).observe(shelf);

  /* the reader: page images on one side, English summary on the other */
  const box = $('reader'), page = $('r-page'), pic = $('r-img');
  let doc = null, at = 0, back = null;
  function zoom(on) { page.classList.toggle('in', on); $('r-zoom').setAttribute('aria-pressed', on); $('r-zoom').textContent = on ? 'Zoom out' : 'Zoom in'; }
  function turn(i) {
    const n = doc.pages.length; if (i < 0 || i >= n) return;
    at = i; pic.src = `pages/${doc.pages[i]}.webp`; pic.alt = `${doc.title}, page ${i + 1} of ${n}`;
    $('r-prev').disabled = i === 0; $('r-next').disabled = i === n - 1;
    [...$('r-thumbs').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    $('r-n').textContent = `Page ${i + 1} of ${n}`;
    page.scrollTo(0, 0);
  }
  function openDoc(d) {
    doc = d; zoom(false);
    $('r-thumbs').replaceChildren(...d.pages.map((p, i) => {
      const b = node('button', { type: 'button' }, node('img', { src: `pages/small/${p}.webp`, alt: '', width: 82, height: 58, onerror() { this.onerror = null; this.src = `pages/${p}.webp`; } }));
      b.setAttribute('aria-label', `Show page ${i + 1}`); b.addEventListener('click', () => turn(i)); return b;
    }));
    const k = DOCS.indexOf(d), nav = node('nav', {}); nav.setAttribute('aria-label', 'Other documents');
    [['Previous document', DOCS[k - 1], 'prev-d'], ['Next document', DOCS[k + 1], 'next-d']].forEach(([w, x, c]) => { if (x) nav.append(node('a', { href: '#' + x.id, className: c }, node('small', { textContent: w }), x.title)); });
    $('r-text').replaceChildren(
      node('h2', { id: 'r-t', textContent: d.title, tabIndex: -1 }),
      node('p', { className: 'meta', textContent: `${day(d.date)}, ${d.pages.length} pages. Revised in December 2026.` }),
      node('p', { className: 'res', textContent: d.result }),
      node('h3', { textContent: 'Main points' }),
      node('ul', {}, ...d.points.map(t => node('li', { textContent: t }))),
      node('a', { className: 'btn', href: encodeURI(d.file), textContent: `Open the PDF (${d.size})` }), nav);
    if (!box.open) { back = document.activeElement; box.showModal(); }
    $('r-text').scrollTop = 0; $('r-body').scrollTop = 0; turn(Math.min(d.cover || 1, d.pages.length) - 1);
    $('r-t').focus({ preventScroll: true });
  }
  const route = () => { const d = DOCS.find(x => '#' + x.id === location.hash); if (d) openDoc(d); else if (box.open) box.close(); };
  addEventListener('hashchange', route);
  box.addEventListener('close', () => {
    if (DOCS.some(x => '#' + x.id === location.hash)) history.replaceState(null, '', location.pathname + location.search + '#work');
    if (back && back !== document.body && back.isConnected) back.focus({ preventScroll: true }); else $('work').scrollIntoView();
  });
  $('r-close').addEventListener('click', () => box.close());
  $('r-prev').addEventListener('click', () => turn(at - 1));
  $('r-next').addEventListener('click', () => turn(at + 1));
  $('r-zoom').addEventListener('click', () => zoom(!page.classList.contains('in')));
  pic.addEventListener('load', () => pic.classList.toggle('tall', pic.naturalHeight > pic.naturalWidth));
  pic.addEventListener('click', e => {
    const r = pic.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, on = !page.classList.contains('in');
    zoom(on); if (on) page.scrollTo(x * pic.offsetWidth - page.clientWidth / 2, y * pic.offsetHeight - page.clientHeight / 2);
  });
  box.addEventListener('keydown', e => {
    if (page.classList.contains('in') && e.target === page) return;   // arrows scroll the enlarged page
    if (e.key === 'ArrowRight') turn(at + 1); else if (e.key === 'ArrowLeft') turn(at - 1);
  });
  if (location.hash) route();

  /* contact form */
  const form = $('write');
  form.noValidate = true;
  const checks = [
    ['name', v => v ? '' : 'Write your name.'],
    ['email', v => !v ? 'Write your email so I can reply.' : /^\S+@\S+\.\S+$/.test(v) ? '' : 'Check the email. It should look like name@example.com.'],
    ['message', v => v ? '' : 'Write a message before you send it.']
  ];
  const mark = (id, text) => { $(id + '-e').textContent = text; if (text) $(id).setAttribute('aria-invalid', 'true'); else $(id).removeAttribute('aria-invalid'); };
  checks.forEach(([id]) => $(id).addEventListener('input', () => mark(id, '')));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = checks.filter(([id, test]) => { const t = test($(id).value.trim()); mark(id, t); return t; });
    if (bad.length) { $(bad[0][0]).focus(); return; }
    const b = form.querySelector('button'); b.disabled = true; $('sent').textContent = 'Sending…';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      form.reset(); $('sent').textContent = 'Message sent. Thank you.';
    } catch {
      $('sent').textContent = 'The message was not sent. Check your connection and try again.';
    }
    b.disabled = false;
  });
})();
