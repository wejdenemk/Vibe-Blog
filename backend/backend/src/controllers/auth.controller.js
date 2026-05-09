const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

const register = (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ message: 'Tous les champs sont requis' });
  if (password.length < 6)
    return res.status(400).json({ message: 'Mot de passe trop court (min. 6 caractères)' });

  try {
    const hashed = bcrypt.hashSync(password, 10);
    const result = db.prepare(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)'
    ).run(username, email, hashed);

    const user = db.prepare(
      'SELECT id, username, email, role FROM users WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json({ user, token: signToken(user) });
  } catch (err) {
    if (err.message.includes('UNIQUE'))
      return res.status(409).json({ message: "Nom d'utilisateur ou email déjà utilisé" });
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: 'Email et mot de passe requis' });

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password))
    return res.status(401).json({ message: 'Identifiants invalides' });

  const { password: _, ...userSafe } = user;
  res.json({ user: userSafe, token: signToken(user) });
};

const me = (req, res) => {
  const user = db.prepare(
    'SELECT id, username, email, role, created_at FROM users WHERE id = ?'
  ).get(req.user.id);
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });
  res.json(user);
};

module.exports = { register, login, me };
