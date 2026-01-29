import Database from 'better-sqlite3'
import { join } from 'path'

let db = null

export function getDB() {
  if (!db) {
    const dbPath = join(process.cwd(), 'data', 'database.sqlite')
    db = new Database(dbPath)
    db.pragma('journal_mode = WAL')
    initTables()
  }
  return db
}

export function connectDB() {
  return getDB()
}

function initTables() {
  // Nav 表
  db.exec(`
    CREATE TABLE IF NOT EXISTS navs (
      id TEXT PRIMARY KEY,
      name TEXT,
      icon TEXT,
      sort INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_navs_sort ON navs(sort);
  `)

  // Category 表
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      pid TEXT,
      name TEXT,
      sort INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_categories_pid ON categories(pid);
    CREATE INDEX IF NOT EXISTS idx_categories_sort ON categories(sort);
  `)

  // Link 表
  db.exec(`
    CREATE TABLE IF NOT EXISTS links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pid TEXT,
      cid TEXT,
      title TEXT NOT NULL,
      href TEXT NOT NULL,
      desc TEXT,
      detail TEXT,
      tags TEXT,
      is_utm INTEGER DEFAULT 0,
      views INTEGER DEFAULT 0,
      sort INTEGER DEFAULT 0,
      visible INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_links_pid ON links(pid);
    CREATE INDEX IF NOT EXISTS idx_links_cid ON links(cid);
    CREATE INDEX IF NOT EXISTS idx_links_sort ON links(sort);
  `)
}
