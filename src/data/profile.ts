// 访客可见内容有两个事实源：
// 1. 《陈源-全栈开发工程师简历.pdf》（3 页）—— 身份、项目、经历、教育、联系方式与大部分技能条目。
// 2. 站点所有者于 2026-12-03 明确补充的 SDD（规范驱动开发）—— 见下方三处「所有者补充」注释。
// 简历未提供 GitHub / 个人站点 / 头像 / 在线演示地址，因此不配置这些字段。

export interface NavItem {
  label: string
  href: string
}

export type LinkKind = 'github' | 'email' | 'website' | 'phone'

export interface ProfileLink {
  label: string
  href: string
  kind: LinkKind
}

export interface Project {
  name: string
  period: string
  role: string
  description: string
  highlights: string[]
  tags: string[]
  repoUrl?: string
  demoUrl?: string
}

export interface TimelineItem {
  period: string
  title: string
  org: string
  description?: string
  highlights?: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface EducationItem {
  school: string
  period: string
}

export interface Profile {
  name: string
  role: string
  experienceYears: string
  tagline: string
  subtitle: string
  intro: string
  location: string
  phone: string
  contactNote: string
  avatarUrl?: string
  nav: NavItem[]
  links: ProfileLink[]
  chips: string[]
  projects: Project[]
  skillGroups: SkillGroup[]
  timeline: TimelineItem[]
  education: EducationItem[]
}

export const profile: Profile = {
  name: '陈源',
  role: '全栈开发工程师',
  experienceYears: '9 年经验',
  tagline: '9 年经验 · 主攻前端 · AI 应用',
  subtitle: '能独立完成中后台的页面、交互和接口联调，并修改 Dify 服务端的权限、统计和上架锁定。',
  intro:
    '9 年开发经验，主攻前端，能独立完成中后台的页面、交互和接口联调，并修改 Dify 服务端的权限、统计和上架锁定。驻场 4 个月以 Vibe Coding 交付基于 Dify v1.8.0 的 AI 应用平台：把意图交给 Cursor 生成实现，自己看运行效果和 diff 后验收，覆盖 4 类角色工作台、知识库、提示词和编排节点。此前做过 AntV G6 关系图与组织架构下钻、可配置表格/表单/弹框、政务单点登录和业务组件库，并负责小组任务分配与代码评审。',
  location: '长沙',
  phone: '183-9090-2825',
  contactNote: '工作机会与技术交流，欢迎通过以下方式联系。',
  nav: [
    { label: '项目', href: '#projects' },
    { label: '关于', href: '#about' },
    { label: '联系', href: '#contact' },
  ],
  links: [
    { label: '2286389313@qq.com', href: 'mailto:2286389313@qq.com', kind: 'email' },
    { label: '183-9090-2825', href: 'tel:18390902825', kind: 'phone' },
  ],
  // 所有者补充（2026-12-03）：SDD 短标签，非简历原文。
  chips: ['React 18/19', 'Next.js 15', 'TypeScript', 'Ant Design', 'AntV G6', 'Python', 'SDD'],
  projects: [
    {
      name: 'AI 应用管理平台（Dify 二次开发）',
      period: '2026.07–2026.11',
      role: '全栈开发（前端为主）',
      description:
        '面向多租户的 AI 应用平台，覆盖应用从搭建、编排、调试到发布，以及知识库、模型与工具纳管。以前端为主，负责相关模块从页面、交互、接口联调到上线验收，并修改对应的服务端权限、统计和扩展接口。',
      highlights: [
        '把页面和 Python 扩展的意图写成自然语言交给 Cursor 生成，改动落在扩展内。节点无法选中、展示值与提交值不一致、统计未跟随当前空间，都是看运行效果和 diff 时发现的，改规格后重新生成并上线，知识库权限、上架锁定和统计筛选可用。',
        '负责知识库与专业词库：网页爬取配置、文档元数据、关联应用统计、可见权限，并完成前后端联调；组织模块自查，闭环功能、交互与逻辑问题，支撑上线验收。',
        '负责提示词模板、模型选择、效果测试与 AI 优化的串联，打通编排节点的插件选择、模型选择、工作流运行与开场白初始化。修复节点无法选中、展示值与实际提交值不一致，保证页面状态和接口数据一致。',
        '按运营管理、运营人员、委办局、应用开发者四类角色适配工作台的数据范围和操作入口；统一弹窗、按钮、标签与分页，并处理表格固定列、图表遮挡和环形图展示问题。',
        '服务端改动在 Dify 的 Python 扩展中：修正知识库、专业词库的可见权限和关联应用统计；补上应用集与广场的上架锁定、失效成员判定和上架描述回填；工具关联数计入草稿和已发布画布，锁定后禁止再添加；统计范围跟随当前登录空间，操作日志按状态筛选。',
        // 所有者补充（2026-12-03）：SDD 方法论标注，非简历原文。
        '规范驱动开发（SDD）：把页面与 Python 扩展的意图写成规格，按前端 / 服务端 / 测试 / 审查分工交给 Cursor 生成实现；看运行效果和 diff，改规格后重新生成，检查通过才验收上线。',
      ],
      tags: [
        'Next.js 15',
        'React 19',
        'TypeScript',
        'Python',
        'Ant Design',
        'Tailwind CSS',
        'ECharts',
        'React Flow',
        'SDD（规范驱动开发）', // 所有者补充（2026-12-03）
      ],
    },
    {
      name: '科技管理平台',
      period: '2024.06–2026.05',
      role: '前端开发',
      description:
        '面向科技行业与企业的数字化管理系统，覆盖项目管理、需求管理与任务管理，并内置 AI 小助手，支持快速创建任务、项目分析与智能查询。',
      highlights: [
        '参与前期产品分析与设计，负责技术选型、项目基础搭建与核心功能开发。',
        '使用 Ant Design 搭建 AI 小助手界面；基于 AntV G6 实现全景图与层级图，呈现架构之间的关系及层级职责。',
        '封装可配置表格、表单、弹框并维护组件使用文档；开展代码审核与调优，开发智能客服等辅助功能。',
      ],
      tags: ['React', 'Ant Design', 'AntV G6'],
    },
    {
      name: '架构管理平台',
      period: '2023.02–2024.04',
      role: '前端开发 · 组织架构可视化',
      description:
        '支持企业创建和维护组织架构，定义部门、团队、岗位的多层级关系，用图表展示目标、举措与需求之间的关联，并可下钻查看节点详情。',
      highlights: ['负责架构图渲染与层级下钻交互，按不同分析场景定制图表展示方案。'],
      tags: ['组织架构可视化', '层级下钻'],
    },
    {
      name: '京征程（北京银行）',
      period: '2022.06–2023.07',
      role: '前端开发',
      description: '北京银行数字化转型项目中的内部管理平台，用于提升运营效率，推动管理精细化。',
      highlights: ['负责外包人员、供应商等模块的前端开发与联调，配合后端完成数据获取与绑定。'],
      tags: ['Vue', 'Vue Design'],
    },
    {
      name: '益政「互联网+政务服务」',
      period: '2021.02–2022.05',
      role: '前端开发',
      description:
        '面向群众与职能部门的政务服务门户，整合服务事项，提供账号与权限管理，支持网上申请、综窗办理与审批。',
      highlights: [
        '实现单点登录，并通过重定向完成登录页跳转，使用户一次登录即可访问相互信任的应用系统。',
        '按法人、自然人及公共部门的差异抽取公共组件；将查询列表、接件审批、表单等重复业务组件单独建仓封装。',
        '基于 ECharts 封装统计图表组件，并修复图表导致的底部 Tab 显示异常。',
      ],
      tags: ['Vue', 'Vuetify', 'Vuex', 'ECharts'],
    },
    {
      name: '澳门一网通',
      period: '2020.02–2020.12',
      role: '前端开发',
      description: '互联网+政务办理平台，支持后台配置事项流程，可在一网通平台或综窗平台办理，个人可网上申请。',
      highlights: [
        '负责一网通平台前端开发，并协助综窗及后台管理系统的后期维护。',
        '使用 Vuex 管理全局状态，结合 LocalStorage 做页面间数据传递，减少重复请求；封装组织树选择组件，并实现扫码活动签到。',
      ],
      tags: ['Vue', 'Element UI', 'Vuex'],
    },
    {
      name: '长沙流动党员之家',
      period: '2019.03–2019.12',
      role: '前端开发',
      description:
        '中共长沙市委组织部主导的流动党员教育管理平台，用于了解和管理党员流动情况与组织生活。',
      highlights: ['协助项目后期迭代与功能维护，完成页面布局实现。'],
      tags: ['uni-app'],
    },
    {
      name: '长沙市智慧党建',
      period: '2017.12–2019.03',
      role: '前端开发',
      description: '全市党支部统一管理的党建工作平台，用于线上掌握支部日常工作、精准指导与即时考评。',
      highlights: ['负责党员模块、决策分析统计、工作桌面及大数据展示模块的开发与后期维护。'],
      tags: ['Vue', 'Element UI'],
    },
  ],
  skillGroups: [
    {
      category: '前端框架',
      items: ['React 18/19', 'Next.js 15', 'Vue 2/3', 'TypeScript'],
    },
    {
      category: 'UI 与状态',
      items: ['Ant Design', 'Element UI', 'Element Plus', 'Tailwind CSS', 'Vuex'],
    },
    {
      category: '数据可视化',
      items: ['ECharts', 'AntV G6', 'React Flow'],
    },
    {
      category: '工程化与协作',
      items: ['Vite', 'Webpack', '组件库建设', '代码评审'],
    },
    {
      category: 'Vibe Coding',
      items: [
        '用自然语言描述意图',
        'Cursor 生成规则和实现',
        '前端 / 服务端 / 测试 / 审查分工',
        '看运行效果和 diff，检查通过后验收',
      ],
    },
    {
      // 所有者补充（2026-12-03）：整组为 SDD 方法论补充，非简历原文；做法条目重组自「AI 应用管理平台」项目要点。
      category: '规范驱动开发（SDD）',
      items: [
        '先把意图写成规格',
        '按前端 / 服务端 / 测试 / 审查分工交给 Cursor 生成',
        '看运行效果和 diff，改规格后重新生成',
        '检查通过才验收上线',
      ],
    },
    {
      category: '服务端',
      items: ['Python（Dify 服务扩展）'],
    },
  ],
  timeline: [
    {
      period: '2022.06–2026.11',
      title: '前端开发',
      org: '北京辰华科技有限公司',
      description: '科技管理、企业数字化与 AI 应用',
      highlights: [
        '2026.07–2026.11 交付 AI 应用平台与统一服务门户，覆盖知识纳管、提示词、应用编排与发布、模型与工具纳管，以及服务端权限、统计和上架锁定。意图用自然语言交给 Cursor，按前端、服务端、测试、审查分工生成实现；看运行效果和 diff 时卡住可见范围错误、统计口径和页面状态不一致，改规格后重新生成，检查通过即上线验收。',
        '独立完成 4 类角色工作台，以及知识库、提示词、编排相关模块的页面与接口联调；统一公共组件与交互规范，建立问题台账并对接产品、设计走查。',
        '负责科技管理平台、架构管理平台和北京银行「京征程」的前端开发，参与技术选型与基础搭建。',
        '负责任务分配与代码评审，带教新人并沉淀组件使用文档；封装可配置表格、表单、弹框，供各项目复用。',
        '持续维护存量项目，配合业务完成智能客服等辅助功能。',
      ],
    },
    {
      period: '2017.12–2022.06',
      title: '前端开发',
      org: '上海益政信息科技有限公司',
      description: '政务服务系统',
      highlights: [
        '负责「互联网+政务服务」「澳门一网通」「智慧党建」「流动党员之家」等系统的前端开发与迭代，技术栈覆盖 Vue、Vuex、Element UI、Vuetify、uni-app。',
        '参与通用业务组件库的建设与维护，承担前端任务分配、代码审核，并为新同事提供技术指导。',
        '完成综窗平台、单点登录等跨系统对接，按法人、自然人及公共部门的差异抽取公共组件，减少重复开发。',
      ],
    },
  ],
  education: [{ school: '长沙民政职业技术学院', period: '2014.09–2017.06' }],
}
