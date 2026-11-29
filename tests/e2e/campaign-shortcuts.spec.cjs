// Copyright (c) 2026 p-darksy-r. BrandGame.
const { test, expect } = require('@playwright/test');

async function openHome(page, save) {
    await page.addInitScript(seed => {
        const key = 'brandgame_savedata';
        if (localStorage.getItem(key) === null) localStorage.setItem(key, JSON.stringify(seed));
        const setItem = Storage.prototype.setItem;
        window.progressWrites = 0;
        Storage.prototype.setItem = function (name, value) {
            if (name === key && this === localStorage) window.progressWrites++;
            return setItem.call(this, name, value);
        };
    }, { reducedMotion: true, ...save });
    await page.goto('http://127.0.0.1:8766/');
    await page.waitForFunction(() => window.__brandGameReady);
}

function shortcut(page, category) {
    return page.locator(`#category-summary-list button[data-progress-category="${category}"]`);
}

test('home follows a campaign win across a restart and leaving the next level preserves the save', async ({ page }) => {
    await openHome(page, { language: 'en', levelsUnlocked: { food: 10 } });
    const food = shortcut(page, 'food');
    await expect(food).toHaveAccessibleName(/Food & Drink.*Play level 10/i);
    await food.click();
    await expect(page.locator('#gameplay-level-context')).toHaveText('Food & Drink · Level 10');
    expect(await page.evaluate(() => window.progressWrites)).toBe(0);

    for (let round = 0; round < 3; round++) {
        const input = page.locator('#input-guess');
        await expect(input).toBeEnabled();
        await input.fill(await page.evaluate(() => GAME_STATE.currentBrand.name));
        await input.press('Enter');
        await page.locator('#btn-feedback-next').click();
    }
    await expect(page.locator('#report-stars')).toHaveText('★★★');
    expect(await page.evaluate(() => window.progressWrites)).toBe(1);
    const won = await page.evaluate(() => localStorage.getItem('brandgame_savedata'));

    await page.reload();
    await page.waitForFunction(() => window.__brandGameReady);
    await expect(food).toHaveAccessibleName(/Food & Drink.*Play level 11/i);
    await expect(food).toContainText('10 / 100');
    await food.press('Enter');
    await expect(page.locator('#gameplay-level-context')).toHaveText('Food & Drink · Level 11');
    await page.locator('#btn-gameplay-quit').click();
    await expect(page.locator('#level-category-title')).toHaveText('Food & Drink');
    await expect(page.locator('#select-level-page')).toHaveValue('1');
    const levels = page.locator('#level-buttons-grid button');
    await expect(levels.first()).toHaveAccessibleName(/^Level 11,/);
    await expect(levels.nth(1)).toBeDisabled();

    await page.locator('#btn-levels-back').click();
    await page.locator('#category-cards-grid [data-category="food"]').click();
    await expect(page.locator('#select-level-page')).toHaveValue('1');
    expect(await page.evaluate(() => localStorage.getItem('brandgame_savedata'))).toBe(won);
    expect(await page.evaluate(() => window.progressWrites)).toBe(0);
});

test('a completed category opens its last ten records and the final level can still be replayed', async ({ page }) => {
    await openHome(page, {
        language: 'en', levelsUnlocked: { media: 101 }, levelResults: {
            media: { 100: { easy: { plays: 2, wins: 1, stars: 3, bestScore: 354, bestTimeMs: 23000 } } }
        }
    });
    const media = shortcut(page, 'media');
    await expect(media).toHaveAccessibleName(/Media & Fun.*View records/i);
    await expect(media).toContainText('100 / 100');
    await media.click();
    await expect(page.locator('#level-category-title')).toHaveText('Media & Fun');
    await expect(page.locator('#select-level-page')).toHaveValue('9');
    const records = page.locator('#level-buttons-grid button');
    await expect(records).toHaveCount(10);
    await expect(records.first()).toHaveAccessibleName(/^Level 91,/);
    await expect(records.last()).toHaveAccessibleName(/Level 100, 3 stars, 354 pts/);
    await records.last().click();
    await expect(page.locator('#gameplay-level-context')).toHaveText('Media & Fun · Level 100');
    await page.locator('#btn-gameplay-quit').click();
    await expect(page.locator('#select-level-page')).toHaveValue('9');
    expect(await page.evaluate(() => window.progressWrites)).toBe(0);
});

test('home shortcuts fit a narrow screen and open a first level and saved rooms by keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 760 });
    await openHome(page, {
        language: 'pt-PT', customLevels: [{ id: 'local-room', name: 'O meu desafio', brands: [{ name: 'Apple', slug: 'apple' }] }]
    });
    const rows = page.locator('#category-summary-list button');
    await expect(rows).toHaveCount(6);
    await page.evaluate(() => document.fonts.ready);
    expect(await rows.evaluateAll(items => items.every(item => {
        const bounds = item.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= innerWidth + 1 && item.scrollWidth <= item.clientWidth + 1;
    }))).toBe(true);
    const tech = shortcut(page, 'tech');
    await expect(tech).toHaveAccessibleName(/Tecnologia.*Jogar nível 1/i);
    await page.locator('#btn-menu-exit').focus();
    await page.keyboard.press('Tab');
    await expect(tech).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#gameplay-level-context')).toHaveText('Tecnologia · Nível 1');
    await page.locator('#btn-gameplay-quit').click();
    await page.locator('#btn-levels-back').click();
    await page.locator('#btn-categories-back').click();
    const custom = shortcut(page, 'custom');
    await expect(custom).toHaveAccessibleName(/Salas personalizadas.*Abrir salas/i);
    await expect(custom).toHaveAccessibleDescription('1 sala');
    await custom.press('Space');
    await expect(page.locator('#level-category-title')).toHaveText('Salas personalizadas');
    await expect(page.locator('#select-level-page')).toBeHidden();
    await expect(page.getByRole('button', { name: /O meu desafio/ })).toBeVisible();
    expect(await page.evaluate(() => window.progressWrites)).toBe(0);
});

test('Windows waits for the native save before offering a level shortcut', async ({ page }) => {
    await page.addInitScript(() => {
        const host = new EventTarget();
        window.nativeActions = [];
        host.postMessage = message => window.nativeActions.push(message.Action);
        if (!window.chrome) Object.defineProperty(window, 'chrome', { configurable: true, value: {} });
        Object.defineProperty(window.chrome, 'webview', { configurable: true, value: host });
    });
    await page.goto('http://127.0.0.1:8766/');
    await page.waitForFunction(() => window.nativeActions.includes('load_save'));
    await expect(page.locator('#category-summary-list button:enabled')).toHaveCount(0);

    await page.evaluate(() => onSaveLoaded({ language: 'en', levelsUnlocked: { tech: 23 } }));
    const tech = shortcut(page, 'tech');
    await expect(tech).toHaveAccessibleName(/Technology.*Play level 23/i);
    await tech.click();
    await expect(page.locator('#gameplay-level-context')).toHaveText('Technology · Level 23');
    await page.locator('#btn-gameplay-quit').click();
    await expect(page.locator('#select-level-page')).toHaveValue('2');
    expect(await page.evaluate(() => window.nativeActions)).not.toContain('write_save');
});
