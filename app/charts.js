// Small SVG charts, drawn from data.js. No libraries, no network.
// Every chart is a plain inline SVG with a viewBox so it scales to phones.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function barChart({ values, labels, format, height = 220, color = '#0b5e6e', highlightLast = true }) {
  const w = 640;
  const h = height;
  const padL = 66;
  const padB = 30;
  const padT = 12;
  const max = Math.max(...values) * 1.08;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const n = values.length;
  const gap = plotW / n;
  const bw = Math.min(44, gap * 0.62);
  let bars = '';
  values.forEach((v, i) => {
    const bh = (v / max) * plotH;
    const x = padL + i * gap + (gap - bw) / 2;
    const y = padT + plotH - bh;
    const fill = highlightLast && i === n - 1 ? '#c98a1b' : color;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(labels[i])}: ${esc(format(v))}</title></rect>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#334155">${esc(format(v))}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748b">${esc(labels[i])}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = padT + plotH * (1 - f);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 12}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${esc(format(max * f))}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${grid}${bars}<line x1="${padL}" y1="${padT + plotH}" x2="${w - 12}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/></svg>`;
}

export function lineChart({ values, labels, format, height = 220, color = '#0b5e6e' }) {
  const w = 640;
  const h = height;
  const padL = 66;
  const padB = 30;
  const padT = 16;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = (max - min) * 1.2 || 1;
  const lo = min - span * 0.1;
  const hi = max + span * 0.1;
  const plotW = w - padL - 16;
  const plotH = h - padT - padB;
  const px = (i) => padL + (i / (values.length - 1)) * plotW;
  const py = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  const points = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const area = `${padL},${padT + plotH} ${points} ${px(values.length - 1).toFixed(1)},${padT + plotH}`;
  const grid = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = padT + plotH * (1 - f);
      const val = lo + (hi - lo) * f;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 16}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${esc(format(val))}</text>`;
    })
    .join('');
  const dots = values
    .map(
      (v, i) =>
        `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2"><title>${esc(labels[i])}: ${esc(format(v))}</title></circle>` +
        `<text x="${px(i).toFixed(1)}" y="${(py(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#334155">${esc(format(v))}</text>` +
        `<text x="${px(i).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748b">${esc(labels[i])}</text>`,
    )
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block">${grid}<polygon points="${area}" fill="${color}" opacity="0.08"/><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}<line x1="${padL}" y1="${padT + plotH}" x2="${w - 16}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/></svg>`;
}

export function hbarChart({ rows, format }) {
  // rows: [{name, value}] — horizontal bars, sorted as given.
  const w = 640;
  const rowH = 34;
  const h = rows.length * rowH + 16;
  const max = Math.max(...rows.map((r) => r.value)) * 1.05;
  const labelW = 190;
  const plotW = w - labelW - 70;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const bw = (r.value / max) * plotW;
      return `<text x="${labelW - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="#334155">${esc(r.name)}</text>` +
        `<rect x="${labelW}" y="${y + 4}" width="${bw.toFixed(1)}" height="18" rx="3" fill="#0b5e6e"><title>${esc(r.name)}: ${esc(format(r.value))}</title></rect>` +
        `<text x="${labelW + bw + 6}" y="${y + 18}" font-size="12" fill="#334155">${esc(format(r.value))}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal bar chart" style="width:100%;height:auto;display:block">${bars}</svg>`;
}
