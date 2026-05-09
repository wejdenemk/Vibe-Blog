const db = require('../db');

const SELECT_POST = `
  SELECT p.*, u.username AS author
  FROM posts p
  JOIN users u ON p.author_id = u.id
`;

const getAllPosts = (req, res) => {
  const isAdmin = req.user?.role === 'admin';
  const where = isAdmin ? '' : 'WHERE p.published = 1';
  const posts = db.prepare(`${SELECT_POST} ${where} ORDER BY p.created_at DESC`).all();
  res.json(posts);
};

const getPostById = (req, res) => {
  const post = db.prepare(`${SELECT_POST} WHERE p.id = ?`).get(req.params.id);
  if (!post) return res.status(404).json({ message: 'Article introuvable' });
  if (!post.published && req.user?.role !== 'admin')
    return res.status(403).json({ message: 'Article non publié' });
  res.json(post);
};

const createPost = (req, res) => {
  const { title, content, excerpt, published } = req.body;
  if (!title || !content)
    return res.status(400).json({ message: 'Titre et contenu requis' });

  const result = db.prepare(
    'INSERT INTO posts (title, content, excerpt, author_id, published) VALUES (?, ?, ?, ?, ?)'
  ).run(title, content, excerpt || content.substring(0, 150) + '...', req.user.id, published ? 1 : 0);

  const post = db.prepare(`${SELECT_POST} WHERE p.id = ?`).get(result.lastInsertRowid);
  res.status(201).json(post);
};

const updatePost = (req, res) => {
  const existing = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Article introuvable' });

  const { title, content, excerpt, published } = req.body;
  db.prepare(`
    UPDATE posts
    SET title = ?, content = ?, excerpt = ?, published = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    title ?? existing.title,
    content ?? existing.content,
    excerpt ?? existing.excerpt,
    published !== undefined ? (published ? 1 : 0) : existing.published,
    req.params.id
  );

  const updated = db.prepare(`${SELECT_POST} WHERE p.id = ?`).get(req.params.id);
  res.json(updated);
};

const deletePost = (req, res) => {
  const post = db.prepare('SELECT id FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ message: 'Article introuvable' });
  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
  res.json({ message: 'Article supprimé' });
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
