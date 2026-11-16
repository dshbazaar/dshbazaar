/**
 * Long-form guides added for the SEO content cluster. Kept separate from the original
 * five so the core install/update/troubleshooting set stays easy to review.
 */
export const EXTRA_GUIDES = [
  {
    slug: 'what-is-dsh',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: 'DeepSeek Harness 是什么？', en: 'What is DeepSeek Harness?' },
    description: {
      zh: 'DSH 不是模型，而是 DeepSeek 开源的 agent harness：用插件组合工具、界面、模型与工作流。这里说明核心概念与上手路径。',
      en: 'DSH is not a model but DeepSeek’s open-source agent harness: compose tools, UI, models and workflows from plugins. Core ideas and a starting path.',
    },
    body: {
      zh: `<p>DeepSeek Harness（命令行名 <code>dsh</code>）是 DeepSeek AI 开源的 agent harness。它不训练模型，也不绑定某一个模型；它负责把模型、工具、会话、文件系统、审批和界面组合成一个可运行的 agent 环境。</p>
<h2>Everything is a plugin</h2>
<p>DSH 的核心设计是「一切皆插件」：模型路由、工具、Web 界面、会话能力都可以由插件提供。插件跑在 <strong>Cordis</strong> 这个插件框架上，加载时拿到 <code>ctx</code>，通过它注册能力。组合包（bundle）是一份带 <code>dsh.bundle.patch</code> 的 npm 包，用 patch 把插件行插进启动配置。</p>
<h2>Profile、bundle、plugin 三个词</h2>
<ul>
<li><strong>profile</strong>：一套可启动的组合，放在 <code>~/.dsh/profiles/&lt;name&gt;</code>，决定这次启动装了什么。</li>
<li><strong>bundle</strong>：可安装的 npm 包，声明一个 patch 文件，回答「这个包贡献什么」。</li>
<li><strong>plugin</strong>：真正导出 <code>apply(ctx)</code> 的代码模块，回答「它注册了什么能力」。</li>
</ul>
<h2>怎么跑起来</h2>
<p>官方 README 给的最短路径是 <code>npx @deepseek-ai/dsh web</code>，默认在 <code>http://127.0.0.1:3080</code> 启动 Web UI。桌面端是另一套安装包；从源码运行当前要求 Node.js 24.9+，具体以 release README 为准。</p>
<p>第一次使用先在「设置 → 模型」里配置模型路由，再选择工作区。没有工作区时，会话输入框不可用。</p>
<h2>插件能改变什么</h2>
<p>从社区目录看，插件大致分几类：界面与主题、会话与提示词、记忆与上下文、工具与检索、技能与子智能体、工作流与审批、MCP/外部集成、模型路由、开发运维、数据知识与娱乐。装之前先确认它改的是 UI、工具权限还是宿主行为。</p>
<h2>下一步</h2>
<p>想装第一个插件，读<a href="/zh/guide/install/">安装指南</a>；想自己写，读<a href="/zh/guide/plugin-development/">插件开发</a>；想理解索引，读<a href="/zh/guide/market-index/">市场索引</a>。</p>`,
      en: `<p>DeepSeek Harness (the CLI is <code>dsh</code>) is an open-source agent harness from DeepSeek AI. It does not train a model or lock you to one provider; it composes models, tools, sessions, filesystem access, approvals and UI into a runnable agent environment.</p>
<h2>Everything is a plugin</h2>
<p>The core design is “everything is a plugin”: model routes, tools, the Web UI and session features can all come from plugins. Plugins run on <strong>Cordis</strong> and receive a <code>ctx</code> at load time, which they use to register capabilities. A bundle is an npm package with <code>dsh.bundle.patch</code> that inserts plugin rows into the startup configuration.</p>
<h2>Profile, bundle, plugin</h2>
<ul>
<li><strong>profile</strong>: one launchable composition under <code>~/.dsh/profiles/&lt;name&gt;</code>; it decides what this launch contains.</li>
<li><strong>bundle</strong>: an installable npm package declaring a patch file; it answers “what does this package contribute?”</li>
<li><strong>plugin</strong>: the code module exporting <code>apply(ctx)</code>; it answers “what capabilities does it register?”</li>
</ul>
<h2>Run it</h2>
<p>The official README’s shortest path is <code>npx @deepseek-ai/dsh web</code>, which starts the Web UI at <code>http://127.0.0.1:3080</code> by default. The desktop app is a separate package; running from source currently expects Node.js 24.9+, so check the release README.</p>
<p>On first use, configure a model route under Settings → Models, then pick a workspace. The session composer is disabled until a workspace is selected.</p>
<h2>What plugins can change</h2>
<p>In this catalog, plugins fall into interface and themes, sessions and prompts, memory and context, tools and retrieval, skills and sub-agents, workflow and approvals, MCP and integrations, model routing, development/operations, data and knowledge, and fun. Before installing, check whether it changes the UI, adds tools, or changes host behavior.</p>
<h2>Next</h2>
<p>To install your first plugin, read the <a href="/en/guide/install/">install guide</a>; to build one, read <a href="/en/guide/plugin-development/">plugin development</a>; to understand the index, read <a href="/en/guide/market-index/">the market index guide</a>.</p>`,
    },
  },
  {
    slug: 'dsh-vs-claude-code',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: 'DSH 和 Claude Code、Cursor 怎么选？', en: 'DSH vs Claude Code and Cursor' },
    description: {
      zh: 'DSH、Claude Code、Cursor 不在同一个层级：一个是开源 harness，另外两个是带模型与界面的产品。按开放度、插件、模型与工作流来选。',
      en: 'DSH, Claude Code and Cursor are not the same layer: one is an open-source harness, the others are products with their own models and UI. Choose by openness, plugins and workflow.',
    },
    body: {
      zh: `<p>先把问题拆开：<strong>DSH 是 harness，Claude Code 和 Cursor 是产品</strong>。前者负责把模型、工具、会话和界面组合起来；后两者把模型、IDE 或终端体验和厂商支持打包在一起。它们可以同时用，不是互斥关系。</p>
<h2>按这五个维度比较</h2>
<ul>
<li><strong>开放度</strong>：DSH 开源，插件、模型路由和 UI 都能替换；Claude Code / Cursor 的扩展点由产品提供，范围更窄但更稳定。</li>
<li><strong>模型选择</strong>：DSH 通过 provider 插件接不同模型；另外两个的模型选择由各自产品决定。</li>
<li><strong>扩展方式</strong>：DSH 用 bundle + patch，能改宿主行为；Claude Code 主要用 skills、MCP 和 hooks；Cursor 主要用 rules、MCP 和 IDE 集成。</li>
<li><strong>部署与数据</strong>：DSH 可以本地跑、自己托管、接到反向代理后面；另外两个以官方托管体验为主，企业版另有部署选项。</li>
<li><strong>成熟度</strong>：DSH 仍是 developer preview，会 breaking change；另外两个是成熟商业产品，升级节奏由厂商控制。</li>
</ul>
<h2>什么时候选 DSH</h2>
<p>你想自己组合工具和界面、接多个模型、把 agent 放进自己的 profile 或内网、或者需要写插件改宿主行为。代价是要自己承担配置、升级和安全边界。</p>
<h2>什么时候选 Claude Code / Cursor</h2>
<p>你想要开箱即用的 IDE/终端体验、厂商支持、稳定的升级路径，不打算维护插件组合。这时把 DSH 当成另一个可选 harness 就好，不必为了「开源」迁移。</p>
<h2>也可以一起用</h2>
<p>常见组合是：在 DSH 里通过 MCP 或命令行调用其他 agent 工具，把 DSH 当编排层；或者用 Cursor/Claude Code 写代码，用 DSH 跑自定义的插件工作流。选型的关键不是谁更强，而是谁负责哪一层。</p>`,
      en: `<p>Separate the layers first: <strong>DSH is a harness; Claude Code and Cursor are products</strong>. A harness composes models, tools, sessions and UI. The products package a model, an IDE or terminal experience, and vendor support. They can be used together.</p>
<h2>Five dimensions</h2>
<ul>
<li><strong>Openness</strong>: DSH is open source; plugins, model routes and UI are replaceable. Claude Code and Cursor expose extension points defined by their products — narrower, but more stable.</li>
<li><strong>Model choice</strong>: DSH connects providers through plugins; the other two decide model availability within their own products.</li>
<li><strong>Extension model</strong>: DSH uses bundles and patches and can change host behavior; Claude Code leans on skills, MCP and hooks; Cursor leans on rules, MCP and IDE integration.</li>
<li><strong>Deployment and data</strong>: DSH can run locally, be self-hosted, or sit behind a reverse proxy. The other two are primarily vendor-hosted experiences, with separate enterprise options.</li>
<li><strong>Maturity</strong>: DSH is still a developer preview with breaking changes; the other two are mature commercial products with vendor-controlled upgrades.</li>
</ul>
<h2>Choose DSH when</h2>
<p>You want to compose tools and UI, connect several models, keep the agent inside your own profile or network, or write plugins that change host behavior. The cost is owning configuration, upgrades and the security boundary.</p>
<h2>Choose Claude Code or Cursor when</h2>
<p>You want a polished IDE or terminal workflow, vendor support and a predictable upgrade path, and you do not want to maintain a plugin composition. Use DSH as another optional harness rather than migrating for “open source” alone.</p>
<h2>They can coexist</h2>
<p>A common setup is to call other agent tools from DSH through MCP or the command line and use DSH as the orchestration layer, or to write code in Cursor/Claude Code and run custom plugin workflows in DSH. The question is which layer each tool owns.</p>`,
    },
  },
  {
    slug: 'plugin-development',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: '开发一个 DSH 插件：从 apply 到可安装的 bundle', en: 'Build a DSH plugin: from apply to an installable bundle' },
    description: {
      zh: '从导出 apply(ctx) 的最小插件，到声明 dsh.bundle.patch、写 cordis.patch.yml、本地安装与测试，一步步做成可安装的组合包。',
      en: 'From a minimal apply(ctx) plugin to dsh.bundle.patch, cordis.patch.yml, local installation and testing, then an installable bundle.',
    },
    body: {
      zh: `<p>DSH 插件本质上是一个导出 <code>apply</code> 函数的模块。框架加载时调用它，传入 <code>ctx</code>；你通过 <code>ctx</code> 注册工具、服务、界面或其他能力。</p>
<h2>最小插件</h2>
<pre class="code">import type { Context } from '@deepseek-ai/cordis'

export const name = 'hello-plugin'

export function apply(ctx: Context) {
  console.log('[hello-plugin] loaded')
}</pre>
<p>如果插件依赖 <code>tools</code>、<code>llm</code> 等服务，用 <code>inject</code> 声明，框架会等依赖就绪后再加载。通过 <code>ctx</code> 注册的监听器、工具和定时器会在卸载时自动清理；需要手动清理的资源用 <code>ctx.effect()</code> 返回清理函数。</p>
<h2>从源码加载</h2>
<p>开发阶段可以用一份 patch overlay 直接加载本地文件：</p>
<pre class="code">- insert:
    - id: hello
      name: '/absolute/path/to/hello-plugin/src/my-plugin.ts'</pre>
<p>然后用 <code>dsh web --patch ./hello-plugin/cordis.yml</code> 启动。插件路径必须是绝对路径；patch 只贡献配置，不改变模块解析的 profile 目录。</p>
<h2>打包成 bundle</h2>
<p>要让它可安装，需要 <code>package.json</code> 声明 <code>dsh.bundle.patch</code>，并提供一个按包名引用插件的 patch：</p>
<pre class="code">{
  "name": "dsh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "engines": { "dsh": "&gt;=0.2.0 &lt;0.3.0" }
}</pre>
<pre class="code">- insert:
    - id: hello
      name: dsh-hello-plugin</pre>
<p><code>engines.dsh</code> 声明兼容的 DSH 版本；安装和启动都会检查。没有它时，宿主会看 <code>@deepseek-ai/dsh*</code> 的 peer 依赖范围。</p>
<h2>本地安装与验证</h2>
<pre class="code">dsh plugin --profile demo add ./hello-plugin
dsh --profile demo --dump-config
dsh --profile demo</pre>
<p><code>--dump-config</code> 应该能看到属于你插件的层。装完没反应，先确认 profile 是否开了 HMR：没有 HMR 时需要重启。</p>
<h2>从 Git 安装的坑</h2>
<p>Git 安装拉的是源码，不会自动跑构建。TypeScript 包要么在 <code>prepare</code> 脚本里自包含地构建，要么发布构建产物到 npm。pnpm 默认拦下依赖的构建脚本，用户需要显式批准 <code>allowBuilds</code>；这等于允许包代码在安装时以用户权限执行，只对可信来源授权并固定 commit。</p>
<p>下一步：读<a href="/zh/guide/publish-npm/">发布到 npm 与索引</a>，或回到<a href="/zh/guide/install/">安装指南</a>。</p>`,
      en: `<p>A DSH plugin is a module exporting an <code>apply</code> function. The framework calls it with a <code>ctx</code>; you register tools, services, UI or other capabilities through that context.</p>
<h2>Minimal plugin</h2>
<pre class="code">import type { Context } from '@deepseek-ai/cordis'

export const name = 'hello-plugin'

export function apply(ctx: Context) {
  console.log('[hello-plugin] loaded')
}</pre>
<p>If the plugin needs <code>tools</code>, <code>llm</code> or another service, declare it with <code>inject</code>; the framework waits for dependencies. Listeners, tools and timers registered through <code>ctx</code> are cleaned up on unload automatically; use <code>ctx.effect()</code> to return a cleanup function for resources you own.</p>
<h2>Load from source</h2>
<p>During development, a patch overlay can load a local file:</p>
<pre class="code">- insert:
    - id: hello
      name: '/absolute/path/to/hello-plugin/src/my-plugin.ts'</pre>
<p>Start with <code>dsh web --patch ./hello-plugin/cordis.yml</code>. The path must be absolute; the patch contributes configuration but does not change the profile directory used to resolve modules.</p>
<h2>Package it as a bundle</h2>
<p>To make it installable, declare <code>dsh.bundle.patch</code> in <code>package.json</code> and provide a patch that references the package by name:</p>
<pre class="code">{
  "name": "dsh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "engines": { "dsh": "&gt;=0.2.0 &lt;0.3.0" }
}</pre>
<pre class="code">- insert:
    - id: hello
      name: dsh-hello-plugin</pre>
<p><code>engines.dsh</code> declares the supported DSH range; install and startup both check it. Without it, the host falls back to the <code>@deepseek-ai/dsh*</code> peer ranges.</p>
<h2>Install and verify locally</h2>
<pre class="code">dsh plugin --profile demo add ./hello-plugin
dsh --profile demo --dump-config
dsh --profile demo</pre>
<p><code>--dump-config</code> should show your plugin layer. If nothing happens after install, check whether the profile has HMR enabled; without it, restart DSH.</p>
<h2>The Git-install trap</h2>
<p>A Git install fetches source, not build output. A TypeScript package must either build itself in a self-contained <code>prepare</code> script or publish build output to npm. pnpm blocks dependency build scripts by default; the user must explicitly approve <code>allowBuilds</code>, which lets package code run with user permissions at install time. Grant it only to trusted sources and pin a commit.</p>
<p>Next: read <a href="/en/guide/publish-npm/">publishing to npm and the index</a>, or go back to the <a href="/en/guide/install/">install guide</a>.</p>`,
    },
  },
  {
    slug: 'plugin-security',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: 'DSH 插件安全吗？安装前要检查的 7 件事', en: 'Is a DSH plugin safe? 7 checks before installing' },
    description: {
      zh: 'DSH 插件能读写文件、跑命令、接触凭据；沙箱和审批只能降低风险，不能保证隔离。安装前按这 7 项检查来源、补丁、脚本与权限。',
      en: 'DSH plugins can read files, run commands and reach credentials; sandboxing and approvals reduce risk but do not guarantee isolation. Check these seven things before installing.',
    },
    body: {
      zh: `<p>先说不幸的结论：<strong>没有「安全的插件」这回事，只有「你愿意承担的风险」</strong>。DSH 官方安全说明明确写了它是 experimental developer-preview 软件，会执行模型生成的代码和命令、加载第三方插件，并访问网络、进程、凭据和文件。沙箱、审批和权限控制能降低风险，但不保证隔离。</p>
<h2>1. 看来源，不只看 star</h2>
<p>优先选有公开仓库、可追溯提交、许可证清晰的项目。star 只代表热度；一个刚 fork 的高 star 仓库也可能是搬运。检查仓库是否归档、最近是否还有提交、issue 里有没有安全相关讨论。</p>
<h2>2. 读 dsh.bundle.patch</h2>
<p>组合包的 patch 会插入或覆盖宿主配置行。打开 <code>package.json</code> 里的 <code>dsh.bundle.patch</code> 指向的文件，看它改了哪些行、引用了哪些模块。能改宿主行为的插件，风险高于只注册一个工具或一个 UI 面板的插件。</p>
<h2>3. 看安装脚本</h2>
<p>pnpm 默认拦下依赖构建脚本，失败回执会出现 <code>pendingBuilds</code>。批准后脚本会以你的用户权限执行，且不在 agent 沙箱内。只对确实需要构建、且来源可信的包批准；能装预构建的 npm 版本，就别从 Git 源码装。</p>
<h2>4. 看它拿了什么权限</h2>
<p>工具类插件通常需要文件、Shell、网络或浏览器权限；记忆类插件会读会话内容；模型网关会接触 API Key。问自己：它需要这些权限才能完成它宣称的功能吗？</p>
<h2>5. 凭据放在哪里</h2>
<p>凭据应该放在 profile 的配置或环境变量里，不要写进 README、args 或提交到仓库。MCP 的 stdio 桥接在启动子进程前会移除名称像凭据的变量和所有 <code>DSH_*</code> 变量，但你自己新增的变量仍可能被继承。</p>
<h2>6. 固定版本或 commit</h2>
<p>从 Git 安装时固定到完整 commit，避免作者后续推送改变实际运行的代码。升级前先看 diff；对生产 profile，先在测试 profile 验证。</p>
<h2>7. 准备好回滚</h2>
<p>安装失败会恢复 <code>package.json</code> 和锁文件，但已经下载的文件和已批准脚本的副作用可能留下；更新失败也不保证原子回滚。对重要环境，先备份 profile，或在可丢弃的 VM/容器里试。</p>
<h2>发现可疑行为怎么办</h2>
<p>立即卸载插件、撤销相关凭据、检查 <code>~/.dsh/profiles/&lt;profile&gt;/.plugin-manager/logs/</code> 与宿主日志，并告知插件作者。不要只依赖「已验证」标记：它只表示仓库声明了 <code>dsh.bundle</code>，不是安全审计。</p>`,
      en: `<p>The uncomfortable conclusion first: <strong>there is no “safe plugin”, only risk you accept</strong>. DSH’s own safety notice says it is experimental developer-preview software that executes model-generated code and commands, loads third-party plugins, and can reach the network, processes, credentials and files. Sandboxing, approvals and permissions reduce risk; they do not guarantee isolation.</p>
<h2>1. Look at the source, not just stars</h2>
<p>Prefer a public repository with traceable commits and a clear license. Stars measure attention; a freshly forked high-star repo can still be a repost. Check whether it is archived, whether commits are recent, and whether issues discuss security.</p>
<h2>2. Read dsh.bundle.patch</h2>
<p>A bundle patch inserts or overrides host configuration rows. Open the file referenced by <code>dsh.bundle.patch</code> in <code>package.json</code> and see which rows it changes and which modules it references. A plugin that changes host behavior carries more risk than one that registers a single tool or panel.</p>
<h2>3. Inspect install scripts</h2>
<p>pnpm blocks dependency build scripts by default; a failed install reports <code>pendingBuilds</code>. If you approve, the script runs with your user permissions and outside the agent sandbox. Approve only packages that genuinely need a build and that you trust; prefer a prebuilt npm release over a Git source install.</p>
<h2>4. Ask what permissions it needs</h2>
<p>Tool plugins often need files, shell, network or browser access; memory plugins read session content; model gateways touch API keys. Does it need that access for the feature it claims?</p>
<h2>5. Where do credentials live?</h2>
<p>Keep credentials in profile configuration or environment variables, not in READMEs, args or committed files. The MCP stdio bridge strips credential-like variables and all <code>DSH_*</code> variables before starting a child process, but variables you add yourself may still be inherited.</p>
<h2>6. Pin a version or commit</h2>
<p>For Git installs, pin the full commit so later pushes cannot silently change what runs. Review the diff before upgrading, and validate on a test profile before a production profile.</p>
<h2>7. Have a rollback path</h2>
<p>A failed install restores <code>package.json</code> and the lockfile, but downloaded files and approved-script side effects can remain; a failed update is not an atomic rollback. Back up the profile, or try it in a disposable VM/container.</p>
<h2>If something looks wrong</h2>
<p>Remove the plugin, revoke related credentials, inspect <code>~/.dsh/profiles/&lt;profile&gt;/.plugin-manager/logs/</code> and the host log, and tell the author. Do not rely on the “verified” badge: it only means the repository declares <code>dsh.bundle</code>, not that it was security-audited.</p>`,
    },
  },
  {
    slug: 'error-codes',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: 'DSH 插件安装与加载错误码对照', en: 'DSH plugin install and load errors' },
    description: {
      zh: 'incompatible-version、pendingBuilds、unsupported-platform、not-bundle、ERR_MODULE_NOT_FOUND 分别意味着什么，以及先查哪里。',
      en: 'What incompatible-version, pendingBuilds, unsupported-platform, not-bundle and ERR_MODULE_NOT_FOUND mean, and where to look first.',
    },
    body: {
      zh: `<p>DSH 的插件安装失败通常会给出一个错误码或回执字段。下面是最常见的几类，按「先看哪里」排序。</p>
<h2>incompatible-version</h2>
<p>插件的 <code>engines.dsh</code> 或 <code>@deepseek-ai/dsh*</code> peer 范围不接受当前 DSH。命名包的检查发生在 pnpm 之前，所以不会下载任何东西，也不会跑构建脚本。装兼容版本，或在确认风险后授予精确版本豁免。</p>
<h2>pendingBuilds</h2>
<p>pnpm 拦下了依赖的构建脚本。回执里会列出待批准的包；批准会以宿主用户权限执行命令。只批准确实需要构建的可信包，然后重试。</p>
<h2>unsupported-platform</h2>
<p>组合包声明了支持的平台，当前系统不在其中。插件仍会显示，但不能启用；换受支持的 Host，或让作者补平台声明。</p>
<h2>not-bundle</h2>
<p>包装上了，但没有声明 <code>dsh.bundle</code>，因此只作为普通依赖存在，不激活任何配置层。确认包名是否写错，或这个包本来只是给插件 import 的库。</p>
<h2>unexpected-package</h2>
<p>安装过程发现实际装到的包名/版本与请求不符，或改动了其他直接依赖；操作会回滚 <code>package.json</code>、锁文件和 <code>node_modules</code>。通常是 registry 镜像、别名或版本范围选错了目标。</p>
<h2>already-installed</h2>
<p>HMR 模式下，目标包已经在运行，安装会被拒绝。先卸载或走更新流程，再装新版本。</p>
<h2>not-found / network / unknown</h2>
<p>分别是注册表没有这个包或版本、网络/代理/认证失败、以及其余未知错误。先确认包名和 registry，再检查代理与凭据。</p>
<h2>ERR_MODULE_NOT_FOUND</h2>
<p>插件声明的入口不存在，或依赖没装上。常见于仓库没提交构建产物、需要先 <code>pnpm build</code> 的包。改从正式发布版本安装。</p>
<h2>restart-required / no-hmr / package-moved</h2>
<p>变更已保存，但当前进程不能热应用：没有 HMR、包目录变了，或只有重启才能加载。重启 DSH 后生效。</p>
<h2>timeout / failed</h2>
<p><code>timeout</code> 表示包操作长时间无输出被终止；<code>failed</code> 通常是安装后激活失败，回执会带导入错误。看日志里的最后一条 pnpm 或 Loader 诊断。</p>
<h2>日志在哪</h2>
<p>profile 的 <code>.plugin-manager/logs/</code> 目录通常比界面更完整；路径是 <code>~/.dsh/profiles/&lt;profile&gt;/.plugin-manager/logs/</code>。把日志和错误码一起看，比单独猜错误码快。</p>`,
      en: `<p>Plugin install failures usually expose an error code or receipt field. These are the common ones, ordered by where to look first.</p>
<h2>incompatible-version</h2>
<p>The plugin’s <code>engines.dsh</code> or <code>@deepseek-ai/dsh*</code> peer range rejects the running DSH. For a named package the check happens before pnpm, so nothing is downloaded and no build script runs. Install a compatible version, or grant an exact-version exemption after accepting the risk.</p>
<h2>pendingBuilds</h2>
<p>pnpm blocked dependency build scripts. The receipt lists the packages awaiting approval; approving runs commands with the host user’s permissions. Approve only trusted packages that genuinely need a build, then retry.</p>
<h2>unsupported-platform</h2>
<p>The bundle declares supported platforms that exclude the current host. It remains visible but cannot be enabled; use a supported host or ask the author to add the platform.</p>
<h2>not-bundle</h2>
<p>The package installed but does not declare <code>dsh.bundle</code>, so it exists only as a dependency and activates no configuration layer. Check the package name, or confirm that it is a library meant to be imported by a plugin.</p>
<h2>unexpected-package</h2>
<p>The install found a different package name/version than requested, or changed another direct dependency; the operation rolls back <code>package.json</code>, the lockfile and <code>node_modules</code>. Usually a registry mirror, alias or range selected the wrong target.</p>
<h2>already-installed</h2>
<p>With HMR, the target package is already running and the install is refused. Remove it or use the update flow before installing a new version.</p>
<h2>not-found / network / unknown</h2>
<p>Respectively: the registry has no such package or version, the network/proxy/auth failed, or another unknown error. Check the package name and registry, then the proxy and credentials.</p>
<h2>ERR_MODULE_NOT_FOUND</h2>
<p>The declared entry is missing or dependencies did not install. Common for repositories that do not commit build output and need <code>pnpm build</code> first. Prefer a published release.</p>
<h2>restart-required / no-hmr / package-moved</h2>
<p>The change is saved but cannot be applied in the running process: no HMR, the package directory moved, or a restart-only module changed. Restart DSH.</p>
<h2>timeout / failed</h2>
<p><code>timeout</code> means a package operation was terminated after producing no output; <code>failed</code> is usually a post-install activation failure and includes an import error. Read the last pnpm or Loader diagnostic in the log.</p>
<h2>Logs</h2>
<p>The profile’s <code>.plugin-manager/logs/</code> directory is usually more complete than the UI: <code>~/.dsh/profiles/&lt;profile&gt;/.plugin-manager/logs/</code>. Read the log with the error code instead of guessing from the code alone.</p>`,
    },
  },
  {
    slug: 'use-cases',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: '按场景选 DSH 插件：写代码、写作、设计、数据与自动化', en: 'Choose DSH plugins by workflow' },
    description: {
      zh: '不要从「装什么」开始，从「卡在哪」开始：按编码、写作、设计、数据、自动化和记忆六类场景挑插件，并区分 bundle 与 skill。',
      en: 'Start from where you are stuck, not from what to install: pick plugins by coding, writing, design, data, automation and memory, and tell bundles apart from skills.',
    },
    body: {
      zh: `<p>插件目录很容易变成「什么都想装」。更有效的方式是先写下当前最卡的一步，再按能力分类找工具；一次只加一个，观察一周再决定去留。</p>
<h2>写代码与运维</h2>
<p>需要检索、文件、Shell、浏览器、代码审查或日志分析时，先看<a href="/zh/c/tools/">工具与能力</a>和<a href="/zh/c/dev/">开发与运维</a>。这类插件权限通常更大，装前确认它申请了哪些工具，以及会不会执行命令。</p>
<h2>写作与内容</h2>
<p>提示词模板、会话归档、引用和长文组织属于<a href="/zh/c/session/">会话与消息</a>；知识库、PDF、研究和可视化属于<a href="/zh/c/knowledge/">数据与知识</a>。如果你需要固定的写作方法，优先找 Skill，而不是装一个改 UI 的插件。</p>
<h2>设计与原型</h2>
<p>主题、侧边栏和布局在<a href="/zh/c/interface/">界面与体验</a>；生成原型、幻灯片和信息图更可能是 Skill。注意区分：Skill 通过 agentskills 等方式安装，bundle 才走 <code>dsh plugin add</code>。</p>
<h2>数据、检索与记忆</h2>
<p>SQL、CSV、图表和知识库看<a href="/zh/c/knowledge/">数据与知识</a>；上下文压缩、召回和跨会话持久化看<a href="/zh/c/memory/">记忆与上下文</a>。记忆类插件会读会话内容，先确认存储位置和清除方式。</p>
<h2>自动化与外部系统</h2>
<p>定时、队列、审批和多步流程看<a href="/zh/c/workflow/">工作流与自动化</a>；MCP、Slack/飞书、Notion 和 Webhook 看<a href="/zh/c/integration/">集成与连接</a>。先从只读、可撤销的流程开始，再让它写文件或调外部 API。</p>
<h2>一个简单的评估顺序</h2>
<ol>
<li>写下要解决的具体一步，以及成功标准。</li>
<li>在对应分类里选 2–3 个候选，读 README 和 patch。</li>
<li>只装一个，用测试 profile 或可回滚环境验证。</li>
<li>一周后仍在使用才保留；不用的卸载，避免组合膨胀。</li>
</ol>
<p>想看编辑挑过的第一批，读<a href="/zh/guide/picks/">DSH 必装插件</a>；想理解安装机制，回到<a href="/zh/guide/install/">安装指南</a>。</p>`,
      en: `<p>Plugin catalogs make it easy to install everything. A better approach: write down the one step where you are stuck, then look for a capability; add one plugin at a time and give it a week before deciding.</p>
<h2>Coding and operations</h2>
<p>For retrieval, files, shell, browser, code review or log analysis, start with <a href="/en/c/tools/">Tools &amp; capabilities</a> and <a href="/en/c/dev/">Development &amp; operations</a>. These plugins usually need broader permissions; check which tools they request and whether they execute commands.</p>
<h2>Writing and content</h2>
<p>Prompt templates, session archives, quoting and long-form organization belong to <a href="/en/c/session/">Sessions &amp; messages</a>; knowledge bases, PDF, research and visualization belong to <a href="/en/c/knowledge/">Data &amp; knowledge</a>. If you need a fixed writing method, look for a Skill rather than a UI plugin.</p>
<h2>Design and prototypes</h2>
<p>Themes, sidebars and layout are <a href="/en/c/interface/">Interface &amp; experience</a>; generating prototypes, slides and infographics is more likely a Skill. Know the difference: Skills install through their own mechanism, while bundles go through <code>dsh plugin add</code>.</p>
<h2>Data, retrieval and memory</h2>
<p>SQL, CSV, charts and knowledge bases are <a href="/en/c/knowledge/">Data &amp; knowledge</a>; context compaction, recall and cross-session persistence are <a href="/en/c/memory/">Memory &amp; context</a>. Memory plugins read session content; check where it is stored and how to clear it.</p>
<h2>Automation and external systems</h2>
<p>Schedules, queues, approvals and multi-step flows are <a href="/en/c/workflow/">Workflow &amp; automation</a>; MCP, Slack/Feishu, Notion and webhooks are <a href="/en/c/integration/">Integrations &amp; connections</a>. Start read-only and reversible before letting a workflow write files or call external APIs.</p>
<h2>A simple evaluation order</h2>
<ol>
<li>Write down the exact step and what success looks like.</li>
<li>Pick two or three candidates in the matching category; read the README and patch.</li>
<li>Install one, and verify on a test profile or a recoverable environment.</li>
<li>Keep it only if you still use it after a week; remove the rest so the composition does not grow.</li>
</ol>
<p>For a first shortlist, read <a href="/en/guide/picks/">DSH plugins worth installing first</a>; for the install mechanics, go back to the <a href="/en/guide/install/">install guide</a>.</p>`,
    },
  },
  {
    slug: 'publish-npm',
    published: '2026-11-15',
    updated: '2026-11-15',
    title: { zh: '把 DSH 插件发布到 npm 与插件索引', en: 'Publish a DSH plugin to npm and the market index' },
    description: {
      zh: 'package.json 要声明什么、如何构建并用 npm 发布、怎么加 dsh-plugin 话题、索引里的 name/versions/source 怎么填，以及 Git 安装的替代路径。',
      en: 'What package.json must declare, how to build and publish to npm, add the dsh-plugin topic, fill name/versions/source in an index, and the Git-only alternative.',
    },
    body: {
      zh: `<p>把插件做成可安装的组合包，最省事的分发方式是 npm：安装时拿到的是预构建代码，不需要用户批准构建脚本。下面按顺序走一遍。</p>
<h2>1. 准备好 package.json</h2>
<pre class="code">{
  "name": "dsh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "engines": { "dsh": "&gt;=0.2.0 &lt;0.3.0" },
  "license": "MIT"
}</pre>
<p><code>files</code> 要包含入口和 patch；<code>engines.dsh</code> 要和实际兼容范围一致；<code>license</code> 不要留空。包名不要冒用 <code>@deepseek-ai/</code> 作用域。</p>
<h2>2. 构建并检查产物</h2>
<p>发布前在干净目录里 <code>npm pack</code>，解包检查：入口存在、依赖声明完整、没有把 node_modules 或密钥打进去。TypeScript 项目确保 <code>main</code> 指向构建后的文件。</p>
<h2>3. 发布</h2>
<pre class="code">npm publish --access public</pre>
<p>作用域包需要 <code>--access public</code>。预发布版本用 <code>0.2.0-beta.1</code> 这类 SemVer；目录在推荐版本时会优先选兼容的非预发布版本，所以想让人默认装上，就发一个稳定版。</p>
<h2>4. 让扫描发现你</h2>
<p>在 GitHub 仓库 About 里加上 <code>dsh-plugin</code> 话题，并确保仓库根目录有可解析的 <code>package.json</code>。本站每天扫描这个话题；有 npm 正式版本时记录 npm 安装源，否则回退到固定 commit 的 git 源。</p>
<h2>5. 写市场索引（可选）</h2>
<p>如果你要自己发布索引，format 1 至少需要 <code>name</code>、<code>versions[]</code>，每个版本有精确 SemVer、<code>publishTimestamp</code>、<code>source</code> 和可选的 <code>engines.dsh</code>。npm 版本写 <code>{"type":"npm"}</code>；Git 版本写 <code>{"type":"git","url":...,"commit":"40位SHA"}</code>。索引格式和校验规则见<a href="/zh/guide/market-index/">市场索引指南</a>。</p>
<h2>6. 只有 Git 源时</h2>
<p>用户从 Git 安装拿到的是源码。你需要在 <code>prepare</code> 里自包含地构建，用户则要批准 <code>allowBuilds</code>，这等于允许包代码在安装时以用户权限执行。能发 npm 就发 npm；不能的话，固定 commit 并写清楚构建要求。</p>
<h2>发布前检查清单</h2>
<ul>
<li>版本号符合 SemVer，<code>engines.dsh</code> 与实际兼容范围一致；</li>
<li><code>npm pack</code> 的产物包含入口、patch、README 和 LICENSE；</li>
<li>没有密钥、token、本机路径或私有 registry 地址；</li>
<li>README 写清安装命令、权限和已知限制；</li>
<li>仓库有 <code>dsh-plugin</code> 话题，且包名唯一。</li>
</ul>`,
      en: `<p>The easiest way to distribute an installable bundle is npm: users get prebuilt code and do not need to approve build scripts. Here is the sequence.</p>
<h2>1. Prepare package.json</h2>
<pre class="code">{
  "name": "dsh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "engines": { "dsh": "&gt;=0.2.0 &lt;0.3.0" },
  "license": "MIT"
}</pre>
<p><code>files</code> must include the entry and the patch; <code>engines.dsh</code> must match the real compatibility range; do not leave <code>license</code> empty. Do not use the <code>@deepseek-ai/</code> scope unless you are the official owner.</p>
<h2>2. Build and inspect the artifact</h2>
<p>Run <code>npm pack</code> in a clean directory and inspect the tarball: the entry exists, dependencies are declared, and no node_modules or secrets are included. For TypeScript, make sure <code>main</code> points at the built file.</p>
<h2>3. Publish</h2>
<pre class="code">npm publish --access public</pre>
<p>Scoped packages need <code>--access public</code>. Use SemVer prereleases such as <code>0.2.0-beta.1</code>; the catalog prefers a compatible non-prerelease version for the default install, so publish a stable release if you want that to be the default.</p>
<h2>4. Let the scan find you</h2>
<p>Add the <code>dsh-plugin</code> topic in the GitHub repository’s About section and keep a parseable <code>package.json</code> at the repository root. This site scans the topic daily; it records an npm source when a stable release exists, otherwise a git source pinned to a commit.</p>
<h2>5. Write a market index (optional)</h2>
<p>If you publish your own index, format 1 needs at least <code>name</code> and <code>versions[]</code>; each version needs exact SemVer, <code>publishTimestamp</code>, <code>source</code>, and optionally <code>engines.dsh</code>. Use <code>{"type":"npm"}</code> for npm, or <code>{"type":"git","url":...,"commit":"40-char SHA"}</code> for Git. See the <a href="/en/guide/market-index/">market index guide</a> for validation rules.</p>
<h2>6. Git-only distribution</h2>
<p>A Git install fetches source. Build in a self-contained <code>prepare</code> script, and tell users they must approve <code>allowBuilds</code>, which lets package code run with user permissions at install time. Prefer npm; if you cannot, pin a commit and document the build requirement.</p>
<h2>Pre-publish checklist</h2>
<ul>
<li>Version follows SemVer and <code>engines.dsh</code> matches the real range.</li>
<li><code>npm pack</code> includes the entry, patch, README and LICENSE.</li>
<li>No secrets, tokens, local paths or private registry URLs.</li>
<li>README documents install, permissions and known limits.</li>
<li>The repository has the <code>dsh-plugin</code> topic and the package name is unique.</li>
</ul>`,
    },
  },
];
