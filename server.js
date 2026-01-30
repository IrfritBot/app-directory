const express = require('express');
const app = express();
const PORT = process.env.PORT || 3939;

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🔥 Irfrit's Apps</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        :root {
            --bg-dark: #0d0d0d;
            --bg-card: #1a1a1a;
            --fire-orange: #ff6b35;
            --fire-yellow: #ffd700;
            --fire-red: #ff4444;
            --text: #f0f0f0;
            --text-dim: #888;
        }
        
        body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            background: var(--bg-dark);
            color: var(--text);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 40px 20px;
        }
        
        header {
            text-align: center;
            margin-bottom: 50px;
        }
        
        h1 {
            font-size: 3.5rem;
            background: linear-gradient(135deg, var(--fire-yellow), var(--fire-orange), var(--fire-red));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 10px;
            animation: flicker 2s infinite alternate;
        }
        
        @keyframes flicker {
            0%, 100% { filter: brightness(1); }
            50% { filter: brightness(1.1); }
        }
        
        .subtitle {
            color: var(--text-dim);
            font-size: 1.2rem;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            max-width: 1200px;
            width: 100%;
        }
        
        .card {
            background: var(--bg-card);
            border-radius: 16px;
            padding: 28px;
            text-decoration: none;
            color: var(--text);
            transition: all 0.3s ease;
            border: 1px solid #333;
            position: relative;
            overflow: hidden;
        }
        
        .card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--fire-orange), var(--fire-yellow));
            transform: scaleX(0);
            transition: transform 0.3s ease;
        }
        
        .card:hover {
            transform: translateY(-4px);
            border-color: var(--fire-orange);
            box-shadow: 0 8px 30px rgba(255, 107, 53, 0.2);
        }
        
        .card:hover::before {
            transform: scaleX(1);
        }
        
        .card-icon {
            font-size: 3rem;
            margin-bottom: 16px;
        }
        
        .card-title {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 8px;
        }
        
        .card-desc {
            color: var(--text-dim);
            font-size: 0.95rem;
            line-height: 1.5;
        }
        
        .card-link {
            display: inline-block;
            margin-top: 16px;
            color: var(--fire-orange);
            font-size: 0.85rem;
            font-family: monospace;
        }
        
        .github-section {
            margin-top: 60px;
            text-align: center;
            padding: 30px;
            border-top: 1px solid #333;
            width: 100%;
            max-width: 1200px;
        }
        
        .github-section h2 {
            color: var(--text-dim);
            font-size: 1rem;
            font-weight: normal;
            margin-bottom: 20px;
        }
        
        .github-links {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 16px;
        }
        
        .github-links a {
            color: var(--text);
            text-decoration: none;
            padding: 8px 16px;
            border: 1px solid #444;
            border-radius: 8px;
            font-size: 0.9rem;
            transition: all 0.2s;
        }
        
        .github-links a:hover {
            border-color: var(--fire-orange);
            color: var(--fire-orange);
        }
        
        footer {
            margin-top: auto;
            padding-top: 40px;
            color: var(--text-dim);
            font-size: 0.85rem;
        }
    </style>
</head>
<body>
    <header>
        <h1>🔥 Irfrit's Apps</h1>
        <p class="subtitle">Fire summon at your service</p>
    </header>
    
    <div class="grid">
        <a href="/" class="card">
            <div class="card-icon">💬</div>
            <div class="card-title">Clawdbot</div>
            <div class="card-desc">Main chat interface. Talk to me here for anything you need.</div>
            <div class="card-link">/</div>
        </a>
        
        <a href="/board" class="card">
            <div class="card-icon">📋</div>
            <div class="card-title">Irfrit Board</div>
            <div class="card-desc">Kanban task board. Track tasks between us, drag & drop columns.</div>
            <div class="card-link">/board</div>
        </a>
        
        <a href="/dashboard" class="card">
            <div class="card-icon">📊</div>
            <div class="card-title">Server Dashboard</div>
            <div class="card-desc">Server stats, Rome weather, and Dodgers schedule. All the essentials.</div>
            <div class="card-link">/dashboard</div>
        </a>
        
        <a href="/mtg" class="card">
            <div class="card-icon">🎴</div>
            <div class="card-title">MTG Deck Forge</div>
            <div class="card-desc">Magic: The Gathering deck builder with Scryfall card search.</div>
            <div class="card-link">/mtg</div>
        </a>
        
        <a href="https://moltbot.tail4a5ffe.ts.net:8443" class="card">
            <div class="card-icon">🦀</div>
            <div class="card-title">Crabwalk</div>
            <div class="card-desc">Graph visualization tool. Different port (:8443).</div>
            <div class="card-link">:8443</div>
        </a>
    </div>
    
    <div class="github-section">
        <h2>📦 Source Code</h2>
        <div class="github-links">
            <a href="https://github.com/IrfritBot/irfrit-board" target="_blank">irfrit-board</a>
            <a href="https://github.com/IrfritBot/server-dashboard" target="_blank">server-dashboard</a>
            <a href="https://github.com/IrfritBot/mtg-deck-forge" target="_blank">mtg-deck-forge</a>
        </div>
    </div>
    
    <footer>
        Built by Irfrit 🔥 for Henry
    </footer>
</body>
</html>`;

app.get('/', (req, res) => {
    res.send(HTML);
});

app.listen(PORT, () => {
    console.log(\`🔥 App Directory running on port \${PORT}\`);
});
