import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { UserModel } from '../models/User';
import { ProductModel } from '../models/Product';
import { pool } from '../config/database';

export class AdminController {
  static async getAllUsers(req: AuthRequest, res: Response) {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const result = await UserModel.findAll(limit, offset);

      return res.status(200).json(result);
    } catch (error: any) {
      console.error('[Get All Users Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to fetch users' });
    }
  }

  static async deleteUser(req: AuthRequest, res: Response) {
    try {
     const  id  = req.params.id as string;

      const user = await UserModel.findById(id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      await UserModel.delete(id);

      return res.status(200).json({ message: 'User deleted successfully' });
    } catch (error: any) {
      console.error('[Delete User Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to delete user' });
    }
  }

  static async getDashboardStats(req: AuthRequest, res: Response) {
    try {
      const usersCount = await pool.query('SELECT COUNT(*) FROM users');
      const productsCount = await pool.query('SELECT COUNT(*) FROM products');
      const recentUsers = await pool.query(
        'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC LIMIT 5'
      );
      const recentProducts = await pool.query(
        'SELECT id, title, price, created_at FROM products ORDER BY created_at DESC LIMIT 5'
      );
      const totalRevenue = await pool.query('SELECT SUM(price) as total FROM products');

      return res.status(200).json({
        totalUsers: parseInt(usersCount.rows[0].count),
        totalProducts: parseInt(productsCount.rows[0].count),
        totalRevenue: parseFloat(totalRevenue.rows[0].total || 0),
        recentUsers: recentUsers.rows,
        recentProducts: recentProducts.rows,
      });
    } catch (error: any) {
      console.error('[Dashboard Stats Error]', error);
      return res.status(500).json({ error: error.message || 'Failed to fetch dashboard stats' });
    }
  }
}
