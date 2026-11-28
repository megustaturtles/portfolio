// Footer year
document.querySelectorAll('.yr').forEach(el => { el.textContent = new Date().getFullYear(); });

// ------------------------------------------------------------
// Email shown only after a click. The address is never in the HTML as one
// piece, so bots scanning the page for "name@domain" don't find it.
// ------------------------------------------------------------
document.querySelectorAll('.reveal-email').forEach(btn => {
  btn.addEventListener('click', () => {
    const addr = btn.dataset.user + String.fromCharCode(64) + btn.dataset.domain;
    const a = document.createElement('a');
    a.href = 'mailto:' + addr;
    a.textContent = addr;
    btn.replaceWith(a);
    a.focus();
  });
});

// ------------------------------------------------------------
// Project boxes, built from the list in js/projects.js
// ------------------------------------------------------------
const CATEGORIES = [
  { key: 'hardware', label: 'Hardware' },
  { key: 'software', label: 'Software' },
];

// Small helper: make an element with a class and optional text
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Picture box for a project. `root` is the path back to the top of the site.
function thumbFor(p, root) {
  const box = el('div', 'thumb');
  if (p.image === 'string-art') {
    const c = el('canvas', 'string-thumb');
    c.width = 480; c.height = 360;
    c.setAttribute('aria-hidden', 'true');
    box.appendChild(c);
  } else if (p.image) {
    const img = el('img');
    img.src = root + p.image;
    img.alt = p.imageAlt || '';
    img.loading = 'lazy';
    box.appendChild(img);
  }
  return box;
}

// Compact box (home page)
function miniCard(p, root) {
  const a = el('a', 'mini');
  a.href = root + 'projects/index.html#' + p.id;
  a.appendChild(thumbFor(p, root));
  a.appendChild(el('h4', '', p.title));
  if (p.summary) a.appendChild(el('p', '', p.summary));
  return a;
}

// Full write-up (Projects page)
function fullCard(p, root) {
  const art = el('article', 'project');
  art.id = p.id;
  art.appendChild(thumbFor(p, root));
  const body = el('div');
  body.appendChild(el('h3', '', p.title));
  (p.details || [p.summary]).forEach(t => body.appendChild(el('p', '', t)));
  if (p.tools && p.tools.length) {
    const ul = el('ul', 'tools');
    ul.setAttribute('aria-label', 'Tools used');
    p.tools.forEach(t => ul.appendChild(el('li', '', t)));
    body.appendChild(ul);
  }
  if (p.link && p.link.url) {
    const a = el('a', 'link', p.link.text || 'Learn more');
    a.href = p.link.url;
    body.appendChild(a);
  }
  art.appendChild(body);
  return art;
}

// Fill every <div data-projects="mini|full" data-root="..."> on the page
document.querySelectorAll('[data-projects]').forEach(container => {
  const style = container.dataset.projects;
  const root = container.dataset.root || '';
  const list = typeof PROJECTS !== 'undefined' ? PROJECTS : [];

  CATEGORIES.forEach(cat => {
    const items = list.filter(p => p.category === cat.key);
    if (!items.length) return; // hide empty categories

    const group = el('div', 'group');
    group.appendChild(el(style === 'mini' ? 'h3' : 'h2', 'group-title', cat.label));
    const grid = el('div', style === 'mini' ? 'featured' : 'project-list');
    items.forEach(p => grid.appendChild(style === 'mini' ? miniCard(p, root) : fullCard(p, root)));
    group.appendChild(grid);
    container.appendChild(group);
  });

  // Jump to the right project if the link had #id (boxes are built after load)
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
});

// ------------------------------------------------------------
// String art
// Times-table pattern: a thread from pin i to pin (mult * i mod pins).
// ------------------------------------------------------------
function weave(canvas, { pins, mult, lines, animate, color, pinColor, speed = 5 }) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 18;
  const pt = i => {
    const a = (i / pins) * Math.PI * 2 - Math.PI / 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  let raf;

  // A single ring instead of individual pin dots
  const drawPins = () => {
    ctx.strokeStyle = pinColor;
    ctx.lineWidth = W / 300;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  };
  const line = n => {
    const i = n % pins;
    const j = Math.round(i * mult + Math.floor(n / pins) * 0.5) % pins;
    const [x1, y1] = pt(i), [x2, y2] = pt(j);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  function run() {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, W, H);
    drawPins();
    ctx.strokeStyle = color; ctx.lineWidth = W / 900;
    if (!animate) { for (let n = 0; n < lines; n++) line(n); return; }
    let n = 0;
    const step = () => {
      // Threads drawn per frame (~60 frames/sec). Lower = slower.
      for (let k = 0; k < speed && n < lines; k++, n++) line(n);
      if (n < lines) raf = requestAnimationFrame(step);
    };
    step();
  }
  run();
  return run;
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Big animated piece on the home page
const loom = document.getElementById('loom');
if (loom) {
  const replay = weave(loom, {
    pins: 352, mult: 2, lines: 720, animate: !reduceMotion,
    color: 'rgba(200, 50, 60, 0.28)', pinColor: '#17191F'
  });
  const btn = document.getElementById('replay');
  if (btn) btn.addEventListener('click', replay);
}

// Small static thumbnails: <canvas class="string-thumb">
document.querySelectorAll('canvas.string-thumb').forEach(c => {
  weave(c, { pins: 160, mult: 3, lines: 480, animate: false,
    color: 'rgba(23, 25, 31, 0.22)', pinColor: '#565B66' });
});
