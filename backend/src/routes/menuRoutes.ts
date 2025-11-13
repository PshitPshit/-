import { Router } from 'express';
import { authenticateToken } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/roleMiddleware';

const router = Router();

// Placeholder for menu routes
// We'll implement these after creating the Menu model

router.get('/', authenticateToken, async (req, res) => {
  res.json({ message: 'Menus endpoint' });
});

router.post('/', authenticateToken, authorizeRoles(['admin']), async (req, res) => {
  res.json({ message: 'Create menu endpoint' });
});

router.put('/:id', authenticateToken, authorizeRoles(['admin']), async (req, res) => {
  res.json({ message: 'Update menu endpoint' });
});

router.delete('/:id', authenticateToken, authorizeRoles(['admin']), async (req, res) => {
  res.json({ message: 'Delete menu endpoint' });
});

export default router;