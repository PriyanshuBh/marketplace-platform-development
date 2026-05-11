import { pool } from '../config/database';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  location: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export class ProductModel {
  static async create(
    title: string,
    description: string,
    price: number,
    category: string,
    location: string,
    createdBy: string,
    images: string[] = []
  ): Promise<Product> {
    const imagesJson = JSON.stringify(images);
    const result = await pool.query(
      `INSERT INTO products (title, description, price, category, images, location, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [title, description, price, category, imagesJson, location, createdBy]
    );
    return this.formatProduct(result.rows[0]);
  }

  static async findById(id: string): Promise<Product | null> {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0] ? this.formatProduct(result.rows[0]) : null;
  }

  static async findAll(
    limit: number = 10,
    offset: number = 0,
    filters?: { category?: string; minPrice?: number; maxPrice?: number; search?: string }
  ): Promise<{ products: Product[]; total: number }> {
    let query = 'SELECT * FROM products WHERE 1=1';
    const params: any[] = [];

    if (filters?.category) {
      params.push(filters.category);
      query += ` AND category = $${params.length}`;
    }

    if (filters?.minPrice !== undefined) {
      params.push(filters.minPrice);
      query += ` AND price >= $${params.length}`;
    }

    if (filters?.maxPrice !== undefined) {
      params.push(filters.maxPrice);
      query += ` AND price <= $${params.length}`;
    }

    if (filters?.search) {
      params.push(`%${filters.search}%`);
      query += ` AND (title ILIKE $${params.length} OR description ILIKE $${params.length})`;
    }

    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*)');
    const total = await pool.query(countQuery, params);

    params.push(limit);
    params.push(offset);
    query += ` ORDER BY created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const products = await pool.query(query, params);

    return {
      products: products.rows.map(p => this.formatProduct(p)),
      total: parseInt(total.rows[0].count),
    };
  }

  static async findByCreator(creatorId: string, limit: number = 10, offset: number = 0): Promise<Product[]> {
    const result = await pool.query(
      'SELECT * FROM products WHERE created_by = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [creatorId, limit, offset]
    );
    return result.rows.map(p => this.formatProduct(p));
  }

  static async update(
    id: string,
    title: string,
    description: string,
    price: number,
    category: string,
    location: string,
    images?: string[]
  ): Promise<Product | null> {
    const imagesJson = images ? JSON.stringify(images) : undefined;
    const result = await pool.query(
      `UPDATE products SET
       title = $1, description = $2, price = $3, category = $4, location = $5,
       ${images ? 'images = $6,' : ''} updated_at = CURRENT_TIMESTAMP
       WHERE id = $${images ? 7 : 6}
       RETURNING *`,
      images ? [title, description, price, category, location, imagesJson, id] : [title, description, price, category, location, id]
    );
    return result.rows[0] ? this.formatProduct(result.rows[0]) : null;
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }

  static async addImage(productId: string, imagePath: string): Promise<Product | null> {
    const product = await this.findById(productId);
    if (!product) return null;

    const images = product.images || [];
    images.push(imagePath);
    const imagesJson = JSON.stringify(images);

    const result = await pool.query(
      `UPDATE products SET images = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`,
      [imagesJson, productId]
    );
    return result.rows[0] ? this.formatProduct(result.rows[0]) : null;
  }

  private static formatProduct(row: any): Product {
    return {
      ...row,
      images: row.images ? (typeof row.images === 'string' ? JSON.parse(row.images) : row.images) : [],
    };
  }
}
