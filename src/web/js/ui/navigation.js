/* BrandGame - https://github.com/p-darksy-r/BrandGame - Copyright (c) 2026 p-darksy-r */

function showScreen(screenId) {
    if (screenId === "screen-main-menu") renderMainMenuProgress();
    if (screenId === "screen-categories") renderCategoryCards();
    if (screenId === "screen-report") {
        document.getElementById("practice-missed-btn").classList.toggle("hidden", !GAME_STATE.missedBrands.length);
    }
    const screens = ["screen-main-menu", "screen-categories", "screen-levels", "screen-gameplay", "screen-report", "practice-screen", "screen-settings", "screen-creator"];
    screens.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (id === screenId) el.classList.remove("hidden");
            else el.classList.add("hidden");
        }
    });

    const active = document.getElementById(screenId);
    if (active) {
        localizePage(active);
        active.querySelector('h2[tabindex]')?.focus({ preventScroll: true });
    }
    document.body.dataset.screen = screenId;
    if (screenId !== "screen-gameplay") {
        clearCustomThemeClasses();
    }

    const header = document.getElementById("header-stats");
    if (header) {
        if (screenId === "screen-main-menu" || screenId === "screen-categories") header.classList.remove("hidden");
        else header.classList.add("hidden");
    }
}

function clearCustomThemeClasses() {
    document.body.classList.remove("theme-cyber-neon", "theme-retro-amber", "theme-matrix-green", "theme-midnight-blue");
}

function updateGlobalStatsHUD() {
    const globalStars = totalEarnedStars(GAME_STATE.saveData);

    const starsEl = document.getElementById("global-stars");
    if (starsEl) starsEl.textContent = globalStars;
    const scoreEl = document.getElementById("global-score");
    if (scoreEl) scoreEl.textContent = GAME_STATE.saveData.globalScore + (GAME_STATE.saveData.customScore || 0);
}

function populatePageSelectDropdown() {
    const sel = document.getElementById("select-level-page");
    if (!sel) return;
    sel.innerHTML = "";
    for (let i = 0; i < 10; i++) {
        const opt = document.createElement("option");
        opt.value = i;
        opt.textContent = t('Levels {first}–{last}', { first: i * 10 + 1, last: i * 10 + 10 });
        sel.appendChild(opt);
    }
    sel.onchange = (e) => {
        GAME_STATE.levelSelectPage = parseInt(e.target.value);
        renderLevelButtonsList();
    };
}
