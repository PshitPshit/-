import pool from '../config/db';
import bcrypt from 'bcryptjs';

export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: 'admin' | 'author';
  bio?: string;
  avatar_url?: string;
  created_at: Date;
  updated_at: Date;
}

export class UserModel {
  static async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows.length ? result.rows[0] : null;
  }

  static async findById(id: number): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows.length ? result.rows[0] : null;
  }

  static async create(userData: Omit<User, 'id' | 'created_at' | 'updated_at' | 'password_hash'> & { password: string }): Promise<User> {
    const { name, email, password, role, bio, avatar_url } = userData;
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, bio, avatar_url, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW()) 
       RETURNING *`,
      [name, email, hashedPassword, role, bio, avatar_url]
    );
    
    return result.rows[0];
  }

  static async findAll(): Promise<User[]> {
    const result = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    return result.rows;
  }

  static async update(id: number, userData: Partial<Omit<User, 'id' | 'created_at' | 'updated_at' | 'password_hash'>>): Promise<User | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let index = 2;

    Object.keys(userData).forEach(key => {
      if (key !== 'id' && key !== 'created_at' && key !== 'updated_at' && key !== 'password_hash') {
        fields.push(`${key} = $${index}`);
        values.push((userData as any)[key]);
        index++;
      }
    });

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    values.unshift(id); // Add ID as first parameter

    const result = await pool.query(
      `UPDATE users SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $1 RETURNING *`,
      values
    );

    return result.rows.length ? result.rows[0] : null;
  }

  static async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}