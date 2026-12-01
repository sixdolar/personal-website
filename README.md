# 个人网站系统

一个炫酷、现代化的个人作品集网站，采用 Vue3 + Spring Boot 全栈架构。

## 功能特性

### 前端展示
- 炫酷的暗色主题设计，带有渐变和动画效果
- 响应式布局，支持移动端
- 平滑滚动和过渡动画
- 模块包括：
  - 个人介绍（Hero Section）
  - 关于我
  - 技术栈展示
  - 项目经历
  - 兴趣爱好
  - 联系方式

## 项目结构

```
personal-website/
│
└── frontend/               # Vue3 前端
    ├── src/
    │   ├── components/     # 组件
    │   │   ├── layout/     # 布局组件
    │   │   └── sections/   # 页面区块组件
    │   ├── stores/         # Pinia 状态管理
    │   ├── views/          # 页面视图
    │   │   └── admin/      # 管理后台页面
    │   ├── router/         # 路由配置
    │   └── utils/          # 工具函数
    ├── package.json
    └── vite.config.js
```

## 快速开始

### 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端开发服务器将在 http://localhost:5173 启动

## 访问网站

- 前台展示：http://localhost:5173

## API 接口

### 公开接口
- `GET /api/profile` - 获取个人资料
- `GET /api/skills` - 获取技能列表
- `GET /api/projects` - 获取项目列表
- `GET /api/hobbies` - 获取爱好列表

## 许可证

MIT License
