import pool from '../config/db.js';

export async function createResume(userId, content) {
  const [result] = await pool.execute(
    'INSERT INTO resumes (user_id, content) VALUES (?, ?)',
    [userId, content]
  );
  return result.insertId;
}

export async function listByUser(userId, limit = 20) {
  const [rows] = await pool.execute(
    'SELECT id, content, created_at FROM resumes WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
    [userId, limit]
  );
  return rows;
}
