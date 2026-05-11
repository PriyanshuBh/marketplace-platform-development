import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { ProductModel } from '../models/Product';
import { validateProductData } from '../utils/validation';

export class ProductController {
  static async createProduct(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

      const { title, description, price, category, location } = req.body;
      const validation = validateProductData({ title, description, price, category, location });

      if (!validation.valid) {
        return res.status(400).json({ errors: validation.errors });
      }

      const product = await ProductModel.create(
        title,
        description,
        parseFloat(price),
        category,
        location,
        req.user.userId
      );

      return res.status(201).json({
        message: 'Product created successfully',
        product,
      });
    } catch (error: any) {
      console.error('[Create Product Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to create product' });
    }
  }

  static async getProduct(req: AuthRequest, res: Response) {
    try {
      const  id  = req.params.id as string;
      
      const product = await ProductModel.findById(id);

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      return res.status(200).json(product);
    } catch (error: any) {
      console.error('[Get Product Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to fetch product' });
    }
  }

  static async getAllProducts(req: AuthRequest, res: Response) {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const offset = parseInt(req.query.offset as string) || 0;
      const category = req.query.category as string;
      const minPrice = req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined;
      const maxPrice = req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined;
      const search = req.query.search as string;

      const result = await ProductModel.findAll(limit, offset, {
        category,
        minPrice,
        maxPrice,
        search,
      });

      return res.status(200).json(result);
    } catch (error: any) {
      console.error('[Get All Products Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to fetch products' });
    }
  }

  static async updateProduct(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

     const  id  = req.params.id as string;
      const { title, description, price, category, location } = req.body;

      const product = await ProductModel.findById(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      if (product.created_by !== req.user.userId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Only creator or admin can update this product' });
      }

      const validation = validateProductData({ title, description, price, category, location });
      if (!validation.valid) {
        return res.status(400).json({ errors: validation.errors });
      }

      const updatedProduct = await ProductModel.update(
        id,
        title,
        description,
        parseFloat(price),
        category,
        location,
        product.images
      );

      return res.status(200).json({
        message: 'Product updated successfully',
        product: updatedProduct,
      });
    } catch (error: any) {
      console.error('[Update Product Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to update product' });
    }
  }

  static async deleteProduct(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

    const  id  = req.params.id as string;

      const product = await ProductModel.findById(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      if (product.created_by !== req.user.userId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Only creator or admin can delete this product' });
      }

      await ProductModel.delete(id);

      return res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error: any) {
      console.error('[Delete Product Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to delete product' });
    }
  }

  static async getUserProducts(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const products = await ProductModel.findByCreator(req.user.userId, limit, offset);

      return res.status(200).json(products);
    } catch (error: any) {
      console.error('[Get User Products Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to fetch user products' });
    }
  }
}
