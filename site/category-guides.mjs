/**
 * Hand-written selection advice and FAQ for each capability category.
 *
 * Category pages are the second-most-linked pages on the site and, until now, the only
 * unique text on them was a single intro paragraph above a grid of cards. These blocks
 * give each of the eleven categories real editorial copy: three concrete things to check
 * before installing from that category, plus two questions that keep coming up.
 *
 * Kept separate from `config/categories.mjs` because that file is the classifier's input
 * (titles, blurbs, keyword matching) and should stay small and mechanical.
 */
export const CATEGORY_GUIDES = {
  interface: {
    choose: {
      zh: [
        '先看它改的是哪一层：只换 CSS 主题的最容易回退，替换侧边栏或整块面板的要确认它跟当前 DSH 版本的界面结构对得上。',
        '确认明暗两套都跟。只做深色一套的插件，在 DSH 默认的亮色主题下经常出现对比度不够的文字。',
        '界面插件跟着 DSH 的界面走，最容易随版本失效。装之前看一眼最近一次提交，超过三个月没动的先当作可能没跟上。',
      ],
      en: [
        'Check which layer it touches. A CSS-only theme is easy to undo; a plugin that replaces the sidebar or a whole panel has to match the current DSH layout.',
        'Make sure it handles both themes. Plugins built only for dark mode routinely ship low-contrast text under the default light theme.',
        'Interface plugins track DSH\'s UI and break with it most often. Look at the last commit date first: three months of silence is a warning sign.',
      ],
    },
    faq: {
      zh: [
        {
          q: '装了界面插件之后白屏或样式错乱，怎么退回去？',
          a: '先在 profile 里移除这条插件（`dsh plugin --profile web remove <包名>`）再刷新，确认是它引起的。如果移除后仍然异常，检查 profile 的 `cordis.patch.yml` 里有没有残留条目。界面插件出问题基本都是选择器或样式变量过期。',
        },
        {
          q: '能同时装两个主题类插件吗？',
          a: '能装，但同一处样式通常只有最后加载的那条生效，最终效果取决于加载顺序而不是你以为的那个。想要结果确定，只留一条主题插件。',
        },
      ],
      en: [
        {
          q: 'The page went blank or the layout broke after installing. How do I undo it?',
          a: 'Remove the plugin from the profile (`dsh plugin --profile web remove <package>`) and reload — that confirms it was the cause. If it stays broken, check `cordis.patch.yml` in the profile for a leftover row. Broken interface plugins are almost always expired selectors or style variables.',
        },
        {
          q: 'Can I install two theme plugins at once?',
          a: 'Yes, but for any given element only the last-loaded plugin usually wins, so the result depends on load order rather than on what you intended. Keep a single theme plugin if you want a predictable outcome.',
        },
      ],
    },
  },

  session: {
    choose: {
      zh: [
        '先分清卡在哪一步：输入太慢、找不到旧对话、还是长会话被截断。这三个痛点对应的是完全不同的插件，装错也不会有任何改善。',
        '涉及历史检索的插件会读你的会话存储。确认它的检索建在本地索引上，还是要把内容发到远端。',
        '会话类插件贴着 DSH 的消息结构写，跨版本升级后最容易失效；把它记进「升级后要复查」的清单。',
      ],
      en: [
        'Name the problem first: slow input, lost history, or long sessions getting truncated. Those are three different plugins, and the wrong one changes nothing.',
        'Plugins that search your history read the session store. Check whether the index is local or whether content leaves the machine.',
        'Session plugins sit closest to DSH\'s message model and break first after a version bump. Put them on the "re-check after upgrading" list.',
      ],
    },
    faq: {
      zh: [
        {
          q: '装了会话插件，之前的对话会丢吗？',
          a: '插件改的是读写方式，不会自动迁移已有数据。先备份 profile 下的会话存储再试。卸载一般能回到原状，但如果它已经改写过存储格式，回退不一定干净。',
        },
        {
          q: '提示词模板插件和 DSH 自带的 Skill 有什么区别？',
          a: '模板插件只是把一段常用文字插进输入框，仍然是一次性的；Skill 是有指令和触发条件的可复用单元。短而固定的开头用模板，有步骤的流程用 Skill。',
        },
      ],
      en: [
        {
          q: 'Will I lose my existing conversations?',
          a: 'The plugin changes how sessions are read and written; it does not migrate existing data. Back up the session store under your profile first. Removing the plugin usually restores the original behaviour, but if it rewrote the storage format the rollback may not be clean.',
        },
        {
          q: 'How is a prompt-template plugin different from a DSH Skill?',
          a: 'A template plugin only pastes a snippet into the input box — still one-shot text. A Skill carries instructions and a trigger condition. Use templates for short fixed openings and Skills for anything with steps.',
        },
      ],
    },
  },

  memory: {
    choose: {
      zh: [
        '先量一下你需要多少：只是压缩当前会话，还是要跨会话长期记忆。跨会话记忆会写入磁盘并长期保留，隐私边界和临时压缩完全不是一回事。',
        '看检索方式：关键词、向量还是混合。向量检索要额外算 embedding，离线环境或没配 provider 时会直接不可用。',
        '会自动压缩上下文的插件，要能看清它压了什么、能不能关掉。不可见又不可关的压缩，排错时非常难定位。',
      ],
      en: [
        'Decide how much you need: compacting the current session, or remembering across sessions. Cross-session memory persists on disk, which is a very different privacy boundary.',
        'Look at retrieval: keyword, vector, or hybrid. Vector search needs an embedding provider, so it simply will not work offline or without one configured.',
        'If a plugin compacts context automatically, you need to see what it dropped and be able to turn it off. Invisible, non-optional compaction is the hardest thing to debug.',
      ],
    },
    faq: {
      zh: [
        {
          q: '记忆插件会把我的内容上传吗？',
          a: '取决于实现。用远程 embedding 或远端向量库的会把文本发出去，纯本地索引的不会。装之前读 README 的依赖说明，或者直接在代码里搜请求地址。',
        },
        {
          q: '装了记忆插件之后上下文反而更乱？',
          a: '常见原因是召回阈值太低，把不相关的旧片段塞进了上下文。先把召回条数调小、相似度阈值调高，再逐步放开，这次调整要有记录。',
        },
      ],
      en: [
        {
          q: 'Does a memory plugin upload my content?',
          a: 'It depends on the implementation. Remote embeddings or a hosted vector store send text out; a purely local index does not. Read the dependencies in the README, or search the source for request URLs.',
        },
        {
          q: 'Context feels worse after installing a memory plugin?',
          a: 'Usually the recall threshold is too loose and unrelated old fragments are being injected. Lower the recall count, raise the similarity threshold, then loosen one at a time and keep a note of what you changed.',
        },
      ],
    },
  },

  tools: {
    choose: {
      zh: [
        '工具类插件的权限最大：能读文件、跑 Shell、发网络请求。先看它申请了哪些能力，再决定要不要装。',
        '优先选把危险操作拆开的：读和写分成不同工具、删除单独确认，比一个什么都能干的 `exec` 好审得多。',
        '需要 API Key 的，确认密钥存在哪里。环境变量最安全，明文配置文件次之，硬编码在仓库里的直接跳过。',
      ],
      en: [
        'Tool plugins carry the most privilege: file access, shell, network. Read what capabilities it asks for before deciding to install.',
        'Prefer plugins that split dangerous operations: separate read and write tools, deletion behind its own confirmation. That is far easier to audit than one `exec` that does everything.',
        'For anything needing an API key, check where the key lives. Environment variables are the safe option, a plaintext config file is second, and a key hardcoded in the repository is a skip.',
      ],
    },
    faq: {
      zh: [
        {
          q: '工具插件装上了，但 DSH 从来不调用它？',
          a: '先确认插件装进的是你实际在用的 profile（`--profile web` 只是文档里的示例），再看 DSH 的工具列表里有没有出现新工具。有些插件还要你在设置里显式启用对应工具。',
        },
        {
          q: 'Shell 类插件安全吗？',
          a: '它按运行 DSH 的那个用户身份执行命令，等于把你自己终端的手交给了模型。除非你清楚风险，不要把它长期留在生产环境的 profile 里。',
        },
      ],
      en: [
        {
          q: 'The tool plugin is installed but DSH never calls it.',
          a: 'First confirm the plugin went into the profile you are actually running (`--profile web` is only the example in the docs), then check whether the new tool appears in DSH\'s tool list. Some plugins also require you to enable the tool explicitly in settings.',
        },
        {
          q: 'Are shell plugins safe?',
          a: 'They run commands as the user running DSH, which hands the model your own terminal. Unless you understand the exposure, do not leave one enabled in a production profile long-term.',
        },
      ],
    },
  },

  agent: {
    choose: {
      zh: [
        '技能包的价值在内容不在代码。先读它的 SKILL.md 或指令文件，看流程是不是真的写清楚了，而不是一段空泛的角色设定。',
        '子智能体类插件会派生新的会话和工具调用。注意它有没有限制并发和深度，否则一次任务可能烧掉大量 token。',
        '同一件事只留一个技能包。多个技能抢同一类触发条件时，模型选哪个并不确定。',
      ],
      en: [
        'A skill package is worth what its text is worth. Read the SKILL.md or instruction file: is the process actually written down, or is it a vague persona paragraph?',
        'Sub-agent plugins spawn extra sessions and tool calls. Check whether concurrency and depth are bounded, or one task can burn a large amount of tokens.',
        'Keep one skill package per job. When two skills claim the same trigger, which one the model picks is not deterministic.',
      ],
    },
    faq: {
      zh: [
        {
          q: '技能和子智能体有什么区别？',
          a: '技能是一段写好的指令，仍在当前会话里执行，省 token；子智能体另起一个执行单元，有独立上下文和工具集，适合能并行的独立子任务，代价是更贵也更难追。',
        },
        {
          q: '装了技能包，但模型不主动用它？',
          a: '触发条件写得太宽或太窄都会这样。先手动点名调用一次确认它能跑通，再收窄 description 里的触发描述，让它只在真正相关时出现。',
        },
      ],
      en: [
        {
          q: 'What is the difference between a Skill and a sub-agent?',
          a: 'A Skill is written instructions executed in the current session — cheap. A sub-agent is a separate execution unit with its own context and tool set; good for independent subtasks that can run in parallel, but more expensive and harder to follow.',
        },
        {
          q: 'The skill package is installed but the model never reaches for it.',
          a: 'The trigger condition is either too broad or too narrow. Call it by name once to prove it works, then tighten the trigger description so it only surfaces when genuinely relevant.',
        },
      ],
    },
  },

  workflow: {
    choose: {
      zh: [
        '从只读流程开始：先让它汇总、检查、报告，跑顺了再允许它改文件或调外部服务。',
        '看失败时停在哪一步。好的工作流逐步记录结果，坏的是一步失败整条静默跳过，事后完全没法复盘。',
        '定时触发的插件会自己产生请求。确认频率和配额，别让一个 cron 在你睡觉时把模型额度跑光。',
      ],
      en: [
        'Start with read-only flows: summarise, check, report. Only then let it modify files or call external services.',
        'Look at what happens on failure. A good workflow records each step; a bad one silently skips the rest and leaves nothing to reconstruct afterwards.',
        'Scheduled plugins generate their own requests. Check the interval and the quota — a cron job should not exhaust your model budget overnight.',
      ],
    },
    faq: {
      zh: [
        {
          q: '自动化跑到一半失败，会留下半成品吗？',
          a: '会。写文件的步骤通常不回滚，所以要么把流程设计成可重跑（幂等），要么在改动之前留一份副本。这是选这类插件时最该先问的问题。',
        },
        {
          q: '审批策略类插件是干什么的？',
          a: '它决定哪些工具调用需要你手动确认。放得越松越省事，也越危险；至少把删除、推送、对外发送这一类操作设成需要确认。',
        },
      ],
      en: [
        {
          q: 'If an automation fails halfway, does it leave things half-done?',
          a: 'Yes. File writes are generally not rolled back, so either design the flow to be re-runnable (idempotent) or take a copy before it starts. This is the first question to ask about any workflow plugin.',
        },
        {
          q: 'What does an approval-policy plugin actually do?',
          a: 'It decides which tool calls need your explicit confirmation. Looser settings are more convenient and more dangerous; at minimum put deletion, pushing and outbound sending behind a confirmation.',
        },
      ],
    },
  },

  integration: {
    choose: {
      zh: [
        '先确认凭据落在哪：环境变量 > 系统钥匙串 > 明文配置文件。写进仓库或明文配置里的 token 等于已经泄露。',
        '想清楚什么数据会离开本机：同步整个仓库、只发一条通知摘要、还是把对话正文推到第三方，三者风险差得很远。',
        'MCP 类连接优先用官方或长期维护的服务端。协议本身很薄，真正的安全边界在对面那个服务上。',
      ],
      en: [
        'Establish where the credential lives: environment variable, system keychain, then plaintext config. A token in a repository or a plaintext config is already leaked.',
        'Decide what actually leaves the machine: a whole repository, a one-line notification, or the full conversation pushed to a third party are three very different risks.',
        'For MCP, prefer official or long-maintained servers. The protocol is thin; the real security boundary is the service on the other side.',
      ],
    },
    faq: {
      zh: [
        {
          q: '接 MCP 需要改 DSH 的核心配置吗？',
          a: '一般不需要。MCP 服务在插件市场的连接设置里添加，或者由插件自己注册。具体字段和排错步骤见安装与 MCP 两篇教程。',
        },
        {
          q: '通知类插件收不到消息？',
          a: '先看插件有没有拿到发送权限、webhook 地址是否正确，再看它是不是只在特定事件（任务结束、报错）才触发。多数问题出在权限或地址上，不在 DSH。',
        },
      ],
      en: [
        {
          q: 'Does connecting MCP require editing DSH core configuration?',
          a: 'Usually not. The MCP server is added in the plugin market connection settings, or registered by the plugin itself. See the install and MCP guides for the exact fields and failure modes.',
        },
        {
          q: 'The notification plugin never sends anything.',
          a: 'Check that it has permission to send and that the webhook URL is right, then confirm it only fires on specific events (task finished, error raised). Most cases are permissions or the URL, not DSH.',
        },
      ],
    },
  },

  model: {
    choose: {
      zh: [
        '先看它支持哪些 provider 和协议。OpenAI 兼容的最通用；只支持单一厂商的，换模型那天就废了。',
        '关心成本就看它有没有 token 统计和上限。没有计数的路由插件，很容易在长会话里悄悄超预算。',
        '本地模型类插件对机器有要求（显存、内存、量化格式）。装之前确认跑得动，否则只会得到一个一直超时的通道。',
      ],
      en: [
        'Check which providers and protocols it supports. OpenAI-compatible is the most portable; single-vendor support dies the day you switch models.',
        'If cost matters, look for token accounting and a cap. A router without counters quietly exceeds budget in long sessions.',
        'Local-model plugins have hardware requirements (VRAM, RAM, quantisation format). Confirm your machine can run it, or you get a permanently timing-out channel.',
      ],
    },
    faq: {
      zh: [
        {
          q: '装多个模型插件会冲突吗？',
          a: '会。多个插件都想接管模型选择或注册同名 provider 时，最终生效的取决于加载顺序。只留一个主路由，其余的当显式备用。',
        },
        {
          q: '路由插件会不会把我的 key 发给别的服务？',
          a: '正常情况下只发给它配置的上游。要确认就去读它的请求代码。跨厂商转发、尤其是带「免费通道」的，意味着内容交给了第三方。',
        },
      ],
      en: [
        {
          q: 'Do multiple model plugins conflict?',
          a: 'Yes. When several try to own model selection or register the same provider name, load order decides. Keep one primary router and make the rest explicit fallbacks.',
        },
        {
          q: 'Can a router plugin send my key somewhere else?',
          a: 'Normally it only talks to the upstream it was configured with. To be sure, read its request code. Cross-vendor forwarding — especially anything advertised as a "free channel" — means your content goes to a third party.',
        },
      ],
    },
  },

  dev: {
    choose: {
      zh: [
        '给自己天天用的工具，先看维护状态：最近提交、issue 响应、有没有人报过数据损坏或误删。',
        '优先选只读的诊断类（日志、性能、检查），再考虑会改代码或跑构建的。',
        '会执行命令的插件要能看见它跑了什么。把输出吞掉的工具，在排错时反而增加成本。',
      ],
      en: [
        'For something you will use daily, check maintenance first: last commit, issue response, whether anyone reported data loss or accidental deletion.',
        'Prefer read-only diagnostics (logs, profiling, checks) before anything that edits code or runs builds.',
        'A plugin that runs commands must show you what it ran. One that swallows its output costs you more time than it saves.',
      ],
    },
    faq: {
      zh: [
        {
          q: '这些插件会影响 DSH 本身的稳定性吗？',
          a: '插件和宿主跑在同一个进程里，崩溃或死循环会把 DSH 一起带走。装之前先在单独的 profile 里试，不要直接上主力环境。',
        },
        {
          q: '代码审查类插件能替代人工 review 吗？',
          a: '不能。它擅长抓重复模式和明显缺陷，对业务意图和跨文件上下文的判断仍然要靠人。当第一遍筛子用，别当结论。',
        },
      ],
      en: [
        {
          q: 'Can these plugins destabilise DSH itself?',
          a: 'Plugins share the host process, so a crash or an infinite loop takes DSH with it. Try them in a separate profile instead of your main environment.',
        },
        {
          q: 'Can code-review plugins replace human review?',
          a: 'No. They are good at repeated patterns and obvious defects; intent and cross-file context still need a person. Use them as a first pass, not as the verdict.',
        },
      ],
    },
  },

  knowledge: {
    choose: {
      zh: [
        '先确认数据从哪来、要不要落地：直连数据库的插件通常需要长期凭据，导入式的一次性同步风险更小。',
        '处理大文件（PDF、CSV）的插件要能设上限，否则一次误操作就把整个目录塞进上下文。',
        '需要引用的场景，优先选保留来源位置的（页码、行号、URL）。不保留位置的结论没法核对。',
      ],
      en: [
        'Check where the data comes from and whether it has to persist. Direct database connections need long-lived credentials; an import-and-sync once is lower risk.',
        'Plugins that ingest large files (PDF, CSV) need a size cap, or one wrong setting dumps an entire directory into the context window.',
        'If you need to cite anything, prefer plugins that keep the source location — page, line, URL. A conclusion without a location cannot be checked.',
      ],
    },
    faq: {
      zh: [
        {
          q: '能把整个知识库都喂给 DSH 吗？',
          a: '不建议。上下文有硬上限，全量塞进去只会挤掉当前任务真正需要的信息。按主题分库、按需检索更实际。',
        },
        {
          q: '图表类插件需要额外依赖吗？',
          a: '有的会带本地渲染依赖，首次安装可能要下载几十 MB。装之前看 README 的依赖说明，离线环境尤其要注意。',
        },
      ],
      en: [
        {
          q: 'Can I feed the whole knowledge base into DSH?',
          a: 'Not advisable. The context window has a hard limit, and dumping everything in only crowds out what the current task needs. Split by topic and retrieve on demand.',
        },
        {
          q: 'Do chart plugins need extra dependencies?',
          a: 'Some ship local rendering dependencies and may download tens of megabytes on first install. Read the dependency notes in the README, especially for offline setups.',
        },
      ],
    },
  },

  fun: {
    choose: {
      zh: [
        '这类插件代码量小、更新随意，出问题的成本低，但也没人为稳定性负责。别装进你要长期跑任务的 profile。',
        '会持续动画或轮询的（宠物、壁纸）注意它对 CPU 和电量的影响，笔记本上尤其明显。',
        '想摸清 DSH 的界面扩展能力，从这里挑一个最简单的读源码，比通读文档快。',
      ],
      en: [
        'These are small, loosely maintained and cheap to break — but nobody is accountable for stability. Keep them out of the profile you run long tasks in.',
        'Anything that animates or polls continuously (pets, wallpapers) costs CPU and battery, noticeably so on a laptop.',
        'To understand DSH\'s UI extension surface, read the source of the simplest one here. It is faster than reading the docs.',
      ],
    },
    faq: {
      zh: [
        {
          q: '娱乐插件会影响模型回答质量吗？',
          a: '一般不会，它主要动界面。除非它往系统提示里注入内容，那就有可能改变模型行为——想确认就搜代码里有没有改提示词的地方。',
        },
        {
          q: '能同时装几个？',
          a: '技术上不限，但同时开多个带动画的插件会让页面明显变卡。日常留一个就够。',
        },
      ],
      en: [
        {
          q: 'Can a fun plugin change answer quality?',
          a: 'Usually not — it touches the interface. The exception is a plugin that injects into the system prompt, which can change model behaviour; search its source for prompt assembly if you want certainty.',
        },
        {
          q: 'How many can I install at once?',
          a: 'There is no hard limit, but several animated plugins at the same time make the page visibly sluggish. One is enough for daily use.',
        },
      ],
    },
  },
};
