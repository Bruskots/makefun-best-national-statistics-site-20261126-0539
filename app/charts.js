// Charts drawn by hand on <canvas> — no external chart library, no network.
// Exports: drawLineChart(canvas, labels, values, options) and drawBarChart(canvas, labels, values, options).

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  const height = canvas.clientHeight || 260;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceMax(values) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const pad = span * 0.15;
  return { lo: Math.max(0, min - pad), hi: max + pad };
}

function formatTick(value, decimals) {
  if (Math.abs(value) >= 1000) return Math.round(value).toLocaleString("en-US");
  return value.toFixed(decimals === undefined ? 1 : decimals);
}

export function drawLineChart(canvas, labels, values, options) {
  const opts = options || {};
  const { ctx, width, height } = setupCanvas(canvas);
  const padL = 58, padR = 14, padT = 16, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const range = niceMax(values);
  const xAt = (i) => padL + (plotW * i) / (labels.length - 1);
  const yAt = (v) => padT + plotH * (1 - (v - range.lo) / (range.hi - range.lo));

  ctx.strokeStyle = "#d8e2e0";
  ctx.fillStyle = "#5b6d6a";
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = range.lo + ((range.hi - range.lo) * g) / 4;
    const y = yAt(v);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(width - padR, y); ctx.stroke();
    ctx.fillText(formatTick(v, opts.decimals), padL - 8, y + 4);
  }
  ctx.textAlign = "center";
  labels.forEach((label, i) => ctx.fillText(String(label), xAt(i), height - 10));

  // Area fill under the line.
  const grad = ctx.createLinearGradient(0, padT, 0, height - padB);
  grad.addColorStop(0, "rgba(14,90,84,0.22)");
  grad.addColorStop(1, "rgba(14,90,84,0.02)");
  ctx.beginPath();
  values.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
  ctx.lineTo(xAt(values.length - 1), height - padB);
  ctx.lineTo(xAt(0), height - padB);
  ctx.closePath(); ctx.fillStyle = grad; ctx.fill();

  ctx.beginPath();
  values.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
  ctx.strokeStyle = opts.color || "#0e5a54";
  ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();

  values.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(xAt(i), yAt(v), 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.strokeStyle = opts.color || "#0e5a54"; ctx.lineWidth = 2; ctx.stroke();
  });

  // Value labels above each point, kept inside the plot area at the ends.
  ctx.fillStyle = "#083f3b";
  ctx.font = "bold 12px system-ui, sans-serif";
  values.forEach((v, i) => {
    const label = formatTick(v, opts.decimals);
    const x = Math.max(padL + ctx.measureText(label).width / 2, Math.min(width - padR - ctx.measureText(label).width / 2, xAt(i)));
    ctx.textAlign = "center";
    ctx.fillText(label, x, yAt(v) - 10);
  });
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", (opts.label || "Line chart") + ": " + labels.map((l, i) => l + " " + values[i]).join(", "));
}

export function drawBarChart(canvas, labels, values, options) {
  const opts = options || {};
  const { ctx, width, height } = setupCanvas(canvas);
  const padL = 58, padR = 14, padT = 16, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const max = Math.max(...values) * 1.12;
  const slot = plotW / labels.length;
  const barW = Math.min(64, slot * 0.62);
  const yAt = (v) => padT + plotH * (1 - v / max);

  ctx.strokeStyle = "#d8e2e0";
  ctx.fillStyle = "#5b6d6a";
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  for (let g = 0; g <= 4; g++) {
    const v = (max * g) / 4;
    const y = yAt(v);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(width - padR, y); ctx.stroke();
    ctx.fillText(formatTick(v, opts.decimals), padL - 8, y + 4);
  }
  const colors = opts.colors || ["#0e5a54", "#12736b", "#1a8a7c", "#e8a13a", "#5b8a7a", "#083f3b"];
  labels.forEach((label, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = yAt(values[i]);
    ctx.fillStyle = colors[i % colors.length];
    const r = 5;
    ctx.beginPath();
    ctx.moveTo(x, height - padB);
    ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
    ctx.lineTo(x + barW - r, y); ctx.arcTo(x + barW, y, x + barW, y + r, r);
    ctx.lineTo(x + barW, height - padB);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#083f3b";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(formatTick(values[i], opts.decimals), x + barW / 2, y - 6);
    ctx.fillStyle = "#5b6d6a";
    ctx.font = "12px system-ui, sans-serif";
    const short = label.length > 12 ? label.slice(0, 11) + "…" : label;
    ctx.fillText(short, x + barW / 2, height - 10);
  });
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", (opts.label || "Bar chart") + ": " + labels.map((l, i) => l + " " + values[i]).join(", "));
}

export function drawDonut(canvas, parts, options) {
  const opts = options || {};
  const { ctx, width, height } = setupCanvas(canvas);
  const cx = width / 2, cy = height / 2;
  const radius = Math.min(width, height) / 2 - 14;
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  const colors = opts.colors || ["#0e5a54", "#12736b", "#1a8a7c", "#e8a13a", "#c96f2e", "#8aa8a2"];
  let angle = -Math.PI / 2;
  parts.forEach((part, i) => {
    const sweep = (part.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath(); ctx.arc(cx, cy, radius * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff"; ctx.fill();
  ctx.fillStyle = "#083f3b";
  ctx.font = "bold 15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(opts.centerLabel || "100%", cx, cy - 2);
  ctx.fillStyle = "#5b6d6a";
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillText(opts.centerSub || "share", cx, cy + 16);
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", (opts.label || "Donut chart") + ": " + parts.map((p) => p.name + " " + p.value + "%").join(", "));
}
