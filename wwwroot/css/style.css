:root {
    --bg-color: #0f172a;
    --card-bg: #1e293b;
    --text-color: #f8fafc;
    --text-muted: #94a3b8;
    --accent-afc: #d97706; /* AFC Red/Orange tone */
    --accent-nfc: #2563eb; /* NFC Blue tone */
    --border-color: #334155;
    --badge-bye: #10b981;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    line-height: 1.5;
    padding: 20px;
}

.header {
    text-align: center;
    margin-bottom: 30px;
}

.header h1 {
    font-size: 2.2rem;
    font-weight: 800;
}

.subtitle {
    color: var(--text-muted);
    font-size: 1rem;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 25px;
}

/* CARDS */
.card {
    background-color: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
    overflow: hidden;
}

.card-header {
    padding: 16px 20px;
    background-color: rgba(255, 255, 255, 0.03);
    border-bottom: 1px solid var(--border-color);
}

.card-header h2 {
    font-size: 1.3rem;
}

/* CONFERENCES & TABLES */
.conferences-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 25px;
}

@media (min-width: 768px) {
    .conferences-grid {
        grid-template-columns: 1fr 1fr;
    }
}

.afc .card-header h2 { color: #f97316; }
.nfc .card-header h2 { color: #3b82f6; }

.table-responsive {
    width: 100%;
    overflow-x: auto;
}

.standings-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.standings-table th, 
.standings-table td {
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
}

.standings-table th {
    color: var(--text-muted);
    font-size: 0.85rem;
    text-transform: uppercase;
}

.standings-table tbody tr:last-child td {
    border-bottom: none;
}

.standings-table tbody tr.wildcard-divider td {
    border-bottom: 2px dashed #f59e0b;
}

.seed-num {
    font-weight: bold;
    display: inline-block;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.1);
    text-align: center;
    line-height: 24px;
    font-size: 0.85rem;
}

/* BRACKET SECTION */
.bracket-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px;
}

@media (min-width: 768px) {
    .bracket-grid {
        grid-template-columns: 1fr 1fr;
    }
}

.bracket-conference h3 {
    font-size: 1.1rem;
    margin-bottom: 15px;
    color: var(--text-muted);
}

.matchup-box {
    background-color: rgba(0, 0, 0, 0.2);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 12px;
    position: relative;
}

.team-row {
    font-weight: 600;
    font-size: 0.95rem;
}

.vs {
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    margin: 4px 0;
}

.badge {
    position: absolute;
    top: 10px;
    right: 12px;
    font-size: 0.7rem;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: bold;
}

.badge.bye {
    background-color: var(--badge-bye);
    color: #fff;
}

.footer {
    text-align: center;
    color: var(--text-muted);
    font-size: 0.85rem;
    margin-top: 30px;
}