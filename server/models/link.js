import { getDB } from '#server/db/sqlite'

const table = 'links'

function toObject(row) {
  if (!row) return null
  return {
    ...row,
    tags: row.tags ? JSON.parse(row.tags) : [],
    is_utm: Boolean(row.is_utm),
    visible: Boolean(row.visible),
    toObject() { return this }
  }
}

export default {
  find(filter = {}) {
    const db = getDB()
    let sql = `SELECT * FROM ${table}`
    const params = []
    const conditions = []

    if (filter.pid !== undefined) {
      conditions.push('pid = ?')
      params.push(filter.pid)
    }
    if (filter.cid !== undefined) {
      conditions.push('cid = ?')
      params.push(filter.cid)
    }
    if (filter.visible !== undefined) {
      conditions.push('visible = ?')
      params.push(filter.visible ? 1 : 0)
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ')
    }

    const stmt = db.prepare(sql)
    return stmt.all(...params).map(toObject)
  },

  findById(id) {
    const db = getDB()
    const stmt = db.prepare(`SELECT * FROM ${table} WHERE id = ?`)
    return toObject(stmt.get(id))
  },

  create(data) {
    const db = getDB()
    const {
      pid, cid, title, href, desc = '', detail = '',
      tags = [], is_utm = false, views = 0, sort = 0, visible = true
    } = data
    const stmt = db.prepare(`
      INSERT INTO ${table} (pid, cid, title, href, desc, detail, tags, is_utm, views, sort, visible, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `)
    const result = stmt.run(pid, cid, title, href, desc, detail, JSON.stringify(tags), is_utm ? 1 : 0, views, sort, visible ? 1 : 0)
    return this.findById(result.lastInsertRowid)
  },

  update(id, data) {
    const db = getDB()
    const {
      pid, cid, title, href, desc, detail,
      tags, is_utm, views, sort, visible
    } = data
    const stmt = db.prepare(`
      UPDATE ${table} SET
        pid = ?, cid = ?, title = ?, href = ?, desc = ?, detail = ?,
        tags = ?, is_utm = ?, views = ?, sort = ?, visible = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)
    stmt.run(pid, cid, title, href, desc, detail,
      JSON.stringify(tags || []), is_utm ? 1 : 0, views, sort, visible ? 1 : 0, id)
    return this.findById(id)
  },

  delete(id) {
    const db = getDB()
    const stmt = db.prepare(`DELETE FROM ${table} WHERE id = ?`)
    return stmt.run(id)
  }
}
