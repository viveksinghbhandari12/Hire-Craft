import pool from '../config/db.js';

function asUserId(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : value;
}

export async function findByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, password FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  const row = rows[0];
  if (!row) return null;
  return { ...row, id: asUserId(row.id) };
}

export async function findById(id) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, created_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  const row = rows[0];
  if (!row) return null;
  return { ...row, id: asUserId(row.id) };
}

export async function createUser({ name, email, passwordHash }) {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return asUserId(result.insertId);
}
