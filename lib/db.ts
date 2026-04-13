import { sql } from '@vercel/postgres';

// Database query wrapper with error handling
export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  try {
    const result = await sql.query(text, params);
    return result.rows as T[];
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Execute a single row query
export async function queryOne<T = any>(text: string, params?: any[]): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] || null;
}

// Execute INSERT and return the inserted row
export async function insert<T = any>(text: string, params?: any[]): Promise<T> {
  const rows = await query<T>(text, params);
  return rows[0] as T;
}

// Execute UPDATE and return the updated row
export async function update<T = any>(text: string, params?: any[]): Promise<T> {
  const rows = await query<T>(text, params);
  return rows[0] as T;
}

// Check if table exists
export async function tableExists(tableName: string): Promise<boolean> {
  const result = await queryOne<{ exists: boolean }>(
    "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = $1) as exists",
    [tableName]
  );
  return result?.exists || false;
}
