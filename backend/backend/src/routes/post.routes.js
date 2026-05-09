const express = require('express');
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require('../controllers/post.controller');
const { authenticate, optionalAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', optionalAuth, getAllPosts);
router.get('/:id', optionalAuth, getPostById);
router.post('/', authenticate, requireAdmin, createPost);
router.put('/:id', authenticate, requireAdmin, updatePost);
router.delete('/:id', authenticate, requireAdmin, deletePost);

module.exports = router;
