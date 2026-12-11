document.addEventListener('DOMContentLoaded', () => {
    fetch('data/standings.json')
        .then(response => response.json())
        .then(data => {
            const teams = data.teams || [];

            // Filter by conference and sort ascending by playoffseed (1 on top)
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

                const nfcCell = document.createElement('td');
                if (nfc[i]) {
                    nfcCell.textContent = `${nfc[i].playoffseed}. ${nfc[i].displayName} (${nfc[i].abbreviation})`;
                }

                const afcCell = document.createElement('td');
                if (afc[i]) {
                    afcCell.textContent = `${afc[i].playoffseed}. ${afc[i].displayName} (${afc[i].abbreviation})`;
                }

                tr.appendChild(nfcCell);
                tr.appendChild(afcCell);
                tbody.appendChild(tr);
            }
        })
        .catch(err => console.error('Failed to load standings.json:', err));
});