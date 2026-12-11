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

            const tbody = document.getElementById('standings-body');
            const rowCount = Math.max(nfc.length, afc.length);

            for (let i = 0; i < rowCount; i++) {
                const tr = document.createElement('tr');

                tr.appendChild(createTeamCell(nfc[i]));
                tr.appendChild(createTeamCell(afc[i]));

                tbody.appendChild(tr);
            }
        })
        .catch(err => console.error('Failed to load standings.json:', err));
});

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