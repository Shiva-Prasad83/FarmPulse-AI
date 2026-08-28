const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.JWT_SECRET || 'farmpulse_secret',
    { expiresIn: '7d' }
  );

const register = async (req, res) => {
  try {
    const { name, email, password, location } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required.' });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(409).json({ message: 'Email already registered.' });

    const user = await User.create({ name, email, password, location });
    const token = signToken(user);
    return res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    if (err.message?.includes('buffering') || err.message?.includes('ECONNREFUSED')) {
      return res.status(503).json({ message: 'Database unavailable. Auth requires MongoDB — continue as Guest instead.' });
    }
    return res.status(500).json({ message: 'Registration failed.' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required.' });

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Invalid email or password.' });

    const token = signToken(user);
    return res.json({ token, user });
  } catch (err) {
    console.error(err);
    if (err.message?.includes('buffering') || err.message?.includes('ECONNREFUSED')) {
      return res.status(503).json({ message: 'Database unavailable. Continue as Guest — all AI features work without login.' });
    }
    return res.status(500).json({ message: 'Login failed.' });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    return res.json({ user });
  } catch (err) {
    // DB unavailable — return the JWT payload itself so the client stays logged in
    if (err.message?.includes('buffering timed out') || err.message?.includes('ECONNREFUSED')) {
      return res.json({ user: req.user });
    }
    return res.status(500).json({ message: 'Could not fetch user.' });
  }
};

module.exports = { register, login, getMe };
