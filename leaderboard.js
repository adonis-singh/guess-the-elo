let rank = 0;
$("leaderboard").innerHTML = MODELS.map(m => `<tr><td>${m.lab === "stockfish" ? "" : ++rank}</td><td><svg aria-hidden="true"><use href="#${m.lab}"/></svg>${m.name}</td>
  <td><div class="bar" style="--c:var(--${m.lab})"><i style="width:${m.error / 6}%"></i></div></td><td>${m.error}</td><td>${m.noResult}</td><td>${m.noClocks}</td><td>${Math.round(m.inside * 100)}%</td></tr>`).join("");
