const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

let db = null;
try {
    db = new Database(path.join(__dirname, 'clients.db'));
    db.pragma('journal_mode = WAL');

    db.exec(`
        CREATE TABLE IF NOT EXISTS clients (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            service TEXT NOT NULL,
            message TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
} catch (e) {
    console.error('Database error:', e.message);
}

app.post('/api/register', (req, res) => {
    if (!db) return res.status(503).json({ error: 'Base de datos no disponible' });
    const { name, email, phone, service, message } = req.body;

    if (!name || !email || !phone || !service) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const stmt = db.prepare(
        'INSERT INTO clients (name, email, phone, service, message) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(name, email, phone, service, message || '');

    res.json({
        success: true,
        id: result.lastInsertRowid,
        message: 'Cliente registrado exitosamente'
    });
});

app.get('/api/clients', (req, res) => {
    if (!db) return res.json([]);
    const clients = db.prepare('SELECT * FROM clients ORDER BY created_at DESC').all();
    res.json(clients);
});

app.get('/api/clients/:id', (req, res) => {
    if (!db) return res.status(503).json({ error: 'Base de datos no disponible' });
    const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(req.params.id);
    if (!client) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json(client);
});

app.delete('/api/clients/:id', (req, res) => {
    if (!db) return res.status(503).json({ error: 'Base de datos no disponible' });
    const result = db.prepare('DELETE FROM clients WHERE id = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json({ success: true });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
