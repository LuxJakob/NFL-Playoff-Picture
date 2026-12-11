document.addEventListener('DOMContentLoaded', () => {
    fetch('data/standings.json')
        .then(response => response.json())
        .then(data => {
            const teams = data.teams || [];

            const nfc = teams
                .filter(t => t.conferenceName === 'National Football Conference')
                .sort((a, b) => a.playoffseed - b.playoffseed);

            const afc = teams
                .filter(t => t.conferenceName === 'American Football Conference')
                .sort((a, b) => a.playoffseed - b.playoffseed);

            // Populate table.html if present
            renderStandingsTable(nfc, afc);

            // Populate bracket.html if present
            renderPlayoffBracket('nfc', nfc);
            renderPlayoffBracket('afc', afc);
        })
        .catch(err => console.error('Failed to load standings.json:', err));
});

function renderStandingsTable(nfc, afc) {
    const tbody = document.getElementById('standings-body');
    if (!tbody) return;

    const rowCount = Math.max(nfc.length, afc.length);

    for (let i = 0; i < rowCount; i++) {
        const tr = document.createElement('tr');
        tr.appendChild(createTeamCell(nfc[i]));
        tr.appendChild(createTeamCell(afc[i]));
        tbody.appendChild(tr);
    }
}

function createTeamCell(team) {
    const td = document.createElement('td');
    if (!team) return td;

    const wrapper = document.createElement('div');
    wrapper.className = 'team-cell';

    const seedSpan = document.createElement('span');
    seedSpan.className = 'seed';
    seedSpan.textContent = `${team.playoffseed}.`;

    const logoImg = document.createElement('img');
    logoImg.className = 'team-logo';
    logoImg.src = `images/logos/${team.abbreviation.toLowerCase()}.png`;
    logoImg.alt = team.displayName;
    logoImg.title = team.displayName;

    wrapper.appendChild(seedSpan);
    wrapper.appendChild(logoImg);
    td.appendChild(wrapper);

    return td;
}

function renderPlayoffBracket(confPrefix, sortedTeams) {
    // Seeds 1 through 7 make the playoffs
    for (let seed = 1; seed <= 7; seed++) {
        const slot = document.getElementById(`${confPrefix}-seed-${seed}`);
        const team = sortedTeams.find(t => t.playoffseed === seed);
        if (!slot || !team) continue;

        const seedTag = document.createElement('span');
        seedTag.className = 'slot-seed';
        seedTag.textContent = `#${team.playoffseed}`;

        const img = document.createElement('img');
        img.src = `images/logos/${team.abbreviation.toLowerCase()}.png`;
        img.alt = team.displayName;
        img.title = `#${team.playoffseed} ${team.displayName}`;

        // Seed #1 already displays "#1" next to its bye box
        if (seed !== 1) {
            slot.appendChild(seedTag);
        }
        slot.appendChild(img);
    }
}