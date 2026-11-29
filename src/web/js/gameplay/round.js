/* BrandGame - https://github.com/p-darksy-r/BrandGame - Copyright (c) 2026 p-darksy-r */

function startLevelAttempt(levelNum, brands) {
    if (!brands.length) return;
    GAME_STATE.currentLevel = levelNum;
    GAME_STATE.currentBrandIndex = 0;
    GAME_STATE.currentLevelCorrectCount = 0;
    GAME_STATE.currentLevelScore = 0;
    GAME_STATE.currentLevelElapsedMs = 0;
    GAME_STATE.levelRecorded = false;
    GAME_STATE.lives = 3;
    GAME_STATE.activeBrands = brands;
    GAME_STATE.missedBrands = [];

    const { currentCategory, saveData } = GAME_STATE;
    const label = currentCategory === 'custom'
        ? saveData.customLevels[levelNum].name
        : t(UI_CATEGORIES.find(category => category.id === currentCategory).label) + ' · ' + t('Level {level}', { level: levelNum });
    document.getElementById('gameplay-level-context').textContent = label;
    document.getElementById('report-level-context').textContent = label;
    showScreen("screen-gameplay");
    loadNextBrand();
}

function launchLevel(levelNum) {
    startLevelAttempt(levelNum, getBrandsForLevel(GAME_STATE.currentCategory, levelNum));
}

function launchCustomLevel(customIndex) {
    const targetRoom = GAME_STATE.saveData.customLevels[customIndex];
    if (!targetRoom || !targetRoom.brands.length) return;
    if (targetRoom.brands.some(brand => !getLocalLogoPath(brand.slug))) {
        alert(t("This saved room contains logos unavailable in the offline catalog. Its data is preserved. Create a room using the suggested local logos."));
        return;
    }
    clearCustomThemeClasses();
    if (targetRoom.theme) {
        document.body.classList.add(`theme-${targetRoom.theme}`);
    }

    startLevelAttempt(customIndex, targetRoom.brands);
}

function loadNextBrand() {
    clearInterval(GAME_STATE.timerInterval);
    const inputField = document.getElementById("input-guess");
    if (inputField) inputField.value = "";

    GAME_STATE.roundStatus = "loading";
    const token = ++GAME_STATE.roundToken;
    document.getElementById("pause-overlay")?.classList.add("hidden");
    document.getElementById("feedback-overlay")?.classList.add("hidden");

    GAME_STATE.currentBrand = GAME_STATE.activeBrands[GAME_STATE.currentBrandIndex];
    const brandIdx = document.getElementById("gameplay-brand-index");
    if (brandIdx) brandIdx.textContent = `${GAME_STATE.currentBrandIndex + 1} / ${GAME_STATE.activeBrands.length}`;

    const lives = document.getElementById('gameplay-lives');
    if (lives) {
        lives.innerHTML = [0, 1, 2].map(index => uiIcon('heart', index < GAME_STATE.lives ? 'heart-full' : 'heart-lost')).join('');
        lives.setAttribute('aria-label', t('{count} lives remaining', { count: GAME_STATE.lives }));
    }

    resetRoundClues();

    let timeLimit = 15;
    if (GAME_STATE.currentCategory === "custom") {
        const currentCustomRoom = GAME_STATE.saveData.customLevels[GAME_STATE.currentLevel];
        if (currentCustomRoom) {
            if (currentCustomRoom.timer) {
                timeLimit = currentCustomRoom.timer;
            } else {
                const diff = currentCustomRoom.difficulty || "medium";
                if (diff === "easy") timeLimit = 30;
                else if (diff === "hard") timeLimit = 8;
            }
        }
    } else {
        if (GAME_STATE.saveData.difficulty === "easy") timeLimit = 30;
        if (GAME_STATE.saveData.difficulty === "hard") timeLimit = 8;
    }

    GAME_STATE.timeLimit = Math.max(5, Math.min(120, Number(timeLimit) || 15));
    GAME_STATE.elapsedTime = 0;
    GAME_STATE.elapsedBeforePause = 0;
    const bar = document.getElementById("timer-bar");
    if (bar) bar.style.width = "100%";
    loadRoundLogo(token);

}

function advanceTurn() {
    if (GAME_STATE.roundStatus !== "feedback") return;
    GAME_STATE.roundStatus = "idle";
    GAME_STATE.currentBrandIndex++;
    if (GAME_STATE.currentBrandIndex >= GAME_STATE.activeBrands.length) triggerLevelEnd(true);
    else loadNextBrand();
}
