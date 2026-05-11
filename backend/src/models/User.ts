import { pool } from '../config/database';
import { hashPassword, comparePassword } from '../utils/passwordHash';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  avatar?: string;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

export class UserModel {
  static async create(name: string, email: string, password: string): Promise<User> {
    const hashedPassword = await hashPassword(password);
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, avatar, role, created_at, updated_at`,
      [name, email, hashedPassword, 'user']
    );
    return result.rows[0];
  }

  static async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  }

  static async findById(id: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT id, name, email, avatar, role, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  static async findAll(limit: number = 10, offset: number = 0): Promise<{ users: User[]; total: number }> {
    const users = await pool.query(
      'SELECT id, name, email, avatar, role, created_at, updated_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    const total = await pool.query('SELECT COUNT(*) FROM users');
    return {
      users: users.rows,
      total: parseInt(total.rows[0].count),
    };
  }

  static async verifyPassword(user: User, password: string): Promise<boolean> {
    const userWithPassword = await pool.query('SELECT password FROM users WHERE id = $1', [user.id]);
    if (!userWithPassword.rows[0]) return false;
    return comparePassword(password, userWithPassword.rows[0].password);
  }

  static async updateProfile(id: string, name: string, avatar?: string): Promise<User | null> {
    const result = await pool.query(
      `UPDATE users SET name = $1, avatar = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING id, name, email, avatar, role, created_at, updated_at`,
      [name, avatar, id]
    );
    return result.rows[0] || null;
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}
