/**
 * The eleven capability categories every market entry is classified into.
 * Titles are localized; `match` lists lowercase keywords used for inference.
 */
export const CATEGORIES = [
  {
    id: 'interface',
    title: { en: 'Interface & experience', zh: '界面与体验' },
    blurb: { en: 'Themes, sidebars, panels and layout.', zh: '主题、侧边栏、面板与布局。' },
    intro: {
      en: 'Interface plugins change how DSH looks and feels: themes, sidebars, panel layout, Markdown rendering and fonts. Start here if you want to make the workspace yours; check whether a plugin follows both light and dark themes before installing.',
      zh: '界面与体验类插件改变 DSH 的外观与操作方式：主题、侧边栏、面板布局、Markdown 渲染和字体都在这里。想先把工作台调顺眼，从这一类开始；装之前确认它是否跟随明暗主题。',
    },
    match: ['ui', 'theme', 'skin', 'sidebar', 'panel', 'layout', 'css', 'design', 'component', 'markdown', 'render', 'font'],
  },
  {
    id: 'session',
    title: { en: 'Sessions & messages', zh: '会话与消息' },
    blurb: { en: 'Conversation, prompt and session management.', zh: '对话、提示词与会话管理。' },
    intro: {
      en: 'Session and message plugins work on the conversation itself: prompt templates, quoting, history search, input help and archiving. Useful if you spend long sessions in DSH and keep coming back to earlier context.',
      zh: '会话与消息类插件处理对话本身：提示词模板、消息引用、历史检索、输入增强与会话归档。适合每天长时间在 DSH 里对话、需要反复找回上下文的人。',
    },
    match: ['chat', 'message', 'prompt', 'session', 'conversation', 'input', 'quote', 'reply', 'history'],
  },
  {
    id: 'memory',
    title: { en: 'Memory & context', zh: '记忆与上下文' },
    blurb: { en: 'Context budgets, recall and persistence.', zh: '上下文预算、召回与持久化。' },
    intro: {
      en: 'Memory and context plugins deal with the limits of the context window: compaction, recall, vector search, long-term memory and persistence across sessions. Most useful for long tasks, large codebases and work that spans days.',
      zh: '记忆与上下文类插件解决上下文窗口的边界：压缩、召回、向量检索、长期记忆与跨会话持久化。长任务、大型代码库和需要连续性的项目尤其需要。',
    },
    match: ['memory', 'context', 'rag', 'embedding', 'recall', 'compaction', 'summarize', 'vector'],
  },
  {
    id: 'tools',
    title: { en: 'Tools & capabilities', zh: '工具与能力' },
    blurb: { en: 'Search, files, shell and other tools.', zh: '检索、文件、Shell 等工具。' },
    intro: {
      en: 'Tool plugins add callable capabilities to DSH: search, files, shell, browser, scraping and image handling. They usually need broader permissions, so read what a plugin asks for before installing.',
      zh: '工具与能力类插件给 DSH 增加可调用的能力：搜索、文件、Shell、浏览器、抓取与图像处理。它们通常权限更大，装之前先看清楚它申请了什么。',
    },
    match: ['tool', 'search', 'file', 'shell', 'bash', 'exec', 'terminal', 'browser', 'fetch', 'scrape', 'image'],
  },
  {
    id: 'agent',
    title: { en: 'Skills & agents', zh: '技能与智能体' },
    blurb: { en: 'Skill packages and sub-agents.', zh: '技能包与子智能体。' },
    intro: {
      en: 'Skill and agent plugins package a way of working into a reusable Skill or sub-agent: roles, instructions, task decomposition and collaboration. Good for turning a repeated process into something you do not have to re-prompt every time.',
      zh: '技能与智能体类插件把工作方法封装成可复用的 Skill 或子智能体：角色、指令、任务分解与协作。适合把重复流程固化下来，而不是每次重新写提示词。',
    },
    match: ['skill', 'agent', 'subagent', 'persona', 'instruction', 'workflow-agent'],
  },
  {
    id: 'workflow',
    title: { en: 'Workflow & automation', zh: '工作流与自动化' },
    blurb: { en: 'Task orchestration and approvals.', zh: '任务编排与审批策略。' },
    intro: {
      en: 'Workflow plugins handle orchestration: task queues, schedules, approval policies, loops and pipelines. Start with read-only, reversible steps before letting a workflow change files or call external services.',
      zh: '工作流与自动化类插件负责编排：任务队列、定时触发、审批策略、循环与流水线。把多步操作交给 DSH 自动跑，先从只读、可撤销的流程开始。',
    },
    match: ['workflow', 'automation', 'automate', 'task', 'cron', 'schedule', 'approval', 'pipeline', 'loop'],
  },
  {
    id: 'integration',
    title: { en: 'Integrations & connections', zh: '集成与连接' },
    blurb: { en: 'MCP, notifications and protocol bridges.', zh: 'MCP、通知推送与协议桥接。' },
    intro: {
      en: 'Integration plugins connect DSH to external systems: MCP servers, Slack or Feishu notifications, Notion, webhooks and Git hosting. Check where credentials live and what data leaves your machine before you connect an account.',
      zh: '集成与连接类插件把 DSH 接到外部系统：MCP 服务、Slack/飞书通知、Notion、Webhook 与 Git 托管。先确认凭据存在哪里，以及插件会不会把内容发到第三方。',
    },
    match: ['mcp', 'integration', 'notion', 'slack', 'feishu', 'lark', 'webhook', 'bridge', 'api', 'github', 'gitlab', 'obsidian'],
  },
  {
    id: 'model',
    title: { en: 'Models & inference', zh: '模型与推理' },
    blurb: { en: 'Model providers, routing and cost.', zh: '模型接入、路由与成本。' },
    intro: {
      en: 'Model and inference plugins manage providers, routing, fallbacks, token accounting and local models. Most useful when you switch between models, hit rate limits or need an offline setup.',
      zh: '模型与推理类插件管理模型接入与成本：供应商、路由、回退、Token 统计与本地模型。多模型切换、限流或离线运行时最有用。',
    },
    match: ['model', 'llm', 'openai', 'anthropic', 'claude', 'gemini', 'ollama', 'provider', 'router', 'token', 'inference'],
  },
  {
    id: 'dev',
    title: { en: 'Development & operations', zh: '开发与运维' },
    blurb: { en: 'Debugging, testing and diagnostics.', zh: '调试、测试、诊断与安全。' },
    intro: {
      en: 'Development and operations plugins cover debugging, testing, security and diagnostics: logs, profiling, code review, builds and CI. For tools you rely on yourself, stability and a clean rollback matter more than a long feature list.',
      zh: '开发与运维类插件面向调试、测试、安全与诊断：日志、性能分析、代码审查、构建与 CI。给自己用的工具，稳定和可回滚比功能多更重要。',
    },
    match: ['dev', 'debug', 'test', 'lint', 'perf', 'profile', 'diagnose', 'security', 'review', 'build', 'ci'],
  },
  {
    id: 'knowledge',
    title: { en: 'Data & knowledge', zh: '数据与知识' },
    blurb: { en: 'Visualization, research and knowledge bases.', zh: '可视化、研究与知识库。' },
    intro: {
      en: 'Data and knowledge plugins work with structured information: charts, SQL, databases, CSV, PDF, research and knowledge bases. They turn scattered data into context DSH can query and cite.',
      zh: '数据与知识类插件处理结构化信息：图表、SQL、数据库、CSV、PDF、研究与知识库。把散落的数据变成 DSH 可以查询和引用的上下文。',
    },
    match: ['data', 'knowledge', 'visual', 'chart', 'graph', 'sql', 'database', 'csv', 'research', 'wiki', 'pdf'],
  },
  {
    id: 'fun',
    title: { en: 'Fun', zh: '娱乐' },
    blurb: { en: 'Games, pets and playful toys.', zh: '游戏、宠物与整活。' },
    intro: {
      en: 'Fun plugins do not pretend to be productivity tools: games, pets, wallpapers and playful experiments. A short break between long sessions, and a good way to test what DSH UI extensions can do.',
      zh: '娱乐类插件不解决生产力问题：游戏、宠物、壁纸和整活。给长时间工作加一点喘息，也适合用来试 DSH 的界面扩展能力。',
    },
    match: ['game', 'fun', 'pet', 'toy', 'meme', 'joke', 'play', 'entertainment'],
  },
];

export const CATEGORY_IDS = CATEGORIES.map((category) => category.id);

/** The category id a repo most likely belongs to, inferred from its topics, name and description. */
export function inferCategory({ topics = [], name = '', description = '' }) {
  const tokens = new Set(
    topics.flatMap((topic) => String(topic).toLowerCase().split(/[^a-z0-9]+/u)).filter(Boolean),
  );
  const words = (text) => new Set(String(text).toLowerCase().split(/[^a-z0-9]+/u).filter(Boolean));
  const nameWords = words(name);
  const descriptionWords = words(description);
  const matches = (set, keyword) =>
    set.has(keyword) || set.has(`${keyword}s`) || (keyword.endsWith('s') && set.has(keyword.slice(0, -1)));

  let best = { id: 'tools', score: 0 };
  for (const category of CATEGORIES) {
    let score = 0;
    for (const keyword of category.match) {
      if (matches(tokens, keyword)) score += 4;
      if (matches(nameWords, keyword)) score += 2;
      if (matches(descriptionWords, keyword)) score += 1;
    }
    if (score > best.score) best = { id: category.id, score };
  }
  return best.id;
}

export function categoryById(id) {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0];
}
