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

### 后端管理
- JWT 认证，保证信息安全
- 只有管理员可以修改内容
- 管理面板功能：
  - 个人资料管理
  - 技能管理（增删改查）
  - 项目管理（增删改查）
  - 爱好管理（增删改查）

## 技术栈

### 后端
- Java 17
- Spring Boot 3.2
- Spring Security + JWT
- Spring Data JPA
- MySQL 8.0
- Maven

### 前端
- Vue 3 (Composition API)
- Vue Router
- Pinia (状态管理)
- Vite (构建工具)
- 原生 CSS (CSS Variables, Grid, Flexbox)

## 项目结构

```
personal-website/
├── backend/                 # Spring Boot 后端
│   ├── src/main/java/      # Java 源代码
│   │   └── com/personal/   # 主包
│   │       ├── config/     # 配置类
│   │       ├── controller/ # REST API 控制器
│   │       ├── dto/        # 数据传输对象
│   │       ├── entity/     # 实体类
│   │       ├── exception/  # 异常处理
│   │       ├── repository/ # 数据访问层
│   │       ├── security/   # 安全配置
│   │       └── service/    # 业务逻辑层
│   ├── src/main/resources/ # 配置文件
│   └── pom.xml             # Maven 配置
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

### 1. 数据库准备

创建 MySQL 数据库：

```sql
CREATE DATABASE personal_website CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

修改后端配置文件 `backend/src/main/resources/application.yml` 中的数据库连接信息：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/personal_website?useSSL=false&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true
    username: root
    password: 你的密码
```

### 2. 启动后端

```bash
cd backend
mvn spring-boot:run
```

后端服务将在 http://localhost:8080 启动

默认管理员账号：
- 用户名：admin
- 密码：admin123

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端开发服务器将在 http://localhost:5173 启动

## 访问网站

- 前台展示：http://localhost:5173
- 管理后台：http://localhost:5173/admin/login

## API 接口

### 公开接口
- `GET /api/profile` - 获取个人资料
- `GET /api/skills` - 获取技能列表
- `GET /api/projects` - 获取项目列表
- `GET /api/hobbies` - 获取爱好列表

### 需要认证
- `POST /api/auth/login` - 登录
- `PUT /api/profile` - 更新个人资料
- `POST /api/skills` - 创建技能
- `PUT /api/skills/{id}` - 更新技能
- `DELETE /api/skills/{id}` - 删除技能
- `POST /api/projects` - 创建项目
- `PUT /api/projects/{id}` - 更新项目
- `DELETE /api/projects/{id}` - 删除项目
- `POST /api/hobbies` - 创建爱好
- `PUT /api/hobbies/{id}` - 更新爱好
- `DELETE /api/hobbies/{id}` - 删除爱好

## 安全说明

1. 首次启动后，建议立即修改默认管理员密码
2. JWT Token 有效期为 24 小时
3. 所有修改操作都需要有效的 JWT Token
4. 数据库密码等敏感信息请妥善保管

## 自定义配置

### 修改 JWT 密钥
编辑 `backend/src/main/resources/application.yml`：

```yaml
jwt:
  secret: 你的密钥（至少32个字符）
  expiration: 86400000  # Token 有效期（毫秒）
```

### 修改前端端口
编辑 `frontend/vite.config.js`：

```javascript
server: {
  port: 你想要的端口
}
```

## 部署建议

1. 使用 Nginx 反向代理前端静态文件
2. 配置 HTTPS
3. 使用环境变量管理敏感配置
4. 定期备份数据库
5. 启用 MySQL SSL 连接（生产环境）

## 许可证

MIT License
