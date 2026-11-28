// Footer year
document.querySelectorAll('.yr').forEach(el => { el.textContent = new Date().getFullYear(); });

// Times-table string art: a thread from pin i to pin (mult * i mod pins).
function weave(canvas, { pins, mult, lines, animate, color, pinColor }) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 18;
  const pt = i => {
    const a = (i / pins) * Math.PI * 2 - Math.PI / 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  let raf;
  const drawPins = () => {
    ctx.fillStyle = pinColor;
    for (let i = 0; i < pins; i++) {
      const [x, y] = pt(i);
      ctx.beginPath(); ctx.arc(x, y, W / 260, 0, Math.PI * 2); ctx.fill();
    }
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
    ctx.strokeStyle = color; ctx.lineWidth = W / 900;
    drawPins();
    if (!animate) { for (let n = 0; n < lines; n++) line(n); return; }
    let n = 0;
    const step = () => {
      for (let k = 0; k < 6 && n < lines; k++, n++) line(n);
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
    pins: 352, mult: 2, lines: 1000, animate: !reduceMotion,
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
