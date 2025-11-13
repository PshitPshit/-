import pool from '../config/db';

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  author_id: number;
  category_id?: number;
  preview_image_url?: string;
  publish_date?: Date;
  status: 'draft' | 'published';
  created_at: Date;
  updated_at: Date;
}

export class PostModel {
  static async findAll(): Promise<Post[]> {
    const result = await pool.query(`
      SELECT p.*, u.name as author_name, c.name as category_name 
      FROM posts p 
      LEFT JOIN users u ON p.author_id = u.id 
      LEFT JOIN categories c ON p.category_id = c.id 
      ORDER BY p.created_at DESC
    `);
    return result.rows;
  }

  static async findByAuthor(authorId: number): Promise<Post[]> {
    const result = await pool.query(`
      SELECT p.*, u.name as author_name, c.name as category_name 
      FROM posts p 
      LEFT JOIN users u ON p.author_id = u.id 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.author_id = $1 
      ORDER BY p.created_at DESC
    `, [authorId]);
    return result.rows;
  }

  static async findBySlug(slug: string): Promise<Post | null> {
    const result = await pool.query(`
      SELECT p.*, u.name as author_name, c.name as category_name 
      FROM posts p 
      LEFT JOIN users u ON p.author_id = u.id 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.slug = $1 AND p.status = 'published'
    `, [slug]);
    return result.rows.length ? result.rows[0] : null;
  }

  static async findById(id: number): Promise<Post | null> {
    const result = await pool.query(`
      SELECT p.*, u.name as author_name, c.name as category_name 
      FROM posts p 
      LEFT JOIN users u ON p.author_id = u.id 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.id = $1
    `, [id]);
    return result.rows.length ? result.rows[0] : null;
  }

  static async create(postData: Omit<Post, 'id' | 'created_at' | 'updated_at'>): Promise<Post> {
    const { title, slug, content, excerpt, author_id, category_id, preview_image_url, publish_date, status } = postData;
    
    const result = await pool.query(
      `INSERT INTO posts (title, slug, content, excerpt, author_id, category_id, preview_image_url, publish_date, status, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW()) 
       RETURNING *`,
      [title, slug, content, excerpt, author_id, category_id, preview_image_url, publish_date, status]
    );
    
    return result.rows[0];
  }

  static async update(id: number, postData: Partial<Omit<Post, 'id' | 'created_at' | 'updated_at'>>): Promise<Post | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let index = 2;

    Object.keys(postData).forEach(key => {
      if (key !== 'id' && key !== 'created_at' && key !== 'updated_at') {
        fields.push(`${key} = $${index}`);
        values.push((postData as any)[key]);
        index++;
      }
    });

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    values.unshift(id); // Add ID as first parameter

    const result = await pool.query(
      `UPDATE posts SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $1 RETURNING *`,
      values
    );

    return result.rows.length ? result.rows[0] : null;
  }

  static async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}