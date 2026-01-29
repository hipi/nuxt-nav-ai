---
name: nuxt-nav-site
overview: 创建一个基于 Nuxt 4.3 + SQLite 的网址导航站点，包含前端展示、分类浏览、搜索功能和管理员后台。
design:
  architecture:
    component: shadcn
  styleKeywords:
    - Glassmorphism
    - Modern
    - Gradient
    - Dark Mode
    - Responsive
    - Card-based
  fontSystem:
    fontFamily: Inter
    heading:
      size: 32px
      weight: 700
    subheading:
      size: 20px
      weight: 600
    body:
      size: 16px
      weight: 400
  colorSystem:
    primary:
      - "#3B82F6"
      - "#6366F1"
      - "#8B5CF6"
    background:
      - "#0F172A"
      - "#1E293B"
      - "#F8FAFC"
      - "#FFFFFF"
    text:
      - "#F1F5F9"
      - "#94A3B8"
      - "#1E293B"
      - "#64748B"
    functional:
      - "#10B981"
      - "#F59E0B"
      - "#EF4444"
      - "#3B82F6"
todos:
  - id: init-nuxt
    content: 初始化 Nuxt 4.3 项目，配置 TypeScript、Tailwind CSS、Nuxt Content 3 和 better-sqlite3
    status: completed
  - id: setup-database
    content: 创建 SQLite 数据库模块，定义表结构和迁移脚本，创建 categories 和 websites 表
    status: completed
    dependencies:
      - init-nuxt
  - id: create-api
    content: 实现服务器端 API：分类 CRUD、网址 CRUD、搜索接口、管理员认证接口
    status: completed
    dependencies:
      - setup-database
  - id: create-components
    content: 创建核心组件：WebsiteCard、CategoryNav、SearchBox、MarkdownRender
    status: completed
    dependencies:
      - create-api
  - id: create-frontend
    content: 开发前端页面：首页、分类浏览页、搜索页、网址详情页
    status: completed
    dependencies:
      - create-components
  - id: create-admin
    content: 开发管理员后台：登录页、网址管理（CRUD）、分类管理、Markdown 编辑器集成
    status: completed
    dependencies:
      - create-api
---

## 产品概述

一个现代化的网址导航网站，帮助用户快速发现和管理各类实用网站。采用简洁的卡片式布局，支持分类浏览、搜索和管理功能。

## 核心功能

- **首页展示**: 分类展示网址卡片，每个分类最多显示24个，超出显示"查看更多"入口
- **分类浏览**: 支持2层分类结构（一级分类 → 二级分类 → 网址列表）
- **搜索功能**: 支持按标题、描述关键词搜索网址
- **详情页面**: 展示网址的完整信息，包括 Markdown 格式的详细介绍
- **管理员后台**: 完整的网址 CRUD 管理，字段包括标题、图标、描述、详情(Markdown)、分类、链接地址
- **响应式设计**: 适配桌面、平板、手机等多种设备

## 技术栈选择

- **框架**: Nuxt 4.3 (App 模式)
- **数据库**: SQLite + better-sqlite3 (轻量、零配置)
- **前端**: Vue 3 Composition API + TypeScript
- **样式**: Tailwind CSS 4.0 (原子化 CSS)
- **图标**: @nuxt/icon (Iconify 图标库)
- **Markdown 渲染**: Nuxt Content 3 (支持 MDC 语法)

## 实现方案

### 架构设计

采用 Nuxt 4 的 Full-Stack 架构，前后端一体化开发：

```
┌─────────────────────────────────────────────────────────┐
│                    Nuxt 4 App (SSR/CSR)                  │
├─────────────┬─────────────┬─────────────┬───────────────┤
│   页面路由   │  组件系统   │  Composables │   状态管理    │
├─────────────┴─────────────┴─────────────┴───────────────┤
│              Nitro Server (API Routes)                   │
├─────────────────────────┬───────────────────────────────┤
│    better-sqlite3       │      Nuxt Content 3           │
│    (Database Layer)     │      (Markdown Render)        │
└─────────────────────────┴───────────────────────────────┘
```

### 数据库设计

使用 SQLite 存储数据，表结构如下：

- **categories**: 分类表（支持2层嵌套，parent_id 自关联）
- **websites**: 网址表（存储网址基本信息和详情）
- **admins**: 管理员表（简单的账号密码管理）

### 关键设计决策

1. **数据库选择 SQLite**: 零配置、单文件、适合中小型项目，部署简单
2. **使用 better-sqlite3**: 同步 API，性能更好，配合 Nitro 的 async handler 使用
3. **Nuxt Content 3**: 用于渲染网址详情页的 Markdown 内容，支持代码高亮和组件嵌入
4. **两层分类设计**: category 表使用 parent_id 自关联，查询时使用递归 CTE 或应用层处理层级

### 性能优化

- 首页数据使用 Nitro 缓存，设置 5 分钟 TTL
- 分类数据使用 useAsyncData 进行 SSR 数据获取
- 图片懒加载，图标使用 Iconify CDN

### 目录结构

```
ai-nuxt-nav/
├── app/                          # Nuxt 4 App 目录
│   ├── components/               # 组件
│   │   ├── SiteCard.vue       # 网址卡片组件
│   │   ├── CategoryNav.vue       # 分类导航组件
│   │   ├── SearchBox.vue         # 搜索框组件
│   │   └── MarkdownRender.vue    # Markdown 渲染组件
│   ├── composables/              # 组合式函数
│   │   ├── useCategories.ts      # 分类相关逻辑
│   │   └── useWebsites.ts        # 网址相关逻辑
│   ├── layouts/                  # 布局
│   │   ├── default.vue           # 默认布局
│   │   └── admin.vue             # 后台布局
│   ├── pages/                    # 页面
│   │   ├── index.vue             # 首页
│   │   ├── category/
│   │   │   └── [[slug]].vue      # 分类页（动态路由）
│   │   ├── search.vue            # 搜索页
│   │   ├── website/
│   │   │   └── [id].vue          # 详情页
│   │   └── admin/
│   │       ├── login.vue         # 登录页
│   │       ├── index.vue         # 后台首页
│   │       ├── websites/
│   │       │   ├── index.vue     # 网址列表
│   │       │   ├── create.vue    # 创建网址
│   │       │   └── [id]/edit.vue # 编辑网址
│   │       └── categories/
│   │           └── index.vue     # 分类管理
│   ├── server/                   # Nitro Server
│   │   ├── api/                  # API 路由
│   │   │   ├── categories/       # 分类 API
│   │   │   │   ├── index.get.ts
│   │   │   │   ├── index.post.ts
│   │   │   │   └── [id].put.ts
│   │   │   ├── websites/         # 网址 API
│   │   │   │   ├── index.get.ts
│   │   │   │   ├── index.post.ts
│   │   │   │   ├── [id].get.ts
│   │   │   │   ├── [id].put.ts
│   │   │   │   └── [id].delete.ts
│   │   │   ├── search.get.ts     # 搜索 API
│   │   │   └── auth/             # 认证 API
│   │   │       ├── login.post.ts
│   │   │       └── logout.post.ts
│   │   ├── database/             # 数据库相关
│   │   │   ├── index.ts          # 数据库连接
│   │   │   ├── migrations/       # 迁移文件
│   │   │   └── schema.ts         # 表结构定义
│   │   └── utils/                # 服务端工具
│   │       └── auth.ts           # 认证工具
│   ├── content/                  # Nuxt Content
│   │   └── websites/             # 网址详情 Markdown 文件
│   ├── middleware/               # 中间件
│   │   └── admin-auth.ts         # 后台权限验证
│   ├── app.vue
│   └── nuxt.config.ts
├── public/                       # 静态资源
├── nuxt.config.ts
├── tailwind.config.ts
└── package.json
```

## 设计风格

采用现代 Glassmorphism 玻璃拟态设计风格，结合深色/浅色双主题，营造科技感和专业感。

### 设计特点

- **玻璃拟态效果**: 半透明背景、模糊效果、柔和阴影
- **渐变色运用**: 蓝紫渐变作为品牌色，增加视觉层次
- **圆角设计**: 大圆角卡片和按钮，友好现代
- **微交互动画**: 悬停效果、加载动画、页面过渡
- **双主题支持**: 深色/浅色模式自动切换

### 页面结构

#### 首页

1. **顶部导航栏**: Logo + 搜索框 + 主题切换 + 后台入口
2. **Hero 区域**: 简洁标语 + 热门分类快捷入口
3. **分类网址区**: 每个分类为一个区块，24个卡片网格布局，"查看更多"按钮
4. **底部**: 简洁版权信息

#### 分类页

1. **面包屑导航**: 当前分类路径
2. **子分类标签**: 横向滚动标签栏
3. **网址网格**: 瀑布流或网格布局展示网址卡片
4. **分页**: 超出数量时显示分页

#### 搜索页

1. **搜索栏**: 大搜索框居中
2. **结果列表**: 网址卡片列表，高亮匹配关键词
3. **筛选标签**: 按分类筛选结果

#### 详情页

1. **网址卡片**: 大卡片展示标题、图标、描述
2. **Markdown 内容**: 详情介绍，支持代码高亮
3. **相关推荐**: 同分类其他网址

#### 后台管理

1. **侧边栏**: 导航菜单
2. **数据表格**: 网址/分类列表
3. **表单**: 创建/编辑表单，支持 Markdown 编辑器

## Agent Extensions

### Skill

- **nuxt**: Nuxt 4+ 项目开发，提供服务器路由、基于文件的路由、中间件模式、Nuxt 特定的组合式函数和配置。涵盖 h3 v1 助手（验证、WebSocket、SSE）和 nitropack v2 模式。
- **vue-best-practices**: Vue.js 开发最佳实践，强烈建议使用 Composition API 配合 `<script setup>` 和 TypeScript 作为标准方法。
- **nuxt-content**: Nuxt Content v3 使用指南，提供集合（本地/远程/API 源）、queryCollection API、MDC 渲染、数据库配置等。