const $ = id => document.getElementById(id);
const number = n => n.toLocaleString("en-US");

let rank = 0;
$("leaderboard").innerHTML = MODELS.map(m => `<tr><td>${m.lab === "stockfish" ? "" : ++rank}</td><td><svg aria-hidden="true"><use href="#${m.lab}"/></svg>${m.name}</td>
  <td><div class="bar" style="--c:var(--${m.lab})"><i style="width:${m.error / 6}%"></i></div></td><td>${m.error}</td><td>${m.noResult}</td><td>${m.noClocks}</td><td>${Math.round(m.inside * 100)}%</td></tr>`).join("");

function drawCalibration() {
  const W = $("calibration").clientWidth;
  $("calibration").innerHTML = W < 600 ? calibrationChart(W, 340, 13 / 17, ["Claude Opus 4.6", "Claude Fable 5.2"]) : calibrationChart(W, 460, 13 / 17);
}
drawCalibration();

function drawPlot(id) {
  const m = MODELS[$("model-" + id).value], el = $("plot-" + id), max = 3400;
  const W = el.clientWidth, L = 42, B = 42, T = 22, R = 6, H = W - L - R + T + B;
  const x = v => L + v / max * (W - L - R), y = v => H - B - v / max * (H - B - T);
  let s = `<text x="0" y="10">Guess</text><text x="${W - R}" y="${H - 4}" text-anchor="end">Real rating</text>`;
  for (const v of [0, 1000, 2000, 3000]) s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${number(v)}</text><text x="${x(v)}" y="${H - B + 18}" text-anchor="middle">${number(v)}</text>`;
  s += `<line class="equal" x1="${x(0)}" y1="${y(0)}" x2="${x(max)}" y2="${y(max)}"/>`;
  for (const [real, guess] of m.points) s += `<circle cx="${x(real).toFixed(1)}" cy="${y(guess).toFixed(1)}" r="4" data-tip="Real rating ${number(real)}\nGuess ${number(guess)}"/>`;
  el.innerHTML = `<svg height="${H}" style="--c:var(--${m.lab})">${s}</svg>`;
}
for (const [id, lab] of [["a", "openai"], ["b", "anthropic"]]) {
  $("model-" + id).innerHTML = MODELS.map((m, i) => `<option value="${i}">${m.name}</option>`).join("");
  $("model-" + id).value = MODELS.findIndex(m => m.lab === lab);
  $("model-" + id).onchange = () => drawPlot(id);
  drawPlot(id);
}
$("theme").onclick = () => {
  const root = document.documentElement.dataset;
  root.theme = root.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.theme);
};
addEventListener("resize", () => { drawCalibration(); drawPlot("a"); drawPlot("b"); });

function showTip(e) {
  const el = e.target.closest?.("[data-tip]"), tip = $("tip");
  tip.style.display = el ? "block" : "none";
  if (!el) return;
  tip.textContent = el.dataset.tip;
  tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8) + "px";
  tip.style.top = (e.clientY + 18 + tip.offsetHeight > innerHeight ? e.clientY - tip.offsetHeight - 12 : e.clientY + 18) + "px";
}
addEventListener("pointermove", showTip);
addEventListener("pointerdown", showTip);
