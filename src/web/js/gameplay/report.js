/* BrandGame - https://github.com/p-darksy-r/BrandGame - Copyright (c) 2026 p-darksy-r */

function updateReportActions(stars) {
    const nextButton = document.getElementById('btn-report-next');
    if (!nextButton) return;
    const { currentCategory, currentLevel, saveData } = GAME_STATE;
    const custom = currentCategory === 'custom';
    const canAdvance = !custom && stars > 0 && currentLevel < 100 && currentLevel < saveData.levelsUnlocked[currentCategory];
    nextButton.disabled = !canAdvance;
    nextButton.classList.toggle('hidden', !canAdvance);

    const retry = document.getElementById('btn-report-retry');
    retry.classList.toggle('primary', !canAdvance);
    retry.classList.toggle('secondary', canAdvance);
    retry.lastElementChild.dataset.i18n = custom ? 'Replay room' : 'Replay level';
    document.getElementById('btn-report-continue').lastElementChild.dataset.i18n = custom ? 'Back to rooms' : 'Back to levels';
}

function triggerLevelEnd(completed) {
    if (GAME_STATE.levelRecorded) return;
    GAME_STATE.levelRecorded = true;
    clearInterval(GAME_STATE.timerInterval);
    GAME_STATE.roundStatus = "idle";
    const starsEl = document.getElementById("report-stars");
    const correctCountEl = document.getElementById("report-correct-count");
    const scoreEl = document.getElementById("report-score");
    const highEl = document.getElementById("report-cat-high");

    const totalBrands = GAME_STATE.activeBrands.length;
    if (correctCountEl) correctCountEl.textContent = `${GAME_STATE.currentLevelCorrectCount} / ${totalBrands}`;
    if (scoreEl) scoreEl.textContent = GAME_STATE.currentLevelScore;

    const isCustom = GAME_STATE.currentCategory === "custom";
    const difficulty = isCustom ? GAME_STATE.saveData.customLevels[GAME_STATE.currentLevel]?.difficulty : GAME_STATE.saveData.difficulty;
    const recorded = recordLevelResult(GAME_STATE.saveData, GAME_STATE.currentCategory, GAME_STATE.currentLevel,
        difficulty, GAME_STATE.currentLevelCorrectCount, totalBrands, completed, GAME_STATE.currentLevelScore, GAME_STATE.currentLevelElapsedMs);

    const reason = document.getElementById('report-failure-reason');
    if (reason) {
        reason.classList.toggle('hidden', recorded.stars > 0);
        reason.textContent = '';
        if (!recorded.stars) {
            reason.textContent = completed
                ? t('You needed at least {required} out of {total} to pass.', { required: minimumCorrectToPass(totalBrands), total: totalBrands })
                : t('You ran out of lives.');
        }
    }

    const reportHeader = document.querySelector("#screen-report h2");

    if (recorded.stars > 0) {
        sfx.playFanfare();
        if (reportHeader) {
            reportHeader.textContent = t("LEVEL CLEAR!");
            reportHeader.className = "feedback-success";
        }

        const stars = starsMarkup(recorded.stars);

        if (starsEl) {
            starsEl.innerHTML = stars;
            starsEl.className = "result-stars";
        }

        if (isCustom) {
            GAME_STATE.saveData.customScore = (GAME_STATE.saveData.customScore || 0) + GAME_STATE.currentLevelScore;
        } else {
            const currentCatUnlocked = GAME_STATE.saveData.levelsUnlocked[GAME_STATE.currentCategory] || 1;
            if (GAME_STATE.currentLevel === currentCatUnlocked && currentCatUnlocked <= 100) {
                GAME_STATE.saveData.levelsUnlocked[GAME_STATE.currentCategory] = currentCatUnlocked + 1;
            }
            GAME_STATE.saveData.categoryScores[GAME_STATE.currentCategory] += GAME_STATE.currentLevelScore;
            GAME_STATE.saveData.globalScore += GAME_STATE.currentLevelScore;
        }
    } else {
        sfx.playWrong();
        triggerVibration();
        if (reportHeader) {
            reportHeader.textContent = t("LEVEL FAILED");
            reportHeader.className = "feedback-error";
        }
        if (starsEl) {
            starsEl.innerHTML = starsMarkup(0);
            starsEl.className = "result-stars";
        }
    }

    if (highEl) highEl.textContent = t('{score} pts · {time}', { score: recorded.best.bestScore, time: formatBestTime(recorded.best.bestTimeMs) });

    sendNativeRequest({ Action: "write_save", Data: GAME_STATE.saveData });
    updateReportActions(recorded.stars);
    updateGlobalStatsHUD();
    showScreen("screen-report");
}
