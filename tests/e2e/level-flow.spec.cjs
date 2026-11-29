// Copyright (c) 2026 p-darksy-r. BrandGame.
const { test, expect } = require('@playwright/test');

async function openCategory(page, category, save) {
    await page.addInitScript(data => {
        localStorage.setItem('brandgame_savedata', JSON.stringify({ language: 'en', reducedMotion: true, ...data }));
    }, save);
    await page.goto('http://127.0.0.1:8766');
    await page.waitForFunction(() => window.__brandGameReady);
    await page.evaluate(() => {
        const send = window.sendNativeRequest;
        window.scoredWrites = 0;
        window.sendNativeRequest = payload => {
            if (payload.Action === 'write_save') window.scoredWrites++;
            return send(payload);
        };
    });
    await page.locator('#btn-menu-start').click();
    await page.locator('[data-category="' + category + '"]').click();
}

async function answerRound(page, correct = true) {
    const input = page.locator('#input-guess');
    await expect(input).toBeEnabled();
    const name = await page.evaluate(() => GAME_STATE.currentBrand.name);
    await input.fill(correct ? name : 'zzzzzzzzzzzzzzzzz');
    await input.press('Enter');
    await page.locator('#btn-feedback-next').click();
}

async function savedResult(page) {
    return page.evaluate(() => ({
        data: JSON.parse(localStorage.getItem('brandgame_savedata')),
        writes: window.scoredWrites
    }));
}

test('a win opens level 11 directly and both quit and back-to-levels keep its page', async ({ page }) => {
    await openCategory(page, 'food', { levelsUnlocked: { food: 10 } });
    const cards = page.locator('#level-buttons-grid button');
    const picker = page.locator('#select-level-page');
    await cards.last().click();
    for (let i = 0; i < 3; i++) await answerRound(page);
    await expect(page.locator('#report-stars')).toHaveText('★★★');

    const won = await savedResult(page);
    expect(won.writes).toBe(1);
    expect(won.data.levelsUnlocked.food).toBe(11);
    await page.locator('#btn-report-next').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#gameplay-brand-index')).toHaveText('1 / 4');
    await expect(page.locator('#gameplay-level-context')).toHaveText('Food & Drink · Level 11');
    await page.locator('#btn-gameplay-quit').click();
    await expect(picker).toHaveValue('1');
    await expect(cards.first()).toHaveAccessibleName(/^Level 11,/);
    await expect(cards.nth(1)).toBeDisabled();
    expect(await savedResult(page)).toEqual(won);

    await cards.first().click();
    await answerRound(page, false);
    for (let i = 0; i < 3; i++) await answerRound(page);
    await expect(page.locator('#report-level-context')).toHaveText('Food & Drink · Level 11');
    await expect(page.locator('#report-stars')).toHaveText('★☆☆');
    await expect(page.locator('#report-failure-reason')).toBeHidden();
    await page.setViewportSize({ width: 320, height: 700 });
    const actions = page.locator('#screen-report button:visible');
    await expect(actions).toHaveCount(4);
    expect(await actions.evaluateAll(buttons => buttons.every(button => {
        const bounds = button.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= innerWidth + 1;
    }))).toBe(true);
    await expect(page.locator('#btn-report-next')).toBeVisible();
    await page.locator('#btn-report-continue').click();
    await expect(picker).toHaveValue('1');
    await expect(cards.nth(1)).toBeEnabled();
    expect((await savedResult(page)).writes).toBe(2);
});

test('retry starts a fresh scored attempt after practice even with a previous personal best', async ({ page }) => {
    await openCategory(page, 'tech', {
        levelsUnlocked: { tech: 2 },
        levelResults: { tech: { 1: { medium: { plays: 1, wins: 1, stars: 3, bestScore: 135, bestTimeMs: 3000 } } } }
    });
    await page.locator('#level-buttons-grid button').first().click();
    const lineup = await page.evaluate(() => GAME_STATE.activeBrands.map(b => b.name));
    await page.locator('#btn-gameplay-hint').click();
    await answerRound(page, false);
    await answerRound(page);
    await answerRound(page);
    await expect(page.locator('#screen-report h2')).toHaveText('LEVEL FAILED');
    await expect(page.locator('#report-failure-reason')).toHaveText('You needed at least 3 out of 3 to pass.');
    await expect(page.locator('#btn-report-next')).toBeHidden();
    const failed = await savedResult(page);
    expect(failed.data.levelResults.tech[1].medium).toMatchObject({ plays: 2, wins: 1, stars: 3 });

    await page.locator('#practice-missed-btn').click();
    await page.locator('#practice-back-btn').click();
    await expect(page.locator('#btn-report-next')).toBeHidden();
    await page.locator('#btn-report-retry').click();
    await expect(page.locator('#input-guess')).toBeEnabled();
    await expect(page.locator('#input-guess')).toHaveValue('');
    expect(await page.evaluate(() => ({
        level: GAME_STATE.currentLevel, index: GAME_STATE.currentBrandIndex,
        lives: GAME_STATE.lives, score: GAME_STATE.currentLevelScore, misses: GAME_STATE.missedBrands.length,
        cost: GAME_STATE.clueCost, lineup: GAME_STATE.activeBrands.map(b => b.name)
    }))).toEqual({ level: 1, index: 0, lives: 3, score: 0, misses: 0, cost: 0, lineup });
    expect(await savedResult(page)).toEqual(failed);
    for (let i = 0; i < 3; i++) await answerRound(page);
    await expect(page.locator('#btn-report-next')).toBeVisible();
    const retry = await savedResult(page);
    expect(retry.writes).toBe(failed.writes + 1);
    expect(retry.data.levelResults.tech[1].medium).toMatchObject({ plays: 3, wins: 2, stars: 3 });
});

test('retry reopens the same custom room with its timer, theme and score rules', async ({ page }) => {
    await openCategory(page, 'custom', { language: 'pt-PT', customLevels: [
        { id: 'first', name: 'Primeira', brands: [{ name: 'YouTube', slug: 'youtube' }] },
        { id: 'second', name: 'A segunda sala', theme: 'matrix-green', timer: 47, difficulty: 'hard',
            brands: [{ name: 'Pomar', slug: 'apple' }] }
    ] });
    await page.getByRole('button', { name: /A segunda sala/ }).click();
    await answerRound(page);
    await expect(page.locator('#btn-report-next')).toBeHidden();
    const first = await savedResult(page);
    expect(first.data.customScore).toBeGreaterThan(0);
    await expect(page.locator('#report-level-context')).toHaveText('A segunda sala');
    const replay = page.getByRole('button', { name: 'Repetir sala' });
    await page.mouse.move(0, 0);
    await replay.scrollIntoViewIfNeeded();
    const box = await replay.boundingBox();
    await page.mouse.move(box.x + box.width / 2, Math.ceil(box.y + box.height) - 1);
    // At the bottom pixel the button must stay under the pointer on every frame.
    const topPositions = await replay.evaluate(async button => {
        const positions = [];
        for (let frame = 0; frame < 4; frame++) {
            await new Promise(requestAnimationFrame);
            positions.push(button.getBoundingClientRect().top);
        }
        return positions;
    });
    expect(topPositions).toEqual(Array(4).fill(box.y));
    await replay.click();
    await expect(page.locator('#gameplay-level-context')).toHaveText('A segunda sala');
    await expect(page.locator('#logo-image')).toHaveAttribute('src', /\/apple\.svg$/);
    await expect(page.locator('body')).toHaveClass(/theme-matrix-green/);
    expect(await page.evaluate(() => GAME_STATE.timeLimit)).toBe(47);
    expect(await savedResult(page)).toEqual(first);
    await answerRound(page);
    const final = await savedResult(page);
    const score = Number(await page.locator('#report-score').textContent());
    expect(final.data.customResults['room:second'].hard).toMatchObject({ plays: 2, wins: 2 });
    expect(final.data.customScore).toBe(first.data.customScore + score);
    expect(final.data.globalScore).toBe(0);
    expect(final.writes).toBe(2);
});

test('clearing the final campaign level offers replay and returns to page ten', async ({ page }) => {
    await openCategory(page, 'food', { levelsUnlocked: { food: 100 } });
    const picker = page.locator('#select-level-page');
    await expect(picker).toHaveValue('9');
    await page.locator('#level-buttons-grid button').last().click();
    for (let i = 0; i < 12; i++) await answerRound(page);
    await expect(page.locator('#report-stars')).toHaveText('★★★');
    await expect(page.locator('#btn-report-next')).toBeHidden();
    await expect(page.locator('#btn-report-retry')).toBeVisible();
    await page.locator('#btn-report-continue').click();
    await expect(picker).toHaveValue('9');
    await expect(page.locator('#level-buttons-grid button').last()).toHaveAccessibleName(/^Level 100,/);
});
