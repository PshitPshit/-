// backend/src/controllers/authController.ts
import { Request, Response } from 'express';
import { UserModel } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/auth';
import { validationResult } from 'express-validator';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { name, email, password, role } = req.body;

    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const newUser = await UserModel.create({
      name,
      email,
      password,
      role: role || 'author',
    });

    // @ts-ignore - Обход ошибки типизации jwt.sign
    const accessToken = jwt.sign(
      { userId: newUser.id, email: newUser.email, role: newUser.role },
      jwtConfig.secret,
      { expiresIn: jwtConfig.accessExpiresIn }
    );

    // @ts-ignore - Обход ошибки типизации jwt.sign
    const refreshToken = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      jwtConfig.secret,
      { expiresIn: jwtConfig.refreshExpiresIn }
    );

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: 'strict',
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      accessToken,
    });
  } catch (error: any) { // Явно указываем тип ошибки
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { email, password } = req.body;

    const user = await UserModel.findByEmail(email);
    if (!user) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    // @ts-ignore - Обход ошибки типизации jwt.sign
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      jwtConfig.secret,
      { expiresIn: jwtConfig.accessExpiresIn }
    );

    // @ts-ignore - Обход ошибки типизации jwt.sign
    const refreshToken = jwt.sign(
      { userId: user.id, email: user.email },
      jwtConfig.secret,
      { expiresIn: jwtConfig.refreshExpiresIn }
    );

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: 'strict',
    });

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
    });
  } catch (error: any) { // Явно указываем тип ошибки
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const logout = (req: Request, res: Response): void => {
  res.clearCookie('refreshToken');
  res.json({ message: 'Logout successful' });
};

export const refreshToken = (req: Request, res: Response): void => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      res.status(401).json({ message: 'No refresh token provided' });
      return;
    }

    jwt.verify(refreshToken, jwtConfig.secret, async (err: any, decoded: any) => {
      if (err) {
        res.status(403).json({ message: 'Invalid refresh token' });
        return;
      }

      const user = await UserModel.findById(decoded.userId);
      if (!user) {
        res.status(403).json({ message: 'User not found' });
        return;
      }

      // @ts-ignore - Обход ошибки типизации jwt.sign
      const newAccessToken = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        jwtConfig.secret,
        { expiresIn: jwtConfig.accessExpiresIn }
      );

      // @ts-ignore - Обход ошибки типизации jwt.sign
      const newRefreshToken = jwt.sign(
        { userId: user.id, email: user.email },
        jwtConfig.secret,
        { expiresIn: jwtConfig.refreshExpiresIn }
      );

      res.cookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        sameSite: 'strict',
      });

      res.json({
        accessToken: newAccessToken,
      });
    });
  } catch (error: any) { // Явно указываем тип ошибки
    console.error('Refresh token error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};