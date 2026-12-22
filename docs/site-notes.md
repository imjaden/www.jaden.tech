# jaden.tech · 站点事实与操作细则

> 由根 `AGENTS.md` 外移（2026-12-11，hermes-manager A3 件）。`AGENTS.md` 只留三档边界与一屏速查，
> 细节、页面清单与运维步骤放在这里。两者冲突时以 `AGENTS.md` 的边界为准。

## 一 页面清单

| 文件 | 说明 | 所有权 |
|---|---|---|
| `index.html` | 主页（zh/en 自动 i18n；一条 icon band：Intfocus / Cloudwise / BMI-Tracker / Tokens-Tracker / 今日诗词） | 本仓 |
| `wechat.html` | 朋友圈背景生成器（3:5，1080×1800px，5 套配色） | 本仓 |
| `bmi-tracker.html` | DailyTracker 看板（2026-09-06 由 `daily-tracker.html` 改名，历史引用已收敛） | **daily-tracker 整页覆盖** |
| `daily-poetry.html` | 每日诗词页 | **script-miner 整页覆盖** |
| `status.html` + `data/site-status.json` | 可访问性与更新时效状态页（每日两次探测快照） | **script-miner `projects/status-page`** |
| `tokens-tracker/index.html` + `data/dashboard.js` | 内部看板镜像（投影 + 去敏 + 掩码） | 本仓 `scripts/tokens-tracker-mirror.py` |
| `sync-status.html` + `data/sync-status.json` | 同步面状态页 | 本仓 `scripts/sync-status-gen.py` |
| `config/sync-manifest.json` | 同步面契约清单（5 件产物，唯一真值） | 本仓 |

`daily-tracker-archive-*.html` 已于 2026-11-20/21 退役：manifest / `site_chrome` / 状态页去除，上游停发并撤卡片，文件本体已删（线上 404）。

## 二 部署与缓存

- push `main` → GitHub Pages 自动发布到 `www.jaden.tech`；自定义域名由 `CNAME` 承载。
- 静态资源全部带 `?t=<unix>` 戳；改任一资产后跑 `python3 scripts/timestamp-manager.py force`，
  `index.html` 与 `wechat.html` 必须同戳。URL `?t=` 刷新用 `history.replaceState`，不重载页面。
- gitee 镜像仓同步范式（既有授权动作）：`git fetch gh main && git reset --hard gh/main && git push --force origin HEAD:master`。

## 三 站点外壳（`.jt-home` / `.jt-gh`）

- 2026-11-21 起两个上游都**原生输出**外壳：daily-tracker 对 `bmi-tracker.html`，script-miner 对 `daily-poetry.html`。
- 因此本仓零注入，原 `site-chrome-refresh` cron 已删除；`scripts/site_chrome.py` 退为手工抢修工具
  （已含 `.jt-home` / `.jt-gh` 的页面直接跳过；上游拥有的页面保持逐字节不变）。
- `--paths` 是受管清单的唯一来源；任一面板丢按钮，夜间链仍会转红。
- 首页按钮来自 `scripts/chrome_assets.py`（40×40、`right:10px`、`box-sizing:border-box`，`#fff`）。

## 四 SSL

```bash
python3 scripts/ssl-manager.py --dns          # 签发（certbot 手动 DNS 挑战）
python3 scripts/ssl-manager.py --check-remote # 查线上到期
python3 scripts/ssl-manager.py --list         # 列本地证书
```

证书落本地 `certs/YYYYMMDD/`（仓外，不发布）；fullchain + privkey 上传到注册商 SSL 控制台（人工步骤，细节留仓外）。
域名：`www.jaden.tech`、`cloudwise.archived.jaden.tech`、`intfocus.archived.jaden.tech`。

## 五 首屏与站点特性

- 首屏 hero 走 `<picture>`：avif → webp → jpg；body 预设底色 `#b0b2b8`。
  竖屏（含手机）同样 `object-fit: cover`：高度撑满视口、宽度自动裁切（2026-12-22 用户裁定；原 `max-aspect-ratio:1/1`
  的 contain 覆写已删，S31 钉住，否则上下露 LQIP 模糊带）。
- 诗词只拉当日标题索引 `static/js/poetry-titles-YYYYMM.js`（月包留给 `daily-poetry.html`）；
  `scripts/poetry-titles-gen.py` 从月包派生，新月包落地后须重跑（`--check` 判同步）。
- Logo：八边形（webp 130px），点击切微信二维码，60s 自动回退。
- GitHub 角标：固定右上，SVG octocat + hover 挥手动画。
- Footer：ICP 备案链接 沪ICP备20021619号-1。
- `wechat.html`：html2canvas 改为点击导出时才注入 CDN。

## 六 门禁口径

```bash
python3 scripts/perf-check.py                    # 体积预算 + 首屏请求集 + ?t= 一致
python3 scripts/portal-check.py --mode post      # 25/25（S1–S31）
python3 scripts/portal-check.py --selftest       # 32/32（内嵌变异 49 条）
python3 scripts/sync-check.py                    # rc=0 全绿 / rc=1 过渡态
python3 scripts/sync-check.py --selftest         # 28/28
python3 scripts/tokens-tracker-mirror.py --selftest  # 58/58
python3 scripts/sync-status-gen.py --selftest    # 19/19
```

`LIVE_ANOMALY` 守卫是**词法近似**、不是 JS 解析器：唯一赋值形态由生成侧（内部看板生成器的硬编码前缀）
+ `_serialize`(=json.dumps) 保证；计算型键名（`fromCharCode` / `["LIVE","_","ANOMALY"].join("")`）不在判据内，
会静默透传且无外层兜底。改生成侧写法前先读这一段。

## 七 台账归属

- `review-log.md`、`.review-level.yaml`、`documents/` 外置到私有台账仓；本仓工作树保留副本作为 review 写入缓冲，
  但**不再被 git 跟踪**（`.gitignore` + `portal-check` **S24** 双钉）。同步用该私有仓自己的 `sync.py`。
- 边界：外置只做到「不再新增公开」，**不回收历史** —— 2026-11-16 前的提交仍可匿名读取（含台账原文），已流出副本不可回收。
- 红线：台账若要写入凭据 / 真实姓名 / 私人联系方式，必须先做历史改写再写（另需一次性授权）。
- 本地台账 = `cache/draft/TODO-<date>.md`；轮转用 `scripts/draft-rotate.py`（旧档进 `cache/archived/draft/`，完成节不丢）。

## 八 其他

- 静态资产在 `static/css/`、`static/js/`、`static/img/`。
- Python 脚本是开发工具，不随站点发布。
- 跨仓协同锚点：daily-tracker（bmi 产物）、script-miner（诗词 + 状态页）、hermes-manager（镜像数据源与 hm 工具链），
  转交件在 `cache/forwarded/` 与 `documents/handoff/`。

## 九 状态页语义（易误读）

`data/site-status.json` 的顶层 `status` 是**聚合值**：任一 component 降级 ⇒ 整体 `degraded`。
判断本站是否可用，要看 `components` 里的 `GitHub Pages` 与 `个人主页` 两项，不要只看顶层。
2026-12-11 09:06 快照即 `degraded`，成因是 `Agent Loop 实验室` 组分，与本站页面无关。

## 十 2026-12-11 裁定与红线

| 编号 | 议题 | 结论 | 依据 |
|---|---|---|---|
| D1 | draft 日切 cron | **已落地**：`*/30 7-23`（no_agent，cron `a26924c324a4`）跑 `scripts/draft-rotate-site.py` → 委托全局 `draft current`，幂等、只在轮转或失败时出声 | 22:00 收工合盖 ⇒ 夜间单点不可靠；34 拍任一成功即完成；语义与全局 CLI 同源（旧档整文件归档 + 合并标记 + 表头只算当日） |
| D2 | selftest 并入夜间链 / portal 门禁 | **驳回** | 夜间链是发布链，台账工具失败会污染发布判定；selftest 价值窗口只在改脚本时 |
| D3 | 预算继续抬高 | **驳回** | 已写死判据：`gz > 11,400`（余量 <5%）先查上游键面增长 |
| D4 | 代改 / 代推他仓 | **驳回（红线）** | 跨仓只登记 + 打印转交 prompt，落地归责任仓 |
| D5 | 给 draft 待办补 CL 编号 | **不做** | 上游 `(auto)` 豁免已使编号非阻断；当前待办 0 |
| D6 | 夜间核对缺 perf 断言 | **待实施**：夜间核对补 `perf-check rc=0` | 12-09 击穿后静默两天，夜间链 6 步不含 perf |

## 十一 首屏与加载体验（规范 v1 · 2026-12-22 用户裁定）

规范真源：`~/CodeSpace/hermes-manager/skills-governance/first-paint-and-loading-spec.md`（跨仓共用，v1）。
四层顺序：L0 框架（首帧 HTML 给 nav/背景）→ L1 主题（CSS 变量在首个 `<style>` 内）→ L2 结构（骨架/占位 + 文案）
→ L3 内容（数据后置水合，必须有 数据门 / 失败占位 / 重试上限）。

本仓的落地与判据（改首屏前先跑这两条）：

```bash
python3 scripts/perf-check.py          # V2：head 内同步 <script src> == 0（硬判据，V2_WARN_ONLY=False）
python3 scripts/portal-check.py --mode post   # S30 骨架/数据门/失败占位 · S31 hero 竖屏 cover 满屏（不得 contain）
```

- **现状（2026-12-22 晚，上游落地后）**：`index.html` 诗词卡片有骨架（`now-name is-loading` + 加载中…）；
  `tokens-tracker/` 有 `dash-loading` 占位 + `WEB_DATA_READY` 数据门 + `dash-unavailable` 失败占位（5s 超时自动重试）；
  `bmi-tracker.html` 的 chart.js 已带 `defer`（daily-tracker `bdc56d6`）；
  `daily-poetry.html` 已有首帧骨架（`.poem-skeleton.is-loading` + 数据门 + 失败/重试，script-miner `62e8c8d4`）。
- **两档期已结束**：`perf-check.py` 的 `V2_WARN_ONLY = False`，V2 为硬判据（先前两档期转档见提交 f4ce6c4）。

