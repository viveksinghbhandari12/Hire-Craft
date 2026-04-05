import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getJwtSecret } from '../config/env.js';
import * as userModel from '../models/user.model.js';

function signToken(user) {
  const id = Number(user.id);
  if (!Number.isFinite(id)) throw new Error('Invalid user id for token');
  return jwt.sign(
    { sub: String(id), email: user.email },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password || password.length < 8) {
      return res.status(400).json({
        error: 'Name, email, and password (min 8 characters) are required',
      });
    }

    const existing = await userModel.findByEmail(email.trim().toLowerCase());
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const id = await userModel.createUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
    });

    const token = signToken({ id, email: email.trim().toLowerCase() });
    return res.status(201).json({
      token,
      user: {
        id: Number(id),
        name: name.trim(),
        email: email.trim().toLowerCase(),
      },
    });
  } catch (err) {
    console.error('signup', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already registered' });
    }
    return res.status(500).json({ error: 'Could not create account' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await userModel.findByEmail(email.trim().toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = signToken({ id: user.id, email: user.email });
    return res.json({
      token,
      user: {
        id: Number(user.id),
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error('login', err);
    return res.status(500).json({ error: 'Could not sign in' });
  }
}

export async function me(req, res) {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json({
      user: {
        id: Number(user.id),
        name: user.name,
        email: user.email,
        created_at: user.created_at,
      },
    });
  } catch (err) {
    console.error('me', err);
    return res.status(500).json({ error: 'Could not load profile' });
  }
}
