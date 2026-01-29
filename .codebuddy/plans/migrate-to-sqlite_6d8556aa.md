---
name: migrate-to-sqlite
overview: 将项目数据库从 MongoDB 迁移到 SQLite，使用 better-sqlite3 驱动，替换所有模型和 API 的数据库操作
todos:
  - id: install-deps
    content: 安装 better-sqlite3 依赖
    status: completed
  - id: create-sqlite-db
    content: 创建 server/db/sqlite.js 数据库连接和初始化模块
    status: completed
    dependencies:
      - install-deps
  - id: rewrite-models
    content: 重写 Nav、Category、Link 模型为 SQLite 实现
    status: completed
    dependencies:
      - create-sqlite-db
  - id: rewrite-apis
    content: 重写 API 路由使用 SQLite 查询
    status: completed
    dependencies:
      - rewrite-models
  - id: update-plugin
    content: 更新 server/plugins/db.js 为 SQLite 初始化
    status: completed
    dependencies:
      - rewrite-models
  - id: remove-mongoose
    content: 删除 mongoose 依赖和旧的 db/mongoose.js 文件
    status: completed
    dependencies:
      - rewrite-apis
      - update-plugin
---

## 项目概述

将 Nuxt 4 项目的数据库从 MongoDB + Mongoose 迁移到 SQLite (better-sqlite3)

## 迁移内容

1. **数据库连接**: 替换 `server/db/mongoose.js` 为 SQLite 连接初始化
2. **数据模型**: 重写3个模型文件 (Nav、Category、Link)，使用 SQLite 替代 Mongoose Schema
3. **API 路由**: 重写3个 API 文件，使用 SQLite 查询替代 Mongoose 查询
4. **Nitro 插件**: 更新 `server/plugins/db.js` 以适配 SQLite
5. **依赖管理**: 安装 better-sqlite3，移除 mongoose

## 数据模型结构

- **Nav**: id (TEXT), name (TEXT), icon (TEXT), sort (INTEGER), created_at, updated_at
- **Category**: id (TEXT), pid (TEXT), name (TEXT), sort (INTEGER), created_at, updated_at  
- **Link**: id (INTEGER PRIMARY KEY), pid (TEXT), cid (TEXT), title (TEXT), href (TEXT), desc (TEXT), detail (TEXT), tags (JSON), is_utm (INTEGER), views (INTEGER), sort (INTEGER), visible (INTEGER), created_at, updated_at

## 技术栈选择

- **数据库**: better-sqlite3 (同步 API，性能优异，适合读取密集场景)
- **迁移策略**: 保持现有 API 接口不变，仅替换底层数据访问层

## 实现方案

### 数据库设计

使用单文件 SQLite 数据库，存储在项目根目录或 `data/` 目录下。表结构与原 Mongoose Schema 保持一致，支持 timestamps。

### 架构设计

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   API Routes    │────▶│  SQLite Models  │────▶│  better-sqlite3 │
│  (保持不变)      │     │  (数据访问层)    │     │   (数据库文件)   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### 关键技术决策

1. **使用 better-sqlite3 而非 sqlite3**: better-sqlite3 提供同步 API，在 Nuxt Nitro 环境下更简单，性能更好
2. **保留原有数据结构**: 不修改前端期望的数据格式，减少迁移风险
3. **表级时间戳**: 自动维护 created_at 和 updated_at 字段

### 数据模型映射

- Mongoose 的 `find()` → SQLite 的 `db.prepare().all()`
- Mongoose 的 `create()` → SQLite 的 `db.prepare().run()`
- Mongoose 的 `toObject()` → 直接返回 JSON 对象
- Mongoose 的 `sort({ sort: 1 })` → SQL `ORDER BY sort ASC`

## 目录结构变更

```
server/
├── db/
│   ├── sqlite.js          # [NEW] SQLite 连接和数据库初始化
│   └── mongoose.js        # [DELETE] 删除 MongoDB 连接
├── models/
│   ├── nav.js             # [MODIFY] 改为 SQLite 实现
│   ├── category.js        # [MODIFY] 改为 SQLite 实现
│   └── link.js            # [MODIFY] 改为 SQLite 实现
├── api/
│   ├── links.get.js       # [MODIFY] 改为 SQLite 查询
│   ├── links.post.js      # [MODIFY] 改为 SQLite 插入
│   └── navs.get.js        # [MODIFY] 改为 SQLite 查询
└── plugins/
    └── db.js              # [MODIFY] 改为 SQLite 初始化
```

## 实现注意事项

1. **JSON 字段处理**: Link 模型的 tags 数组字段在 SQLite 中以 JSON 文本存储，读写时自动序列化/反序列化
2. **布尔值处理**: SQLite 没有原生布尔类型，使用 INTEGER (0/1) 存储，模型层自动转换
3. **表初始化**: 在 `connectDB()` 中自动创建不存在的表
4. **数据迁移**: 当前方案不自动迁移旧数据，需手动导出导入
5. **性能优化**: 为常用查询字段 (pid, cid, sort) 创建索引