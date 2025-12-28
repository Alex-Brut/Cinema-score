document.addEventListener("DOMContentLoaded", () => {
  const mainAddBtn = document.getElementById("mainAddBtn");
  const addPlayerSection = document.getElementById("addPlayerSection");
  const cancelBtn = document.getElementById("cancelBtn");
  const confirmAddBtn = document.getElementById("confirmAddBtn");
  const nameInput = document.getElementById("nameInput");
  const playersList = document.getElementById("playersList");

  console.log("INIT", {
    mainAddBtn,
    addPlayerSection,
    cancelBtn,
    confirmAddBtn,
    nameInput,
    playersList,
  });

  if (
    !mainAddBtn ||
    !addPlayerSection ||
    !cancelBtn ||
    !confirmAddBtn ||
    !nameInput ||
    !playersList
  ) {
    console.error("ОШИБКА: не найден один из элементов. Проверь id в HTML.");
    return;
  }

  const players = [];

  function openAddPlayer() {
    addPlayerSection.classList.remove("hidden");
    mainAddBtn.classList.add("hidden");
    nameInput.focus();
  }

  function closeAddPlayer() {
    addPlayerSection.classList.add("hidden");
    mainAddBtn.classList.remove("hidden");
    nameInput.value = "";
  }

  function createPlayerCard(name) {
    const card = document.createElement("div");
    card.className = "player-card";
    card.innerHTML = `
      <div class="player-center">
        <div class="player-name">${name}</div>

        <div class="player-controls">
          <div class="control-row">
            <button class="circle-btn green" type="button">+1</button>
            <button class="circle-btn blue" type="button">+2</button>
          </div>

          <div class="control-row">
            <button class="circle-btn red" type="button">X</button>
            <button class="circle-btn black" type="button">-1</button>
          </div>
        </div>
      </div>

      <div class="player-score">0</div>
    `;
    return card;
  }

  function addPlayer() {
    const raw = nameInput.value.trim();
    console.log("ADD CLICK, input=", raw);

    if (!raw) return; // пустое имя — ничего не делаем

    const name = raw.toUpperCase();
    players.push({ id: Date.now(), name, score: 0 });

    const card = createPlayerCard(name);
    playersList.appendChild(card);

    console.log("PLAYER ADDED, total=", players.length);
    closeAddPlayer();
  }

  mainAddBtn.addEventListener("click", openAddPlayer);
  cancelBtn.addEventListener("click", closeAddPlayer);
  confirmAddBtn.addEventListener("click", addPlayer);

  nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addPlayer();
  });
});
