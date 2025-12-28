// scoret.js
document.addEventListener("DOMContentLoaded", () => {
  const leadersList = document.querySelector(".leaders__list");

  if (!leadersList) {
    console.error("scoret.js: не найден .leaders__list");
    return;
  }

  // Цвета мест:
  // 1 — FF6666
  // 2 — DBFF66

  // 3 — 7AFF66
  // остальные — 66A4FF
  function getPlaceColor(index) {
    if (index === 0) return "#FF6666";
    if (index === 1) return "#bbc900ff";
    if (index === 2) return "#17a900ff";
    return "#66A4FF";
  }

  function getPlayersFromDOM() {
    const cards = [...document.querySelectorAll(".player-card")];

    return cards.map((card) => {
      const name = card.querySelector(".player-name")?.textContent.trim() || "";
      const scoreText = card.querySelector(".player-score")?.textContent || "0";
      const score = Number(scoreText) || 0;

      return { name, score };
    });
  }

  function renderLeaders(players) {
    leadersList.innerHTML = "";

    players.forEach((player, index) => {
      const row = document.createElement("div");
      row.className = "leader-row";
      row.style.background = getPlaceColor(index);

      row.innerHTML = `
        <span class="leader-left">
          <span class="leader-place">${index + 1}.</span>
          <span class="leader-name">${player.name}</span>
        </span>
        <span class="leader-score">${player.score}</span>
      `;

      leadersList.appendChild(row);
    });
  }

  function updateLeaders() {
    const players = getPlayersFromDOM();

    // сортировка по убыванию очков
    players.sort((a, b) => b.score - a.score);

    renderLeaders(players);
  }

  // доступ из других файлов
  window.updateLeaders = updateLeaders;

  // первый рендер
  updateLeaders();
});
