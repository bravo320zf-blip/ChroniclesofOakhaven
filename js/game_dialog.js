/* ============================================================
   CHRONICLES OF OAKHAVEN — IN-GAME CONFIRM & ALERT DIALOGS
   Replaces native browser confirm() / alert() popups with a
   themed in-game leather & gold modal (#modal-game-dialog).
   ============================================================ */
(function (global) {
  "use strict";

  let activeResolver = null;
  let boundModal = false;

  const TONE_BTN = {
    gold: "px-4 py-2 rounded-xl btn-gold text-xs sm:text-sm font-display uppercase font-bold tracking-wide transition shadow-lg",
    danger: "px-4 py-2 rounded-xl btn-crimson text-xs sm:text-sm font-display uppercase font-bold tracking-wide transition shadow-lg",
    info: "px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-600 border border-sky-400/70 text-sky-50 text-xs sm:text-sm font-display uppercase font-bold tracking-wide transition shadow-lg"
  };

  const TONE_CARD = {
    gold: "border-amber-500/75",
    danger: "border-rose-500/75",
    info: "border-sky-500/75"
  };

  function closeDialog(result) {
    const modal = document.getElementById("modal-game-dialog");
    if (modal) modal.classList.add("hidden");
    const resolve = activeResolver;
    activeResolver = null;
    if (typeof resolve === "function") resolve(result);
  }

  function ensureBound() {
    if (boundModal) return true;
    const modal = document.getElementById("modal-game-dialog");
    const confirmBtn = document.getElementById("game-dialog-confirm");
    const cancelBtn = document.getElementById("game-dialog-cancel");
    if (!modal || !confirmBtn || !cancelBtn) return false;
    boundModal = true;

    confirmBtn.addEventListener("click", () => closeDialog(true));
    cancelBtn.addEventListener("click", () => closeDialog(false));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDialog(false);
    });
    document.addEventListener("keydown", (e) => {
      if (!activeResolver) return;
      if (modal.classList.contains("hidden")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog(false);
      } else if (e.key === "Enter") {
        e.preventDefault();
        closeDialog(true);
      }
    });
    return true;
  }

  function showDialog(mode, opts = {}) {
    if (activeResolver) closeDialog(false);

    if (!ensureBound()) {
      return Promise.resolve(mode === "alert" ? undefined : false);
    }

    const modal = document.getElementById("modal-game-dialog");
    const card = document.getElementById("game-dialog-card");
    const iconEl = document.getElementById("game-dialog-icon");
    const titleEl = document.getElementById("game-dialog-title");
    const msgEl = document.getElementById("game-dialog-message");
    const confirmBtn = document.getElementById("game-dialog-confirm");
    const cancelBtn = document.getElementById("game-dialog-cancel");

    const tone = (opts.tone && TONE_BTN[opts.tone]) ? opts.tone : "gold";
    if (card) {
      card.classList.remove("border-amber-500/75", "border-rose-500/75", "border-sky-500/75");
      card.classList.add(TONE_CARD[tone] || TONE_CARD.gold);
    }
    if (iconEl) iconEl.textContent = opts.icon || (mode === "alert" ? "📜" : "⚔️");
    if (titleEl) titleEl.textContent = opts.title || (mode === "alert" ? "Notice" : "Confirm Action");
    if (msgEl) msgEl.textContent = opts.message || "";

    if (cancelBtn) {
      cancelBtn.classList.toggle("hidden", mode === "alert");
      cancelBtn.textContent = opts.cancelText || "Cancel";
    }
    if (confirmBtn) {
      confirmBtn.className = TONE_BTN[tone] || TONE_BTN.gold;
      confirmBtn.textContent = mode === "alert" ? (opts.okText || "OK") : (opts.confirmText || "Confirm");
    }

    modal.classList.remove("hidden");
    return new Promise((resolve) => {
      activeResolver = (val) => resolve(mode === "alert" ? undefined : !!val);
      setTimeout(() => { try { confirmBtn?.focus(); } catch (_) {} }, 10);
    });
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.Dialog = {
    confirm: (opts) => showDialog("confirm", opts),
    alert: (opts) => showDialog("alert", opts)
  };
})(window);
