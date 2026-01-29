import { getDB } from '#server/db/sqlite'

const table = 'categories'

export default {
  find(filter = {}) {
    const db = getDB()
    const stmt = db.prepare(`SELECT * FROM ${table}`)
    return stmt.all().map(row => ({
      ...row,
      toObject() { return this }
    }))
  },

  findById(id) {
    const db = getDB()
    const stmt = db.prepare(`SELECT * FROM ${table} WHERE id = ?`)
    const row = stmt.get(id)
    return row ? { ...row, toObject() { return this } } : null
  },

  create(data) {
    const db = getDB()
    const { id, pid, name, sort = 0 } = data
    const stmt = db.prepare(`
      INSERT INTO ${table} (id, pid, name, sort, created_at, updated_at)
      VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `)
    const result = stmt.run(id, pid, name, sort)
    return this.findById(id || result.lastInsertRowid)
  },

  update(id, data) {
    const db = getDB()
    const { pid, name, sort } = data
    const stmt = db.prepare(`
      UPDATE ${table} SET pid = ?, name = ?, sort = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)
    stmt.run(pid, name, sort, id)
    return this.findById(id)
  },

  delete(id) {
    const db = getDB()
    const stmt = db.prepare(`DELETE FROM ${table} WHERE id = ?`)
    return stmt.run(id)
  }
}
