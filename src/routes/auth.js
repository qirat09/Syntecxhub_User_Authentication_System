const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const isText = (v) => typeof v === 'string' && v.trim().length > 0;

router.post('/signup', async (req, res) => {
  const { username, email, password } = req.body || {};
  if (![username, email, password].every(isText)) {
    return res.status(400).json({ error: 'username, email and password are required' });
  }
  // bcrypt only reads the first 72 bytes
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ error: 'Password must be 8-72 characters' });
  }

  const hash = await bcrypt.hash(password, 12);
  const user = await User.create({ username, email, password: hash });
  res.status(201).json({ id: user.id, username: user.username, email: user.email });
});

router.post('/login', async (req, res) => {
  const { identifier, password } = req.body || {};
  if (![identifier, password].every(isText)) {
    return res.status(400).json({ error: 'identifier and password are required' });
  }

  const value = identifier.trim().toLowerCase();
  const user = await User.findOne({ $or: [{ email: value }, { username: value }] })
    .select('+password');

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
  res.json({ token });
});

module.exports = router;
