// 项目经历数据 - 基于简历
export const projects = [
  {
    id: 1,
    title: '实验室设备管理系统',
    description: '基于 Spring Boot 开发的实验室设备管理后台系统，支持设备信息管理、借还登记、维修记录、使用统计等完整功能。项目亮点在于集成了 Spring AI，实现了智能对话助手，用户可以通过自然语言直接查询设备状态、借用记录和统计数据，将传统管理系统与 AI 能力相结合，大幅提升了查询效率。',
    technologies: 'Java, Spring Boot, Spring AI, MySQL, Vue.js, MyBatis',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    isOngoing: false,
    displayOrder: 1
  },
  {
    id: 2,
    title: '厂区仓库数据智能问答助手',
    description: '面向业务人员的数据自助查询系统。用户通过自然语言提问，系统自动解析意图、生成并校验 SQL，最终返回直观的数据结果。主要解决非技术人员进行数据库操作时复杂问题解决难、传统工具学习成本高的问题。采用 LangGraph 编排多节点工作流，结合 Qdrant 语义检索和 ES 全文索引降低大模型出错率，通过 EXPLAIN 物理语法校验触发重试机制，确保 SQL 执行成功率。',
    technologies: 'Python, FastAPI, LangGraph, Qdrant, Elasticsearch, SQLAlchemy, SSE',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    isOngoing: false,
    displayOrder: 2
  },
  {
    id: 3,
    title: '商品物流信息在线客服',
    description: '面向商品物流场景的智能客服系统。为解决纯大模型 Agent 在业务办理中不可控、易幻觉的问题，采用 "LLM 意图解析 + YAML 流程编排" 架构，让大模型只负责将用户话语转为结构化意图，底层把复杂业务拆解为详细流程，确保项目稳定性。支持多轮上下文对话，涵盖物流查询、退单申请、知识检索及闲聊等核心业务，实现了模版回复、大模型生成回复、改写回复三种模式，并加兜底拦截机制。',
    technologies: 'Python, FastAPI, LangChain, MySQL, SQLAlchemy, YAML, Pydantic, Jinja2',
    imageUrl: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    isOngoing: false,
    displayOrder: 3
  },
  {
    id: 4,
    title: '智能个人知识库助手',
    description: '聚合多数据源的企业级智能知识库问答助手。在搭建知识库方面，支持上传文件自动新建知识库；在知识问答方面，除了传统的本地文档检索问答外，还能根据用户意图自动调用网络搜索或数据库进行信息整合。基于 DeepAgents 实现多智能体架构，主 Agent 负责任务分发调度，调用网络搜索、数据库查询、RAGFlow 知识库三类子 Agent，完成不同来源数据的汇总整合。',
    technologies: 'Python, FastAPI, DeepAgents, LangGraph, MySQL, RAGFlow, Docker, WebSocket',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    isOngoing: true,
    displayOrder: 4
  },
  {
    id: 5,
    title: '个人作品集网站',
    description: '纯前端个人作品集网站，采用 Vue 3 + Vite 构建，展示个人技能、项目经历和兴趣爱好。使用暗色主题设计，带有渐变球动画、玻璃态效果和流畅的滚动体验，完全响应式布局，支持桌面和移动端访问。',
    technologies: 'Vue 3, Vite, Pinia, CSS3, 响应式设计',
    imageUrl: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    isOngoing: false,
    displayOrder: 5
  }
]

export default projects
