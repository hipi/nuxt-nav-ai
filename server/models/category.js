import { getDB } from '#server/db/sqlite'

const table = 'categories'

function toObject(row) {
  if (!row) return null
  return {
    ...row,
    toObject() { return this }
  }
}

export default {
  // 获取所有分类，可指定是否只获取一级分类
  find(filter = {}) {
    const db = getDB()
    let sql = `SELECT * FROM ${table}`
    const params = []

    if (filter.parent_id !== undefined) {
      if (filter.parent_id === null) {
        sql += ' WHERE parent_id IS NULL'
      } else {
        sql += ' WHERE parent_id = ?'
        params.push(filter.parent_id)
      }
    }

    sql += ' ORDER BY sort ASC, created_at ASC'

    const stmt = db.prepare(sql)
    return stmt.all(...params).map(toObject)
  },

  // 获取带层级的分类结构
  findTree() {
    const db = getDB()
    // 获取所有一级分类
    const parents = db.prepare(`
      SELECT * FROM ${table} WHERE parent_id IS NULL ORDER BY sort ASC
    `).all().map(toObject)

    // 获取所有二级分类
    const children = db.prepare(`
      SELECT * FROM ${table} WHERE parent_id IS NOT NULL ORDER BY sort ASC
    `).all().map(toObject)

    // 组装树形结构
    return parents.map(parent => ({
      ...parent,
      children: children.filter(child => child.parent_id === parent.id)
    }))
  },

  findById(id) {
    const db = getDB()
    const stmt = db.prepare(`SELECT * FROM ${table} WHERE id = ?`)
    return toObject(stmt.get(id))
  },

  // 获取分类及其子分类
  findWithChildren(id) {
    const db = getDB()
    const category = this.findById(id)
    if (!category) return null

    const children = db.prepare(`
      SELECT * FROM ${table} WHERE parent_id = ? ORDER BY sort ASC
    `).all(id).map(toObject)

    return {
      ...category,
      children
    }
  },

  create(data) {
    const db = getDB()
    const { id, parent_id, name, icon, description, sort = 0 } = data
    const stmt = db.prepare(`
      INSERT INTO ${table} (id, parent_id, name, icon, description, sort, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `)
    const result = stmt.run(id, parent_id || null, name, icon || null, description || null, sort)
    return this.findById(id || result.lastInsertRowid)
  },

  update(id, data) {
    const db = getDB()
    // 只更新提供的字段
    const fields = []
    const values = []
    
    if (data.parent_id !== undefined) {
      fields.push('parent_id = ?')
      values.push(data.parent_id || null)
    }
    if (data.name !== undefined) {
      fields.push('name = ?')
      values.push(data.name)
    }
    if (data.icon !== undefined) {
      fields.push('icon = ?')
      values.push(data.icon || null)
    }
    if (data.description !== undefined) {
      fields.push('description = ?')
      values.push(data.description || null)
    }
    if (data.sort !== undefined) {
      fields.push('sort = ?')
      values.push(data.sort)
    }
    
    if (fields.length === 0) {
      return this.findById(id)
    }
    
    fields.push('updated_at = CURRENT_TIMESTAMP')
    
    const sql = `UPDATE ${table} SET ${fields.join(', ')} WHERE id = ?`
    values.push(id)
    
    const stmt = db.prepare(sql)
    stmt.run(...values)
    return this.findById(id)
  },

  delete(id) {
    const db = getDB()
    const stmt = db.prepare(`DELETE FROM ${table} WHERE id = ?`)
    return stmt.run(id)
  }
}
