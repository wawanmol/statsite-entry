// NusaStat — charts.js: small hand-rolled canvas charts, no libraries.
// drawLineChart(canvas, series, opts) and drawBarChart(canvas, rows, opts)
// both draw axes, gridlines, value labels and a title, and are redrawn on
// resize by main.js. Every canvas gets an aria-label in views.js.

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(280, Math.round(rect.width));
  const height = Math.round(canvas.dataset.height || 260);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return { ticks, size };
}

function fmtNum(v, decimals) {
  return v.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function drawLineChart(canvas, series, opts) {
  const { ctx, width, height } = setupCanvas(canvas);
  const decimals = opts.decimals ?? 1;
  const padL = 52, padR = 14, padT = 30, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0 && (max - min) / max < 0.25) min = Math.max(0, min - (max - min) * 0.4);
  else min = Math.min(0, min);
  const { ticks } = niceTicks(min, max, 4);
  min = Math.min(min, ticks[0]);
  max = Math.max(max, ticks[ticks.length - 1]);
  const x = (i) => padL + (plotW * i) / (series.length - 1 || 1);
  const y = (v) => padT + plotH - ((v - min) / (max - min || 1)) * plotH;

  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    ctx.strokeStyle = '#e3ddd0';
    ctx.beginPath();
    ctx.moveTo(padL, y(t));
    ctx.lineTo(width - padR, y(t));
    ctx.stroke();
    ctx.fillStyle = '#6b6558';
    ctx.fillText(fmtNum(t, decimals), padL - 8, y(t));
  }
  // Area fill + line.
  const grad = ctx.createLinearGradient(0, padT, 0, height - padB);
  grad.addColorStop(0, 'rgba(15, 118, 110, 0.22)');
  grad.addColorStop(1, 'rgba(15, 118, 110, 0)');
  ctx.beginPath();
  series.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value))));
  ctx.lineTo(x(series.length - 1), height - padB);
  ctx.lineTo(x(0), height - padB);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.beginPath();
  series.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value))));
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  // Points, year labels, value labels.
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  series.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 4, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#3d3a33';
    ctx.fillText(String(p.year), x(i), height - padB + 8);
    ctx.fillStyle = '#0b3d3a';
    ctx.font = 'bold 12px system-ui, sans-serif';
    const label = fmtNum(p.value, decimals);
    const halfW = ctx.measureText(label).width / 2 + 2;
    const lx = Math.min(Math.max(x(i), padL + halfW), width - padR - halfW);
    ctx.fillText(label, lx, Math.max(y(p.value) - 20, 12));
    ctx.font = '12px system-ui, sans-serif';
  });
  if (opts.unit) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6b6558';
    ctx.fillText(opts.unit, padL, 2);
  }
}

export function drawBarChart(canvas, rows, opts) {
  const { ctx, width } = setupCanvas(canvas);
  const decimals = opts.decimals ?? 1;
  const labelW = opts.labelWidth || 132;
  const padR = 56, padT = 8;
  const barH = 22, gap = 12;
  const height = padT + rows.length * (barH + gap) + 8;
  const dpr = window.devicePixelRatio || 1;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const max = Math.max(...rows.map((r) => r.value));
  const plotW = width - labelW - padR;
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach((r, i) => {
    const top = padT + i * (barH + gap);
    const w = Math.max(2, (r.value / max) * plotW);
    ctx.fillStyle = i === 0 ? '#b45309' : '#0f766e';
    ctx.beginPath();
    ctx.roundRect(labelW, top, w, barH, 4);
    ctx.fill();
    ctx.fillStyle = '#3d3a33';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label, labelW - 8, top + barH / 2);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0b3d3a';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(fmtNum(r.value, decimals) + (opts.suffix || ''), labelW + w + 8, top + barH / 2);
    ctx.font = '12px system-ui, sans-serif';
  });
}
