// 项目经历数据
export const projects = [
  {
    id: 1,
    title: '实验室设备管理系统',
    description: '基于 Spring Boot 开发的实验室设备管理后台系统，支持设备信息管理、借还登记、维修记录、使用统计等完整功能。项目亮点在于集成了 Spring AI，实现了智能对话助手，用户可以通过自然语言直接查询设备状态、借用记录和统计数据，将传统管理系统与 AI 能力相结合。',
    technologies: 'Java, Spring Boot, Spring AI, MySQL, Vue.js, MyBatis',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 1
  },
  {
    id: 2,
    title: '智造工厂数据助手 Agent',
    description: '面向工厂业务人员的智能数据问答系统，用户通过自然语言即可查询生产数据、库存状态、设备报表等信息。系统基于 LangGraph 编排多节点工作流，自动解析用户意图并生成 SQL，结合向量检索和全文索引降低大模型出错率，通过语法校验触发重试机制，确保查询的准确性和可靠性，让非技术人员也能轻松玩转数据。',
    technologies: 'Python, FastAPI, LangGraph, Qdrant, Elasticsearch, SQLAlchemy, SSE',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 2
  },
  {
    id: 3,
    title: '智造 RAG 工厂知识库',
    description: '基于 DeepSearchAgent 深度研索架构构建的工厂知识库系统，针对制造业文档场景优化了 RAG 全链路。支持多格式文档上传、自动分块向量化、语义检索与重排序，结合大模型上下文记忆实现多轮深度问答。系统能够精准检索设备手册、工艺规范、质量标准等技术资料，帮助一线工程师快速获取所需信息，大幅提升问题解决效率。',
    technologies: 'Python, RAG, DeepSearchAgent, 向量数据库, LangChain, FastAPI',
    imageUrl: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 3
  },
  {
    id: 4,
    title: '米芽芽智能客服 Agent',
    description: '电商场景的智能客服系统，采用 YAML 流程编排驱动任务处理，将复杂业务拆解为可配置的工作流。系统涵盖四大核心能力：任务处理（订单、物流、售后等标准化业务流程）、知识库检索（商品信息、电商政策等专业问答）、闲聊对话（日常互动与情感陪伴）、模糊信息重问（信息不全时主动引导用户补充）。多种回复模式结合兜底拦截机制，确保业务稳定可控。',
    technologies: 'Python, FastAPI, LangChain, MySQL, YAML, SQLAlchemy, Jinja2',
    imageUrl: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 4
  },
  {
    id: 5,
    title: '智枢 ERP-Agent',
    description: '基于 AI Agent 的智能 ERP 系统，通过自然语言交互实现企业资源管理的智能化操作。系统深度集成大语言模型与业务逻辑，支持智能查询、自动报表、流程审批、异常预警等高级功能。采用 Java 技术栈构建，结合 VibeCoding 高效开发模式，将传统 ERP 的复杂操作转化为对话式交互，大幅降低企业管理系统的使用门槛。',
    technologies: 'Java, Spring Boot, AI Agent, MySQL, VibeCoding',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 5
  },
  {
    id: 6,
    title: '医疗服务 Agent 系统',
    description: '企业级医疗智能服务系统，基于 AI Agent 架构打造，覆盖预约挂号、就医咨询、健康管理、报告解读等多场景医疗服务。系统已完成主体功能开发，核心业务流程全部可用，基于 MySQL 实现完整的数据持久化。采用模块化设计，可灵活对接外部医疗服务接口，为医疗机构提供智能化升级的完整解决方案。',
    technologies: 'Java, Spring Boot, AI Agent, MySQL, VibeCoding, 企业级架构',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 6
  },
  {
    id: 7,
    title: 'Coze 客服 Agent 工作流',
    description: '基于 Coze 平台搭建的智能客服工作流系统，针对电商客服场景进行深度优化。通过可视化工作流编排，实现了用户意图识别、多轮对话管理、知识库检索、订单查询等功能的自动化处理。系统具备灵活的插件扩展能力，可快速接入第三方业务系统，为电商企业提供低成本、高效率的智能客服解决方案。',
    technologies: 'Coze, 工作流编排, 智能体, 知识库, RAG',
    imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 7
  },
  {
    id: 8,
    title: '品茗茶 - 茶叶销售平台',
    description: '大学时期开发的茶叶销售 Web 应用，包含面向消费者的销售前端和面向管理员的后台管理系统。前端支持商品浏览、购物车、下单支付等完整购物流程，后端提供商品管理、订单管理、用户管理、数据统计等功能。全栈开发项目，完整覆盖电商核心业务流程。',
    technologies: 'Java, Spring Boot, Vue.js, MySQL, MyBatis',
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 8
  },
  {
    id: 9,
    title: '鲜花商城',
    description: '基于教学项目实践开发的鲜花电商平台，系统设计涵盖多个微服务模块，包括用户服务、商品服务、订单服务、支付服务、搜索服务等。通过项目实践掌握了分布式系统设计、服务间通信、统一认证授权等后端核心技术。完整实现了电商平台的核心业务链路，积累了全栈开发和系统设计经验。',
    technologies: 'Node.js, Express, MySQL, MongoDB, Redis, 微服务',
    imageUrl: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&h=600&fit=crop',
    projectUrl: '',
    githubUrl: '',
    startDate: null,
    endDate: null,
    isOngoing: false,
    displayOrder: 9
  }
]

export default projects
