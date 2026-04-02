import { calculateCreatureEnergy, battleCreaturePodium } from '../creature';
const creatures = [
    {
        name: 'Zorblax',
        energyLvs: [35, 42, 50, 29],
    },
    {
        name: 'Lumivex',
        energyLvs: [75, 80, 90],
    },
    {
        name: 'Ventarus',
        energyLvs: [55, 60, 62, 70],
    },
    {
        name: 'Nebulon',
        energyLvs: [45, 55, 68],
    },
];
const listEl = document.getElementById('creature-list');
const fightBtn = document.getElementById('fight-btn');
const battleLog = document.getElementById('battle-log');
const podiumEl = document.getElementById('podium');
function getSelectedCreatures() {
    const selected = Array.from(document.querySelectorAll('input[name="select-creature"]:checked'));
    return selected
        .map((input) => creatures.find((c) => c.name === input.value))
        .filter(Boolean);
}
function renderCreatureList() {
    listEl.innerHTML = '';
    creatures.forEach((creature) => {
        calculateCreatureEnergy(creature);
        const container = document.createElement('div');
        container.className = 'creature-card';
        container.innerHTML = `
      <div>
        <h3>${creature.name}</h3>
        <p>Energy levels: [${creature.energyLvs.join(', ')}]</p>
        <p>Average energy: <strong>${creature.avgEnergy?.toFixed(2)}</strong></p>
      </div>
      <div>
        <input type="checkbox" name="select-creature" value="${creature.name}" />
      </div>
    `;
        listEl.appendChild(container);
    });
    const checkboxes = listEl.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener('change', () => {
            const checked = listEl.querySelectorAll('input[name="select-creature"]:checked');
            if (checked.length > 3) {
                checkbox.checked = false;
                appendBattleMessage('You can only select up to 3 creatures for a fight.');
            }
        });
    });
}
function renderPodium(podium) {
    podiumEl.innerHTML = '<h2>Battle Podium</h2>';
    if (podium.length === 0) {
        podiumEl.innerHTML += '<p>No results yet.</p>';
        return;
    }
    podium.forEach((entry) => {
        const row = document.createElement('div');
        row.className = 'podium-item';
        row.innerHTML = `<strong>#${entry.place}</strong> ${entry.creature.name} - Score ${entry.score.toFixed(2)}`;
        podiumEl.appendChild(row);
    });
}
function appendBattleMessage(message, isTie = false) {
    const entry = document.createElement('div');
    entry.innerHTML = `<p class="${isTie ? 'tie' : ''}">${message}</p>`;
    battleLog.prepend(entry);
}
fightBtn.addEventListener('click', () => {
    const selected = getSelectedCreatures();
    if (selected.length < 2) {
        appendBattleMessage('Select 2 or 3 creatures to fight.');
        return;
    }
    const { podium, details } = battleCreaturePodium(selected);
    renderPodium(podium);
    appendBattleMessage(details);
});
renderCreatureList();
renderPodium([]);
appendBattleMessage('Ready! Select up to 3 creatures and press Fight!');
