const express = require('express');
const { getAllUsers, updateUserRole, deleteUser } = require('../controllers/user.controller');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, requireAdmin, getAllUsers);
router.patch('/:id/role', authenticate, requireAdmin, updateUserRole);
router.delete('/:id', authenticate, requireAdmin, deleteUser);

module.exports = router;
