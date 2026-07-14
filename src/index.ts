/**
 * PGLite Basic - Main Entry Point
 */

import { initDatabase, createTodo, getTodos, updateTodo, deleteTodo } from './db/pglite';

async function main() {
  console.log('Starting PGLite Basic...');
  
  // Initialize database
  await initDatabase();
  
  // Create some todos
  console.log('Creating todos...');
  const todo1 = await createTodo('Learn PGLite');
  const todo2 = await createTodo('Build an app');
  console.log('Created:', todo1, todo2);
  
  // List todos
  console.log('All todos:');
  const todos = await getTodos();
  console.log(todos);
  
  // Update a todo
  console.log('Marking first todo as complete...');
  await updateTodo(todo1.id, true);
  
  // List again
  console.log('Updated todos:');
  const updatedTodos = await getTodos();
  console.log(updatedTodos);
  
  console.log('PGLite Basic complete!');
}

main().catch(console.error);
