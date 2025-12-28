// window.addEventListener("beforeunload", (e) => {
//   e.preventDefault();
//   e.returnValue = "";
// });

// brain_btn.js
document.addEventListener("DOMContentLoaded", () => {
  // --- элементы ---
  const mainAddBtn = document.querySelector(".main-add-btn"); // кнопка на главном экране
  const addSection = document.querySelector(".add-player-section"); // секция добавления
  const cancelBtn = document.querySelector(".cancel-btn"); // отмена
  const confirmBtn = document.querySelector(".confirm-add-btn"); // добавить игрока (в секции)
  const nameInput = document.querySelector(".name-input"); // инпут имени
  const playersList = document.querySelector(".players-list"); // куда добавлять карточки

  // --- защита ---
  if (
    !mainAddBtn ||
    !addSection ||
    !cancelBtn ||
    !confirmBtn ||
    !nameInput ||
    !playersList
  ) {
    console.error("brain_btn.js: не найдены элементы", {
      mainAddBtn: !!mainAddBtn,
      addSection: !!addSection,
      cancelBtn: !!cancelBtn,
      confirmBtn: !!confirmBtn,
      nameInput: !!nameInput,
      playersList: !!playersList,
    });
    return;
  }

  // --- временная база ---
  const players = []; // { id, name, score }

  // --- helpers show/hide ---
  const openAdd = () => {
    // ❗ ВАЖНО: при открытии формы НИКАКОЙ ошибки/анимации
    nameInput.classList.remove("input-error");
    nameInput.value = "";

    addSection.classList.remove("hidden");
    mainAddBtn.classList.add("hidden");

    // фокус после отображения (без анимаций)
    requestAnimationFrame(() => nameInput.focus());
  };

  const closeAdd = () => {
    addSection.classList.add("hidden");
    mainAddBtn.classList.remove("hidden");

    // сбрасываем поле и ошибку
    nameInput.classList.remove("input-error");
    nameInput.value = "";
  };

  // --- создание карточки ---
  const createPlayerCard = (player) => {
    const card = document.createElement("div");
    card.className = "player-card";
    card.dataset.id = String(player.id);

    card.innerHTML = `
      <div class="player-center">
        <div class="player-name">${player.name}</div>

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
  };

  // --- добавление игрока ---
  const addPlayer = () => {
    const raw = nameInput.value.trim();

    // ❗ Анимация ТОЛЬКО при клике "ДОБАВИТЬ ИГРОКА" и пустом поле
    if (!raw) {
      nameInput.classList.remove("input-error"); // чтобы shake повторялся
      void nameInput.offsetWidth; // принудительный reflow
      nameInput.classList.add("input-error");
      nameInput.focus();
      return;
    }

    // если ввели — убираем ошибку
    nameInput.classList.remove("input-error");

    const player = {
      id: Date.now(),
      name: raw.toUpperCase(),
      score: 0,
    };

    players.push(player);

    const card = createPlayerCard(player);
    playersList.appendChild(card);

    // обновляем лидеров (если подключен scoret.js)
    if (window.updateLeaders) window.updateLeaders();

    closeAdd();
  };

  // --- события ---
  mainAddBtn.addEventListener("click", openAdd);

  cancelBtn.addEventListener("click", closeAdd);

  confirmBtn.addEventListener("click", () => {
    // ❗ только клик по кнопке запускает проверку/анимацию
    addPlayer();
  });

  // Enter — тоже считается действием "добавить"
  nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addPlayer();
  });

  // Если пользователь начал ввод — убираем красную рамку (без анимаций)
  nameInput.addEventListener("input", () => {
    if (nameInput.classList.contains("input-error")) {
      nameInput.classList.remove("input-error");
    }
  });
});
