const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/register', (req, res) => {
    const { name, email, phone, service, message } = req.body;
    if (!name || !email || !phone || !service) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    res.json({ success: true, message: 'Cliente registrado exitosamente' });
});

app.get('/api/clients', (req, res) => {
    res.json([]);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
