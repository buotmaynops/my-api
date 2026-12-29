const express = require('express');
const { add } = require('./logic');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello from my API!' }); // change this during the demo
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', commit: process.env.GIT_SHA || 'local' });
});

app.get('/add', (req, res) => {
  const { a, b } = req.query;
  try {
    if (!a || !b) throw new Error('a and b are required');
    res.json({ result: add(Number(a), Number(b)) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;
