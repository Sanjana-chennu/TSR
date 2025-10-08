require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./lib/db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Get all clients
app.get('/api/clients', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM clients ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch clients' });
  }
});

// Create client
app.post('/api/clients', async (req, res) => {
  try {
    const client = req.body;
    const keys = Object.keys(client);
    const cols = keys.join(', ');
    const placeholders = keys.map(() => '?').join(', ');
    const values = keys.map(k => client[k]);

    const [result] = await db.query(
      `INSERT INTO clients (${cols}) VALUES (${placeholders})`,
      values
    );
    const [rows] = await db.query('SELECT * FROM clients WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save client' });
  }
});

// Update client
app.put('/api/clients/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const client = req.body;
    const keys = Object.keys(client);
    const assignments = keys.map(k => `${k} = ?`).join(', ');
    const values = keys.map(k => client[k]);
    values.push(id);

    await db.query(`UPDATE clients SET ${assignments} WHERE id = ?`, values);
    const [rows] = await db.query('SELECT * FROM clients WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update client' });
  }
});

// Delete client
app.delete('/api/clients/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.query('DELETE FROM clients WHERE id = ?', [id]);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete client' });
  }
});

app.listen(PORT, () => console.log(`TSR backend listening on http://localhost:${PORT}`));
