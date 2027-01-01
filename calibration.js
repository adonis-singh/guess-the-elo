// Share of real ratings inside each model's 80% range, by release date. k scales the text and dots; names picks which dots are labelled.
const LABELS = { // x and y offset, text anchor
  "Claude Opus 4.6": [-4, -14, "start"], "Claude Opus 4.7": [0, -14, "middle"], "Claude Fable 5": [0, -14, "middle"], "GPT-5.6 Luna": [0, -14, "middle"],
  "GPT-6 Astra": [0, -14, "middle"], "Claude Haiku 5.5": [0, 26, "middle"], "Claude Fable 5.2": [0, -14, "middle"],
  "GPT-6.3 Astra": [38, 28, "end"], "Claude Opus 5.6": [6, -14, "end"],
};
function calibrationChart(W, H, k, names = Object.keys(LABELS)) {
  const L = 50 * k, B = 34 * k, T = 34 * k, day = d => Date.parse(d) / 864e5, start = day("2026-01-20"), end = day("2026-12-31");
  const x = d => L + (day(d) - start) / (end - start) * (W - L), y = v => H - B - v / .88 * (H - B - T);
  const line = (v, c) => `<line class="${c}" x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 10 * k}" y="${y(v) + 6 * k}" text-anchor="end">${Math.round(v * 100)}%</text>`;
  const models = MODELS.filter(m => m.released);
  return `<svg class="calibration" width="${W}" height="${H}"><text x="0" y="${14 * k}">Real ratings inside the model's 80% range</text>` +
    [0, .2, .4, .6].map(v => line(v, "")).join("") + line(.8, "perfect") + `<text class="perfect" x="${W}" y="${y(.8) - 10 * k}" text-anchor="end">Perfect calibration</text>` +
    ["Feb", "Apr", "Jun", "Aug", "Oct", "Dec"].map((m, i) => `<text x="${x(`2026-${String(2 + i * 2).padStart(2, "0")}-01`)}" y="${H - 6 * k}" text-anchor="middle">${m}</text>`).join("") +
    models.map((m, i) => {
      // Two models from the same day with almost the same value sit side by side
      const beside = models.slice(0, i).filter(o => o.released === m.released && Math.abs(o.inside - m.inside) < .02).length;
      const [dx, dy, anchor] = LABELS[m.name] || [];
      return `<g style="--c:var(--${m.lab})"><circle cx="${x(m.released) + 11 * k * beside}" cy="${y(m.inside)}" r="${8 * k}" data-tip="${m.name}\n${Math.round(m.inside * 100)}% inside its range\nReleased ${m.released}"/>` +
        (names.includes(m.name) ? `<text class="name" x="${x(m.released) + dx * k}" y="${y(m.inside) + dy * k}" text-anchor="${anchor}">${m.name.replace("Claude ", "")}</text>` : "") + `</g>`;
    }).join("") + `</svg>`;
}
