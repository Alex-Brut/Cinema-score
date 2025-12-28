// count.js
document.addEventListener("DOMContentLoaded", () => {
  const playersList = document.querySelector(".players-list");
  if (!playersList) {
    console.error("count.js: не найден .players-list");
    return;
  }

  // --- создаём overlay подтверждения удаления (вставляем в body) ---
  const overlay = document.createElement("div");
  overlay.className = "delete-overlay hidden";
  overlay.innerHTML = `
    <div class="delete-modal" role="dialog" aria-modal="true" aria-label="Подтверждение удаления">
      <div class="delete-title">Are you sure you want to delete the player:</div>
      <div class="delete-name" id="deletePlayerName">ИМЯ</div>

      <div class="delete-actions">
        <button class="delete-yes" type="button">YES</button>
        <button class="delete-no" type="button">NO</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Минимальные стили оверлея (чтобы было похоже на твой дизайн)
  const style = document.createElement("style");
  style.textContent = `


/* блок 1 */
.delete-title{
  display: inline-block;
  background: #000;
  color: #fff;
  font-weight: 900;
  letter-spacing: .6px;
  text-transform: uppercase;
  font-size: 13px;
  padding: 10px 14px;
  border-radius: 999px;
  margin-bottom: 12px;
}

/* блок 2 (имя) */
.delete-name{
  display: inline-block;
  background: #6D99F2;
  color: #fff;
  font-weight: 900;
  letter-spacing: .6px;
  text-transform: uppercase;
  font-size: 14px;
  padding: 10px 14px;
  border-radius: 999px;
  margin-bottom: 14px;
}

/* ДА / НЕТ — расположение не трогаем */
.delete-actions{
  display: flex;
  justify-content: space-between;
  gap: 14px;
  margin-top: 6px;
}

/* кнопки меньше */
.delete-yes, .delete-no{
  flex: 1;
  height: 48px;          /* ✅ меньше */
  border: none;
  border-radius: 999px;
  font-weight: 900;
  font-size: 28px;       /* ✅ меньше */
  letter-spacing: .5px;
  color: #fff;

  transition:
    transform .12s ease,
    box-shadow .12s ease,
    background-color .15s ease;
}

.delete-yes{ background: #FF0000; }
.delete-no{ background: #42C878; }

/* ✅ анимация нажатия как раньше */
.delete-yes:active, .delete-no:active{
  transform: scale(.97);
  box-shadow: 0 8px 16px rgba(0,0,0,.25);
}

/* ✅ hover для ПК (не ломает мобилу) */
.delete-yes:hover{ background: #890D0D; }

  `;
  document.head.appendChild(style);

  const yesBtn = overlay.querySelector(".delete-yes");
  const noBtn = overlay.querySelector(".delete-no");
  const nameEl = overlay.querySelector("#deletePlayerName");

  let pendingDeleteCard = null;

  function getScoreEl(card) {
    return card.querySelector(".player-score");
  }

  function getPlayerName(card) {
    const el = card.querySelector(".player-name");
    return el ? el.textContent.trim() : "ИГРОК";
  }

  function openDeleteOverlay(card) {
    pendingDeleteCard = card;
    nameEl.textContent = getPlayerName(card);
    overlay.classList.remove("hidden");
  }

  function closeDeleteOverlay() {
    pendingDeleteCard = null;
    overlay.classList.add("hidden");
  }

  // --- обработчики для оверлея ---
  noBtn.addEventListener("click", closeDeleteOverlay);

  yesBtn.addEventListener("click", () => {
    if (pendingDeleteCard) {
      pendingDeleteCard.remove();

      // 🔥 ОБЯЗАТЕЛЬНО обновляем лидеров
      if (window.updateLeaders) window.updateLeaders();
    }
    closeDeleteOverlay();
  });

  // клик по затемнению (вне модалки) = закрыть
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeDeleteOverlay();
  });

  // Esc = закрыть (на ПК)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.classList.contains("hidden")) {
      closeDeleteOverlay();
    }
  });

  // --- главное: клики по кнопкам внутри player-card (делегирование) ---
  playersList.addEventListener("click", (e) => {
    const btn = e.target.closest(".circle-btn");
    if (!btn) return;

    const card = btn.closest(".player-card");
    if (!card) return;

    const scoreEl = getScoreEl(card);
    if (!scoreEl) return;

    // Удаление
    if (btn.classList.contains("red")) {
      openDeleteOverlay(card);
      return;
    }

    // Изменение счета
    let delta = 0;
    if (btn.classList.contains("green")) delta = 1;
    if (btn.classList.contains("blue")) delta = 2;
    if (btn.classList.contains("black")) delta = -1;

    if (delta !== 0) {
      const current = Number(scoreEl.textContent) || 0;
      scoreEl.textContent = String(current + delta);
      if (window.updateLeaders) window.updateLeaders();
    }
  });
});
