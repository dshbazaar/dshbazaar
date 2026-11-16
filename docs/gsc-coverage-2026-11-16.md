# GSC 覆盖率导出解读（2026-11-16）

数据来自 `dshbazaar.io-Coverage-2026-11-16.zip`，导出时间 2026-11-15 17:25，统计窗口 2026-11-09 至 2026-11-13。压缩包只有汇总，没有 URL 明细：

- `Chart.csv`：按天的已收录/未收录/展示
- `Critical issues.csv`：未收录原因汇总
- `Non-critical issues.csv`：空
- `Metadata.csv`：`Sitemap = All known pages`

## 1. 总量

| 日期 | 已收录 | 未收录 | 展示 |
|---|---:|---:|---:|
| 2026-11-09 | 1,300 | 761 | 9 |
| 2026-11-10 | 2,415 | 275 | 793 |
| 2026-11-11 | 2,415 | 275 | 1,132 |
| 2026-11-12 | 2,415 | 275 | 595 |
| 2026-11-13 | 2,415 | 275 | 461 |

- Google 已知 URL：**2,690**
- 已收录：**2,415（89.8%）**
- 未收录：**275（10.2%）**
- 11-10 之后收录数稳定在 2,415，说明不是持续掉收录，而是一批 URL 没进来。
- 展示从 11-11 的 1,132 回落到 11-13 的 461，只有 5 天数据，不能据此判断趋势；导出里没有点击和 CTR。

## 2. 275 条未收录的构成

| 原因 | 来源 | 页面数 | 占未收录 | 含义 |
|---|---|---:|---:|---|
| Not found (404) | Website | 32 | 11.6% | 站内历史 URL 返回 404，是唯一明确的错误 |
| Discovered – currently not indexed | Google systems | 172 | 62.5% | Google 知道 URL，但还没安排抓取 |
| Crawled - currently not indexed | Google systems | 71 | 25.8% | 抓了，但判断不值得收录 |

### 32 个 404：真实错误，但量不大

导出没有给出 URL 明细。我们拿 `.indexnow-urls.json` 里历史提交过的 1,884 条 URL 和当前构建对比：

- **72 条**不在当前 sitemap 里；
- 其中 **24 条**页面仍存在（retained，刚被策略移出 sitemap，不是 404）；
- **48 条**页面不存在，对应 **24 个仓库 × 2 种语言**。

对 24 个仓库逐个查 GitHub：

- 4 个是**同名包去重/仓库改名**，已加跳转：
  - `Lxiayu/DshCockpit` → `zoe1nan/dsh-cockpit`
  - `dream12347/dsh-session-manager` → `hkkz9522/dsh-session-manager`
  - `kingcharleslzy-ai/dsh-qwen-studio` → `kingcharleslzy-ai/DSH-Spicy`
  - `evolving-foundry/agentbundle` → `ARSI-LAB/agentbundle`
- 3 个仓库已删除（404）：`JimLiu/baoyu-design`、`LiuJunheng/DeepSeekHarnessGreen`、`huaizhuanghub/dsh-persona-dafeiyu`
- 1 个仓库已归档：`ManoloRemiddi/augmentor-dsh-extension-plugin`
- 其余 17 个仓库仍存在、未归档，但本地提交的 `.catalog-state.json` 没有它们；已补进 state，下一次扫描会把它们重新作为 retained 页面收回来。

这 48 条历史 URL 与 GSC 的 32 条不是一一对应：GSC 只统计被 Google 发现过的 URL，而且导出不带明细。能确定的是，**404 主要来自仓库改名、删除/归档和同名包去重**，不是站点路由坏了。

### 172 个 Discovered：不是错误，是抓取预算

这 172 条 Google 已经知道，但还没抓。常见原因是：

- 页面在 sitemap 里，但站内入口很浅；
- 页面数量多、优先级低（标签页、retained、分页）；
- 站点权重还不够，Google 选择先抓更重要的页面。

本次已经做的对应动作：

- retained 页 `noindex,follow` 并移出 sitemap（线上快照有 406 个 retained，双语 812 个 URL）；
- 标签页分页，不再一个标签页渲染几百张卡；少于 8 个插件的标签页 `noindex,follow` 并移出 sitemap（tag URL 从 362 降到 236）；
- 增加 12 篇教程、100 条编辑点评、同分类/同作者内链；
- 新增 `/badge/` 回链入口。

### 71 个 Crawled - currently not indexed：内容质量问题

抓了但没收，通常意味着 Google 认为页面价值不够或和别的页面太像。对这个站来说，最可能是：

- 只有 GitHub README 的插件页，和 GitHub 原页重复；
- 标签页只是卡片列表（现已对 < 8 个插件的 63 个标签、126 个双语 URL noindex）；
- 同一个插件的双语页内容几乎一样。

本次已经做的对应动作：

- 100 条编辑点评，给头部插件加“只有本站才有”的判断；
- 英文页中文占比 ≥ 60% 时 `noindex,follow`，不再让英文搜索结果看到中文壳；
- 分类页编辑导语；
- 详情页同分类/同作者/相关教程内链。

## 3. 本次针对 GSC 的修复

- `.catalog-state.json`：1,092 → 1,398 条，补入当前 catalog 的全部仓库和 20 个仍存在但丢失的仓库。
- `config/redirects.mjs`：加 4 组已知改名/去重跳转（meta-refresh + canonical + noindex）。
- `404.html`：说明“改名/删除/归档/同名包取代”四种原因，提供搜索、分类和教程入口，并加 `noindex`。
- 索引策略：retained 和中文为主的英文页 noindex，sitemap 只保留可索引 URL（当前 2,309 条，其中插件页 1,943 条、标签页 236 条）。
- 内容：12 篇教程、100 条编辑点评。

## 4. 接下来怎么验证

1. 部署后确认 3 组跳转页返回 200 且 meta refresh 指向新页；旧 URL 不再是 404。
2. 在 GSC 的 404 报告里点“验证修复”；Google 会重新抓取这些 URL。
3. 重新提交 `sitemap.xml`，观察 2–4 周：
   - 404 应下降；
   - `Discovered` 可能先上升再下降，因为 sitemap 变小但内链变多；
   - `Crawled - currently not indexed` 取决于编辑点评和内容质量，短期不会立刻归零。
4. 如果要精确到 URL，需要在 GSC 里分别点开三个问题 → 导出“示例/所有页面”CSV；当前汇总包没有 URL 列表。

## 5. 结论

- 这不是惩罚，也不是大面积掉收录：**89.8% 已收录**，且 11-10 后稳定。
- 真正要修的是 **32 个 404**；已处理已知的改名/去重，删除/归档的只能等 Google 自然移除。
- 172 + 71 是抓取预算和内容质量的问题，本次的 noindex、sitemap 瘦身、教程和编辑点评就是针对它们；需要 2–4 周看效果。
