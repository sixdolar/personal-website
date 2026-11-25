// 技能数据 - 基于简历的专业技能
export const skills = [
  // ===== AI Agent 核心技术 =====
  {
    id: 1,
    name: 'Python 后端开发',
    category: 'AI Agent 核心技术',
    proficiency: 95,
    icon: '🐍',
    displayOrder: 1,
    description: '熟练使用Python进行后端、AI应用开发，掌握异步编程、面向对象开发，掌握多线程、多进程、协程，理解GIL、IO密集型场景并发优化'
  },
  {
    id: 2,
    name: 'AI Agent 开发',
    category: 'AI Agent 核心技术',
    proficiency: 92,
    icon: '🤖',
    displayOrder: 2,
    description: '掌握LangChain、LangGraph多节点Agent流程编排、状态管理、循环Agent设计；Deep Agents智能Agent开发、多智能体协作'
  },
  {
    id: 3,
    name: 'RAG 全链路',
    category: 'AI Agent 核心技术',
    proficiency: 90,
    icon: '📚',
    displayOrder: 3,
    description: '精通RAG全链路技术，包括文档处理、向量嵌入、向量检索、重排序、Prompt工程、大模型上下文记忆等完整技术栈'
  },
  {
    id: 4,
    name: 'MCP 与工具调用',
    category: 'AI Agent 核心技术',
    proficiency: 88,
    icon: '🔧',
    displayOrder: 4,
    description: '熟练掌握MCP协议与工具调用机制，能够设计和实现复杂的Agent工具链，实现大模型与外部系统的深度集成'
  },
  {
    id: 5,
    name: '大模型微调与部署',
    category: 'AI Agent 核心技术',
    proficiency: 85,
    icon: '🧠',
    displayOrder: 5,
    description: 'LoRA轻量参数微调，训练参数配置、数据集制作，LlamaFactory一站式大模型微调工具；vLLM高性能推理部署，Ollama本地化部署'
  },
  {
    id: 6,
    name: 'Prompt 工程',
    category: 'AI Agent 核心技术',
    proficiency: 90,
    icon: '💡',
    displayOrder: 6,
    description: '精通提示词工程，能够设计高效的Prompt模板和优化策略，擅长结构化输出、思维链、少样本学习等高级技巧'
  },
  {
    id: 7,
    name: 'LangSmith',
    category: 'AI Agent 核心技术',
    proficiency: 82,
    icon: '🛠️',
    displayOrder: 7,
    description: '大模型应用链路追踪、调试、评估、监控，能够基于LangSmith进行完整的LLM应用质量保障和性能优化'
  },

  // ===== 数据库 =====
  {
    id: 8,
    name: 'MySQL / PostgreSQL',
    category: '数据库',
    proficiency: 88,
    icon: '🐬',
    displayOrder: 8,
    description: '关系型数据库表设计、索引优化、事务处理、性能调优，熟练使用SQLAlchemy进行ORM操作'
  },
  {
    id: 9,
    name: 'Milvus / Qdrant',
    category: '数据库',
    proficiency: 85,
    icon: '📐',
    displayOrder: 9,
    description: '向量数据库的部署、向量插入、相似度检索、RAG向量检索，支持大规模语义搜索场景'
  },
  {
    id: 10,
    name: 'Redis',
    category: '数据库',
    proficiency: 80,
    icon: '🔴',
    displayOrder: 10,
    description: 'Redis缓存机制、数据结构、持久化、集群部署，会话管理与消息队列场景应用'
  },
  {
    id: 11,
    name: 'Elasticsearch',
    category: '数据库',
    proficiency: 78,
    icon: '🔍',
    displayOrder: 11,
    description: '全文检索、文档检索、混合检索、ES集群管理，与向量检索结合实现RAG混合搜索'
  },

  // ===== 运维部署 =====
  {
    id: 12,
    name: 'Docker / Docker Compose',
    category: '运维部署',
    proficiency: 85,
    icon: '🐳',
    displayOrder: 12,
    description: '容器化、镜像制作、容器编排、环境打包、服务隔离部署'
  },
  {
    id: 13,
    name: 'Linux 运维',
    category: '运维部署',
    proficiency: 82,
    icon: '🐧',
    displayOrder: 13,
    description: '常用Linux命令，服务部署、日志排查、权限管理、进程管理'
  },
  {
    id: 14,
    name: 'VMware 虚拟化',
    category: '运维部署',
    proficiency: 75,
    icon: '💻',
    displayOrder: 14,
    description: '虚拟机搭建、快照管理、虚拟机网络配置、环境隔离'
  },

  // ===== 低代码平台 =====
  {
    id: 15,
    name: 'Coze 智能体搭建',
    category: '低代码平台',
    proficiency: 88,
    icon: '💬',
    displayOrder: 15,
    description: '智能体搭建、工作流编排、插件开发、知识库应用开发'
  },
  {
    id: 16,
    name: 'Dify 应用开发',
    category: '低代码平台',
    proficiency: 85,
    icon: '⚡',
    displayOrder: 16,
    description: '搭建RAG应用、Agent应用、提示词管理、API服务发布'
  },

  // ===== 全栈技术（熟悉的技术 - 加分项）=====
  {
    id: 17,
    name: 'Vue.js / React',
    category: '全栈技术',
    proficiency: 70,
    icon: '⚡',
    displayOrder: 17,
    description: '熟悉前端框架，能够独立开发完整的Web应用界面'
  },
  {
    id: 18,
    name: 'JavaScript / TypeScript',
    category: '全栈技术',
    proficiency: 72,
    icon: '📜',
    displayOrder: 18,
    description: '熟悉前端编程语言，能够进行全栈开发'
  },
  {
    id: 19,
    name: 'Java / Spring Boot',
    category: '全栈技术',
    proficiency: 65,
    icon: '☕',
    displayOrder: 19,
    description: '了解Java后端开发，熟悉Spring Boot框架，具备传统Web项目开发能力'
  },

  // ===== 工具 =====
  {
    id: 20,
    name: 'Git 版本控制',
    category: '工具',
    proficiency: 85,
    icon: '🔀',
    displayOrder: 20,
    description: '熟练使用Git进行版本控制和团队协作'
  },
  {
    id: 21,
    name: 'VibeCoding',
    category: '工具',
    proficiency: 80,
    icon: '✨',
    displayOrder: 21,
    description: '利用AI辅助编程工具实现高效开发，擅长通过自然语言描述快速生成高质量代码，大幅提升开发效率'
  }
]

export default skills
