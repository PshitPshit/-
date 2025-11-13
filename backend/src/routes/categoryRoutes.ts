import { Router } from 'express';
import { authenticateToken } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/roleMiddleware';

const router = Router();

// Placeholder for category routes
// We'll implement these after creating the Category model

router.get('/', authenticateToken, async (req, res) => {
  res.json({ message: 'Categories endpoint' });
});

router.post('/', authenticateToken, authorizeRoles(['admin', 'author']), async (req, res) => {
  res.json({ message: 'Create category endpoint' });
});

router.put('/:id', authenticateToken, authorizeRoles(['admin', 'author']), async (req, res) => {
  res.json({ message: 'Update category endpoint' });
});

router.delete('/:id', authenticateToken, authorizeRoles(['admin']), async (req, res) => {
  res.json({ message: 'Delete category endpoint' });
});

export default router;