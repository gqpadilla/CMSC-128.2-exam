/* Shared helpers: used by the browser player AND by build/tts.js (Node). */
(function (root) {
  const CHAPTERS = (root.CHAPTERS = root.CHAPTERS || []);

  // Stable short hash of narration text -> audio file name.
  function hash(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }

  // Attribute string for beat reveal: b = beat index it appears on.
  const B = (b) => (b === undefined || b === null ? "" : ` data-b="${b}"`);
  const ON = (on) => (on === undefined ? "" : ` data-on="${[].concat(on).join(",")}"`);

  const H = {
    hash,
    B,
    ON,
    chapter(def) {
      CHAPTERS.push(def);
      return def;
    },
    // Big title card
    hero(kicker, title, sub, b) {
      return `<div class="hero"${B(b)}>
        <div class="kicker">${kicker}</div>
        <h1>${title}</h1>
        ${sub ? `<p class="sub">${sub}</p>` : ""}
      </div>`;
    },
    // Bulleted list: items = [[b, html], ...] or strings
    list(items, cls = "") {
      return `<ul class="list ${cls}">${items
        .map((it) => (Array.isArray(it) ? `<li${B(it[0])}${ON(it[2])}>${it[1]}</li>` : `<li>${it}</li>`))
        .join("")}</ul>`;
    },
    // Cards grid: items = {b, icon, title, body, color, on}
    cards(items, cols = 3, cls = "") {
      return `<div class="cards ${cls}" style="--cols:${cols}">${items
        .map(
          (c) => `<div class="card"${B(c.b)}${ON(c.on)} style="${c.color ? `--c:${c.color}` : ""}">
            ${c.icon ? `<div class="icon">${c.icon}</div>` : ""}
            ${c.title ? `<h3>${c.title}</h3>` : ""}
            ${c.body ? `<div class="body">${c.body}</div>` : ""}
          </div>`
        )
        .join("")}</div>`;
    },
    // Table: headers [..], rows [{b, cells:[..], on}]
    table(headers, rows, cls = "") {
      return `<table class="tbl ${cls}"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
        .map((r) => `<tr${B(r.b)}${ON(r.on)}>${r.cells.map((c) => `<td>${c}</td>`).join("")}</tr>`)
        .join("")}</tbody></table>`;
    },
    // Vertical / horizontal timeline: items {b, when, what, on}
    timeline(items, cls = "") {
      return `<div class="timeline ${cls}">${items
        .map(
          (t) => `<div class="tl-item"${B(t.b)}${ON(t.on)}><div class="tl-dot"></div><div class="tl-when">${t.when}</div><div class="tl-what">${t.what}</div></div>`
        )
        .join("")}</div>`;
    },
    // Process flow with arrows: steps {b, label, sub, on, color}
    flow(steps, cls = "") {
      return `<div class="flow ${cls}">${steps
        .map(
          (s, i) =>
            `${i ? `<div class="arrow"${B(s.b)}>→</div>` : ""}<div class="step"${B(s.b)}${ON(s.on)} style="${s.color ? `--c:${s.color}` : ""}"><div class="lbl">${s.label}</div>${s.sub ? `<div class="sub">${s.sub}</div>` : ""}</div>`
        )
        .join("")}</div>`;
    },
    // Horizontal bars: {b, label, value, display, color}
    bars(items, max, cls = "") {
      return `<div class="bars ${cls}">${items
        .map(
          (x) => `<div class="bar-row"${B(x.b)}>
            <div class="bar-lbl">${x.label}</div>
            <div class="bar-track"><div class="bar-fill" style="--w:${Math.max(1.5, (x.value / max) * 100)}%;${x.color ? `--c:${x.color}` : ""}"></div></div>
            <div class="bar-val">${x.display}</div>
          </div>`
        )
        .join("")}</div>`;
    },
    // Two-column comparison
    vs(left, right, b1, b2) {
      return `<div class="vs">
        <div class="vs-col"${B(b1)} style="--c:${left.color || "var(--blue)"}"><h3>${left.title}</h3>${left.body}</div>
        <div class="vs-mid"${B(b2)}>vs</div>
        <div class="vs-col"${B(b2)} style="--c:${right.color || "var(--red)"}"><h3>${right.title}</h3>${right.body}</div>
      </div>`;
    },
    quote(text, by, b) {
      return `<blockquote class="quote"${B(b)}>“${text}”${by ? `<cite>— ${by}</cite>` : ""}</blockquote>`;
    },
    big(text, b, cls = "") {
      return `<div class="bignum ${cls}"${B(b)}>${text}</div>`;
    },
    stat(num, label, b, color) {
      return `<div class="stat"${B(b)} style="${color ? `--c:${color}` : ""}"><div class="num">${num}</div><div class="lab">${label}</div></div>`;
    },
    stats(items) {
      return `<div class="stats">${items.map((s) => H.stat(s.num, s.label, s.b, s.color)).join("")}</div>`;
    },
    note(html, b, cls = "") {
      return `<div class="note ${cls}"${B(b)}>${html}</div>`;
    },
    row(...cols) {
      return `<div class="row">${cols.map((c) => `<div class="col">${c}</div>`).join("")}</div>`;
    },
    // 5-step essay frame strip, highlight steps by beat
    frame(onMap = {}, bMap = {}) {
      const steps = [
        ["1", "Diagnose", "The real problem"],
        ["2", "Name it", "Concept / ERP"],
        ["3", "Apply", "Concrete steps"],
        ["4", "Justify", "Beat the runner-up"],
        ["5", "Risks", "& safeguards"],
      ];
      return `<div class="frame">${steps
        .map(
          (s, i) =>
            `<div class="fstep"${B(bMap[i])}${ON(onMap[i])}><div class="fnum">${s[0]}</div><div class="fname">${s[1]}</div><div class="fsub">${s[2]}</div></div>`
        )
        .join("")}</div>`;
    },
    // Case-study "five guide questions" header strip
    caseStrip(active) {
      const qs = ["Background", "Problems before", "After ERP", "Success / failure factors", "Could be better"];
      return `<div class="casestrip">${qs
        .map((q, i) => `<span class="${i === active ? "act" : ""}">${i + 1}. ${q}</span>`)
        .join("")}</div>`;
    },
  };

  root.H = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
