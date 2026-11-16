# SEO 现状与下一步

最后更新：2026-11-15

## 一句话结论

技术 SEO 已经从「有没有」进入「值不值得收录」阶段。继续加 meta 标签的收益很小；接下来真正决定排名的是三件事：

1. 让程序化详情页产生**独特内容**，而不是复读 GitHub README；
2. 把 `/en/` 做成真正的英文页面，而不是英文界面 + 中文正文；
3. 拿到站外链接和品牌搜索，让 Google 有理由把 `dshbazaar.io` 当成这个生态的目录站。

2026-11-16 的 GSC 覆盖率导出解读见 [gsc-coverage-2026-11-16.md](gsc-coverage-2026-11-16.md)。

## 当前基线

- 每页：canonical、按可索引语言生成 hreflang、完整 OG/Twitter 卡片（含图片尺寸与 alt）、RSS 发现链接、`max-image-preview:large`。
- 结构化数据：`Organization`（每页）、`WebSite`（首页）、`CollectionPage` + `ItemList`（列表/标签/教程索引）、`SoftwareApplication` + `BreadcrumbList`（插件页）、`TechArticle`（教程）。
- 分页：列表、分类、标签都按 48 条分页，带自指 canonical 和上一页/下一页；少于 8 个插件的标签页 `noindex,follow` 并移出 sitemap。
- sitemap：pages / categories / plugins / tags 四个子图；插件页按仓库推送或编辑点评更新时间，编辑页按实际更新日期。
- 收录：IndexNow（Bing/Yandex）增量提交；Google 站点验证文件已部署。
- 内容：11 个分类有编辑导语；**12 篇手写教程**；**100 条编辑点评**；插件页渲染 README 的标题、链接、表格、引用和代码块。

## 本次已修

- 列表页 `<title>` 重复品牌；列表/分类/标签页的 description 从 13–28 字扩成带数量、头部插件名和排序说明的 90–155 字。
- 详情页标题加上 `DeepSeek Harness 插件` 语义，按长度缩短后缀、保留作者。
- 语言切换从「永远回首页」改为跳到同一路由的另一种语言。
- 补 `twitter:title/description/image`、`og:image:width/height/alt`、`og:locale:alternate`、`article:published_time/modified_time`。
- `SoftwareApplication` 增加 `@id`、`image`、`installUrl`、`softwareHelp`、`license`、`keywords`、`softwareRequirements`、`datePublished`；`TechArticle` 增加 `datePublished/dateModified/publisher`；`Organization` 每页输出。
- README 渲染器支持链接、引用、有序列表、表格、分隔线和标题锚点；站外链接统一 `nofollow noopener ugc`。
- 标签页从「一次渲染 700 张卡」改为分页。
- 分类页增加编辑导语；详情页增加编辑点评、同分类更多插件、相关教程；教程页增加继续浏览。
- 新增 `/zh/feed.xml`、`/en/feed.xml`；页脚增加 GitHub 和 RSS 入口。
- 生成 512×512 的 `assets/logo.png` 供 Organization 使用；头像补 `width/height` 和懒加载；搜索请求缓存加 120ms 防抖。
- 新增 `/zh/badge/`、`/en/badge/` 和 `assets/badge.svg`，给插件作者提供回链素材。
- 新增 7 篇教程：DSH 是什么、与 Claude Code/Cursor 的选型、插件开发、插件安全、错误码、按场景选插件、发布到 npm。
- 新增 `site/editorial.mjs` 编辑点评机制，前 100 条已写完；队列见 [`editorial-queue.md`](editorial-queue.md)。
- 新增 `scripts/seo-audit.mjs`：统计 retained、英文页 CJK 比例、缺失 README 和短描述，输出 `data/seo-audit.{json,csv}`。
- 新增 `config/seo-policy.mjs`：retained 页和「英文页但内容以中文为主」的页面 `noindex,follow`，并从 sitemap 移除；hreflang 只声明可索引语言。
- 新增 `config/redirects.mjs`：仓库改名时生成 meta-refresh + canonical 的旧 URL 页。

## P0 落地情况

### 1. 索引质量：已加策略，仍需 GSC 数据复核

已实现：

- retained 页面（已掉出每日抽样、只为旧链接保留）默认 `noindex,follow`，并从 sitemap 移除；页面仍可访问。
- `/en/` 详情页如果描述 + README 的汉字比例 ≥ 60%，默认 `noindex,follow`，hreflang 不再把它列为英文版本。
- 少于 8 个插件的标签页 `noindex,follow`，并从 sitemap 移除；它们仍可从详情页的话题标签进入。
- 两种策略都可用环境变量关掉：`DSH_MARKET_NOINDEX_RETAINED=0`、`DSH_MARKET_NOINDEX_CHINESE_EN=0`。
- 运行 `npm run seo:audit` 可以看当前会 noindex 多少页、哪些英文页中文占比最高；`npm run seo:audit:json` 额外写 JSON/CSV。

还需要你做的事：从 Search Console 导出 **Page indexing**，重点看：

- `Crawled - currently not indexed`：抽样 20 个未被 noindex 的插件页，确认是内容问题还是抓取预算问题；
- `Duplicate, Google chose different canonical`：核对仓库改名、大小写 URL；
- `Soft 404`：核对空分类和 retained；
- `Excluded by noindex`：确认只包含 `/search/`、retained 和有意排除的英文页。

有了这份数据再决定是否收紧策略；不要只凭感觉扩大 noindex。

### 2. 内容集群：已补 7 篇，继续补深

现有 12 篇覆盖：安装、更新/卸载、排错、MCP、市场索引、DSH 是什么、与 Claude Code/Cursor 的选型、插件开发、插件安全、错误码、按场景选插件、发布到 npm。

下一步优先补：

- DSH 本地模型与多模型路由（需要实测各家 provider 配置）；
- DSH 必装插件分场景清单（代码/写作/设计/数据/自动化各一篇，带真实安装与验证）；
- 插件权限与审批模型（把安全篇拆深）；
- 市场索引 format 1 的逐字段校验（把现有索引篇拆深）。

每篇仍然按：结论 → 命令/配置 → 常见错误 → FAQ → 相关插件/教程。不要为了 FAQ 结构化数据硬凑。

### 3. 编辑点评：前 100 条已完成

- 机制：`site/editorial.mjs` 按 `owner/repo` 合并；详情页渲染「编辑点评」，并参与 `dateModified` 和 sitemap `lastmod`。
- 已写 100 条，覆盖前 100 个仓库，包括 DSH 原生插件、清单仓库、课程站、桌面客户端和外部产品；每条都说明「它是什么 / 不是什么 / 安装前的一个限制」。
- 队列：`docs/editorial-queue.md` 保留为审计清单，后续新增的高 star 插件按同一标准继续补。
- 生成方式：逐条读取仓库 README/描述后写初稿，再做禁用词、长度和 repo 键校验；不要用模板套话批量生成。

### 4. 英文页策略：已实现保守版

- 描述 + README 汉字比例 ≥ 60% 的 en 页：`noindex,follow`，从 en sitemap 移除，hreflang 只保留 zh-CN + x-default。
- 页面仍可访问，并显示「文档以中文为主，英文页仅作参考」的说明。
- 如果之后对 Top 200 做了人工翻译，把对应条目从 noindex 列表里移除即可（策略按内容比例判断，不需要手工名单）。

### 5. 站外：素材已备，账号动作仍需手动

- 已加 `/badge/`：给插件作者提供 Markdown/HTML 徽章，链回插件页或首页。
- 仍需手动做：GSC/Bing 提交 sitemap；百度站点验证与 sitemap；发布 `dsh-bazaar` 到 npm；提交 awesome 清单、V2EX、即刻、少数派、Hacker News、Product Hunt。
- 请求头部插件作者在 README 里回链站点；这比再改一遍 title 有效。

### 6. 改名与 retained：机制已加

- `config/redirects.mjs`：填入 `旧 owner/repo -> 新 owner/repo`，构建时为两种语言生成 meta-refresh + canonical + `noindex` 的旧 URL 页。GitHub Pages 不能 301，这是静态托管下最好的退路；前面加 CDN 后可换成真 301。
- retained 页不再进 sitemap 且 `noindex`，避免 406 个孤岛页面稀释抓取预算；详情页的「同分类更多插件」给部分 retained 页补了站内入口。

## P1：值得排期

- 分类页加「怎么选」3 条 + 2 个常见问题，而不只是编辑导语。
- 每周「本周新增插件」页/RSS 摘要，给回访和抓取一个稳定入口。
- 每个插件生成 1200×630 的分享图（标题 + 作者 + star），提高社交点击。
- 用 Cloudflare 在前面加一层：301 重定向、缓存头、`X-Robots-Tag`、图片压缩；GitHub Pages 给不了这些。
- 给 Top 200 插件补 `screenshot`/`image` 和更完整的 `SoftwareApplication` 字段；没有真实评分不要加 `aggregateRating`。

## 指标与节奏

每周看一次：

- GSC：已收录页数、展示、点击、CTR、Top queries、`Crawled - currently not indexed` 数量；
- Bing Webmaster：IndexNow 提交成功率、抓取错误；
- Core Web Vitals：LCP/INP/CLS（详情页和列表页分开看）；
- 站内：RSS 订阅、GitHub 外链点击（若有统计）。

每月复盘一次：新增/下架/noindex 页面数、内容集群的收录与排名、外链来源、Top 100 插件页的 CTR。

## 不要做

- 不要买外链、不要批量生成 AI 垃圾页；这个目录已经有明显的程序化特征，再堆量会触发质量过滤。
- 不要给所有标签页 noindex；当前只对少于 8 个插件的标签页 noindex，其余保留。
- 不要给分页页 canonical 到第一页；当前自指 canonical 是对的。
- 不要伪造 `aggregateRating` 或 `review`；没有真实评分就不加。
- 不要把 `search` 页放开索引；它没有服务端结果，属于典型薄页。
