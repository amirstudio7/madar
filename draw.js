/* MADAR — drawing library.
   Pure functions that return SVG markup. Shared by the build (static plans,
   swatches, maps) and by the browser (interactive masterplan, sun study). */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- deterministic pseudo-random ---------- */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- plots ---------- */
export function buildPlots(site, units) {
  const plots = [];
  const rand = rng(20261117);
  site.blocks.forEach((b) => {
    const unit = units.find((u) => u.id === b.type);
    for (let r = 0; r < b.rows; r++) {
      for (let c = 0; c < b.cols; c++) {
        const i = plots.length;
        const rv = rand();
        const status = rv < 0.2 ? "sold" : rv < 0.34 ? "reserved" : "available";
        const bump = Math.round(((r * 0.35 + c * 0.22) / 10) * (unit.priceTo - unit.priceFrom));
        const price = Math.min(unit.priceTo, unit.priceFrom + bump);
        plots.push({
          id: `${b.id}-${String(r * b.cols + c + 1).padStart(2, "0")}`,
          block: b.id,
          type: b.type,
          code: unit.code,
          x: b.x + c * (b.pw + b.gx),
          y: b.y + r * (b.ph + b.gy),
          w: b.pw,
          h: b.ph,
          plot: unit.plot,
          beds: unit.beds,
          bua: unit.bua,
          price,
          band: price < 2200000 ? "b1" : price < 3200000 ? "b2" : price < 4200000 ? "b3" : "b4",
          status,
        });
      }
    }
  });
  return plots;
}

export const BAND_LABEL = {
  b1: { ar: "أقل من ٢٫٢ م", en: "Under 2.2M" },
  b2: { ar: "٢٫٢ – ٣٫٢ م", en: "2.2 – 3.2M" },
  b3: { ar: "٣٫٢ – ٤٫٠ م", en: "3.2 – 4.0M" },
  b4: { ar: "أكثر من ٤٫٠ م", en: "Over 4.0M" },
};

export const fmtM = (n) => (n >= 1000000 ? (n / 1000000).toFixed(2).replace(/\.?0+$/, "") + "M" : String(Math.round(n / 1000)) + "K");

/* ---------- masterplan ---------- */
export function masterplanSVG(site, plots, opts = {}) {
  const { w, h } = site;
  const pad = 26;
  const vb = `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`;
  const unitOf = (p) => p.type;
  const parts = [];

  parts.push(`<defs>
    <pattern id="mp-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#14181A" stroke-width="1" opacity=".18"/>
    </pattern>
    <pattern id="mp-green" width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="#1B3A32" opacity=".07"/>
      <circle cx="4.5" cy="4.5" r="1.1" fill="#1B3A32" opacity=".22"/>
    </pattern>
    <pattern id="mp-sold" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="#14181A" stroke-width="1.6" opacity=".38"/>
    </pattern>
  </defs>`);

  /* ground */
  parts.push(`<rect x="${-pad}" y="${-pad}" width="${w + pad * 2}" height="${h + pad * 2}" fill="#EDE8DF"/>`);

  /* green areas */
  site.green.forEach((g) => {
    parts.push(`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" fill="url(#mp-green)" stroke="#1B3A32" stroke-opacity=".22" stroke-width=".5"/>`);
    const cx = g.x + g.w / 2;
    const cy = g.y + g.h / 2;
    parts.push(`<text x="${cx}" y="${cy}" text-anchor="middle" class="mp-label-green"><tspan class="ar">${esc(g.name.ar)}</tspan><tspan class="en">${esc(g.name.en)}</tspan></text>`);
  });

  /* boundary */
  const poly = site.boundary.map((p) => p.join(",")).join(" ");
  parts.push(`<polygon points="${poly}" fill="none" stroke="#14181A" stroke-width="1.6"/>`);

  /* roads */
  site.roads.forEach((r) => {
    parts.push(`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="#DCD3C3" stroke="#14181A" stroke-opacity=".16" stroke-width=".4"/>`);
    if (r.kind === "spine") {
      for (let y = r.y + 8; y < r.y + r.h - 6; y += 12) {
        parts.push(`<line x1="${r.x + r.w / 2}" y1="${y}" x2="${r.x + r.w / 2}" y2="${y + 6}" stroke="#EDE8DF" stroke-width=".9"/>`);
      }
    }
  });

  /* amenity buildings */
  site.amenities.forEach((a) => {
    parts.push(`<g class="mp-amenity">
      <rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" fill="#14181A" fill-opacity=".08" stroke="#14181A" stroke-width=".8"/>
      <text x="${a.x + a.w / 2}" y="${a.y + a.h / 2 + 1}" text-anchor="middle" class="mp-label-amenity"><tspan class="ar">${esc(a.name.ar)}</tspan><tspan class="en">${esc(a.name.en)}</tspan></text>
    </g>`);
  });

  /* plots */
  plots.forEach((p) => {
    const isVilla = unitOf(p) === "villa-a" || unitOf(p) === "villa-b";
    const fill = isVilla ? "#1B3A32" : "#A8813F";
    parts.push(`<g class="plot" data-id="${p.id}" data-type="${p.type}" data-band="${p.band}" data-status="${p.status}" tabindex="0" role="button"
      aria-label="${esc(p.id)} · ${esc(p.code)} · ${p.beds}BR · ${p.plot}m² · ${esc(p.status)}">
      <rect class="plot__shape" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${fill}" fill-opacity=".16" stroke="#14181A" stroke-opacity=".42" stroke-width=".6"/>
      <rect class="plot__bld" x="${p.x + p.w * 0.22}" y="${p.y + p.h * 0.24}" width="${p.w * 0.56}" height="${p.h * 0.5}" fill="${fill}" fill-opacity=".26" stroke="#14181A" stroke-opacity=".28" stroke-width=".4"/>
      ${p.status === "sold" ? `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="url(#mp-sold)" pointer-events="none"/>` : ""}
    </g>`);
  });

  /* block letters */
  const blocks = {};
  plots.forEach((p) => {
    const b = (blocks[p.block] = blocks[p.block] || { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
    b.x0 = Math.min(b.x0, p.x); b.y0 = Math.min(b.y0, p.y);
    b.x1 = Math.max(b.x1, p.x + p.w); b.y1 = Math.max(b.y1, p.y + p.h);
  });
  Object.entries(blocks).forEach(([id, b]) => {
    parts.push(`<text x="${(b.x0 + b.x1) / 2}" y="${b.y0 - 2.5}" text-anchor="middle" class="mp-block">${esc(id)}</text>`);
  });

  /* gate */
  parts.push(`<g>
    <rect x="${site.gate.x - 10}" y="${site.gate.y - 4}" width="20" height="8" fill="#EDE8DF"/>
    <line x1="${site.gate.x - 10}" y1="${site.gate.y}" x2="${site.gate.x + 10}" y2="${site.gate.y}" stroke="#14181A" stroke-width="1.2"/>
    <path d="M ${site.gate.x} ${site.gate.y + 14} L ${site.gate.x} ${site.gate.y + 2}" stroke="#7A5722" stroke-width="1.2" marker-end="none"/>
    <text x="${site.gate.x}" y="${site.gate.y + 22}" text-anchor="middle" class="mp-label-gate"><tspan class="ar">المدخل</tspan><tspan class="en">GATE</tspan></text>
  </g>`);

  /* north arrow + scale */
  parts.push(`<g transform="translate(${w - 16}, 8)">
    <path d="M0 -14 L5 4 L0 0 L-5 4 Z" fill="#14181A"/>
    <text x="0" y="14" text-anchor="middle" font-size="4" font-family="IBM Plex Mono, monospace" fill="#14181A">N</text>
  </g>`);
  parts.push(`<g transform="translate(14, ${h - 6})">
    <line x1="0" y1="0" x2="40" y2="0" stroke="#14181A" stroke-width="1"/>
    <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#14181A" stroke-width="1"/>
    <line x1="20" y1="-2" x2="20" y2="2" stroke="#14181A" stroke-width="1"/>
    <line x1="40" y1="-2.5" x2="40" y2="2.5" stroke="#14181A" stroke-width="1"/>
    <text x="0" y="8" font-size="3.6" font-family="IBM Plex Mono, monospace" fill="#14181A">0</text>
    <text x="40" y="8" text-anchor="end" font-size="3.6" font-family="IBM Plex Mono, monospace" fill="#14181A">40 m</text>
  </g>`);

  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MADAR masterplan" class="mp-svg">${parts.join("")}</svg>`;
}

/* ---------- floor plan ---------- */
function leaves(node, x, y, w, h, out) {
  if (node.room) { out.push({ ...node, x, y, w, h }); return out; }
  const horizontal = node.dir === "h"; // split along y
  const start = horizontal ? y : x;
  const end = horizontal ? y + h : x + w;
  let cursor = start;
  node.kids.forEach((kid, i) => {
    const bound = node.at && node.at[i] != null ? start + node.at[i] : end;
    const size = bound - cursor;
    if (horizontal) leaves(kid, x, cursor, w, size, out);
    else leaves(kid, cursor, y, size, h, out);
    cursor = bound;
  });
  return out;
}

export function planRooms(spec) {
  const out = leaves(spec.tree, 0, 0, spec.w, spec.h, []);
  return out.map((r) => ({ ...r, area: +(r.w * r.h).toFixed(2) }));
}

export function planSVG(spec, opts = {}) {
  const S = opts.scale || 26;           // px per metre
  const M = 62;                          // margin for dimension lines
  const W = spec.w * S + M * 2;
  const H = spec.h * S + M * 2 + 30;
  const rooms = planRooms(spec);
  const px = (m) => M + m * S;
  const py = (m) => M + m * S;
  const parts = [];

  parts.push(`<defs>
    <pattern id="pgrid" width="${S}" height="${S}" patternUnits="userSpaceOnUse">
      <path d="M ${S} 0 L 0 0 0 ${S}" fill="none" stroke="#14181A" stroke-opacity=".07" stroke-width=".6"/>
    </pattern>
  </defs>`);
  parts.push(`<rect width="${W}" height="${H}" fill="#EDE8DF"/>`);
  parts.push(`<rect x="${px(0)}" y="${py(0)}" width="${spec.w * S}" height="${spec.h * S}" fill="url(#pgrid)"/>`);

  /* room fills */
  rooms.forEach((r, i) => {
    const tone = r.room.en.toLowerCase().includes("terrace") || r.room.ar.includes("تراس") || r.room.ar.includes("فناء") ? "#E2DACA"
      : r.room.ar.includes("سلم") || r.room.ar.includes("فراغ") ? "#DCD3C3"
      : i % 3 === 0 ? "#F2EDE3" : i % 3 === 1 ? "#EDE8DF" : "#E9E3D7";
    parts.push(`<rect x="${px(r.x)}" y="${py(r.y)}" width="${r.w * S}" height="${r.h * S}" fill="${tone}"/>`);
  });

  /* partitions */
  rooms.forEach((r) => {
    parts.push(`<rect x="${px(r.x)}" y="${py(r.y)}" width="${r.w * S}" height="${r.h * S}" fill="none" stroke="#14181A" stroke-width="1.1" stroke-opacity=".55"/>`);
  });

  /* outer wall */
  parts.push(`<rect x="${px(0)}" y="${py(0)}" width="${spec.w * S}" height="${spec.h * S}" fill="none" stroke="#14181A" stroke-width="5"/>`);
  parts.push(`<rect x="${px(0)}" y="${py(0)}" width="${spec.w * S}" height="${spec.h * S}" fill="none" stroke="#EDE8DF" stroke-width="1.4"/>`);

  /* doors: gap + swing arc on the room side that faces the plan centre */
  rooms.forEach((r) => {
    const cx = spec.w / 2, cy = spec.h / 2;
    const rc = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    const dx = rc.x - cx, dy = rc.y - cy;
    let side, gapX, gapY, arc;
    const d = 0.95;
    if (Math.abs(dx / (spec.w / 2)) > Math.abs(dy / (spec.h / 2))) {
      side = dx > 0 ? "w" : "e";
    } else {
      side = dy > 0 ? "n" : "s";
    }
    const rw = r.w * S, rh = r.h * S;
    const x0 = px(r.x), y0 = py(r.y);
    if (side === "w" || side === "e") {
      gapX = side === "w" ? x0 : x0 + rw;
      gapY = y0 + Math.min(rh - d * S - 2, Math.max(2, rh * 0.5));
      parts.push(`<line x1="${gapX}" y1="${gapY}" x2="${gapX}" y2="${gapY + d * S}" stroke="#EDE8DF" stroke-width="3.4"/>`);
      const sweep = side === "w" ? 1 : 0;
      parts.push(`<path d="M ${gapX} ${gapY} A ${d * S} ${d * S} 0 0 ${sweep} ${gapX + (side === "w" ? d * S : -d * S)} ${gapY + d * S}" fill="none" stroke="#14181A" stroke-opacity=".38" stroke-width=".9"/>`);
    } else {
      gapY = side === "n" ? y0 : y0 + rh;
      gapX = x0 + Math.min(rw - d * S - 2, Math.max(2, rw * 0.5));
      parts.push(`<line x1="${gapX}" y1="${gapY}" x2="${gapX + d * S}" y2="${gapY}" stroke="#EDE8DF" stroke-width="3.4"/>`);
      const sweep = side === "n" ? 0 : 1;
      parts.push(`<path d="M ${gapX} ${gapY} A ${d * S} ${d * S} 0 0 ${sweep} ${gapX + d * S} ${gapY + (side === "n" ? d * S : -d * S)}" fill="none" stroke="#14181A" stroke-opacity=".38" stroke-width=".9"/>`);
    }
  });

  /* windows on envelope-touching rooms */
  rooms.forEach((r) => {
    const seg = (x1, y1, x2, y2) => {
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#EDE8DF" stroke-width="5.2"/>`);
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#14181A" stroke-width="1.6"/>`);
    };
    const t = 0.9;
    if (Math.abs(r.y) < 0.01) { const c = px(r.x + r.w / 2); seg(c - t * S, py(0), c + t * S, py(0)); }
    if (Math.abs(r.y + r.h - spec.h) < 0.01) { const c = px(r.x + r.w / 2); seg(c - t * S, py(spec.h), c + t * S, py(spec.h)); }
    if (Math.abs(r.x) < 0.01) { const c = py(r.y + r.h / 2); seg(px(0), c - t * S, px(0), c + t * S); }
    if (Math.abs(r.x + r.w - spec.w) < 0.01) { const c = py(r.y + r.h / 2); seg(px(spec.w), c - t * S, px(spec.w), c + t * S); }
  });

  /* labels */
  rooms.forEach((r) => {
    const cx = px(r.x + r.w / 2), cy = py(r.y + r.h / 2);
    const small = r.w < 3 || r.h < 3;
    parts.push(`<g text-anchor="middle">
      <text x="${cx}" y="${cy - 2}" class="rp-name" style="font-size:${small ? 8.5 : 10.5}px"><tspan class="ar">${esc(r.room.ar)}</tspan><tspan class="en">${esc(r.room.en)}</tspan></text>
      <text x="${cx}" y="${cy + 10}" class="rp-area" style="font-size:8.5px">${r.area.toFixed(1)} m²</text>
    </g>`);
  });

  /* overall dimensions */
  const dimY = M - 22, dimX = M - 22;
  parts.push(`<g stroke="#14181A" stroke-width=".9" fill="none">
    <line x1="${px(0)}" y1="${dimY}" x2="${px(spec.w)}" y2="${dimY}"/>
    <line x1="${px(0)}" y1="${dimY - 5}" x2="${px(0)}" y2="${dimY + 5}"/>
    <line x1="${px(spec.w)}" y1="${dimY - 5}" x2="${px(spec.w)}" y2="${dimY + 5}"/>
    <line x1="${dimX}" y1="${py(0)}" x2="${dimX}" y2="${py(spec.h)}"/>
    <line x1="${dimX - 5}" y1="${py(0)}" x2="${dimX + 5}" y2="${py(0)}"/>
    <line x1="${dimX - 5}" y1="${py(spec.h)}" x2="${dimX + 5}" y2="${py(spec.h)}"/>
  </g>`);
  parts.push(`<text x="${px(spec.w / 2)}" y="${dimY - 6}" text-anchor="middle" class="rp-dim" style="direction:ltr">${spec.w.toFixed(2)} m</text>`);
  parts.push(`<text x="${dimX - 6}" y="${py(spec.h / 2)}" text-anchor="middle" class="rp-dim" transform="rotate(-90 ${dimX - 6} ${py(spec.h / 2)})" style="direction:ltr">${spec.h.toFixed(2)} m</text>`);

  /* band dimension on the bottom */
  const root = spec.tree;
  if (root.dir === "h" || root.dir === "v") {
    const y = py(spec.h) + 24;
    let prev = 0;
    const dims = [...root.at];
    dims.forEach((b) => {
      const a = prev, z = b;
      const x1 = root.dir === "v" ? px(a) : px(0);
      const x2 = root.dir === "v" ? px(z) : px(spec.w);
      if (root.dir === "v") {
        parts.push(`<text x="${(x1 + x2) / 2}" y="${y}" text-anchor="middle" class="rp-dim-sm">${(z - a).toFixed(2)}</text>`);
        parts.push(`<line x1="${x1}" y1="${y - 14}" x2="${x1}" y2="${y - 18}" stroke="#14181A" stroke-width=".7"/>`);
      }
      prev = b;
    });
    parts.push(`<line x1="${px(0)}" y1="${y - 16}" x2="${px(spec.w)}" y2="${y - 16}" stroke="#14181A" stroke-width=".5" stroke-opacity=".5"/>`);
  }

  /* north arrow */
  parts.push(`<g transform="translate(${W - 30}, 24)">
    <path d="M0 -11 L4 3 L0 0 L-4 3 Z" fill="#14181A"/>
    <text x="0" y="12" text-anchor="middle" font-size="8" font-family="IBM Plex Mono, monospace" fill="#14181A">N</text>
  </g>`);

  const area = rooms.reduce((s, r) => s + r.area, 0);
  parts.push(`<text x="${M}" y="${H - 10}" class="rp-meta" style="direction:ltr;font-size:9px" text-anchor="start">${esc(opts.title || "")} · ${spec.w.toFixed(1)} × ${spec.h.toFixed(1)} m · ${area.toFixed(1)} m²</text>`);

  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(opts.label || "Floor plan")}" class="plan-svg">${parts.join("")}</svg>`;
}

/* ---------- sun study ---------- */
export function sunStudySVG(hour) {
  const W = 520, H = 300;
  const t = Math.max(6, Math.min(18, hour));
  // sun azimuth: 6h -> 90deg (east), 12h -> 180 (south), 18h -> 270 (west)
  const az = 90 + ((t - 6) / 12) * 180;
  const alt = Math.sin(((t - 6) / 12) * Math.PI) * 62 + 4; // degrees
  const rad = (az * Math.PI) / 180;
  const shadowLen = Math.min(120, 40 / Math.tan((alt * Math.PI) / 180));
  const dx = -Math.cos(rad) * shadowLen * 0.55;
  const dy = -Math.sin(rad) * shadowLen * 0.55;
  const cx = W / 2, cy = H / 2 + 10;
  const bw = 120, bh = 74;
  const shadow = `${cx - bw / 2},${cy - bh / 2} ${cx + bw / 2},${cy - bh / 2} ${cx + bw / 2 + dx},${cy - bh / 2 + dy} ${cx + bw / 2 + dx},${cy + bh / 2 + dy} ${cx - bw / 2 + dx},${cy + bh / 2 + dy} ${cx - bw / 2},${cy + bh / 2}`;
  const sunX = cx + Math.cos(rad) * 200;
  const sunY = cy - Math.sin(rad) * 200 * (alt / 70) - 20;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sun and shadow study" class="sun-svg">
    <rect width="${W}" height="${H}" fill="#E5DED1"/>
    <g stroke="#14181A" stroke-opacity=".08" stroke-width=".6">
      ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 52}" y1="0" x2="${i * 52}" y2="${H}"/>`).join("")}
      ${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${i * 60}" x2="${W}" y2="${i * 60}"/>`).join("")}
    </g>
    <polygon points="${shadow}" fill="#1B3A32" fill-opacity=".26" stroke="#1B3A32" stroke-opacity=".3"/>
    <rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" fill="#EDE8DF" stroke="#14181A" stroke-width="1.4"/>
    <g stroke="#14181A" stroke-opacity=".22" stroke-width=".8">
      ${Array.from({ length: 5 }, (_, i) => `<line x1="${cx - bw / 2 + 12 + i * 24}" y1="${cy - bh / 2}" x2="${cx - bw / 2 + 12 + i * 24}" y2="${cy + bh / 2}"/>`).join("")}
    </g>
    <circle cx="${sunX}" cy="${sunY}" r="9" fill="#A8813F"/>
    <line x1="${sunX}" y1="${sunY}" x2="${cx}" y2="${cy - bh / 2}" stroke="#A8813F" stroke-width=".8" stroke-dasharray="3 3"/>
    <text x="14" y="22" font-size="11" font-family="IBM Plex Mono, monospace" fill="#14181A">${String(Math.floor(t)).padStart(2, "0")}:${t % 1 ? "30" : "00"} · ALT ${alt.toFixed(0)}° · AZ ${az.toFixed(0)}°</text>
  </svg>`;
}

/* ---------- swatches ---------- */
export function swatchSVG(kind) {
  const W = 200, H = 200;
  const r = rng(kind.length * 977 + kind.charCodeAt(0));
  const noise = Array.from({ length: 46 }, () => {
    const x = r() * W, y = r() * H, o = (r() * 0.07).toFixed(3);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r() * 3 + 0.4).toFixed(1)}" fill="#14181A" opacity="${o}"/>`;
  }).join("");
  const base = {
    limestone: { bg: "#D9CFBC", line: "#B9AB92" },
    concrete: { bg: "#C9C4BA", line: "#A9A296" },
    green: { bg: "#1B3A32", line: "#2E5347" },
    brass: { bg: "#A8813F", line: "#C9A96A" },
    oak: { bg: "#B08A5C", line: "#8C6A40" },
  }[kind] || { bg: "#D9CFBC", line: "#B9AB92" };
  const grain = Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="${i * 13}" x2="${W}" y2="${i * 13 + 6}" stroke="${base.line}" stroke-width=".7" opacity=".5"/>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="${W}" height="${H}" fill="${base.bg}"/>
    <g opacity=".55">${grain}</g>
    ${noise}
    <rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="none" stroke="${base.line}" stroke-opacity=".5"/>
  </svg>`;
}

/* ---------- amenity diagrams ---------- */
export function amenitySVG(kind) {
  const W = 320, H = 200;
  const g = [];
  g.push(`<rect width="${W}" height="${H}" fill="#E5DED1"/>`);
  g.push(`<g stroke="#14181A" stroke-opacity=".1">${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="${H}"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="${W}" y2="${i * 40}"/>`).join("")}</g>`);
  if (kind === "mosque") {
    g.push(`<rect x="70" y="60" width="180" height="100" fill="#EDE8DF" stroke="#14181A" stroke-width="1.4"/>
      <rect x="70" y="60" width="180" height="18" fill="#1B3A32" fill-opacity=".14"/>
      <circle cx="160" cy="120" r="30" fill="none" stroke="#A8813F" stroke-width="1.2"/>
      <circle cx="160" cy="120" r="18" fill="none" stroke="#A8813F" stroke-width=".8"/>
      <rect x="240" y="30" width="16" height="46" fill="#EDE8DF" stroke="#14181A"/>
      <path d="M240 30 L248 16 L256 30 Z" fill="#1B3A32" fill-opacity=".5" stroke="#14181A"/>
      <rect x="60" y="20" width="14" height="40" fill="#EDE8DF" stroke="#14181A"/>
      <path d="M60 20 L67 8 L74 20 Z" fill="#1B3A32" fill-opacity=".5" stroke="#14181A"/>`);
  } else if (kind === "school") {
    g.push(`<rect x="40" y="50" width="240" height="100" fill="#EDE8DF" stroke="#14181A" stroke-width="1.4"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${56 + i * 38}" y="66" width="24" height="30" fill="#1B3A32" fill-opacity=".12" stroke="#14181A" stroke-opacity=".4"/>`).join("")}
      <rect x="56" y="112" width="208" height="22" fill="#A8813F" fill-opacity=".18" stroke="#14181A" stroke-opacity=".4"/>
      <circle cx="268" cy="164" r="16" fill="#1B3A32" fill-opacity=".2" stroke="#14181A" stroke-opacity=".4"/>`);
  } else if (kind === "pool") {
    g.push(`<rect x="50" y="56" width="220" height="90" rx="4" fill="#2E5347" fill-opacity=".22" stroke="#1B3A32"/>
      ${Array.from({ length: 5 }, (_, i) => `<line x1="${60 + i * 44}" y1="60" x2="${60 + i * 44}" y2="142" stroke="#1B3A32" stroke-opacity=".35" stroke-dasharray="4 6"/>`).join("")}
      <rect x="50" y="152" width="220" height="8" fill="#A8813F" fill-opacity=".4"/>
      <circle cx="286" cy="80" r="10" fill="#A8813F" fill-opacity=".5"/>`);
  } else if (kind === "retail") {
    g.push(`<rect x="30" y="60" width="260" height="80" fill="#EDE8DF" stroke="#14181A" stroke-width="1.4"/>
      ${Array.from({ length: 6 }, (_, i) => `<line x1="${30 + (i + 1) * 37}" y1="60" x2="${30 + (i + 1) * 37}" y2="140" stroke="#14181A" stroke-opacity=".45"/>`).join("")}
      <rect x="30" y="52" width="260" height="8" fill="#1B3A32" fill-opacity=".25"/>
      ${Array.from({ length: 4 }, (_, i) => `<rect x="${52 + i * 60}" y="152" width="28" height="10" fill="#14181A" fill-opacity=".18"/>`).join("")}`);
  } else if (kind === "parks") {
    g.push(`<path d="M20 170 C 80 120, 120 160, 170 110 S 270 70, 300 40" fill="none" stroke="#A8813F" stroke-width="1.4" stroke-dasharray="6 4"/>`);
    const r = rng(7);
    g.push(Array.from({ length: 16 }, () => {
      const x = 30 + r() * 260, y = 30 + r() * 140;
      return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + r() * 5).toFixed(1)}" fill="#1B3A32" fill-opacity="${(0.12 + r() * 0.22).toFixed(2)}"/>`;
    }).join(""));
  } else {
    g.push(`<rect x="60" y="46" width="200" height="108" fill="#EDE8DF" stroke="#14181A" stroke-width="1.4"/>
      <rect x="60" y="46" width="200" height="20" fill="#1B3A32" fill-opacity=".18"/>
      <rect x="118" y="66" width="84" height="88" fill="none" stroke="#A8813F" stroke-width="1.2" stroke-dasharray="5 4"/>
      <line x1="160" y1="154" x2="160" y2="180" stroke="#14181A" stroke-width="2"/>
      <circle cx="160" cy="110" r="6" fill="#A8813F"/>`);
  }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${g.join("")}</svg>`;
}

/* ---------- location map ---------- */
export function mapSVG(travel) {
  const W = 640, H = 420;
  const cx = 330, cy = 210;
  const rings = [70, 120, 175, 235];
  const parts = [`<rect width="${W}" height="${H}" fill="#E5DED1"/>`];
  parts.push(`<g stroke="#14181A" stroke-opacity=".08">${Array.from({ length: 17 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="${H}"/>`).join("")}${Array.from({ length: 11 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="${W}" y2="${i * 40}"/>`).join("")}</g>`);
  rings.forEach((r, i) => {
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1B3A32" stroke-opacity="${0.28 - i * 0.05}" stroke-dasharray="${i === 0 ? "none" : "3 5"}"/>`);
    parts.push(`<text x="${cx + r - 4}" y="${cy - 4}" text-anchor="end" font-size="8" font-family="IBM Plex Mono, monospace" fill="#3B423E">${(r / 10).toFixed(0)} km</text>`);
  });
  // radial roads
  parts.push(`<g stroke="#A8813F" stroke-width="1.4" stroke-opacity=".7">
    <line x1="${cx}" y1="${cy}" x2="${cx + 230}" y2="${cy - 130}"/>
    <line x1="${cx}" y1="${cy}" x2="${cx - 40}" y2="${cy - 220}"/>
    <line x1="${cx}" y1="${cy}" x2="${cx + 210}" y2="${cy + 120}"/>
    <line x1="${cx}" y1="${cy}" x2="${cx - 220}" y2="${cy + 90}"/>
  </g>`);
  // landmarks placed on the outer ring
  const spots = [
    { a: -55, r: 150 }, { a: -105, r: 195 }, { a: 10, r: 120 }, { a: 120, r: 200 }, { a: 55, r: 150 }, { a: -20, r: 95 },
  ];
  travel.forEach((t, i) => {
    const s = spots[i];
    const rad = (s.a * Math.PI) / 180;
    const x = cx + Math.cos(rad) * s.r;
    const y = cy + Math.sin(rad) * s.r;
    const anchor = x > cx ? "start" : "end";
    parts.push(`<g>
      <circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4.5" fill="#EDE8DF" stroke="#14181A" stroke-width="1.2"/>
      <circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="1.6" fill="#A8813F"/>
      <text x="${(x + (anchor === "start" ? 10 : -10)).toFixed(0)}" y="${(y + 3).toFixed(0)}" text-anchor="${anchor}" font-size="9.5" font-family="IBM Plex Sans Arabic, sans-serif" fill="#14181A"><tspan class="ar">${esc(t.name.ar)}</tspan><tspan class="en">${esc(t.name.en)}</tspan></text>
      <text x="${(x + (anchor === "start" ? 10 : -10)).toFixed(0)}" y="${(y + 15).toFixed(0)}" text-anchor="${anchor}" font-size="8.5" font-family="IBM Plex Mono, monospace" fill="#7A5722">${t.min} min · ${t.km} km</text>
    </g>`);
  });
  // site marker
  parts.push(`<g>
    <circle cx="${cx}" cy="${cy}" r="11" fill="#1B3A32"/>
    <circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="#1B3A32" stroke-opacity=".4"/>
    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="#EDE8DF">M</text>
    <text x="${cx}" y="${cy - 26}" text-anchor="middle" font-size="10" font-family="IBM Plex Sans Arabic, sans-serif" fill="#14181A"><tspan class="ar">مدار النرجس</tspan><tspan class="en">MADAR Al Narjis</tspan></text>
  </g>`);
  parts.push(`<g transform="translate(${W - 34}, 26)"><path d="M0 -12 L4.5 3 L0 0 L-4.5 3 Z" fill="#14181A"/><text x="0" y="14" text-anchor="middle" font-size="8" font-family="IBM Plex Mono, monospace" fill="#14181A">N</text></g>`);
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Location map" class="map-svg">${parts.join("")}</svg>`;
}


/* ---------- single block, for narrow screens ---------- */
export function blockSVG(site, blockPlots, opts = {}) {
  const pad = 5;
  const x0 = Math.min(...blockPlots.map((p) => p.x)) - pad;
  const y0 = Math.min(...blockPlots.map((p) => p.y)) - pad;
  const x1 = Math.max(...blockPlots.map((p) => p.x + p.w)) + pad;
  const y1 = Math.max(...blockPlots.map((p) => p.y + p.h)) + pad;
  const w = x1 - x0, h = y1 - y0;
  const px = opts.width || 340;
  const scale = px / w;
  const fs = 10 / scale;
  const out = [];
  out.push(`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#E5DED1"/>`);
  out.push(`<g stroke="#14181A" stroke-opacity=".08" stroke-width=".3">${Array.from({ length: Math.ceil(h / 5) }, (_, i) => `<line x1="${x0}" y1="${y0 + i * 5}" x2="${x1}" y2="${y0 + i * 5}"/>`).join("")}</g>`);
  blockPlots.forEach((p) => {
    const isVilla = p.type === "villa-a" || p.type === "villa-b";
    const fill = isVilla ? "#1B3A32" : "#A8813F";
    out.push(`<g class="plot" data-id="${p.id}" data-type="${p.type}" data-band="${p.band}" data-status="${p.status}" tabindex="0" role="button"
      aria-label="${esc(p.id)} · ${esc(p.code)} · ${p.beds} bedrooms · ${p.plot} m² · ${esc(p.status)}">
      <rect class="plot__shape" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${fill}" fill-opacity=".16" stroke="#14181A" stroke-opacity=".45" stroke-width=".4"/>
      <rect x="${p.x + p.w * 0.22}" y="${p.y + p.h * 0.26}" width="${p.w * 0.56}" height="${p.h * 0.46}" fill="${fill}" fill-opacity=".24" stroke="#14181A" stroke-opacity=".25" stroke-width=".3"/>
      ${p.status === "sold" ? `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="url(#mp-sold-m)" pointer-events="none"/>` : ""}
      <text x="${p.x + p.w / 2}" y="${p.y + p.h / 2 + fs * 0.36}" text-anchor="middle" font-size="${fs}" font-family="IBM Plex Mono, monospace" fill="#14181A" fill-opacity=".82" pointer-events="none">${esc(p.id)}</text>
    </g>`);
  });
  out.push(`<defs><pattern id="mp-sold-m" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#14181A" stroke-width="1.2" opacity=".3"/></pattern></defs>`);
  out.push(`<g transform="translate(${x0 + 2}, ${y1 - 2})"><line x1="0" y1="0" x2="20" y2="0" stroke="#14181A" stroke-width=".4"/><text x="0" y="${-1.5}" font-size="${fs * 0.8}" font-family="IBM Plex Mono, monospace" fill="#3B423E">0</text><text x="20" y="${-1.5}" font-size="${fs * 0.8}" font-family="IBM Plex Mono, monospace" fill="#3B423E">20m</text></g>`);
  return `<svg viewBox="${x0} ${y0} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Block ${esc(opts.block || "")} plan" class="mp-svg mp-svg--block">${out.join("")}</svg>`;
}
