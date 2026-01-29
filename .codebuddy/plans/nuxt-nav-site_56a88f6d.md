---
name: nuxt-nav-site
overview: 创建一个基于 Nuxt 4.3 + SQLite 的网址导航站点，包含首页展示、分类浏览、搜索功能、管理员后台等完整功能。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - Glassmorphism
    - Minimalism
    - Modern
    - Clean
    - Responsive
  fontSystem:
    fontFamily: Inter
    heading:
      size: 24px
      weight: 600
    subheading:
      size: 18px
      weight: 500
    body:
      size: 16px
      weight: 400
  colorSystem:
    primary:
      - "#3B82F6"
      - "#60A5FA"
      - "#93C5FD"
    background:
      - "#FFFFFF"
      - "#F3F4F6"
      - "#111827"
      - "#1F2937"
    text:
      - "#111827"
      - "#6B7280"
      - "#FFFFFF"
      - "#9CA3AF"
    functional:
      - "#10B981"
      - "#EF4444"
      - "#F59E0B"
todos:
  - id: init-project
    content: 运行 proxy 命令并安装依赖（drizzle-orm, better-sqlite3, @nuxtjs/color-mode, bcrypt等）
    status: completed
  - id: setup-database
    content: 配置SQLite数据库连接，创建schema定义和migrations
    status: completed
    dependencies:
      - init-project
  - id: create-api-routes
    content: 实现核心API接口（分类、网址、搜索、认证）
    status: completed
    dependencies:
      - setup-database
  - id: develop-frontend
    content: 开发前台页面（首页、分类页、搜索页、详情页）
    status: completed
    dependencies:
      - create-api-routes
  - id: develop-admin
    content: 开发管理后台（登录页、网址管理、分类管理）
    status: completed
    dependencies:
      - create-api-routes
  - id: add-theming
    content: 实现暗色/亮色主题切换功能
    status: completed
    dependencies:
      - develop-frontend
  - id: seed-data
    content: 创建种子数据（预设分类和示例网址）
    status: completed
    dependencies:
      - setup-database
---

## 产品概述

一个基于 Nuxt 4.3 + SQLite 构建的网址导航站点，支持分类浏览、搜索和管理功能。

## 核心功能

- **首页展示**：展示所有分类网址，每个分类最多显示24个，超出显示"查看更多"按钮
- **分类浏览**：支持2层分类结构（如技术/前端、设计/UI等）
- **网址管理**：管理员后台可进行增删改查，包含标题、图标、URL、描述、Markdown详情
- **搜索功能**：支持按标题、描述、分类搜索网址
- **响应式设计**：完美适配桌面端和移动端
- **主题切换**：支持暗色/亮色模式切换
- **权限管理**：管理员登录系统，环境变量配置账号密码

## 数据结构

- **Category（分类）**：id, name, slug, parent_id, sort_order, created_at
- **Site（网址）**：id, title, url, icon, description, content(Markdown), category_id, click_count, is_featured, created_at, updated_at
- **User（管理员）**：id, username, password_hash, role, created_at

## 页面规划

- 首页：分类卡片网格展示
- 分类页：该分类下所有网址列表
- 搜索页：搜索结果展示
- 详情页：网址详细信息（Markdown渲染）
- 管理后台：登录页、网址管理、分类管理

## 技术栈

- **框架**：Nuxt 4.3（App模式）
- **前端**：Vue 3 + Composition API + TypeScript
- **样式**：Tailwind CSS + @nuxtjs/color-mode（暗色模式）
- **数据库**：SQLite3（better-sqlite3）
- **ORM**：Drizzle ORM
- **认证**：Nuxt Auth Utils（session-based）
- **Markdown**：@nuxtjs/mdc

## 实现方案

### 数据库架构

使用 Drizzle ORM 管理 SQLite 数据库，三个核心表：

- `categories`：支持嵌套（parent_id自关联）
- `sites`：网址数据，外键关联分类
- `users`：管理员用户

### API 设计

- `GET /api/categories` - 获取分类树
- `GET /api/sites` - 分页获取网址（支持分类筛选、搜索）
- `GET /api/sites/:id` - 获取网址详情
- `POST/PUT/DELETE /api/admin/sites` - 管理员网址管理
- `POST/PUT/DELETE /api/admin/categories` - 管理员分类管理
- `POST /api/auth/login` - 管理员登录
- `POST /api/auth/logout` - 登出

### 前端架构

- **布局**：`layouts/default.vue`（前台）、`layouts/admin.vue`（后台）
- **页面**：
- `pages/index.vue` - 首页
- `pages/category/[slug].vue` - 分类页
- `pages/search.vue` - 搜索页
- `pages/site/[id].vue` - 详情页
- `pages/admin/login.vue` - 登录页
- `pages/admin/dashboard.vue` - 管理后台
- **组件**：
- `SiteCard` - 网址卡片
- `CategorySection` - 分类区块
- `SearchBox` - 搜索框
- `ThemeToggle` - 主题切换

### 性能优化

- 数据库查询使用索引（category_id, title）
- 图片懒加载
- 服务端渲染（SSR）提升首屏速度
- 分类数据服务端缓存

### 安全考虑

- 密码使用 bcrypt 加密存储
- 管理员接口使用中间件保护
- SQL 注入防护（使用参数化查询）

## 目录结构

```
ai-nuxt-nav/
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   ├── components/
│   │   ├── SiteCard.vue
│   │   ├── CategorySection.vue
│   │   ├── SearchBox.vue
│   │   ├── ThemeToggle.vue
│   │   └── admin/
│   │       ├── SiteForm.vue
│   │       └── CategoryForm.vue
│   ├── composables/
│   │   ├── useSites.ts
│   │   ├── useCategories.ts
│   │   └── useAuth.ts
│   ├── layouts/
│   │   ├── default.vue
│   │   └── admin.vue
│   ├── middleware/
│   │   └── admin-auth.ts
│   ├── pages/
│   │   ├── index.vue
│   │   ├── category/
│   │   │   └── [slug].vue
│   │   ├── search.vue
│   │   ├── site/
│   │   │   └── [id].vue
│   │   └── admin/
│   │       ├── login.vue
│   │       └── dashboard.vue
│   ├── plugins/
│   │   └── auth.ts
│   ├── utils/
│   │   └── helpers.ts
│   ├── app.config.ts
│   ├── app.vue
│   └── router.options.ts
├── server/
│   ├── api/
│   │   ├── categories/
│   │   │   └── index.get.ts
│   │   ├── sites/
│   │   │   ├── index.get.ts
│   │   │   └── [id].get.ts
│   │   ├── search/
│   │   │   └── index.get.ts
│   │   └── admin/
│   │       ├── sites/
│   │       │   ├── index.post.ts
│   │       │   ├── [id].put.ts
│   │       │   └── [id].delete.ts
│   │       ├── categories/
│   │       │   ├── index.post.ts
│   │       │   ├── [id].put.ts
│   │       │   └── [id].delete.ts
│   │       └── auth/
│   │           ├── login.post.ts
│   │           └── logout.post.ts
│   ├── middleware/
│   │   └── auth.ts
│   ├── plugins/
│   │   └── db.ts
│   └── utils/
│       ├── db.ts
│       ├── schema.ts
│       └── migrations.ts
├── drizzle.config.ts
├── nuxt.config.ts
└── package.json
```

## 设计风格

采用现代极简主义设计风格，结合玻璃拟态（Glassmorphism）元素，打造专业、清爽的导航站点体验。

### 页面区块设计

**首页布局**：

1. **顶部导航栏**：Logo + 搜索框 + 主题切换按钮，固定顶部，毛玻璃效果背景
2. **Hero区域**：简洁的标题和副标题，渐变色背景装饰
3. **分类网格区**：每个分类为独立卡片区块，标题栏显示分类名称和"查看更多"链接
4. **网址卡片网格**：每行4个卡片（桌面），2个（平板），1个（手机），卡片包含图标、标题、简短描述
5. **页脚**：版权信息和返回顶部按钮

**分类页布局**：

1. **面包屑导航**：当前位置指示
2. **子分类标签**：如有子分类，显示为可点击标签
3. **网址列表**：瀑布流或网格布局展示该分类下所有网址

**详情页布局**：

1. **网址头部**：大图标、标题、访问按钮
2. **信息卡片**：描述、分类标签、访问统计
3. **详情内容**：Markdown渲染区域，简洁排版

**管理后台布局**：

1. **侧边栏导航**：分类管理、网址管理、退出登录
2. **数据表格**：可排序、筛选的操作表格
3. **表单弹窗**：新增/编辑使用模态框

### 动画效果

- 页面加载淡入动画
- 卡片悬停上浮和阴影增强
- 主题切换平滑过渡
- 按钮点击涟漪效果