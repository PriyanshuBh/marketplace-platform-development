import { Router } from 'express';
import { AdminController } from '../controllers/adminController';
import { authMiddleware } from '../middleware/auth';
import { adminOnly } from '../middleware/roleCheck';

const router = Router();

// Protect all admin routes
router.use(authMiddleware, adminOnly);

router.get('/users', AdminController.getAllUsers);
router.delete('/users/:id', AdminController.deleteUser);
router.get('/dashboard', AdminController.getDashboardStats);

export default router;
