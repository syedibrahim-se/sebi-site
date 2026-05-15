// Lightweight chart helpers using inline SVG (no external libs) — v2 (richer, interactive)

function _uid() { return 'g' + Math.random().toString(36).slice(2, 8); }

function areaChart(el, data, opts = {}) {
  const w = el.clientWidth || 600, h = 260, pad = { l: 38, r: 14, t: 16, b: 28 };
  // Support single series or multi: data = [{l, v}] or {primary:[], secondary:[], colors:[]}
  let series;
  if (Array.isArray(data)) {
    series = [{ data, color: opts.color || '#a78bfa', label: opts.label || 'Value', fill: true }];
  } else {
    series = data.series;
  }
  const labels = series[0].data.map(d => d.l);
  const max = Math.max(...series.flatMap(s => s.data.map(d => d.v))) * 1.15;
  const sx = (i) => pad.l + (i / (labels.length - 1)) * (w - pad.l - pad.r);
  const sy = (v) => pad.t + (1 - v / max) * (h - pad.t - pad.b);

  const ticks = 4;
  const grid = Array.from({ length: ticks + 1 }, (_, i) => {
    const y = pad.t + (i / ticks) * (h - pad.t - pad.b);
    const val = Math.round(max * (1 - i / ticks));
    return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
            <text x="${pad.l - 8}" y="${y + 3}" fill="rgba(255,255,255,0.45)" font-size="10" text-anchor="end">${val}</text>`;
  }).join('');
  const xLabels = labels.map((l, i) => i % Math.ceil(labels.length / 8) === 0
    ? `<text x="${sx(i)}" y="${h - 8}" fill="rgba(255,255,255,0.45)" font-size="10" text-anchor="middle">${l}</text>` : '').join('');

  const defs = series.map((s, idx) => {
    const id = _uid();
    s._id = id;
    return `<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="${s.color}" stop-opacity=".5"/>
      <stop offset="100%" stop-color="${s.color}" stop-opacity="0"/>
    </linearGradient>`;
  }).join('');

  const paths = series.map(s => {
    const path = s.data.map((d, i) => `${i === 0 ? 'M' : 'L'}${sx(i)},${sy(d.v)}`).join(' ');
    const area = `${path} L${sx(s.data.length - 1)},${h - pad.b} L${sx(0)},${h - pad.b} Z`;
    return `${s.fill !== false ? `<path d="${area}" fill="url(#${s._id})"/>` : ''}
            <path d="${path}" stroke="${s.color}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');

  const dots = series.map(s => s.data.map((d, i) =>
    `<circle cx="${sx(i)}" cy="${sy(d.v)}" r="2.5" fill="${s.color}" opacity="0">
      <title>${s.label || ''} ${d.l}: ${d.v}</title></circle>`
  ).join('')).join('');

  const legend = series.length > 1 ? `<g transform="translate(${pad.l},${pad.t - 2})">
    ${series.map((s, i) => `<g transform="translate(${i * 110}, 0)">
      <circle cx="4" cy="0" r="4" fill="${s.color}"/>
      <text x="14" y="3" fill="rgba(255,255,255,.7)" font-size="10.5">${s.label}</text>
    </g>`).join('')}
  </g>` : '';

  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" style="overflow:visible">
    <defs>${defs}</defs>
    ${grid}
    ${paths}
    ${dots}
    ${xLabels}
    ${legend}
  </svg>`;

  // hover guideline
  const svgEl = el.querySelector('svg');
  const guide = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  guide.setAttribute('y1', pad.t); guide.setAttribute('y2', h - pad.b);
  guide.setAttribute('stroke', 'rgba(255,255,255,.25)'); guide.setAttribute('stroke-dasharray', '2 3');
  guide.setAttribute('opacity', '0'); svgEl.appendChild(guide);
  const allDots = svgEl.querySelectorAll('circle');
  svgEl.addEventListener('mousemove', (e) => {
    const rect = svgEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width * w;
    if (px < pad.l || px > w - pad.r) return;
    const i = Math.round(((px - pad.l) / (w - pad.l - pad.r)) * (labels.length - 1));
    const x = sx(i);
    guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.setAttribute('opacity', '.7');
    allDots.forEach(c => c.setAttribute('opacity', '0'));
    series.forEach(s => {
      svgEl.querySelectorAll('circle').forEach(c => {
        const cx = +c.getAttribute('cx'), cy = +c.getAttribute('cy');
        if (Math.abs(cx - x) < 1) c.setAttribute('opacity', '1');
      });
    });
  });
  svgEl.addEventListener('mouseleave', () => {
    guide.setAttribute('opacity', '0');
    allDots.forEach(c => c.setAttribute('opacity', '0'));
  });
}

function barChart(el, data, opts = {}) {
  const w = el.clientWidth || 600, h = opts.height || 220, pad = { l: 38, r: 12, t: 16, b: 36 };
  const max = Math.max(...data.map(d => d.v)) * 1.15;
  const bw = (w - pad.l - pad.r) / data.length * 0.6;
  const gap = (w - pad.l - pad.r) / data.length;
  const defs = data.map((d, i) => {
    d._id = _uid();
    const c = d.color || opts.color || '#6366f1';
    return `<linearGradient id="${d._id}" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="${c}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${c}" stop-opacity=".35"/>
    </linearGradient>`;
  }).join('');
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}">
    <defs>${defs}</defs>
    ${data.map((d, i) => {
      const x = pad.l + i * gap + (gap - bw) / 2;
      const bh = (d.v / max) * (h - pad.t - pad.b);
      const y = h - pad.b - bh;
      return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="url(#${d._id})">
        <title>${d.l}: ${d.v}</title></rect>
        <text x="${x + bw/2}" y="${y - 6}" fill="rgba(255,255,255,.7)" font-size="10.5" text-anchor="middle" font-weight="600">${d.v}</text>
        <text x="${x + bw/2}" y="${h - 18}" fill="rgba(255,255,255,.55)" font-size="10.5" text-anchor="middle">${d.l.length > 12 ? d.l.slice(0,12)+'…' : d.l}</text>`;
    }).join('')}
  </svg>`;
}

function donutChart(el, value, opts = {}) {
  const r = 70, c = 2 * Math.PI * r, off = c * (1 - value / 100);
  const id = _uid();
  el.innerHTML = `<svg viewBox="0 0 200 200" width="100%" height="200">
    <defs>
      <linearGradient id="${id}" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="${opts.from || '#6366f1'}"/>
        <stop offset="100%" stop-color="${opts.to || '#d946ef'}"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="${r}" stroke="rgba(255,255,255,0.07)" stroke-width="16" fill="none"/>
    <circle cx="100" cy="100" r="${r}" stroke="url(#${id})" stroke-width="16" fill="none" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c}" transform="rotate(-90 100 100)">
      <animate attributeName="stroke-dashoffset" from="${c}" to="${off}" dur=".9s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1"/>
    </circle>
    <text x="100" y="98" text-anchor="middle" fill="currentColor" font-size="30" font-weight="700">${value}%</text>
    <text x="100" y="118" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-size="11">${opts.label || ''}</text>
  </svg>`;
}

// Sparkline: tiny inline trend
function sparkline(el, vals, color = '#22d3ee') {
  const w = el.clientWidth || 120, h = 38;
  const max = Math.max(...vals), min = Math.min(...vals);
  const sx = (i) => (i / (vals.length - 1)) * (w - 2) + 1;
  const sy = (v) => h - 2 - ((v - min) / Math.max(1, max - min)) * (h - 6);
  const path = vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(i)},${sy(v)}`).join(' ');
  const area = `${path} L${sx(vals.length - 1)},${h} L${sx(0)},${h} Z`;
  const id = _uid();
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}">
    <defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="${color}" stop-opacity=".55"/>
      <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${area}" fill="url(#${id})"/>
    <path d="${path}" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// Heatmap: 7 days × 24 hours grid showing complaint volume intensity
function heatmap(el, matrix, opts = {}) {
  // matrix: 7 x 24
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const w = el.clientWidth || 600, cols = 24, rows = 7;
  const padL = 28, padT = 4, padB = 18, padR = 4;
  const cw = (w - padL - padR) / cols;
  const ch = 16;
  const h = padT + rows * ch + padB;
  const max = Math.max(...matrix.flat());
  const color = (v) => {
    const t = v / max;
    // gradient from indigo→pink
    const r = Math.round(99 + (217 - 99) * t);
    const g = Math.round(102 + (70 - 102) * t);
    const b = Math.round(241 + (239 - 241) * t);
    return `rgba(${r},${g},${b},${0.15 + 0.85 * t})`;
  };
  let cells = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = matrix[r][c];
      cells += `<rect x="${padL + c * cw + 1}" y="${padT + r * ch + 1}" width="${cw - 2}" height="${ch - 2}" rx="3" fill="${color(v)}"><title>${days[r]} ${c}:00 — ${v} complaints</title></rect>`;
    }
    cells += `<text x="${padL - 6}" y="${padT + r * ch + ch / 2 + 3}" fill="rgba(255,255,255,.5)" font-size="10" text-anchor="end">${days[r]}</text>`;
  }
  for (let c = 0; c < cols; c += 4) {
    cells += `<text x="${padL + c * cw + cw / 2}" y="${h - 6}" fill="rgba(255,255,255,.45)" font-size="10" text-anchor="middle">${c}h</text>`;
  }
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}">${cells}</svg>`;
}

// Stacked horizontal bars with label
function hBars(el, data) {
  const max = Math.max(...data.map(d => d.v));
  el.innerHTML = data.map(d => `
    <div style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
        <span>${d.l}</span><span style="color:var(--muted)">${d.v}</span>
      </div>
      <div style="height:8px;border-radius:999px;background:var(--panel-2);overflow:hidden">
        <div style="height:100%;width:0;background:${d.color || 'linear-gradient(90deg,#6366f1,#d946ef)'};border-radius:999px;transition:width .9s ease" data-w="${(d.v / max) * 100}"></div>
      </div>
    </div>`).join('');
  setTimeout(() => el.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w + '%'), 60);
}

window.SCORES_CHARTS = { areaChart, barChart, donutChart, sparkline, heatmap, hBars };
