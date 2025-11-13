import { Router } from 'express';
import { authenticateToken } from '../middleware/authMiddleware';
import { authorizeRoles, authorizeSelfOrAdmin } from '../middleware/roleMiddleware';
import { UserModel } from '../models/User';

const router = Router();

// Get all users (admin only)
router.get('/', authenticateToken, authorizeRoles(['admin']), async (req, res) => {
  try {
    const users = await UserModel.findAll();
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get current user
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const { user } = req as any;
    const currentUser = await UserModel.findById(user.userId);
    
    if (!currentUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    
    res.json(currentUser);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user (self or admin)
router.put('/:id', authenticateToken, authorizeSelfOrAdmin('id'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, bio, avatar_url } = req.body;
    
    const updatedUser = await UserModel.update(parseInt(id), {
      name,
      email,
      bio,
      avatar_url,
    });
    
    if (!updatedUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    
    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, authorizeRoles(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    
    // Prevent admin from deleting themselves
    const { user } = req as any;
    if (user.userId === parseInt(id)) {
      res.status(400).json({ message: 'Cannot delete your own account' });
      return;
    }
    
    const success = await UserModel.delete(parseInt(id));
    
    if (success) {
      res.json({ message: 'User deleted successfully' });
    } else {
      res.status(500).json({ message: 'Failed to delete user' });
    }
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;