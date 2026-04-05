import pool from '../config/db.js';

export async function createCoverLetter(userId, content) {
  const [result] = await pool.execute(
    'INSERT INTO cover_letters (user_id, content) VALUES (?, ?)',
    [userId, content]
  );
  return result.insertId;
}

export async function listByUser(userId, limit = 20) {
  const [rows] = await pool.execute(
    'SELECT id, content, created_at FROM cover_letters WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
    [userId, limit]
  );
  return rows;
}
