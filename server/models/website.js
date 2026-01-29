import { getDB } from '#server/db/sqlite'

const table = 'websites'

function toObject(row) {
  if (!row) return null
  return {
    ...row,
    tags: row.tags ? JSON.parse(row.tags) : [],
    visible: Boolean(row.visible),
    toObject() { return this }
  }
}

export default {
  // 列表查询，支持分页、分类筛选、搜索
  find(filter = {}) {
    const db = getDB()
    let sql = `SELECT * FROM ${table}`
    const params = []
    const conditions = []

    if (filter.category_id !== undefined) {
      conditions.push('category_id = ?')
      params.push(filter.category_id)
    }

    if (filter.visible !== undefined) {
      conditions.push('visible = ?')
      params.push(filter.visible ? 1 : 0)
    }

    if (filter.search) {
      conditions.push('(title LIKE ? OR description LIKE ?)')
      const searchPattern = `%${filter.search}%`
      params.push(searchPattern, searchPattern)
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ')
    }

    sql += ' ORDER BY sort ASC, created_at DESC'

    // 分页
    if (filter.limit) {
      sql += ' LIMIT ?'
      params.push(filter.limit)
      if (filter.offset) {
        sql += ' OFFSET ?'
        params.push(filter.offset)
      }
    }

    const stmt = db.prepare(sql)
    return stmt.all(...params).map(toObject)
  },

  // 获取总数
  count(filter = {}) {
    const db = getDB()
    let sql = `SELECT COUNT(*) as count FROM ${table}`
    const params = []
    const conditions = []

    if (filter.category_id !== undefined) {
      conditions.push('category_id = ?')
      params.push(filter.category_id)
    }

    if (filter.visible !== undefined) {
      conditions.push('visible = ?')
      params.push(filter.visible ? 1 : 0)
    }

    if (filter.search) {
      conditions.push('(title LIKE ? OR description LIKE ?)')
      const searchPattern = `%${filter.search}%`
      params.push(searchPattern, searchPattern)
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ')
    }

    const stmt = db.prepare(sql)
    return stmt.get(...params).count
  },

  findById(id) {
    const db = getDB()
    const stmt = db.prepare(`SELECT * FROM ${table} WHERE id = ?`)
    return toObject(stmt.get(id))
  },

  // 增加访问量
  incrementViews(id) {
    const db = getDB()
    const stmt = db.prepare(`
      UPDATE ${table} SET views = views + 1 WHERE id = ?
    `)
    stmt.run(id)
    return this.findById(id)
  },

  create(data) {
    const db = getDB()
    const {
      category_id, title, href, icon = '',
      description = '', detail = '', tags = [],
      views = 0, sort = 0, visible = true
    } = data

    const stmt = db.prepare(`
      INSERT INTO ${table} (
        category_id, title, href, icon, description, detail, tags,
        views, sort, visible, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `)

    const result = stmt.run(
      category_id, title, href, icon, description, detail,
      JSON.stringify(tags), views, sort, visible ? 1 : 0
    )

    return this.findById(result.lastInsertRowid)
  },

  update(id, data) {
    const db = getDB()
    const {
      category_id, title, href, icon,
      description, detail, tags,
      views, sort, visible
    } = data

    const stmt = db.prepare(`
      UPDATE ${table} SET
        category_id = ?, title = ?, href = ?, icon = ?,
        description = ?, detail = ?, tags = ?,
        views = ?, sort = ?, visible = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)

    stmt.run(
      category_id, title, href, icon || '',
      description || '', detail || '',
      JSON.stringify(tags || []),
      views || 0, sort || 0, visible ? 1 : 0, id
    )

    return this.findById(id)
  },

  delete(id) {
    const db = getDB()
    const stmt = db.prepare(`DELETE FROM ${table} WHERE id = ?`)
    return stmt.run(id)
  }
}
