const express = require('express');
const router = express.Router();
const crypto = require('crypto');

// In-memory store (session only — no DB)
const users = new Map();

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// POST /api/auth/signup
router.post('/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }
  if (users.has(email)) {
    return res.status(400).json({ message: 'Email already registered.' });
  }
  users.set(email, { name, email, password: hashPassword(password) });
  return res.status(201).json({ message: 'Account created successfully.' });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  const user = users.get(email);
  if (!user || user.password !== hashPassword(password)) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }
  return res.json({ user: { name: user.name, email: user.email }, message: 'Login successful.' });
});

module.exports = router;
