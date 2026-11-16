/**
 * Hand-written editorial notes, keyed by the owner/repository slug used in detail URLs.
 *
 * These are deliberately short and specific: what the thing is, what it is not, and the
 * one caveat worth knowing before installing. They are not security audits and should be
 * updated when a project changes direction. Missing entries simply render nothing.
 */
export const EDITORIAL = {
  'alchaincyf/nuwa-skill': {
    updated: '2026-11-15',
    zh: '把一个人的思考方式蒸馏成可复用的 Skill：先调研、再提炼、最后用案例验证。它适合固定某种分析框架，不是实时事实查询工具；跨 runtime 安装时，DSH 只是支持的宿主之一。',
    en: 'A Skill that distills a person’s way of thinking into a reusable method: research, extract, then validate against examples. It is for fixing an analytical framework, not for live fact lookup; DSH is one of several supported runtimes.',
  },
  'Ebony-Vinyl/dsh-our-free-model': {
    updated: '2026-11-15',
    zh: '把多个免费/账号池模型通道接进 DSH，免填 API Key，并提供本地 OpenAI 网关与用量看板。便利性来自第三方通道，稳定性和合规性会随通道变化；适合试模型，不建议把关键流程押在上面。',
    en: 'Bundles several free or account-pool model channels into DSH without an API key, plus a local OpenAI gateway and usage dashboard. The convenience depends on third-party channels, so availability and compliance can change; good for trying models, not for critical workflows.',
  },
  'alchaincyf/huashu-design': {
    updated: '2026-11-15',
    zh: '用 HTML 做高保真原型、幻灯片、动画和信息图，并能导出 PDF 与可编辑 PPTX。品牌资产给得越完整，输出越稳定；适合快速交付设计稿，不适合替代精细的 Figma 手工排版。',
    en: 'Builds high-fidelity prototypes, slides, animation and infographics in HTML, with PDF and editable PPTX export. Output improves with complete brand assets; good for fast design delivery, not a replacement for fine manual Figma work.',
  },
  'dsh-market/dsh-market': {
    updated: '2026-11-15',
    zh: '装在 DSH 里的可视化插件市场，提供发现、搜索和一键安装，并暴露一份 format 1 索引。它和本站目录解决的是同一个问题，区别是入口在 DSH 内；索引是第三方内容，添加前确认来源。',
    en: 'A visual plugin market inside DSH with discovery, search and one-click install, backed by a format 1 index. It solves the same problem as this catalog with an in-app entry point; indexes are third-party content, so trust the source before adding one.',
  },
  'zhu1090093659/dsh-web': {
    updated: '2026-11-15',
    zh: '覆盖任务看板、Agent Teams、浏览器视图、远程访问、SSH、Token 统计和主题的 GUI 全家桶。功能面很广，会同时改动多个界面和路由；建议按需开启，升级前先看与当前 DSH 版本的兼容说明。',
    en: 'A broad GUI suite covering task boards, Agent Teams, browser view, remote access, SSH, token accounting and themes. It touches many screens and routes at once; enable only what you need and check compatibility before upgrading.',
  },
  'kingcharleslzy-ai/dsh-purge': {
    updated: '2026-11-15',
    zh: '面向自托管 DSH 的高级控制面板，包含大量宿主补丁、状态自检、提示词/规则管理和本机备份回滚。它改变的是宿主行为，不是普通业务插件；只在可回滚的环境里用，并先读补丁清单。',
    en: 'An advanced control panel for self-hosted DSH with many host patches, status checks, prompt/rule management and local backup/rollback. It changes host behavior rather than adding a normal feature; use it in a recoverable environment and read the patch list first.',
  },
  'ccch1mneyyy/dsh-TUI': {
    updated: '2026-11-15',
    zh: '给 DSH 加上终端界面，适合键盘流、远程会话和低资源环境。功能覆盖会话、工具与多个命令入口；先确认你的平台和 DSH 版本在支持范围内，再决定是否常驻。',
    en: 'Adds a terminal interface to DSH for keyboard-heavy, remote and low-resource workflows. It covers sessions, tools and several commands; check platform and DSH version support before making it your default.',
  },
  'ccch1mneyyy/dsh-Go': {
    updated: '2026-11-15',
    zh: 'Android 客户端：可以在手机上运行 DSH，也能遥控电脑上的实例。它涉及网络暴露、凭据和设备权限，动手前先读「数据与权限」和风险提示，不要直接暴露到公网。',
    en: 'An Android client that can run DSH on the phone or control an instance on your computer. It involves network exposure, credentials and device permissions; read the data/permission and risk sections before exposing anything publicly.',
  },
  'MeteorNOX/DeepSeek-Balance-Whale-Widget': {
    updated: '2026-11-15',
    zh: 'DSH Web 右下角的余额小鲸鱼：显示余额、今日用量和每轮消耗，泡泡内容可高度自定义。它是纯界面挂件，依赖 DeepSeek 账户/余额接口；不想折腾样式的话，默认配置就够用。',
    en: 'A balance widget in the corner of the DSH Web UI: balance, daily usage and per-turn cost, with deeply customizable bubbles. It is UI-only and depends on the DeepSeek account/balance API; the defaults are enough if you do not want to tune styles.',
  },
  'yjh051108/dsh-routing-suite': {
    updated: '2026-11-15',
    zh: '把运行时注入器、思维模式路由预设和分级任务协议打包在一起，偏实验和高级用法。安装链比普通 bundle 长，且会改运行时行为；先在测试 profile 验证，再考虑日常使用。',
    en: 'Bundles a runtime injector, thinking-mode routing presets and a graded task protocol, aimed at experimental and advanced use. The install chain is longer than a normal bundle and changes runtime behavior; validate in a test profile first.',
  },
  'anywhere-labs/dsh-desktop': {
    updated: '2026-11-15',
    zh: '仓库里的中文 README 只是旧链接兼容入口，真正的产品文档在 README.md 与 docs/。如果你是从旧链接过来的，直接看主 README；这一页本身没有可安装的 DSH 插件信息。',
    en: 'The Chinese README here is only a compatibility entry for an old link; the real product documentation lives in README.md and docs/. If you arrived from an old link, start with the main README; this page has no installable DSH plugin details.',
  },
  'dataelement/dsh-desktop': {
    updated: '2026-11-15',
    zh: 'Dataelem 基于 DSH 做的完整桌面客户端，额外提供 Office 模板、工作台、启动恢复和手机连接。它是应用而不是单个插件，安装走桌面安装包，不要期待 `dsh plugin add` 能装出同样的体验。',
    en: 'A full desktop client built on DSH by Dataelem, adding Office templates, a workbench, startup recovery and phone access. It is an application rather than a single plugin; install the desktop package instead of expecting `dsh plugin add` to reproduce it.',
  },
  'nexu-io/open-design': {
    updated: '2026-11-15',
    zh: '本地优先的协作式设计工作台，会检测已安装的 code-agent CLI 并运行设计 skill。它把 DSH 当作可对接的 CLI 之一，本身不是 DSH bundle；适合把它当外部设计工具，而不是从插件目录安装。',
    en: 'A local-first collaborative design workspace that detects installed code-agent CLIs and runs design skills. DSH is one of the CLIs it can drive; it is not a DSH bundle, so treat it as an external design tool rather than an in-app plugin.',
  },
  'tt-a1i/archify': {
    updated: '2026-11-15',
    zh: '把想法、计划或代码库变成可交互图表的 agent skill，跨 Claude Code、Codex 等 runtime。它是 Skill 而非 DSH 组合包，安装方式与 `dsh plugin add` 不同；适合需要快速做架构图/说明页的人。',
    en: 'An agent skill that turns ideas, plans or codebases into interactive diagrams across Claude Code, Codex and similar runtimes. It is a Skill rather than a DSH bundle, so installation differs from `dsh plugin add`; useful for quick architecture and explainer visuals.',
  },
  'tw93/Mole': {
    updated: '2026-11-15',
    zh: 'macOS/Windows 的清理与卸载工具，和 DSH 插件机制没有直接关系，收录更接近话题关联。不要把它当成 DSH 插件安装；如果你需要的是系统清理，去它的 release 页面更合适。',
    en: 'A macOS/Windows cleanup and uninstall tool with no direct relationship to the DSH plugin mechanism; the listing is topic adjacency, not integration. Do not install it as a DSH plugin; use its releases if you need a system cleaner.',
  },
  'walkinglabs/learn-harness-engineering': {
    updated: '2026-11-15',
    zh: '一套 Harness Engineering 课程文档站，不是可安装插件。它适合系统学习 agent harness 的设计与工程方法；想装东西请回到插件目录，想理解原理可以从这里读起。',
    en: 'A course/documentation site for Harness Engineering, not an installable plugin. It is useful for learning how agent harnesses are designed; return to the plugin catalog to install something, and start here to understand the concepts.',
  },
  'awesome-dsh-plugin/awesome-dsh-plugin': {
    updated: '2026-11-15',
    zh: 'DeepSeek Harness 插件精选清单，是发现入口而不是插件本身。它会持续收录社区项目，适合浏览和对比；安装时仍要回到具体仓库或 npm 包确认来源。',
    en: 'A curated list of DeepSeek Harness plugins: a discovery entry point, not a plugin itself. It is useful for browsing and comparing projects; still verify the actual repository or npm package before installing.',
  },
  'DayuanJiang/next-ai-draw-io': {
    updated: '2026-11-15',
    zh: '用对话生成和编辑 draw.io 图表的 web/桌面应用，同时提供 MCP server。接入 DSH 的方式是 MCP，而不是 bundle；适合已有 draw.io 工作流、想让 agent 直接改图的场景。',
    en: 'A web and desktop app for generating and editing draw.io diagrams by chat, with an MCP server. You connect it to DSH through MCP rather than a bundle; a good fit if you already use draw.io and want an agent to edit diagrams.',
  },
  "esengine/DeepSeek-Reasonix": {
    updated: '2026-11-16',
    zh: "一个跑在本机的开源编码 Agent，终端、桌面、浏览器与编辑器都能用：读取项目、修改文件、运行命令与测试，模型可选内置的 DeepSeek 预设或任意 OpenAI 兼容服务。它支持逐次询问、plan 模式（批准后才动手）和按对话回合回退，但回退只覆盖它编辑工具改过的文件，shell 命令造成的改动不在范围内。它不是 DSH 插件或 bundle，而是通过 README 中「Use it from DeepSeek Harness」一节接入的外部 Agent；还需注意项目已于 2026-11-12 停止维护，最后版本 v2.61.0，之后不再有修复或 issue 处理。",
    en: "An open-source coding agent that runs on your own machine across terminal, desktop, browser and editor: it reads the project, edits files, runs commands and tests, and can be pointed at a built-in DeepSeek preset or any OpenAI-compatible model. It offers per-action permission levels, a plan mode that waits for approval, and turn-level rewind, though rewind only covers files its edit tools changed, not what a shell command did. It is not a DSH plugin or bundle but an external agent that the README wires into DeepSeek Harness, and note that the project stopped being maintained on 2026-11-12 at v2.61.0, with no further fixes or issue triage.",
  },
  "titanwings/distilly": {
    updated: '2026-11-16',
    zh: "把人提供的消息、文档、访谈或公开资料蒸馏成一份可移植、有出处依据的 Person Profile，当前版本把每个 profile 打包成一个 Agent Skill，创建用的 Skill 名为 distilly，需装在 distilly 目录下。它明确不声称复刻本人，只从可观察的经验、决策模式与表达方式建模，产出是 Skill 而非某个 DSH 专属 bundle。安装前要知道：结果质量取决于你给的素材，README 也没承诺支持全部 agent 宿主。",
    en: "Turns messages, documents, interviews or public sources into a portable, source-grounded Person Profile, packaged in the current release as an Agent Skill whose creator Skill is named `distilly` and must be installed in a `distilly` directory. It explicitly does not claim to clone the person behind the material, modelling only observable experience, decision patterns and voice, and the output is a Skill rather than a DSH-specific bundle. Be aware that quality depends on the material you supply, and the README does not promise support for every agent host.",
  },
  "EverMind-AI/EverOS": {
    updated: '2026-11-16',
    zh: "一个本地优先的记忆运行时，以 Python 库的形式把对话、文件和 agent 轨迹存成可读、可 diff、可进 Git 的 Markdown，再同步本地 SQLite 与 LanceDB 索引做检索，不依赖 MongoDB、Elasticsearch 或 Redis。它把用户侧的记忆与 agent 侧的案例、技能分开，另带知识 Wiki 和会话之间的离线反思整理。它被描述为 Python 库而非 DSH 插件，接入要靠自己写代码；除免 key 的 demo 外，快速上手需要本地 Python 环境并配置 OpenRouter key。",
    en: "A local-first memory runtime, shipped as a Python library, that stores conversations, files and agent trajectories as readable, diffable, Git-versioned Markdown and then syncs local SQLite and LanceDB indexes for retrieval without MongoDB, Elasticsearch or Redis. It keeps user-side memory separate from agent-side cases and skills, and adds a source-backed knowledge wiki plus offline reflection between sessions. The README describes a Python library rather than a DSH plugin, so integration is on you; apart from a key-free demo, the quick start needs a local Python environment and an OpenRouter key.",
  },
  "MemTensor/MemOS": {
    updated: '2026-11-16',
    zh: "面向 LLM 与 agent 的长期记忆系统，把记忆的写入、检索、编辑与删除收在一套 API 下，记忆以可检查的图结构组织而非纯 embedding 黑盒，并支持多模态、多个知识库（memory cube）与异步写入。它为 DSH 提供本地和云端两种插件，可在任务前自动召回、回合结束后保留新经验，且不改动 DSH 核心。需要注意的是：云端 API 与自托管都要求先有 MemOS 服务在跑，而描述里 35.24% 的 token 节省属于项目自报数据，摘录未说明复现方式。",
    en: "A long-term memory system for LLMs and agents that folds add, retrieve, edit and delete into one API, keeps memory as an inspectable graph rather than a black-box embedding store, and supports multi-modal content, multiple knowledge bases as composable cubes, and asynchronous ingestion. It ships local and cloud plugins for DSH that recall context before a task and keep new experience after a successful turn without touching DSH's core. Note that both the hosted API and self-hosting require a running MemOS service, and the 35.24% token saving is a project-reported figure with no reproduction steps in the excerpt.",
  },
  "dataelement/bisheng": {
    updated: '2026-11-16',
    zh: "一套开源的企业级 Agent 平台，覆盖 Agent、工作流、RAG 与知识空间、托管应用、多步任务模式以及统一的模型管理与权限控制。它的桌面客户端基于 DeepSeek Harness 开发，与平台协同并把本地文件处理接到企业云端。它不是单个 DSH 插件或 bundle，而是一整套需要部署的平台加一个桌面端；模型授权、积分、账号、知识库权限都由管理员集中配置，个人用户更适合先看 README 提到的 DSHDesktop。",
    en: "An open-source enterprise Agent platform spanning agents, workflows, RAG and knowledge spaces, hosted apps, a multi-step task mode, and central model management with access control. Its desktop client is built on DeepSeek Harness and pairs with the platform to connect local file work to the enterprise cloud. It is not a single DSH plugin or bundle but a full platform plus a desktop app that has to be deployed, and model authorization, credits, accounts and knowledge-base permissions are all configured centrally by an administrator, so individuals are pointed at DSHDesktop instead.",
  },
  "nexu-io/openmotion": {
    updated: '2026-11-16',
    zh: "一个开源的运动视频工作台：把参考视频或社交视频链接拆成分镜与时序，用 HTML 写画面重建，在 Studio 里调好节奏后从同一工程导出 MP4，并用 Motion.md 记录分镜顺序与转场。它的安装方式是把应用接进本地 agent（或从 ChatGPT 市场一键安装），不是 DSH bundle；本地跑仓库需要 Node.js 26.11.1 与 npm。装之前要确认图像、视频、音乐、配音各层的第三方模型 key 你都愿意开通并付费，缺一层就生成不出对应素材。",
    en: "An open-source studio for motion video that breaks a reference video or social link into shots and timing, rebuilds it as HTML-coded video, then renders an MP4 from the same project after you adjust timing in Studio, with a Motion.md format recording shot order and transitions. It is installed as an app into your local agent (or one-click from the ChatGPT marketplace), not as a DSH bundle, and running the repo locally needs Node.js 26.11.1 and npm. Check before installing that you are willing to provision and pay for the third-party model keys at each media layer, since a missing layer means missing assets.",
  },
  "anbeime/skill": {
    updated: '2026-11-16',
    zh: "一个 Skill 商店式索引：策展了约 90 个中文技能（正文自动生成段落写作 89 个），并每日自动同步 GitHub 上的技能条目，按分类、更新时间与 Star 数整理，支持导出 JSON 与 CSV。它本身是目录加技能集合，不是 DSH 插件或 bundle，里面的技能多按 Codex、Claude Code 等宿主编写。要注意的是统计数字前后不一致（11,515 条索引含待筛选条目），README 里还有推广位，装具体技能前应回溯到原始仓库确认来源。",
    en: "A skill-store style index that curates roughly 90 Chinese skills (the generated section says 89) and refreshes a categorised GitHub skill index every day, ordered by category, update time and stars, with JSON and CSV export. It is a catalog and collection rather than a DSH plugin or bundle, and its skills are largely written for hosts such as Codex or Claude Code. Note that the quoted counts disagree (the 11,515 index entries include unfiltered ones) and the README carries a promotional block, so trace each skill back to its original repo before installing.",
  },
  "YaoApp/yao": {
    updated: '2026-11-16',
    zh: "一套自托管的 agent 工作台：agent 跑在你自己的设备上，工作区彼此隔离，对话里提出的需求会变成看板上的任务，可从桌面端、Android（Beta）、浏览器或 API 跟进，成果沉淀为知识库文档。它已集成 DeepSeek Harness，能在桌面端、Android 或浏览器里直接使用，但项目本身是平台而不是 DSH 插件。升级前务必留意：团队当前专注 v2.0，且 2.0 与 1.0 不向后兼容，维护 fork 或自托管的人应先读 BREAKING.md。",
    en: "A self-hosted agent workspace where agents run on your own devices, workspaces stay isolated, and requests raised in conversation become tasks on a board reachable from desktop, Android (beta), browser or API, with the output accumulating into knowledge documents. DeepSeek Harness is integrated and usable directly in the desktop app, Android or browser, but the project is a platform rather than a DSH plugin. The caveat matters before upgrading: v2.0 is the current focus and is not backward compatible with 1.0, so read BREAKING.md first if you self-host or maintain a fork.",
  },
  "superdesigndev/treg": {
    updated: '2026-11-16',
    zh: "把工具接入做成「一个 base URL、一个 token」的注册表与代理：agent 按想做的任务检索目录里的外部端点，按调用计费，不必逐个供应商注册账号，团队自己的 key、CLI 与 SKILL.md 也可以登记后由服务器代持、不经手客户端。它是对接 Claude Code 等宿主的托管服务（可自托管），README 给的是 Claude Code 插件安装方式，不是 DSH 插件。安装前要清楚：目录调用走团队预付余额计费，自托管则要自己承担上游账号与额度。",
    en: "A registry and proxy that reduces tool access to one base URL and one token: an agent searches a curated catalog by the task it wants, pays per call instead of buying subscriptions, and a team's own keys, CLIs and SKILL.md can be registered so the server holds the credential. It is a hosted service with sign-in (self-hostable) whose documented install path is a Claude Code plugin, not a DSH plugin. Before installing, know that catalog calls draw on a prepaid team balance, and self-hosting leaves you carrying the upstream provider accounts and quotas.",
  },
  "lingfengQAQ/webnovel-writer": {
    updated: '2026-11-16',
    zh: "面向中文长篇网文连载的写作流程插件，把初始化设定、规划卷纲、写章、审查、沉淀记忆和查询状态串成一条链路，目标是让 AI 写到几百章后仍接得住设定与伏笔。需要留意的是，本仓库 master 分支保留的是 Claude Code 版 v6，状态为只修致命 bug；基于 DSH 的 v8 写作工作台是另一套东西，安装方式不同，README 也说明尚无经过验证的旧书仓迁移方案。动手前还要另装 Python 依赖并配置 RAG。",
    en: "A writing pipeline for long Chinese web-novel serials that chains setup, volume outlining, chapter drafting, review, memory capture and status lookup, so settings and foreshadowing survive hundreds of chapters. Note that this repo's master branch keeps the Claude Code v6 edition, maintained only for fatal bugs; the DSH-based v8 workbench is a separate product with its own install path, and the README says there is no verified migration route for existing book repos. Budget time for the Python dependencies and RAG configuration as well.",
  },
  "Fei2411/DS-Bot": {
    updated: '2026-11-16',
    zh: "把 DSH 改造成长期在线的 bot 团队：main bot 作为 chief 管理其他 bot 和群聊，每个 bot 各有记忆、工作文件夹与权限，bot 之间能互相发消息，也能组成群聊协作。它提供两种形态，独立桌面应用自带 dsh，插件形态则直接沿用你在 dsh 里配好的模型。群聊会带来明显的费用开销，README 建议给每个群聊设管理员来收敛调用；Web 形态还要求 Node.js 22.19 以上和 pnpm。",
    en: "Recasts DSH as a team of long-lived bots: a main bot acts as chief over the others and their group chats, each bot keeps its own memory, working folder and permissions, and bots can message each other or collaborate in a group. It ships as a standalone desktop app that bundles dsh and as a dsh plugin that reuses whatever models you already configured. Group chats can get expensive, so the README recommends one admin bot per group to contain the calls; the Web form additionally needs Node.js 22.19+ and pnpm.",
  },
  "Devin-AXIS/iPolloWork": {
    updated: '2026-11-16',
    zh: "基于开源 DeepSeek Harness 构建的企业协作平台：总助手协调专业智能体，人和智能体共享项目、插件、Skills，并围绕代码、文档、演示文稿、网站、设计和视频继续编辑。它不是单个小插件，当前 main 分支跑在原生 DSH 运行时上，账号与组织功能需要另按文档部署账号服务（含 PostgreSQL），登录后才可用。从源码启动要求 Node.js 24.15 以上和 pnpm 11。",
    en: "An enterprise collaboration platform built on the open-source DeepSeek Harness, where a general assistant coordinates specialist agents and people share projects, plugins and Skills while continuing to edit code, documents, decks, websites, design and video. It is not a small single plugin: the current main branch runs on the native DSH runtime, while accounts and organisation features need a separately deployed account service including PostgreSQL, and require signing in. Building from source needs Node.js 24.15+ and pnpm 11.",
  },
  "elysia395/dsh-wallpaper-engine": {
    updated: '2026-11-16',
    zh: "把本机 Wallpaper Engine 的 Scene、Web 与视频壁纸放进 DSH Web 界面背后的主题插件，并叠加可调的液态玻璃、模糊、边框、透明度与字体。它只改外观：既不注册任何 agent 工具，也不向提示词注入内容，README 称因此不产生模型 token 开销。安装前需确认 DSH 0.2 内核与 Node.js 22.12 以上；Application 类壁纸因要启动第三方程序而不受支持，macOS 没有 WE 客户端，只能改用上传图片或视频。",
    en: "A theme plugin that places local Wallpaper Engine Scene, Web and video wallpapers behind the DSH web GUI, with adjustable liquid glass, blur, border, opacity and typography layered on top. It changes appearance only: it registers no agent tools and injects nothing into prompts, which the README says means no model token cost. Check for the DSH 0.2 kernel and Node.js 22.12+ first; Application-type wallpapers are unsupported because they start third-party programs, and since macOS has no WE client you must upload images or video there instead.",
  },
  "Q00/ouroboros": {
    updated: '2026-11-16',
    zh: "面向 AI 编码 agent 的规格先行工作流：先反复提问把目标问清，把答案写成带可验收标准的 spec，交给你已有的编码 agent 去实现，最后按 spec 核对结果。它通过 MCP server 接入多种 runtime，但 README 列举的宿主是 Claude Code、Codex CLI、Gemini CLI、OpenCode、Copilot、Kiro 等，DSH 并不在列。原生 Windows 被标为实验性，Codex CLI 还需要 WSL 2。",
    en: "A spec-first workflow for AI coding agents: it interviews you until the goal is clear, records the answers as a spec with checkable acceptance criteria, hands that spec to the coding agent you already use, then checks the result against it. It connects through an MCP server to many runtimes, but the hosts the README names are Claude Code, Codex CLI, Gemini CLI, OpenCode, Copilot, Kiro and others, with DSH not among them. Native Windows is labelled experimental, and Codex CLI needs WSL 2.",
  },
  "QingYunA/answer-me-with-html": {
    updated: '2026-11-16',
    zh: "把难题回答成单页 HTML 的 agent Skill：模型只写一份简短的 Markdown 草稿，随包 CLI 负责套模板、自动排布 SVG 并执行 STE 受控写作检查。它本质是 Skill 而非 DSH bundle，仓库里另有一节说明 DSH 插件的安装方式；README 里约八分之一的 token 用量和更短的出页时间，来自作者自己 9 个页面、Claude Sonnet 5.5 的小样本对比，当作参考而非通用指标更稳妥。",
    en: "An agent Skill that turns hard questions into a one-page HTML document: the model writes only a short Markdown draft, and the bundled CLI supplies templates, auto-lays-out SVG and runs an STE controlled-writing check. It is a Skill rather than a DSH bundle, though the repo also documents a DSH plugin install path; the README's roughly one-eighth token count and shorter render time come from the author's own comparison of 9 pages on Claude Sonnet 5.5, so read them as indicative rather than general.",
  },
  "PC2005-cloud/dsh-pet": {
    updated: '2026-11-16',
    zh: "住在 DSH 里的透明动画桌面宠物：一百多段动画覆盖待机、漫游、玩耍与工作状态，支持多开、拖拽甩抛物理、跟随会话事件切换动作，还能用自带素材链从 AI 视频做出新宠物种类。功能范围限于桌宠，不修改 DSH 内核，可跑在浏览器 overlay、桌面透明置顶窗，或完全不依赖 DSH 的独立模式。装完必须重开 DSH 才生效；移动端的倾斜与摇一摇依赖传感器，只在 HTTPS 或 localhost 下可用。",
    en: "A transparent animated desktop pet that lives inside DSH, with over a hundred clips covering idling, roaming, play and work states, plus multi-instance support, drag-and-fling physics and AI-video-to-pet tooling for new species. Its scope stops at the pet and leaves the DSH kernel alone, and it runs as a browser overlay, a transparent always-on-top desktop window, or a standalone mode that does not need DSH at all. Restart DSH after installing; motion sensors on mobile only work over HTTPS or localhost.",
  },
  "T-Auto/dsh-ops": {
    updated: '2026-11-16',
    zh: "以降低 token 消耗为目标的 DSH 工具插件：新增 ops 系列文件与 PTC 工具，同时隐藏部分官方工具，另加 ops-ptc 预设和动态工具加载来压缩上下文占用。代价正在那层工具面上，README 明确说会隐藏部分官方工具，只在关闭 Bash 替换时原版工具保持可用，所以要先想清楚要哪套工具面。安装必须显式指定 profile；可选的 Bash 载荷与宿主 PowerShell 集成只在 Windows 上提供。",
    en: "A DSH tooling plugin aimed at lower token use: it adds an ops family of file and PTC tools while hiding some stock tools, and adds the ops-ptc preset plus dynamic tool loading to shrink context. That trade-off happens at the tool surface itself — the README states outright that some official tools are hidden, and the originals stay available only when the Bash swap is off — so decide which surface you want first. Installation requires an explicit profile, and the optional Bash payload and host PowerShell integration are Windows-only.",
  },
  "omdsh-dev/DSH-better-sidebar": {
    updated: '2026-11-16',
    zh: "给 DSH 加一条按会话独立的侧栏工作区：文件树、可编辑的 CodeMirror 编辑器与多种预览、Git 变更与只读提交图、任务视图以及侧边对话，都收进同一列，底部还有一块自绘工作台。它同时把 ctx.betterSidebar 服务开放给其他插件，用来注册侧栏页签和文件查看器。侧边对话仍标为 beta，提交图只读，分支选择器只过滤历史，不会 checkout 也不会 fetch。",
    en: "Adds a per-conversation sidebar workspace to DSH: file tree, an editable CodeMirror editor with several preview modes, Git changes and a read-only commit graph, a tasks view and side chat, all in one column with a self-drawn bottom workbench. It also exposes a ctx.betterSidebar service so other plugins can register sidebar tabs and file viewers. Side chat is still marked beta, and the commit graph is read-only: the branch selector filters history only and never checks out or fetches.",
  },
  "bowenliang123/dsh-context": {
    updated: '2026-11-16',
    zh: "给 DSH 会话做上下文透视与管理的插件，侧边栏提供上下文洞察页、Context 与 Fleet 标签页，并可用 `/context` 命令查看当前上下文的组成与演变。它是观测与管理工具，不改变模型本身的能力；其中的成本与缓存命中数据按会话请求归因，属于估算值，接入前应确认统计口径是否符合你的计费方式。",
    en: "A context insight and management plugin for DSH sessions, adding a sidebar insights page, Context and Fleet tabs, and a `/context` command that shows how the current context is composed and how it evolves. It is an observability and management layer rather than a change to model capability; cost and cache-hit figures are attributed per request and are estimates, so check that the accounting matches your billing before relying on them.",
  },
  "mmparko/dsh-purge": {
    updated: '2026-11-16',
    zh: "面向 DSH 的提示词注入工具，可按模型替换提示词；安装后还需在会话标题旁点击 Clean → Apply 并重启宿主才会生效。它修改宿主行为，并非装完即用的普通插件；作者已声明暂停更新、不再接受新 issue 与 PR，本版本只针对 dsh 0.2，旧版 DSH 需搭配旧版插件，使用前也要留意其署名与非商用要求。",
    en: "A prompt-injection tool for DSH that swaps prompts per model and only takes effect after you click Clean → Apply beside the session title and restart the host. It patches host behavior instead of working as a drop-in plugin; the author has paused updates and accepts no new issues or PRs, this release targets only dsh 0.2 with older builds needing an older plugin, and its attribution and non-commercial terms apply.",
  },
  "liustack/modlens": {
    updated: '2026-11-16',
    zh: "给纯文本模型补上读图能力的插件，粘贴图片后由 `modlens_read_image` 工具交给外部视觉引擎处理，内置六种视觉提供方并配有故障切换。它本身不是多模态模型，实际识图效果取决于所接的引擎与凭据；使用前需要配置对应提供方，或复用本机已有的 CLI。",
    en: "A plugin that gives text-only models sight, passing pasted images to external vision engines through a `modlens_read_image` tool, with six built-in providers and a failover chain. It is not itself a multimodal model, so results depend on the engine and credentials you connect; expect to configure a provider or reuse an existing local CLI first.",
  },
  "crafter-station/petdex": {
    updated: '2026-11-16',
    zh: "一个跨 harness 的动画桌宠画廊，由网页目录、`npx petdex install` 命令行和独立桌面应用组成，每只宠物以文件夹加精灵图的形式分发。桌宠只是界面装饰，不影响 Agent 的输出；桌面浮窗需要另外下载，宠物素材还涉及项目自述的 IP 与下架规则。",
    en: "A cross-harness gallery of animated desktop pets, made of a web catalog, an `npx petdex install` CLI and a separate desktop app, with each pet shipped as a folder plus spritesheet. The pet is cosmetic and does not change agent output; the floating desktop app is a separate download, and pet artwork falls under the project's stated IP and takedown rules.",
  },
  "whiteguo233/OpenBiliClaw": {
    updated: '2026-11-16',
    zh: "本地优先的跨平台内容发现 Agent，会从 B 站、小红书、YouTube、X、知乎等平台寻找内容，并可通过 DSH 客户端插件常驻第四栏、注册 Agent Bridge 工具。主体是一个需要浏览器扩展与本机后端的独立应用，不是单纯的 DSH 插件；数据默认留在本机 SQLite，部署涉及后端与扩展两部分。",
    en: "A local-first, cross-platform content discovery agent that looks for material across Bilibili, Xiaohongshu, YouTube, X, Zhihu and other sites, with an optional DSH client plugin that adds a persistent fourth panel and Agent Bridge tools. The main product is a standalone app needing a browser extension and a local backend, not a lone DSH plugin; data stays in local SQLite by default, and setup spans both pieces.",
  },
  "xiaobright/dsh-anchored-standard": {
    updated: '2026-11-16',
    zh: "实验性的 DSH Agent 预设，先用 Minimal 工具集做引导，会话稳定后再提升到 Standard 工具，用于观察模型轨迹的锚定效果。它不是官方预设，也与 DeepSeek 无隶属关系；项目已于 2026-09-10 冻结，不再接受 issue 与 PR，其调优所依据的 V4 Pro 已下线，继任模型的首轮表现作者并未实测。",
    en: "An experimental set of DSH agent presets that bootstrap on the Minimal tool schema, then promote to Standard tools once a session is durable, aimed at anchoring a model's trajectory. It is a community project, not an official DeepSeek preset; it was frozen on 2026-09-10 with no further issues or PRs, and the V4 Pro model it was tuned for has been retired while the successor's first-round behavior was never measured.",
  },
  "dsh-tauri/deepseek-harness-desktop": {
    updated: '2026-11-16',
    zh: "把 DSH 打包成桌面应用的运行时，内置插件管理、档案配置与数据目录迁移，还支持手机扫码连接本机 Harness。它是桌面发行版而非单个插件，可选预设需在启动引导或插件页另行安装；各平台与渠道的更新方式并不一致，例如 Fedora 走 dnf 升级、应用内更新则已关闭。",
    en: "A desktop runtime that packages DSH, bundling plugin management, profile configuration and data-directory migration, plus phone QR connection to the local Harness. It is a desktop distribution rather than a single plugin, and its optional presets are installed separately; update paths differ by platform and channel, with Fedora upgrading through dnf while in-app updates are turned off.",
  },
  "xmanrui/dsh-im": {
    updated: '2026-11-16',
    zh: "把微信、飞书、企微、钉钉、QQ、Telegram、Slack、Discord、Matrix 等 IM 渠道接入 DSH 的插件，用一个设置入口统一管理各渠道机器人。它是连接层而非聊天客户端；每个渠道可接多个机器人，但都要先有扫码结果或机器人凭据，安装时需按桌面版或 Web 选择对应 profile 并重启或刷新。",
    en: "A plugin that connects IM channels such as WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, Slack, Discord and Matrix to DSH, with one settings entry managing bots across channels. It is a connector rather than a chat client; a channel can host several bots, but each needs a QR scan or existing bot credentials, and installation requires the desktop or web profile plus a restart or refresh.",
  },
  "edison7009/EchoBird": {
    updated: '2026-11-16',
    zh: "一款整合 AI 工具安装与模型路由的桌面应用，可一键装 Claude Code、Codex CLI 等，管理账号与额度、按优先级切换模型并自动故障转移，还带语音输入与本地模型。它是独立产品而非 DSH 插件，本仓库只承担部分下载渠道与 issue 跟踪的角色；产品信息与商务事宜需要到 echobird.ai 查看。",
    en: "An all-in-one desktop app for installing AI tools and routing models: one-click Claude Code and Codex CLI setup, account and quota management, priority routing with automatic failover, voice input and local models. It is a standalone product rather than a DSH plugin, and this repository serves only as one download channel and issue tracker; product information and commercial inquiries belong at echobird.ai.",
  },
  "chuspeeism/dashi-taskboard": {
    updated: '2026-11-16',
    zh: "一个本地优先的任务看板：React 界面跑在浏览器里，同一套 HTTP API 同时供 taskctl 命令行和随包的 Skill 使用，让 agent 先看任务、改状态、验证完成后再等人确认归档。README 的嵌入与安装步骤主要写给 Codex（CDP 启动器、注入脚本、~/.agents/skills 目录），DSH 只出现在项目描述和话题标签里，没有对应的接入说明。装之前要确认 Node 版本落在 22.22.3 以上的 22.x 或 24.8 以上，数据存在本地 .data/taskboard.sqlite 文件里。",
    en: "A local-first issue board: the React UI runs in a browser, and one HTTP API serves both the taskctl CLI and the bundled Skill, which has an agent inspect an issue, move it through states, verify the work, and archive it only after the user confirms. The README's embedding and install steps are written for Codex (CDP launcher, injection script, ~/.agents/skills directory); DSH shows up in the description and topics without matching setup instructions. Check that Node is 22.22.3+ on the 22.x line or 24.8+ before installing, and note that data lives in a local .data/taskboard.sqlite file.",
  },
  "Ebony-Vinyl/EAC-Desktop": {
    updated: '2026-11-16',
    zh: "建在 DeepSeek Harness 之上的开源桌面工作台：Tauri 原生窗口负责外壳，随包附带 Node 与 dsh 运行时并启动本地 Web UI，同时聚合插件目录、皮肤、快照回滚与多环境身份管理。它是可直接下载安装的桌面客户端，不是能加进 profile 的 DSH 插件包。README 里各平台版本并不齐平（Windows v6.0.0、Linux v5.3.6、macOS v5.1.0），下载时需按自己平台核对版本和校验清单。",
    en: "An open-source desktop workbench built on DeepSeek Harness: a Tauri native shell, a bundled Node and dsh runtime launching the local Web UI, plus a plugin catalog, skins, snapshot rollback, and per-environment identity management. It is a downloadable desktop client, not a DSH plugin you add to a profile. Platform versions are not level in the README (Windows v6.0.0, Linux v5.3.6, macOS v5.1.0), so match the release and checksum list against your own platform before downloading.",
  },
  "anywhere-labs/Agents-Anywhere": {
    updated: '2026-11-16',
    zh: "跨设备的 Agent 工作台：在运行 Codex、Claude Code 或 DSH 的工作电脑上装客户端，再从桌面、手机或 Web 看会话、回审批、浏览文件、开终端，任务仍在工作设备上执行。它是一套带 Cloud 或自托管服务的客户端产品，不是单个 DSH 插件，脱离服务端也用不起来。README 提示 Windows 安装包尚未代码签名，且 2.0.3 及更早版本的自动更新指向一个占位地址，这些版本只能手动下载。",
    en: "A cross-device agent workbench: install a client on the work machine running Codex, Claude Code, or DSH, then watch sessions, answer approvals, browse files, and open a terminal from desktop, phone, or web while the tasks still execute on the work device. It is a client product backed by a Cloud or self-hosted service, not a single DSH plugin, and it does not work without that service. The README notes the Windows installer is not code-signed, and that in-app updates on 2.0.3 and earlier point at a placeholder config, so those builds must be downloaded by hand.",
  },
  "Small-tailqwq/dsh-deep-whale": {
    updated: '2026-11-16',
    zh: "给 DSH Web 界面换装的主题皮肤合集，含两套鲸鱼娘皮肤和一个用来切换、配置皮肤的管理器插件。它只改客户端外观，不提供额外的 Agent 能力；代码是 MIT，角色美术则按 CC BY-NC-SA 4.0 授权。同时启用多套皮肤必须保留管理器，否则界面会错乱；如果你的界面来自 dsh-web（即装过 @linxin666/dsh-web-all），应改在它的皮肤中心里安装，两边皮肤混在同一 profile 里同样会显示异常。",
    en: "A skin collection that re-themes the DSH web UI, with two whale-girl skins and a manager plugin for switching and configuring them. It changes client appearance only and adds no agent capability; the code is MIT while the character artwork is CC BY-NC-SA 4.0. Multiple enabled skins require the manager to stay active or the UI breaks, and if you use the skin center built into dsh-web, install there instead, since mixing both sets in one profile also renders badly.",
  },
  "shaobeichen/dsh-pocket": {
    updated: '2026-11-16',
    zh: "把桌面上的 DSH 经由一个 npm 包和一个设置页延伸到手机上：局域网扫码即可打开，公网访问靠 cloudflared 隧道，带访问密码，窄屏会自动切成抽屉式布局。它不是在手机上重写一套 DSH，手机看到的仍是电脑上那个 dsh web 进程的同一个界面，所以电脑关机或重启后需要重新输入密码。公网模式等于把界面暴露到外网，README 专门设了一节安全说明，值得开隧道前读完；命令行 --public 模式不含隧道自愈。",
    en: "Extends the desktop DSH to a phone through one npm package and one settings page: scan a LAN QR code to open it, reach it over the internet through a cloudflared tunnel, with access passwords and a narrow-screen drawer layout. It does not reimplement DSH for mobile; the phone shows the same interface of the dsh web process on your computer, so restarting that process means entering the password again. Public mode exposes the UI to the internet, and the README devotes a section to that security tradeoff worth reading before opening a tunnel; the --public CLI mode does not include the tunnel self-healing.",
  },
  "Tiger3807861189/J-Space-Cognition-Suite": {
    updated: '2026-11-16',
    zh: "一个 Skill 而不是 DSH 插件包：装一份 SKILL.md 与配套模块，按 low/medium/high/xhigh 四档组织推理、长任务、验证与恢复的流程，用标准库 Python 脚本持久化状态并回读真实证据。它把工具和 agent 留给宿主，自身不提供模型或后台服务，可执行控制器与校验需要 Python 3.10 以上。README 明确说没有适用于所有宿主的安装位置和调用语法，需按宿主配置把整个 j-space 目录放进去并保持目录结构完整。",
    en: "A Skill rather than a DSH bundle: you install a SKILL.md plus its modules, and it organizes reasoning, long tasks, verification, and recovery across four levels, low through xhigh, using standard-library Python scripts to persist state and re-read real evidence. The host supplies tools and agents; the suite brings no model or background service of its own, and the executable controllers and validation expect Python 3.10+. The README states plainly that no universal install path or invocation syntax applies, so the whole j-space directory has to go into the host's skills directory with its structure intact.",
  },
  "NanmiCoder/dsh-agent-teams": {
    updated: '2026-11-16',
    zh: "把当前 DSH 会话变成队长：用自然语言拉起一组可持续唤醒的子 agent，把目标拆成带依赖的任务，靠 14 个协调工具、持久化状态和自动调度推进，Web UI 用逐个进度、成员名册和任务 DAG 展示进展。它是 DSH 插件，宿主版本必须对得上——README 推荐 Harness 0.2.1-rc.2，最新版才恢复在 0.2.2-rc.2 上的激活。常规运行会先给出未启动的成员名单和任务图，只有点 Approve & Run 才开始调度。",
    en: "Turns the current DSH session into a captain: ask in natural language and it assembles continuable sub-agents, splits the goal into dependency-aware tasks, and coordinates them through 14 tools, persisted state, and an automatic scheduler, with a web panel showing progress, a roster, and a task DAG. It is a DSH plugin, so the host version must match: the README recommends Harness 0.2.1-rc.2, and only the latest release restores activation on 0.2.2-rc.2. A normal run first stages an unspawned roster and DAG, and scheduling starts only after you press Approve & Run.",
  },
  "liguobao/ds-harness-remote": {
    updated: '2026-11-16',
    zh: "给 DSH 加一条端到端加密的 P2P 远程通道：Harness 始终跑在工作电脑上，Web、手机或原生 DSH 侧栏都能回到同一个会话，主机不必开公网端口或持有公网 IP。它以插件形式提供 Remote 侧栏，同一套协议也通过 ACP 接 Codex、Cursor、Claude Code 等工具；iOS 目前只走 TestFlight 内测，尚未上架。安装时版本要写死（README 示例为 0.6.5），从 GitHub 或本地 link 装的需先切到 npm 才能用插件页的一键更新。",
    en: "Adds an end-to-end encrypted P2P channel to DSH: Harness keeps running on the work computer while web, phone, or the native DSH sidebar return to the same session, and the host needs neither a public port nor a public IP. It ships as a plugin providing a Remote sidebar, and the same protocol reaches Codex, Cursor, Claude Code, and similar tools through ACP; iOS is TestFlight-only for now. Pin the version when installing (the README shows 0.6.5), and note that GitHub or local-link installs must be switched to npm before the plugin page can update them.",
  },
  "zilliztech/memsearch": {
    updated: '2026-11-16',
    zh: "给多个编码 agent 共用的一层持久记忆：记忆本体是可读可改的 Markdown 文件，Milvus 只充当可重建的影子索引，召回走向量加 BM25 的混合检索并用内容哈希跳过未变内容，DSH 是它支持的宿主之一。它还会把重复出现的工作流沉淀成可安装的 Skill，并支持可选的远端重排。需要注意它的默认形态是 Markdown 加 Milvus 索引，长期记忆的定期整理属于可选后台任务，跨 agent 共享时这套索引会被一起复用。",
    en: "A shared persistent memory layer for several coding agents: the memories themselves are human-readable Markdown, Milvus serves only as a rebuildable shadow index, recall mixes vector and BM25 retrieval and skips unchanged content via hashing, and DSH is one of the supported hosts. It also distills repeated workflows into installable Skills and offers optional remote reranking. Bear in mind the default shape is Markdown plus a Milvus index, the periodic tidy-up of long-term notes is an optional background task, and that index is shared when several agents use the same memory.",
  },
  "zhuyansen/new-term-radar": {
    updated: '2026-11-16',
    zh: "每天扫一遍 X、Hugging Face、GitHub 和站点地图，把刚冒头的新模型、新产品、新仓库名字汇成日报，Google Trends 只用来事后校验，不是主要信号源。它适合围绕新词做页面、栏目或选品的人提前拿到线索，但不是关键词搜索量工具；作为 Agent Skill 它在 PyPI、MCP Registry、Cursor Directory 等多个渠道分发，DSH 只是支持的宿主之一，某个源缺失时报告也会缺项。",
    en: "A daily scan of X, Hugging Face, GitHub and sitemaps that gathers freshly trending model, product and repo names as they first appear, with Google Trends used only to check itself rather than as the main signal. It suits people building pages, newsletters or product picks around new terms, but it is not a search-volume tool; it ships as an Agent Skill through several channels with DSH just one of the supported hosts, and the report loses sections when a source is missing.",
  },
  "Jesseovo/last30days-skill-cn": {
    updated: '2026-11-16',
    zh: "让 Agent 检索微博、小红书、B站、知乎、抖音、公众号、百度和头条近 30 天的讨论，按相关性、时效与互动排序、跨平台归并，并保留原始链接生成报告，另带一个定时更新的全网热榜页。它是给 Agent 的研究 Skill，不提供全量平台数据：登录态与接口可用性决定覆盖范围，公开搜索缺可靠的互动数据和精确日期；README 列的宿主是 Claude Code、Codex、Cursor、Gemini CLI，接到 DSH 上要先确认。",
    en: "Lets an agent search the last 30 days of discussion on Weibo, Xiaohongshu, Bilibili, Zhihu, Douyin, WeChat, Baidu and Toutiao, rank by relevance, recency and engagement, merge the same topic across platforms, and keep the original links in the report, alongside a hot-list page refreshed on a schedule. It is a research Skill for agents rather than full platform data: login state and API availability bound the coverage, and public search lacks reliable engagement figures and exact dates; the hosts the README names are Claude Code, Codex, Cursor and Gemini CLI, so confirm DSH before installing.",
  },
  "sixtysevenlf/dsh-blender-plugin": {
    updated: '2026-11-16',
    zh: "把 DeepSeek Harness 与 Blender 打通：默认 GUI 优先，Agent 在你正看着的那个会话里检查场景、跑 Python、截视口图并一步步改，没有 GUI 时改为提交后台 headless 作业，收回脚本、日志和渲染帧。能力围绕 blender_session、blender_op、blender_py、blender_see、blender_run、blender_inspect 六个工具组织，装完必须重启 DSH，并以 doctor 结果作为唯一验收判据；版本号是 v3.1.0-alpha.1，Windows virtual-gui 已 GA 而 Linux 仍是 preview，曲面包里 fit 与 blend/offset 两项仍写着未实现（M3、M5）。",
    en: "Ties Blender to DSH so the agent works inside the session you are looking at: it reads the scene, runs Python, grabs viewport frames and edits one step at a time, and when no GUI exists it submits background headless jobs and gathers whatever scripts, logs and frames they produced. Its work is organized around six tools for session, catalog ops, Python, viewport capture, job submission and inspection, and installation requires a DSH restart with the doctor result as the only acceptance check. The build is v3.1.0-alpha.1, with Windows virtual-gui at GA but Linux still preview, and the surface pack still marks two items, fit and blend/offset, as unimplemented.",
  },
  "kenryu42/cc-safety-net": {
    updated: '2026-11-16',
    zh: "一个拦在工具调用之前的钩子，解析命令实际要做什么，挡掉 git reset --hard、强推、指向危险目标的 rm -rf 和 curl | bash 这类安装脚本，也挡对 SSH 密钥、.env、~/.aws 与 CLI 凭据的读取，包一层 shell 或调整参数顺序都绕不过去。它不是沙箱：不隔离进程、不改文件权限、也不监视网络出口，只能当一层命令级防护；配置写坏时会退回安全默认值，DeepSeek Harness 只是它支持的多个 CLI 之一。",
    en: "A hook that runs before the tool call, parses what a command actually does, and blocks git reset --hard, forced pushes, rm -rf on dangerous targets and curl | bash installers, as well as reads of SSH keys, .env files, ~/.aws and CLI credentials — nor does hiding it inside a wrapper or shuffling flags help. It is not a sandbox, though: it does not jail processes, change filesystem permissions or inspect outbound traffic, so expect one command-level layer of protection. A broken config falls back to safe defaults, and DeepSeek Harness is one of many supported CLIs.",
  },
  "Devin-AXIS/deepseek-design": {
    updated: '2026-11-16',
    zh: "同一仓库里各自独立维护的两个原生 DSH 插件：Design 负责设计稿、PPT、画布、属性面板、主题、模板与导出，Video 负责脚本、时间轴、预览与媒体服务，编辑器直接挂在 DSH 原生界面上，产物与绑定存在工作区的 .dsh-studio 下，停用插件不会动你的作品文件。它们不依赖 iPolloWork 套件、也不是桌面应用，但要从本仓库自己构建安装包；README 要求 Node 24.9+、npm、Bun 1.3.13 和 DSH 0.2.2-rc.3，并提醒 npm 上的旧版本并未同步更新。",
    en: "Two independently maintained native DSH plugins in one repo: Design, covering design, PPT, canvas, property editing, themes, templates and export, and Video, covering scripts, timeline, preview and a media service, both mounted directly in the DSH interface, with bindings kept under .dsh-studio in the workspace so disabling a plugin leaves your files alone. They need neither the iPolloWork suite nor a desktop app, but you build the installers from this repo; the README asks for Node 24.9+, npm, Bun 1.3.13 and DSH 0.2.2-rc.3, and notes that the older npm package is not kept in sync.",
  },
  "Unclecheng-li/AI_Animation": {
    updated: '2026-11-16',
    zh: "一批面向 AI Agent 的动效 Skill，每个 Skill 是自带 SKILL.md、参考 prompt 和 HTML 模板的独立目录，用来产出单文件 HTML 的演示、流程图、协议可视化、学习笔记、卡片剧场或视频分镜动画。它是 Skill 集合而不是单个 DSH bundle，README 举例的宿主是 WorkBuddy、Claude Code、Cursor；部分 Skill 附带大体积素材，比如 641MB 的动效离线镜像，拉取前留意仓库体积。",
    en: "A set of motion-design Skills for AI agents, each one a self-contained folder holding a SKILL.md, prompt references and HTML templates that produces single-file HTML decks, diagrams, protocol visualizations, study notes, card theatre or storyboard animations. It is a Skill collection rather than a single DSH bundle, and the hosts the README cites are WorkBuddy, Claude Code and Cursor; some skills carry large asset sets, such as a 641MB offline motion library, so check the repo size before pulling.",
  },
  "flizzywine/dsh-tavern": {
    updated: '2026-11-16',
    zh: "基于 DSH 的角色扮演「酒馆」，以独立 Profile bundle 的形式分发，能直接导入 SillyTavern 的人物卡、世界书和预设，另加剧本模式、长期记忆、对话式改卡和后台变量结算。它不是 SillyTavern 本身：酒馆插件装不了（DSH 插件可以），覆盖面靠内置的酒馆助手、MVU 与提示词模板，个别人物卡仍需自己验证；桌面版对官方 DSH 0.2.x 与 DSH NEXT 的支持是按版本说明的。",
    en: "A role-play tavern built on DSH and shipped as a standalone Profile bundle that imports SillyTavern character cards, world books and presets, adding script mode, long-term memory, conversational card editing and background variable settling on top. It is not SillyTavern itself: SillyTavern plugins cannot be installed (DSH plugins can), so coverage rests on the bundled tavern helper, MVU and prompt templates, and individual cards still need checking; the desktop build states support for official DSH 0.2.x and DSH NEXT per version.",
  },
  "dingminhua/dsh-connect-workbuddy": {
    updated: '2026-11-16',
    zh: "把本机已经登录的 WorkBuddy 账号接入 DSH 模型选择器，国内版与国际版并行注册为 workbuddy 与 workbuddy-global 两个供应商，另带账号池换号、逐模型图片输入开关、每日签到以及卡片和输入框里的只读积分读数。它不提供账号也不绕过计费，倍率由上游目录给出，每次调用扣的是自己账号的额度；README 的风险提示写得很清楚，上游已开始收紧对非官方客户端的请求限制，一旦继续收紧插件可能失效，装前请自行评估账号风险。",
    en: "Brings WorkBuddy accounts already logged in on this machine into the DSH model picker, with the domestic and global editions registered as two parallel providers, workbuddy and workbuddy-global, plus account-pool switching, per-model image input toggles, daily check-in and a read-only credit readout in cards and the input box. It supplies no accounts and does not bypass billing: multipliers come from the upstream catalog and each call spends your own credit. The README's risk note is blunt — WorkBuddy has begun restricting non-official clients, so the plugin may stop working when upstream tightens, and you should weigh the account risk yourself.",
  },
  "hyhmrright/brooks-lint": {
    updated: '2026-11-16',
    zh: "把十二本经典工程书当作规则来源做代码评审，问题归到六类腐化风险，每条结论按「症状→出处→后果→补救」给出并标注书里的依据，另外给出 0–100 的健康分和六个命令入口。它交付的是基于书籍规则的评审意见，不跑测试也不做基准测量；README 展示的安装路径是 Claude Code 插件市场与其他技能型宿主的一行安装脚本，在 DSH 上要先确认走哪条路径。",
    en: "Reviews code using twelve software-engineering classics as its rule source, sorting problems into six decay risks and reporting each finding as symptom, source, consequence and remedy with a citation from the book, plus a 0–100 health score and six command entry points. What you get is rule-based review commentary, not test execution or benchmark measurement; the install paths shown are the Claude Code marketplace and a one-line script for other skills-based hosts, so on DSH you need to confirm which route applies.",
  },
  "vshulcz/deja-vu": {
    updated: '2026-11-16',
    zh: "为 DSH 提供本地记忆与检索：把本机多个编码代理已经落盘的会话统一索引，支持跨代理交接、历史会话搜索，以及找回被代理覆盖但还没进 git 的代码。仓库本身是 deja 这个 Go 二进制的项目，根目录只是把 extensions/dsh 下的包再导出，直接装 npm 上的 dsh-deja 是更短的路径。README 里的召回率和延迟数字来自项目自带的评测，不是第三方复测，判断效果前值得自己跑一遍。",
    en: "Local memory and search for DSH: it indexes the session history that many coding agents already store on disk, which enables cross-agent handoff, session lookup and recovery of code an agent overwrote before it reached git. The repository is really the Go project behind the deja binary, and its root is only a manifest re-exporting the package under extensions/dsh, so installing the dsh-deja npm package is the shorter route. The recall and latency figures in the README come from the project's own benchmarks rather than independent retesting, so worth reproducing before relying on them.",
  },
  "shanliuling/dsh-image-gen": {
    updated: '2026-11-16',
    zh: "把生图做成 Agent 自己会用的能力，而不只是对话框里的一个按钮：它能把一句需求拆成多个 Prompt 批量出图、读取画布上的草图和圈选、按风格模板检索后出图，另外提供 Studio 工作台与多模型对比。插件本身不含模型，需要自己接入 Gemini、OpenAI 兼容接口、Seedream、DashScope、Grok、GLM 或本地 ComfyUI 中的一类。环境要求是 DSH 稳定版加 Node 22.19 以上或 24 以上，两条下载加固选项默认关闭，开启后假定了本机出口直连。",
    en: "An image-creation plugin that makes generation something the agent plans itself rather than a button in the chat box: it splits one request into several prompts to produce a whole batch, reads sketches and selections off a canvas, and looks up style templates before drawing, with a Studio workspace and side-by-side model comparison on top. No model ships with it, so you need to wire up something like Gemini, an OpenAI-compatible endpoint, Seedream, DashScope, Grok, GLM or a local ComfyUI. It wants a stable DSH with Node 22.19 or 24 and newer, and the two download-hardening options default to off because turning them on assumes a direct network egress.",
  },
  "Ebony-Vinyl/EAC-design-world": {
    updated: '2026-11-16',
    zh: "给 DSH 用的本地视频制作与设计工作室，提供正常、剪辑、Design 三种创作模式、模板选择与右侧作品画布，也能作为独立工作台单独运行。录制、配音、字幕与编码会产出真实文件，网站、幻灯片、SVG 和文档则保留源文件与版本历史。当前是 v0.6.1 开发预览版，模板数量只表示可检索内容，并不保证每个模板都能离线直接渲染；桌面录制与系统旁白还依赖具体平台工具。",
    en: "A local video-production and design studio for DSH with normal, editing and Design creation modes, template selection and a work canvas beside the chat, and it can also run as a standalone workstation. Recording, voiceover, subtitles and encoding produce real files, while sites, slides, SVGs and documents keep their source files and version history. It is currently a v0.6.1 development preview: the template count reflects searchable content, not a promise that every template renders offline, and desktop capture or system speech depend on the platform you are on.",
  },
  "AdamPlatin123/dsh-plugin-radar": {
    updated: '2026-11-16',
    zh: "一个 DSH 插件生态雷达：持续发现候选、归并运行级兼容性记录，并发布可浏览目录和机器可读数据，目录本身是自动生成的产物。它不是插件，而是索引与数据源，适合用来找插件，也适合把同样的生态数据接进自己的市场或清单。兼容性标注来自多轮历史记录的合并，公开清单尚未逐条给出 commit、被测版本与日志，因此「可用」不等于已在当前 DSH 版本上验证，测试引擎也未开源。",
    en: "An ecosystem radar for DSH plugins that keeps discovering candidates, merges runtime compatibility records and publishes both a browsable catalog and machine-readable data, with the catalog itself produced automatically. It is not a plugin but an index and data source, useful for finding plugins or for pulling the same data into your own marketplace or list. Compatibility labels are merged from historical records, the public flat list still lacks per-entry commits, tested versions and logs, and the test engine is not open source, so \"available\" is not the same as verified on your DSH version.",
  },
  "Miaotofu01/Study-Mate": {
    updated: '2026-11-16',
    zh: "面向数学与计算机科目的学习工作流，由 SKILL 与 DSH 插件组成，在学习模式里把资料收集、配图、课程设计、讲解与练习评估分工组织起来，课件和记忆写进本地学习工作区（默认 ~/StudyMate）。它也能打包成 Codex、ChatGPT Work 与 Antigravity 侧可导入的插件，但那两侧只保证 v1.0.0，DSH 一侧则需要 0.1.7-alpha.1 以上。作者在 README 里直言项目早期是 vibe 出来的，文档和模块结构有问题，正在逐文件人工重写，所以功能结构仍可能变动。",
    en: "A learning workflow for maths and computer-science subjects, delivered as Skills plus a DSH plugin that organises material gathering, image sourcing, course design, explanation and practice review, writing lessons and memory into a local workspace (default ~/StudyMate). It can also be packaged for import into Codex, ChatGPT Work and Antigravity, though those sides are only promised at v1.0.0 while the DSH side needs 0.1.7-alpha.1 or newer. The author says plainly in the README that the project started as vibe-coded output with bloated docs and tangled modules and is being rewritten by hand file by file, so its structure may still move.",
  },
  "GanyuanRan/Aegis": {
    updated: '2026-11-16',
    zh: "一套让编码代理先对齐项目真实基线、再用新鲜证据证明完成的方法包，覆盖契约检查、废弃代码的回收触发，以及按需加载的 UI/UX 规则，并尽量让琐碎任务走快路径。它不是运行时或独立工具，而是装进 Codex、Claude Code、OpenCode、Kimi 等支持 Skill 的宿主的方法与技能集合。README 中契约通过率从 61.67% 到 93.33% 的数字取自 Aegis 2.7.6 的固定基准，作者自己注明这是有边界的参考证据，不能代表当前版本或普适质量。",
    en: "A method pack that pushes a coding agent to align with a project's real baseline before editing and to prove completion with fresh evidence, covering contract checks, retirement triggers for dead code and on-demand UI/UX rules, while keeping trivial requests on a fast path. It is not a runtime or a standalone tool but a set of methods and skills installed into skill-aware hosts such as Codex, Claude Code, OpenCode and Kimi. The contract-pass rate rising from 61.67% to 93.33% in the README comes from a frozen benchmark of Aegis 2.7.6, which the author flags as bounded advisory evidence that does not describe the current release or universal quality.",
  },
  "c1overzz/dsh-bili-scroll": {
    updated: '2026-11-16',
    zh: "一个替你逛 B 站的 DSH 插件：按关键词搜近几天的视频，逐条读字幕原文再判断，把挑中的写成 Markdown 日报，开启自动评论后每轮公开留一条 @ 你的评论。它不是通用推荐或订阅浏览器，判断依据是字幕和部分演示类视频的抽帧画面，实在读不到内容就跳过；自动评论会真的发到平台上。使用前需要 dsh 0.1.7-rc.1 以上并重启一次，装本地转写后磁盘占用会从约 84 MB 涨到约 1 GB。",
    en: "A DSH plugin that browses Bilibili on your behalf: it searches recent videos by keyword, judges each one from its subtitle text, writes the picks into a Markdown report and, with auto-commenting on, leaves one public comment that @-mentions you per run. It is not a general recommender or subscription browser, its judgment rests on subtitles plus frames pulled from demo videos, and anything unreadable is skipped, while auto-commenting does post publicly on the platform. It needs dsh 0.1.7-rc.1 or newer with a restart, and enabling local transcription takes disk use from roughly 84 MB to about 1 GB.",
  },
  "0xsline/awesome-deepseek-harness": {
    updated: '2026-11-16',
    zh: "一份整理过的 DSH 生态清单，按核心与整合包、代理与编排、上下文与检索、记忆与知识、界面主题、IDE 与客户端等分类收录插件、工具和基础设施，素材来自 dsh-external/hub 目录和公开的 dsh-plugin 话题。它是清单而不是可安装的插件，安装与权限细节仍要回到每个条目的原仓库去看。README 自己也提示部分 dsh-external 仓库链接可能需要组织权限才能打开，收录与否不等于经过验证。",
    en: "A curated list of the DSH ecosystem that groups plugins, tools and infrastructure into sections such as core bundles, agents and orchestration, context and search, memory and knowledge, UI themes, and IDE clients, sourced from the dsh-external/hub catalog and the public dsh-plugin topic. It is a list rather than an installable plugin, so install steps and permissions still have to be read in each entry's own repository, and inclusion is not a validation. The README itself notes that some dsh-external links may require organization access to open.",
  },
  "woniuniuniu/dsh-media-desk": {
    updated: '2026-11-16',
    zh: "装在 DSH 侧栏里的自媒体工作台：灵感墙上记一句话，点开就同时生成口播脚本、标题、视频封面、配图和黑白线稿分镜，之后还能拖到日历排期、回看数据，并把复盘结论写成写作规则或导出成 Skill。它面向的是发布与运营流程，不是通用写作助手，封面配图需要可用的生图模型，数据部分靠手动录入、粘贴 CSV 或导入自己的账号。README 说明这仍是实验项目，要求 DSH 0.2.1-rc.5 以上的 0.2.x，并需要在实验性插件里开启自定义索引。",
    en: "A self-media workbench that lives in the DSH sidebar: jot one-line ideas on an inspiration wall, open one and it generates a spoken script, title, video cover, illustrations and a six-frame black-and-white storyboard at once, after which drafts can be dragged onto a calendar and reviewed against recorded performance, with findings turned into writing rules or exported as a Skill. It serves a publishing workflow rather than general writing, image models are required for covers and illustrations, and performance data arrives by manual entry, pasted CSV or importing your own account. The README calls it an experimental project that needs DSH 0.2.x at 0.2.1-rc.5 or newer with the experimental custom plugin index enabled.",
  },
  "ADWMC/helm-d": {
    updated: '2026-11-16',
    zh: "把安全分析做成一套 DSH 插件：数十个工具覆盖 Android、Web、原生、协议、恶意样本与 AI 安全，工具输出自动落到 evidence/，结论需引用编号证据和可复现命令。它通过 cordis 钩子加装能力，不改宿主二进制、不动审批与沙箱，也不是独立的引擎补丁。安装应使用带版本号的发布地址，滚动的最新链接会让 lockfile 校验失配；使用范围限于自有资产或已获授权的评估。",
    en: "A DSH plugin for security work: dozens of tools spanning Android, web, native, protocol, malware and AI security, with tool output written to evidence/ and conclusions required to cite numbered evidence and reproducible commands. It attaches through cordis hooks without modifying the host binary or rewriting approval and sandbox policy, so it is not an engine patch. Install from a versioned release URL, because the rolling latest link breaks lockfile integrity on the next release, and keep usage to owned or authorized targets.",
  },
  "helloHub1212/dsh-windows-mcp": {
    updated: '2026-11-16',
    zh: "把 Windows 桌面自动化接进 DSH：插件本身只是挂载宿主自带的 MCP 客户端桥，再拉起 CursorTouch/Windows-MCP 子进程，让 agent 能截屏、读取无障碍树、模拟输入、读写剪贴板与注册表。它不重新实现 MCP 协议客户端，也不自带服务，能力全部来自官方那座桥。桌面控制默认关闭且按会话授权，换会话或重启都要重新点亮。",
    en: "Connects Windows desktop automation to DSH: the plugin is only a carrier that mounts DSH's own MCP client bridge and launches the CursorTouch/Windows-MCP subprocess, exposing screenshots, accessibility snapshots, input, clipboard and registry tools. It does not reimplement an MCP client or ship a service of its own; the capabilities come from the official bridge. Desktop control starts off and is granted per session, so new sessions and restarts begin closed.",
  },
  "ysr666/dsh-vision-router": {
    updated: '2026-11-16',
    zh: "给只能处理文本的 DSH agent 补上视觉：打开输入框旁的识图开关后，图片交给内置的免费视觉链路或自配后端，并配有像素级工具做元素定位与差异比对。日常模型仍负责推理，看图是附加工具完成的事，DSH 本身并未因此变成原生多模态模型。新安装默认走云端匿名兜底，图片会发送给外部供应商，免费不等于离线，受限材料应改用严格本地配置。",
    en: "Adds vision to text-only DSH agents: an image toggle next to the input sends pictures to a bundled free vision chain or a configured backend, with pixel-level tools for locating elements and comparing differences. The chat model still does the reasoning; vision is supplied by extra tools rather than by making DSH natively multimodal. Fresh installs route through a free cloud fallback, so images leave the machine unless strict local-only mode is configured.",
  },
  "DDDMUC/dsh-free-search": {
    updated: '2026-11-16',
    zh: "给 DSH 换成多引擎搜索后端：作为 provider 注册进 ctx.web，内置 web_search 直接调用，可在设置页切换引擎、填 key、调整回退顺序，另附一个可独立运行的 stdio MCP server。它针对的是默认搜索依赖 DeepSeek 官方 key、用第三方模型时仍走官方渠道扣费的问题，本身不生产搜索结果，也不绕过目标站点的访问限制。部分免费引擎靠抓取搜索页实现，遇到验证码会让整个引擎家族冷却约十分钟，选型时要接受这种稳定性代价。",
    en: "Replaces DSH's search backend with a multi-engine provider registered into ctx.web, so the built-in web_search calls switchable free or keyed engines and a settings page can set keys, ordering and fallbacks, plus a standalone stdio MCP server. It targets the default reliance on a DeepSeek official key, which can keep billing the official channel even under a third-party model; it does not produce results itself or bypass a site's access limits. Some free engines scrape result pages, and a CAPTCHA puts that whole engine family on a ten-minute cooldown.",
  },
  "platonai/Browser4": {
    updated: '2026-11-16',
    zh: "一个面向 agent 的浏览器引擎与命令行工具，README 描述了导航、点击、快照、批处理任务，以及用 X-SQL 加 CSS 选择器做不消耗模型 token 的确定性页面抽取。DSH 只是它列出的接入方式之一，仓库主体是独立引擎而非 DSH 插件，需要另外安装 browser4-cli。项目文档同时铺开浏览器自动化、MCP、爬虫和编程内核几套概念，上手前先分清自己只需要操控页面还是要整套平台。",
    en: "An agent-oriented browser engine and CLI whose README covers navigation, clicking, snapshots and batched jobs, plus deterministic extraction via X-SQL and CSS selectors that the project says avoids model tokens. DSH is one of several listed integrations; the repository is a standalone engine rather than a DSH plugin and requires installing browser4-cli separately. Its docs range across browser automation, MCP, crawling and a coding kernel, so decide whether you need page control or the whole platform before adopting it.",
  },
  "yexi-by/dsh-unrestricted": {
    updated: '2026-11-16',
    zh: "在系统提示词组装阶段插入破限规则，按 DSH 的 standard、ptc、cordis、minimal 和子代理模式分别适配，并提供一个即时总开关。它改的是提示词文本，不改界面布局、工具调用协议、计划模式和沙箱审批，因此不等于放开执行权限。实际效果取决于所用模型，这类规则也应在授权范围内使用。",
    en: "Injects refusal-relaxing rules while the system prompt is assembled, adapted to DSH's standard, PTC, cordis, minimal and subagent modes, with a single live toggle. It changes prompt text only, not the UI layout, tool protocol, plan mode or sandbox approvals, so it is not a permission grant. Results depend on the model in use, and such rules belong within an authorized scope.",
  },
  "paean-ai/deeptide": {
    updated: '2026-11-16',
    zh: "DeepTide 命令行编码 agent 的安装入口：仓库是三个发行形态共用的门面，其中 deeptide 这个 npm 包只做转发，指向 @paean-ai/zero-cli，装好后提供 deeptide 与 tide 两个命令。它本身是独立的终端工具而非 DSH 插件，通过自己的命令运行。用 npm 或 pnpm 安装可以，但运行时仍需要 bun。",
    en: "The install entry for DeepTide's terminal coding agent: this repo is a shared front door for three distributions, and the deeptide npm package only forwards to @paean-ai/zero-cli while providing the deeptide and tide commands. It is a standalone terminal tool rather than a DSH plugin and runs under its own command. npm or pnpm installs work, but bun is still required at runtime.",
  },
  "kelai141/dsh-mobile-apk": {
    updated: '2026-11-16',
    zh: "一个 Android 壳应用（DeepCode），界面跑在 WebView 里，内部打包了 Termux 运行时快照，装一个 APK 就能在手机上跑 dsh 并执行真实 bash。它不是 DSH 插件而是一整个应用外壳，独立浏览器、需 Shizuku 的虚拟屏、用无障碍操作真实屏幕等能力仍标为实验性。安装包约 150–160 MB，ABI 必须与设备匹配，首次启动解压环境可能耗时十余分钟，期间不能强杀。",
    en: "An Android shell app (DeepCode) whose UI runs in a WebView with a Termux runtime snapshot bundled inside, so one APK can run dsh and real bash commands on a phone. It is a whole app shell rather than a DSH plugin, and abilities such as the isolated browser, the Shizuku-dependent virtual display and accessibility control of the real screen are still marked experimental. The download is roughly 150-160 MB, the ABI must match the device, and first-launch unpacking can take over ten minutes without interruption.",
  },
  "zhoushoujianwork/easyeda-agent": {
    updated: '2026-11-16',
    zh: "嘉立创 EDA 专业版的自动化层：通过官方 eda.* API 读取工程数据，做器件库创建、原理图整理、PCB 布局布线与 DRC 检查，在 DSH 里以 MCP 桥加 agent skill 的方式接入。它是在 EasyEDA Pro 之上工作的插件层，不自带 EDA 编辑器，也不替代人工设计评审；Codex、Claude Code 等客户端同样是目标宿主。配套的 EdaDesk Desktop 还是 0.1.0 内测版且源码未公开，建议先在可丢弃的测试工程上试用。",
    en: "An automation layer for EasyEDA Pro that reads project data through the official eda.* API to create device libraries, tidy schematics, lay out and route PCBs, and run DRC checks, plugged into DSH as an MCP bridge plus an agent skill. It is a plugin layer on top of EasyEDA Pro, not an EDA editor of its own, and does not replace human design review; clients such as Codex and Claude Code are also target hosts. The companion EdaDesk Desktop is still a 0.1.0 beta with closed source, so try it on a disposable test project first.",
  },
  "omdsh-dev/dsh-browser": {
    updated: '2026-11-16',
    zh: "把 DSH 接入你日常在用的 Chrome/Firefox 标签页：页面转成结构化文本和带编号的元素清单，模型据此读取、点击、输入和导航，同时沿用现有登录态与 Cookie。它不是独立的无头浏览器，也不是 npm 包——README 明确说本仓库没有发布 npm 包，npm 上未加 scope 的同名包属于另一个项目。工作区把 DSH 固定在 0.2.2-rc.2，安装后要重载扩展；如果 dsh 已在运行，还得重启。",
    en: "Connects DSH to the Chrome or Firefox tabs you already have open: pages become structured text plus a numbered element list, and the model reads, clicks, types and navigates while keeping the existing session and cookies. It is not a standalone headless browser, and it is not an npm package — the README says this repo publishes none, and the unscoped `dsh-browser` on npm belongs to a different project. The workspace pins DSH 0.2.2-rc.2, and after installing you reload the extension; if dsh is already running, restart it.",
  },
  "Ebony-Vinyl/EAC-Pack": {
    updated: '2026-11-16',
    zh: "为 DSH Desktop 提供 EAC 与 AIO 插件套件的目录、批量安装、更新和移除，以及皮肤预览与 Prompt；条目本身是组合包入口，61 个基线子插件资源放在单独的 assets 包里。它不是装上就全部可用的套装：套餐、兼容性、EAC-only 和皮肤互斥守卫仍然生效，子插件的传递依赖也可能需要联网。README 的交接状态（2026-10-05）说明这次只推了源码、资源包尚未公开发布，在 assets 能被你的 registry 解析之前，它还不能当正式的 Git 安装入口。",
    en: "Gives DSH Desktop one catalog for the EAC and AIO plugin suites — batch install, update and removal, plus skin previews and prompts — where the package is an entry point and the 61 baseline sub-plugins live in a separate assets package. It is not an install-and-everything-runs bundle: plan, compatibility, EAC-only and skin-exclusivity guards still apply, and sub-plugins' own transitive dependencies may need network access. The README's handoff note (2026-10-05) says only source was pushed and the assets package is not yet public, so it cannot serve as a formal Git install entry until that version resolves from your registry.",
  },
  "beiyege-01/dsh-voice-ai-girlfriend": {
    updated: '2026-11-16',
    zh: "在 DSH 的 Web GUI 之外再搭一层语音与数字人：麦克风采集经本地 voice_bridge 做中文 ASR、克隆音色 TTS 和 DUIX 口播视频，回复还能推到 QQ，并可在插话打断与排队两种模式间切换。它不是一个装上就能用的单插件，而是要同时跑起 Docker 里的 DUIX 容器、WSL2 里的 OmniVoice、NapCatQQ 和桥接服务的整套本地栈。README 的入门章节就要求先装 Git、Python 3.10+ 并更新 NVIDIA 驱动，动手前最好确认机器能长期维持这些服务。",
    en: "Adds a voice and digital-human layer around the DSH web GUI: microphone input reaches a local voice_bridge for Chinese ASR, cloned-voice TTS and DUIX talking-head video, replies can also be pushed to QQ, and you switch between barge-in and queued playback. It is not a drop-in single plugin — it is a local stack that also needs the DUIX container in Docker, OmniVoice under WSL2, NapCatQQ and the bridge service all running. The README's setup section already asks for Git, Python 3.10+ and an updated NVIDIA driver, so check the machine can keep those services alive before starting.",
  },
  "tong-io/tongflow": {
    updated: '2026-11-16',
    zh: "TongFlow 是一个以画布为中心的 GenAI 工作流平台，把文本、图像、音频、视频、3D、文档和链接放在同一张画布上，agent 与人用同一套节点搭建可复用、可追溯的工作流，花钱的运行要等人工批准。它是独立产品而非 DSH 插件包：README 讲的是平台能力、赞助商以及 AGPL-3.0 与商业授权两种许可，没有给出 DSH 的安装方式，本条目里的 DSH 关联只体现在 topics 中。接入前建议先确认它与你所用 DSH 的对接途径，AGPL-3.0 的 copyleft 要求也要按自身分发场景评估。",
    en: "TongFlow is a canvas-centered GenAI workflow platform that brings written material, imagery, sound, footage, 3D assets, documents and links onto one surface, where agents and people build the same reusable, traceable workflows and money-spending runs wait for human approval. It is a standalone product rather than a DSH bundle: the README covers platform capabilities, sponsors, and AGPL-3.0 with a commercial option, and gives no DSH installation path — the DSH link here is only in the topics. Confirm how it would connect to your setup, and weigh AGPL-3.0 copyleft against how you plan to distribute anything built on it.",
  },
  "Tiger3807861189/GLM-5.3-Flash-J-Space-Capability-Realization-Report": {
    updated: '2026-11-16',
    zh: "一套与模型无关的推理期控制方法，针对深度推理、长程任务、工具调用、验证与恢复，打包成 Skill：一个入口加九个按需加载的模块、四份参考和一个可选的 Python 状态控制器，不改动模型权重。它是 Skill 而不是 DSH 插件包，安装方式是把整个 j-space/ 目录拷进宿主的用户级 Skills 目录。目录必须保持完整（SKILL.md 依赖 modules/、references/、scripts/ 的相对路径），装完要用 Python 3 跑一次 verify_suite.py；仓库名把它定位成能力验证报告，把它当作可评估的方法说明更稳妥。",
    en: "A model-agnostic Skill for steering inference: harder reasoning, long-horizon tasks, tool use, checking its own results and recovering from failure, delivered as one entry with nine selectively loaded modules, four references and an optional Python controller for durable state, with model weights untouched. It is a Skill rather than a DSH bundle, and installing means copying the whole j-space/ directory into your host's user-level Skills directory. That directory has to stay intact because SKILL.md routes to modules/, references/ and scripts/ by relative path, and you should run verify_suite.py with Python 3 afterwards; the repo name frames it as a capability report, so treat it as a documented method to evaluate rather than a proven upgrade.",
  },
  "omdsh-dev/dsh-mnemon": {
    updated: '2026-11-16',
    zh: "给 DSH 增加分层、可见、可组合的记忆与上下文：偏好和工作事实留在上下文里，项目文档和长期证据只在需要时检索，每条回复下方的记忆条会列出本轮读过和写入了哪些内容。它不是把所有东西塞进一个记忆库的做法——保存时由 task Agent 去重提炼再写入指定记忆空间，Skills 页面还能先对新的 SKILL.md 做回测再采用。数据默认存在本地，但也可以接八家第三方 Provider，选后者意味着记忆内容会离开本机，这一点最好装之前就定下来。",
    en: "Adds layered, visible, composable memory and context to DSH: preferences and the facts of the current job stay in context, project documents and long-lived evidence get searched only when a question calls for them, and a memory bar under each reply lists what that turn read and wrote. It is not a single store that floods every turn — saving goes through a task Agent that removes duplicates and distils before writing to a chosen memory space, and Skills can backtest a new SKILL.md before you adopt it. Data is local by default but can also go to one of eight third-party providers, so decide up front whether you are comfortable with memory leaving the machine.",
  },
  "superdesigndev/superdesign-skill": {
    updated: '2026-11-16',
    zh: "一个给编码 agent 补设计判断的 Skill：先读你的代码取上下文、收集真实风格参考，再在 Superdesign 的无限画布上定设计方向、搭设计系统，产出可分支迭代的 UI、幻灯片和图形。它是 Skill 而非 DSH 专属插件包，README 的安装方式面向 Claude Code、Cursor、Codex 等 70 多个宿主；也不是那个已归档的 VS Code 扩展，作者把那个项目列为更早的独立产品。设计能力依附于 superdesign.dev 这项服务，如果需要离线或严格本地的工作方式，得先确认是否可行。",
    en: "A Skill that gives coding agents design judgment: it takes context from your codebase and pulls in genuine style references, then sets a direction and builds design systems, branchable UI drafts, slide decks and graphics on Superdesign's infinite canvas. It is a Skill rather than a DSH-only plugin bundle — the README installs it across Claude Code, Cursor, Codex and 70+ hosts — and it is not the archived VS Code extension, which the README lists as an older, separate project. The design capability rides on the superdesign.dev service, so check how it behaves if you need offline or strictly local work.",
  },
  "omdsh-dev/dsh-genui": {
    updated: '2026-11-16',
    zh: "让 DSH 的回复里直接出现可交互组件：用 dsh-ui 围栏写布局、图表、函数绘图、表单、测验、mermaid 和 3D 场景，组件上的操作还能作为事件回传给模型。它不是另开的窗口或独立应用，而是渲染在对话气泡内部；仓库把教模型使用围栏的宿主插件、浏览器端渲染器和 genui 这个 Skill 分成三部分发布。三部分要分别装上并激活，只装宿主插件时不该期待看到组件。",
    en: "Lets DSH replies carry interactive components inline: a dsh-ui fence for layouts, charts, function plots, forms, quizzes, mermaid and 3D scenes, with actions on those components fed back to the model as events. It is not a separate window or app but rendering inside the reply, and the repo splits the work into three parts — the host plugin that teaches the fence, the browser-side renderer, and the genui Skill. All three have to be installed and activated before components appear, so expect nothing from the host plugin alone.",
  },
  "liustack/modsearch": {
    updated: '2026-11-16',
    zh: "给没有原生联网能力的模型补上网页搜索、X 搜索和单页抓取，默认走 Firecrawl 的 keyless 通道，每月 1000 次免费额度，通道失败或额度用尽时自动切到 Keenable、You.com、Tavily、Exa 等下一个。它不是整站爬虫，抓取范围是单个页面；免费额度也不是无限，用完要靠其他免费通道或自备 key 接续。安装时在插件对话框里填 npm 包名 @liustack/modsearch 而不是 GitHub 地址，X 搜索还需要本机装有 Grok Build。",
    en: "Adds web search, X search and single-page fetch to models without native web access, defaulting to Firecrawl's keyless tier at 1,000 free credits a month and failing over to Keenable, You.com, Tavily, Exa and others when a channel breaks or a quota runs out. It is not a whole-site crawler — fetching is one page at a time — and the free tier is quota-bound, so once the monthly credits are gone you rely on the other free channels or your own keys. Install it by npm package name `@liustack/modsearch` in the Add plugin dialog rather than the GitHub URL, and X search needs Grok Build present locally.",
  },
  "Electricitysheep/dsh-handbook": {
    updated: '2026-11-16',
    zh: "一份 15 章的中文 DeepSeek Harness 手册，覆盖安装、快速上手、插件开发、性能调优与真实案例，并附一章生态观察，可在线阅读或下载 PDF。它是教程与文档，不是可安装的插件或 bundle，装进 profile 也不会改变 DSH 的行为。正文实测基线停在 0.1.0-rc.6，而宿主已到 0.2.2-alpha.3，期间出现 engines.dsh 强制校验、ctx.menus 改名等破坏性变更，照做前需对照官方文档。",
    en: "A 15-chapter Chinese handbook for DeepSeek Harness covering installation, first steps, plugin development, tuning, and worked examples, plus an ecosystem survey chapter, readable online or as a PDF. It is documentation and teaching material rather than an installable plugin or bundle, so adding it to a profile changes nothing in DSH itself. The measured baseline stops at 0.1.0-rc.6 while the host is at 0.2.2-alpha.3, and the README lists breaking changes since then, so check commands against current docs before following along.",
  },
  "freestylefly/wesight": {
    updated: '2026-11-16',
    zh: "一个本地编码 Agent 的桌面控制台，能识别并复用 Claude Code、Codex、OpenCode、DeepSeek-TUI 等 CLI，把对话、工具面板、文件改动、IM 渠道和运行指标放进同一个窗口。它是独立的桌面客户端，不是 DSH 插件或 bundle，安装走自己的 macOS/Windows 安装包而不是 dsh 插件命令。README 只明确承诺已签名公证的 macOS 构建和 Windows x64 安装包，其他平台未作说明。",
    en: "A desktop console for local coding agents that detects and reuses CLIs such as Claude Code, Codex, OpenCode, and DeepSeek-TUI, gathering chat, tool panels, file diffs, IM channels, and runtime metrics into one window. It is a standalone desktop app, not a DSH plugin or bundle, installed from its own macOS/Windows builds instead of the dsh plugin command. The README only commits to signed and notarized macOS builds and a Windows x64 installer, so treat other platforms as unstated.",
  },
  "Alice-Marx/dsh-model-router": {
    updated: '2026-11-16',
    zh: "面向 DSH 的模型路由与持久化 Bot 工作区：把任务拆成可审查的执行计划，为不同环节挑选已配置的模型或原生 CLI，并集中记录预算与结果。它有两种安装形态，完整 Bot 工作区与只增加「模型路由」入口的精简版，同一个 profile 只能选其一，切换时要先移除原包。它本身不提供模型，作为社区插件独立管理 AI 连接，各供应商与 CLI 沿用各自的账户和权限，远程电脑能力对应单独的 Windows Agent。",
    en: "Model routing plus a persistent Bot workspace for DSH: a task becomes a reviewable execution plan, each step picks a configured model or native CLI, and budgets and results stay traceable in one place. It comes in two forms, a full Bot workspace and a router-only package that just adds a model-routing entry, and a profile holds only one of them, so switching means removing the first. It supplies no models of its own: as a community plugin it manages AI connections separately, each provider and CLI keeping its own account and permissions, and the remote-computer feature depends on a separate Windows agent.",
  },
  "LiPu-jpg/Openwrite": {
    updated: '2026-11-16',
    zh: "把长篇小说创作搬进 DSH 的原生工作台：创作、资料、任务三个页签分别负责正文与版本锁、角色世界观与分卷大纲、模型档案与成书导出，另配本地 FastEmbed 向量检索。作品目录、设定文件和 API 凭据都留在本机，首次启动会把固定版本的 uv、Python 3.12 与依赖装进 dsh 专属目录。它不是装完就能写的编辑器：需要自备模型 API Key，README 要求按精确兼容的 dsh 版本安装，并说明安装过程不会升级宿主。",
    en: "A novel-writing studio built as native DSH tabs: drafting with version locks, a canon area for characters, worldbuilding, and volume outlines, and a task area for model profiles, comparisons, and EPUB export, backed by local FastEmbed vector search. Manuscripts, setting files, and API keys stay in your own directories, and first launch downloads pinned uv, Python 3.12, and dependencies into a dsh-specific folder. It is not a write-immediately editor: you supply the model API key, and the README pins exact compatible dsh host versions while stating that installation will not upgrade the host.",
  },
  "Anionex/dsh-vision-toolkit": {
    updated: '2026-11-16',
    zh: "把上游 agent-vision-toolkit 接到 DSH 的原生视觉套件：在 Web 里粘贴图片直接提问，并提供长图 OCR、元素定位、裁剪、截图转可编辑页面、像素对比，以及一个指导 agent 何时用哪个工具的 Skill。它不含视觉模型本身，装完还要在「设置 → 视觉工具」里配置一个可用模型，实际效果取决于你接的供应商与额度。README 的教程与赞助位都指向第三方 API 聚合服务，接入这套工具前值得先确认这层外部依赖。",
    en: "A DSH-native wrapper around the upstream agent-vision-toolkit: paste an image in the Web UI to ask about it, with long-image OCR, grounding, cropping, screenshot-to-editable-page restoration, pixel diff, and a Skill that tells the agent which tool to reach for. It ships no vision model, so after installing you still configure one under Settings → vision tools, and results depend on whichever provider and quota you connect. The README's tutorials and sponsor slots point at third-party API aggregators, so check that external dependency before adopting.",
  },
  "ningbainb/deepseek-harness-desktop": {
    updated: '2026-11-16',
    zh: "社区维护的 DSH 桌面客户端：把官方 Runtime 与 Web UI 装进 Windows、macOS、Linux 应用，并补齐插件、Skills、任务自动化、Git 和远程开发入口，安装包已自带 Node.js 与 DSH。它不是 DeepSeek 官方客户端，也不占用官方 Desktop 的应用身份、数据目录和更新源；仓库描述写的是「皮肤集合」，与正文实际讲的桌面客户端并不一致，应以 README 为准。5.1.0 的三端构建均未签名，macOS 未公证且仅支持 arm64 与 13+，macOS 和 Linux 仍为 Preview，README 也明确说确认弹窗不等于执行沙箱。",
    en: "A community-maintained DSH desktop client that puts the official runtime and Web UI into Windows, macOS, and Linux apps and adds plugins, Skills, task automation, Git, and remote development, with Node.js and DSH bundled in the installer. It is not DeepSeek's official client and does not take over the official Desktop app identity, data directory, or update source; the repository description talks about a skin collection while the README describes a desktop client, so trust the README. The 5.1.0 builds are unsigned on all three platforms, macOS is unnotarized and arm64/macOS 13+ only, macOS and Linux remain Preview, and the README states outright that confirmations are not an execution sandbox.",
  },
  "jingyunstudio/jingyun-dsh": {
    updated: '2026-11-16',
    zh: "把井云的商业化能力接到 DSH 上：会员登录、订阅与按量计费、算力额度、智能体/技能/插件库、应用市场以及云端资产同步，外面再套一层 Tauri 桌面壳。它可以只作为 npm 包接入已有 DSH 实例，用于 UI 品牌与会员、支付入口，也可以整仓拉取后用脚本打出 Windows 安装包。它不是中立的通用插件：登录、支付和资产都依赖井云平台账号，接入即意味着接受这层平台与计费关系。",
    en: "A commercial layer on top of DSH from Jingyun Studio: membership login, subscription and metered billing, compute quotas, agent/skill/plugin libraries, a marketplace, and cloud asset sync, wrapped in a Tauri desktop shell. It can go into an existing DSH instance as an npm package that adds branding plus member and payment entry points, or the whole repo can be built into a Windows installer through its packaging scripts. It is not a neutral general-purpose plugin: login, payment, and assets depend on a Jingyun platform account, so adopting it means accepting that platform and billing relationship.",
  },
  "mindscale-noah/MindMemOS": {
    updated: '2026-11-16',
    zh: "一套可自托管的 Agent 记忆层：用配置文件启动本地服务后，通过 HTTP API 或 Python SDK 写入与检索用户偏好、项目事实和工具经验，并能在 OpenClaw、Claude Code 等不同 Agent 之间迁移同一份长期记忆。它不是 DSH 专属插件，2026-08-18 才发布 DSH 插件让 dsh 会话自动读写记忆，核心仍是一个需要你部署和维护的独立服务。多模态记忆只覆盖图片，README 指定 S3/MinIO 为唯一图片后端，还要另外接入嵌入模型和视觉模型。",
    en: "A self-hosted memory layer for agents: after starting the local service from config files, you add and search user preferences, project facts, and tool experience through an HTTP API or Python SDK, and the same long-term memory can move between OpenClaw, Claude Code, and other agents. It is not a DSH-only plugin — a DSH plugin arrived on 2026-08-18 so dsh sessions can read and write memories — and the core remains a separate service you deploy and maintain. Multimodal memory covers images only and the README names S3/MinIO as the sole image backend, with separate embedding and vision models still required.",
  },
  "toby-bridges/api-relay-audit": {
    updated: '2026-11-16',
    zh: "给 AI API 中转与 LLM 代理做本地安全审计：检查隐藏提示注入、指令覆盖、上下文截断、包命令文本被替换、错误回显和 SSE 流异常，并输出带逐步证据与等级摘要的报告。它以 DSH bundle 形式提供，但实际执行的是独立 Python 脚本加 curl，API Key 只发给你指定的中转地址。它不负责判定中转安全，README 单列了不宣称的能力与查询边界，未得出结论的探测也会保留在报告里。",
    en: "A local security audit for AI API relays and LLM proxies: it looks for hidden prompt injection, instruction override, context truncation, altered package-command text, error-response leakage, and SSE stream anomalies, then writes a report with per-step evidence and severity summaries. It ships as a DSH bundle, but the work is done by a standalone Python-plus-curl script that sends your API key only to the relay URL you name. It does not certify a relay as safe; the README keeps a separate section on what the tool does not claim and on query-family boundaries, and inconclusive probes stay visible in the report.",
  },
  "op7418/dsh-guizang-design": {
    updated: '2026-11-16',
    zh: "把一套设计系统包成 DSH 插件：网页 PPT、图文卡片、网页排版、中文去 AI 味四个 skill 共用同一批主题与字体 token，另加一个从本机会话里学写作习惯的语气档案。它不是独立的排版或绘图软件，网页 PPT 交付的是单个 HTML 文件而不是 .pptx，卡片和网页的成品也由各自 skill 导出。装之前值得知道：语气档案要读取本机 dsh 的会话记录（只取你亲手发的消息，跳过 skill 注入和系统消息），并且每条特征都要求在样本里找到至少两处证据、建完还要你过目。",
    en: "A DSH plugin that packages one design system as four content skills — HTML slide decks, social-image cards, single-page web layouts and a Chinese de-AI-tone editor — plus a voice profile learned from local sessions. It is not a standalone layout or design app: the deck arrives as a single HTML file rather than .pptx, and cards and pages are exported by their own skills. Before installing, note that the voice profile reads local dsh conversation records (only messages you sent, skipping skill injections and system messages), and every trait needs at least two pieces of evidence in the samples and your review afterward.",
  },
};
