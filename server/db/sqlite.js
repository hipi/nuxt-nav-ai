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
  // Categories 表 - 自关联实现2层分类
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      parent_id TEXT,
      name TEXT NOT NULL,
      icon TEXT,
      description TEXT,
      sort INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_categories_parent_id ON categories(parent_id);
    CREATE INDEX IF NOT EXISTS idx_categories_sort ON categories(sort);
  `)

  // Websites 表 - 存储网址信息
  db.exec(`
    CREATE TABLE IF NOT EXISTS websites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id TEXT NOT NULL,
      title TEXT NOT NULL,
      href TEXT NOT NULL,
      icon TEXT,
      description TEXT,
      detail TEXT,
      tags TEXT,
      views INTEGER DEFAULT 0,
      sort INTEGER DEFAULT 0,
      visible INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_websites_category_id ON websites(category_id);
    CREATE INDEX IF NOT EXISTS idx_websites_sort ON websites(sort);
    CREATE INDEX IF NOT EXISTS idx_websites_visible ON websites(visible);
  `)

  // Admins 表 - 管理员账号
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)
}
