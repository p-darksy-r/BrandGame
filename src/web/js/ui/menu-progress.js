// Copyright (c) 2026 p-darksy-r.

function makeProgressRow(category, { action, countLabel, completed, open }) {
    const label = t(category.label);
    const row = document.createElement('div');
    row.className = 'progress-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'progress-shortcut';
    button.dataset.progressCategory = category.id;
    button.setAttribute('aria-label', `${label} · ${action}`);
    const countId = `progress-count-${category.id}`;
    button.setAttribute('aria-describedby', countId);
    button.innerHTML = `<span class="progress-icon">${uiIcon(category.id)}</span>
        <span class="progress-copy"><span class="progress-label">${label}</span>
        <span class="progress-action">${action} ${uiIcon('arrow')}</span></span>
        <small id="${countId}">${countLabel}</small>`;
    button.addEventListener('click', open);
    row.appendChild(button);
    if (completed !== undefined) {
        row.insertAdjacentHTML('beforeend',
            `<div class="progress-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${completed}"><span style="width:${completed}%"></span></div>`);
    }
    return row;
}

function renderMainMenuProgress() {
    if (!window.__brandGameReady) return;
    const list = document.getElementById('category-summary-list');
    const count = Object.values(BRAND_DATABASE).reduce((total, brands) => total + brands.length, 0);
    document.getElementById('catalog-entry-count').textContent = t('{count} brand entries', { count });
    const save = GAME_STATE.saveData;
    document.getElementById('legacy-progress-note').classList.toggle('hidden', !hasLegacyCompletions(save));
    const rows = UI_CATEGORIES.map(category => {
        const level = save.levelsUnlocked[category.id];
        const completed = level - 1;
        return makeProgressRow(category, {
            action: level <= 100 ? t('Play level {level}', { level }) : t('View records'),
            countLabel: `${completed} / 100`,
            completed,
            open: () => selectCategory(category.id, { playNext: true })
        });
    });
    rows.push(makeProgressRow({ id: 'custom', label: 'Custom Arena' }, {
        action: t('Open rooms'),
        countLabel: roomCountLabel(save.customLevels.length),
        open: selectCustomCategory
    }));
    list.replaceChildren(...rows);
}
