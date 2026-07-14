/**
 * PGLite Basic - PostgreSQL via Wasm
 * 
 * This demonstrates using PGLite to run PostgreSQL entirely in Wasm.
 * No external database server required.
 */

import { PGlite } from '@electric-sql/pglite';

const db = new PGlite();

export async function initDatabase() {
  // Create tables
  await db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
  
  console.log('Database initialized');
}

export async function createTodo(title: string) {
  const result = await db.query(
    'INSERT INTO todos (title) VALUES ($1) RETURNING *',
    [title]
  );
  return result.rows[0];
}

export async function getTodos() {
  const result = await db.query('SELECT * FROM todos ORDER BY created_at DESC');
  return result.rows;
}

export async function updateTodo(id: number, completed: boolean) {
  const result = await db.query(
    'UPDATE todos SET completed = $1 WHERE id = $2 RETURNING *',
    [completed, id]
  );
  return result.rows[0];
}

export async function deleteTodo(id: number) {
  await db.query('DELETE FROM todos WHERE id = $1', [id]);
}

export { db };
