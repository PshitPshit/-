import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/roleMiddleware';
import { PostModel } from '../models/Post';
import { validatePost } from '../utils/validation';
import { validationResult } from 'express-validator';

const router = Router();

// Public route to get published posts
router.get('/', async (req: Request, res: Response) => {
  try {
    const posts = await PostModel.findAll();
    // Filter only published posts for public access
    const publishedPosts = posts.filter(post => post.status === 'published');
    res.json(publishedPosts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Protected routes
router.get('/admin', authenticateToken, authorizeRoles(['admin', 'author']), async (req: Request, res: Response) => {
  try {
    const { user } = req as any;
    
    let posts;
    if (user?.role === 'admin') {
      posts = await PostModel.findAll();
    } else {
      posts = await PostModel.findByAuthor(user.userId);
    }
    
    res.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/admin', authenticateToken, authorizeRoles(['admin', 'author']), validatePost, async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { user } = req as any;
    
    const newPost = await PostModel.create({
      ...req.body,
      author_id: user.userId,
      status: req.body.status || 'draft',
    });
    
    res.status(201).json(newPost);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/admin/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await PostModel.findById(parseInt(id));
    
    if (!post) {
      res.status(404).json({ message: 'Post not found' });
      return;
    }
    
    const { user } = req as any;
    
    // Check if user can access this post
    if (user?.role !== 'admin' && post.author_id !== user.userId) {
      res.status(403).json({ message: 'Access denied' });
      return;
    }
    
    res.json(post);
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/admin/:id', authenticateToken, validatePost, async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { id } = req.params;
    const post = await PostModel.findById(parseInt(id));
    
    if (!post) {
      res.status(404).json({ message: 'Post not found' });
      return;
    }
    
    const { user } = req as any;
    
    // Check if user can update this post
    if (user?.role !== 'admin' && post.author_id !== user.userId) {
      res.status(403).json({ message: 'Access denied' });
      return;
    }
    
    const updatedPost = await PostModel.update(parseInt(id), {
      ...req.body,
      updated_at: new Date(),
    });
    
    res.json(updatedPost);
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/admin/:id', authenticateToken, authorizeRoles(['admin']), async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await PostModel.findById(parseInt(id));
    
    if (!post) {
      res.status(404).json({ message: 'Post not found' });
      return;
    }
    
    const success = await PostModel.delete(parseInt(id));
    
    if (success) {
      res.json({ message: 'Post deleted successfully' });
    } else {
      res.status(500).json({ message: 'Failed to delete post' });
    }
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;