import { Router } from 'express';
import { ProductController } from '../controllers/productController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', ProductController.getAllProducts);
router.get('/user/my-products', authMiddleware, ProductController.getUserProducts);
router.post('/', authMiddleware, ProductController.createProduct);
router.get('/:id', ProductController.getProduct);
router.put('/:id', authMiddleware, ProductController.updateProduct);
router.delete('/:id', authMiddleware, ProductController.deleteProduct);

export default router;
