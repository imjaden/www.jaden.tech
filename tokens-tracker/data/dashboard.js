/* SYNC id=tokens-live producer=hermes-manager/dashboard-gen v=1 generated=2026-11-30T20:29:40+08:00 sha256=b88e0bdc4511c14d */
window.WEB_DATA_META = {
  "generated_at": "2026-11-30T20:29:40+08:00",
  "generator": "hub-build",
  "generator_version": "0f9e2e19",
  "max_age_ms": 86400000,
  "pages": [
    "dashboard"
  ]
};
window.DASHBOARD = {
  "board": {
    "counts": {
      "anomaly_total": 7,
      "doc_missing": 7,
      "idle": 0,
      "ledger_total": 75,
      "pickup": 0,
      "prompt": "【已过滤】6 条非白名单项目的异常明细（公开面不列）\n\n【任务】hermes-manager · HERMES-MANAGER-CL459\n【现状】台账状态=done；进度=[6/6]；最近更新=2026-11-30（距今 0.85 天）\n【异常】复盘文档缺失 —— 台账进度已到 [6/6]，但没有可读的复盘文档\n【期望】补齐该笔的复盘文档，或把台账状态回退到与实际一致的阶段（二选一，别只改状态）\n【验收】`（本地命令）` 中含该条且带复盘文档；板上该行不再标 doc-missing\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态",
      "prompt_count": 7,
      "skipped": 17,
      "timeout": 0,
      "total": 58,
      "unknown": 0
    },
    "note": "台账 75 条 · 可判定任务 58 条（跳过无闭环编号 17 条）· 异常 7 条（0 超时 / 7 文档不全 / 0 搁置）",
    "rows": [
      {
        "number": "HERMES-MANAGER-CL459",
        "project": "hermes-manager",
        "status": "done",
        "level": "critical",
        "progress": "[6/6]",
        "updated_at": "2026-11-30",
        "signals": [
          "doc-missing"
        ],
        "desc": "**其他项目 v3.9 收编落地（tpl `87741509` → `f…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL473",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**消息通道 24h 复盘驱动的两条收敛（CL473）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL461",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**Task 页统计与趋势迁 Dashboard（探讨1-B）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL462",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**pitfalls 清单进 HM 知识库 group=ops（探讨2-A）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL463",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**`（本地命令）` + projects.html…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL460",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**登记 ai-agent role 到 `-project.ya…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL349",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**消息通道实机联调 + 主菜单 TODO 入口**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL449",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**72b49573/37ffa6f8 事后登记 + web-console 三…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL336",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**SEC-571-16：深探 key 轮换**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL337",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**AC-4：镜像守卫跨仓执行**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL338",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**P6 判读：消息通道通知降噪 24h 取证**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL149",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**§C3 实证段补「正例样本」+ §C2 一句口径**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL161",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**观察项：`（本地命令）` 的 `loop_id`⇒stric…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL141",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**TC15 首屏工具表断言间歇性红（全量门禁不可信）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL150",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**C3 首次真实触发核验（观察项，不立项）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL403",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**`discover_base` 多实例归属确定化（同端口双栈/SO_REUS…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL404",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**巡检 job 覆盖核对**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL408",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**AGENTS.md 治理实施清单（A1–A7 独立任务登记，未开工）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL413",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**A1 daily-checker AGENTS.md 三档对齐（转交件已出，…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL414",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**A2 其他项目 AGENTS.md 三档对齐（转交件已出，…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL420",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**jv index 跨仓清单汇总（设计待批，未开工）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL434",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**知识站按 其他项目 v3.8 规范对齐：标题/滚动/省略号/宽度回收…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL435",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**转交件对账回填 3 份 + 其他项目 宽度提案（CL435）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL436",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**模型与降级链路纳入知识站（CL436）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL466",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL466 · CL464/CL465 审计 findings 整改（F-1…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL469",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL469 · 项目 role 覆盖信号 S5（探讨3 增项）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL468",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL468 · CL464–CL467 三轮审计记录归档 + 判据表精度修订…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL470",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL470 · CL469 审计两项阻断整改（S5-2 取 max + 自动…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL471",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL471 · CL469 审计 🟢 三项清理（HM_BIN 可配 / 沙箱…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL472",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL472 · 自动笔免号判据收紧（前缀白名单 + 精确后缀 + 两处同源）…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL474",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL474 · 评审 🟢 三项（O-1/O-2/O-3）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL475",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL475 · 转交件：镜像掩码/守卫同源（tokens-tracker 冻…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL476",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL476 · CL474/475 审计 findings（SEC-1..S…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL477",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL477 · 转交件订正（SEC-5/SEC-6/SEC-8）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL478",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL478 · 转交件 §9 长期约束（board.counts 键面变动须…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL479",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL479 · CL476-478 审计 F-1..F-5**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL480",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 20:20",
        "signals": [],
        "desc": "**CL480 · 归档 CL476-478 审计报告（CONDITIONAL …",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL022",
        "project": "llm-radar",
        "status": "active",
        "level": "ok",
        "progress": "[5/6] 实现审计",
        "updated_at": "2026-11-30 19:43",
        "signals": [],
        "desc": "**文档 frontmatter 存量缺键 12 条**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL264",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL264 15 号并入台账口径两类判据（缺复盘…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL259",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL259 向 其他项目 回灌 layo…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL269",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL269 其他项目 卡补「活跃项目…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL270",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL270 git-status 卡改「两类清单…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL205",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL205 gold DNS hang 根因未消…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL290",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL290 macOS 资源监控项 resour…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL291",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-11-30 17:42",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL291 全量套件间歇 ERROR：test_…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL021",
        "project": "llm-radar",
        "status": "done",
        "level": "ok",
        "progress": "[6/6]",
        "updated_at": "2026-11-30",
        "signals": [],
        "desc": "**chromedriver 跟随 Chrome 自更新**",
        "copy_cmd": "（本地命令）"
      }
    ],
    "status": "ok"
  },
  "caliber": "口径：四域指标由本机 Dashboard 生成器按 C1 新口径聚合（独占会话归因 + 共享池单列 + 上限 + model 分布）。公开镜像只列白名单项目的任务行与聚合数字，不列项目明细与本地命令。",
  "cards": [
    {
      "key": "task_doc",
      "label": "Task 复盘文档",
      "level": "critical",
      "action_label": "复制补记 Prompt",
      "value": "7 条缺文档",
      "note": "到 [6/6] 但无可用 retro 文件",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】有 7 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：有 7 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：闭环缺最后一笔就不算完成；台账判 done 的判据里含 retro 件，缺件会让「已收口」变成假绿\nHow：用 `（本地命令）` 列出这些任务键，逐个确认 retro 文档是否真的不存在（而不是换了路径），再决定补文档还是补台账登记；不要凭空新造复盘内容\nHow much：1 次只读列举 + 每缺件 1 次补记；补记属写操作，须我点头"
    },
    {
      "key": "memory_usage",
      "label": "Memory 使用率",
      "level": "critical",
      "action_label": "复制审计 Prompt（零写入）",
      "value": "最高 100.0%（ops MEMORY）",
      "note": "预警 ≥85.0% / 超限 ≥95.0%",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】ops MEMORY 的 memory 使用率 100.0%（上限 2200 字符）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：ops MEMORY 的 memory 使用率 100.0%（上限 2200 字符）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：记忆满了会挤掉旧条目：写入被截断 ⇒ 后续会话读不到关键约定，且失败是静默的\nHow：先跑 `（本地命令）`（dry-run，零写入）看可合并项，再给压缩建议；不要直接覆写 MEMORY/USER 文件\nHow much：1 次 dry-run 审计；确认后压缩属写操作，须我点头"
    },
    {
      "key": "task_timeout",
      "label": "Task 实施进度",
      "level": "ok",
      "action_label": "复制排查 Prompt",
      "value": "0 / 58 超时",
      "note": "阈值 >1.5h（自最近一次步骤推进起算）· 全台账口径",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】台账里有 0/58 个任务超过 1.5h 没有步骤推进\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：台账里有 0/58 个任务超过 1.5h 没有步骤推进\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：超时任务会占住队列、拖住复盘与收口；但卡住的原因可能是等授权、等窗口或真跑飞了\nHow：先跑 `（本地命令）` 定位超时任务键，再看每条停在哪个步骤（[N/6]）与最后一次动作时间；只读判断，不要直接改台账\nHow much：1 次只读查询；如需推进某条，走「开工 <编号>」，任何写操作须我点头"
    },
    {
      "key": "session_usage",
      "label": "Session 使用率",
      "level": "ok",
      "action_label": "",
      "value": "无在跑会话",
      "note": "0 条在跑会话 ≥75%（预警）/ ≥90%（超限）；usage = 累计 tokens ÷ 一次预算 ⇒ 是倍数不是剩余容量（含已结束会话最高 545.9%）",
      "copy_cmd": "（本地命令）",
      "prompt": ""
    }
  ],
  "default_range": "7",
  "ranges": {
    "30": {
      "days": 30,
      "label": "近 30 天",
      "domains": [
        {
          "key": "task",
          "label": "Task",
          "window": "近 30 天 · filename_date 窗 20251027~（域 = registered 注册项目）",
          "headline": "42 个任务键在账上，31 个会话已到 refs 上限（5）；未归属 785 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "42",
              "raw": 42,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥816.0",
              "raw": 114.600284,
              "note": "独占 $75.0664（658 会话）/ 共享池 $39.5339（88 会话，单列不重复计）；旧口径 Σ $11.1409 已弃用（2026-09-29 后移除）"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "31",
              "raw": 31,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 36"
            },
            {
              "label": "未归属件",
              "value": "785",
              "raw": 785,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "14.3%",
              "raw": 14.26,
              "note": "真值 ¥5,721.96 ≈ $803.65（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1835 件）；model 来源: 信封 643 / 顶层 452 / 未记录 740",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "760",
                  "raw": 760
                },
                {
                  "label": "unrecorded",
                  "value": "740",
                  "raw": 740
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "261",
                  "raw": 261
                },
                {
                  "label": "deepseek-flash",
                  "value": "56",
                  "raw": 56
                },
                {
                  "label": "mimo-v2.5-pro",
                  "value": "17",
                  "raw": 17
                },
                {
                  "label": "deepseek-v4-flash + deepseek-v4-pro",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "阶段分布（件）",
              "note": "6 步闭环阶段；按阶段汇总入域件数",
              "rows": [
                {
                  "label": "设计评审",
                  "value": "396",
                  "raw": 396
                },
                {
                  "label": "实现审计",
                  "value": "348",
                  "raw": 348
                },
                {
                  "label": "dev 实施",
                  "value": "331",
                  "raw": 331
                },
                {
                  "label": "收尾复盘",
                  "value": "274",
                  "raw": 274
                },
                {
                  "label": "方案",
                  "value": "244",
                  "raw": 244
                },
                {
                  "label": "ops 核查",
                  "value": "242",
                  "raw": 242
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥79.3",
                  "raw": 11.140904
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "60,342,587",
                  "raw": 60342587
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "1,337,012,480 / 1,397,355,067 ≈ 95.7%",
                  "raw": 95.68
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done-exempt",
                  "value": "21",
                  "raw": 21
                },
                {
                  "label": "active",
                  "value": "11",
                  "raw": 11
                },
                {
                  "label": "done",
                  "value": "10",
                  "raw": 10
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 4.89M tokens（¥11.3），近 7 日合计 49.19M，运行中 1 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "4.89M",
              "raw": 4894013,
              "note": "in+out+reasoning · cache_read 217.65M · ¥11.3"
            },
            {
              "label": "近 7 日合计",
              "value": "49.19M",
              "raw": 49191811.0,
              "note": "7 自然日 · 含今日（部分日）"
            },
            {
              "label": "运行中任务",
              "value": "1",
              "raw": 1,
              "note": "跨项目 active 态（与 Task 页同口径）；单表明细见 Task 页"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "11-24",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-25",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-26",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-27",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-28",
                  "value": "5.19M",
                  "raw": 5186203
                },
                {
                  "label": "11-29",
                  "value": "39.11M",
                  "raw": 39111595
                },
                {
                  "label": "11-30",
                  "value": "4.89M",
                  "raw": 4894013
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 30 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "2347 个会话花了 ¥523.2，cache 命中 97.4% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "2,347（11）",
              "raw": 2347,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥523.2",
              "raw": 73.479218,
              "note": "本地会话库 sessions 真源；原值 $73.4792"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "204,488,782",
              "raw": 204488782,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "7,786,551,550 / 7,991,040,332 ≈ 97.4%",
              "raw": 97.44,
              "note": "会话级不重复计数；其中 36 个到点会话占 33.0%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "2,250",
                  "raw": 2250
                },
                {
                  "label": "deepseek-flash",
                  "value": "69",
                  "raw": 69
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "13",
                  "raw": 13
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "10",
                  "raw": 10
                },
                {
                  "label": "mimo-v2.6-pro",
                  "value": "5",
                  "raw": 5
                }
              ]
            },
            {
              "title": "Profile 成本 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "¥336.4",
                  "raw": 47.246869
                },
                {
                  "label": "review",
                  "value": "¥120.4",
                  "raw": 16.907228
                },
                {
                  "label": "personal",
                  "value": "¥36.4",
                  "raw": 5.110861
                },
                {
                  "label": "dev",
                  "value": "¥20.4",
                  "raw": 2.863222
                },
                {
                  "label": "personal-private",
                  "value": "¥5.5",
                  "raw": 0.77065
                },
                {
                  "label": "summarizer",
                  "value": "¥2.7",
                  "raw": 0.372739
                },
                {
                  "label": "default",
                  "value": "¥1.5",
                  "raw": 0.207649
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 100.0%（ops MEMORY），3 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（ops MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 3 + 预警 5 + 健康 8"
            },
            {
              "label": "超限 ≥95%",
              "value": "3",
              "raw": 3,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "5",
              "raw": 5,
              "note": "治理阈值（同 memory-health）"
            }
          ],
          "analysis": [
            {
              "title": "使用率 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops MEMORY",
                  "value": "100.0%",
                  "raw": 100.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "97.0%",
                  "raw": 97.0
                },
                {
                  "label": "review MEMORY",
                  "value": "96.0%",
                  "raw": 96.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "94.0%",
                  "raw": 94.0
                },
                {
                  "label": "ops USER",
                  "value": "94.0%",
                  "raw": 94.0
                },
                {
                  "label": "personal USER",
                  "value": "90.0%",
                  "raw": 90.0
                },
                {
                  "label": "personal-private MEMORY",
                  "value": "88.0%",
                  "raw": 88.0
                },
                {
                  "label": "personal-private USER",
                  "value": "87.0%",
                  "raw": 87.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "ops MEMORY",
                  "value": "2191/2200 字符 (100.0%)",
                  "raw": 100.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "2141/2200 字符 (97.0%)",
                  "raw": 97.0
                },
                {
                  "label": "review MEMORY",
                  "value": "3063/3200 字符 (96.0%)",
                  "raw": 96.0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "60 条定时任务（56 在跑），3 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "60（56 / 4）",
              "raw": 60,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "3",
              "raw": 3,
              "note": "failure_streak；另有 3 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "55",
                  "raw": 55
                },
                {
                  "label": "error",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "-",
                  "value": "2",
                  "raw": 2
                }
              ]
            },
            {
              "title": "连续失败 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops tokens-tracker-mirror",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops nightly-chain-verify",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops status-page-refresh-am",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "Profile 分布",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "52",
                  "raw": 52
                },
                {
                  "label": "personal",
                  "value": "5",
                  "raw": 5
                },
                {
                  "label": "default",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "personal-private",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "review",
                  "value": "1",
                  "raw": 1
                }
              ]
            }
          ]
        }
      ]
    },
    "7": {
      "days": 7,
      "label": "近 7 天",
      "domains": [
        {
          "key": "task",
          "label": "Task",
          "window": "近 7 天 · filename_date 窗 20251027~（域 = registered 注册项目）",
          "headline": "14 个任务键在账上，31 个会话已到 refs 上限（5）；未归属 785 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "14",
              "raw": 14,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥816.0",
              "raw": 114.600284,
              "note": "独占 $75.0664（658 会话）/ 共享池 $39.5339（88 会话，单列不重复计）；旧口径 Σ $6.4711 已弃用（2026-09-29 后移除）"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "31",
              "raw": 31,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 36"
            },
            {
              "label": "未归属件",
              "value": "785",
              "raw": 785,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "177.9%",
              "raw": 177.94,
              "note": "真值 ¥458.55 ≈ $64.40（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1835 件）；model 来源: 信封 643 / 顶层 452 / 未记录 740",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "760",
                  "raw": 760
                },
                {
                  "label": "unrecorded",
                  "value": "740",
                  "raw": 740
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "261",
                  "raw": 261
                },
                {
                  "label": "deepseek-flash",
                  "value": "56",
                  "raw": 56
                },
                {
                  "label": "mimo-v2.5-pro",
                  "value": "17",
                  "raw": 17
                },
                {
                  "label": "deepseek-v4-flash + deepseek-v4-pro",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "阶段分布（件）",
              "note": "6 步闭环阶段；按阶段汇总入域件数",
              "rows": [
                {
                  "label": "设计评审",
                  "value": "396",
                  "raw": 396
                },
                {
                  "label": "实现审计",
                  "value": "348",
                  "raw": 348
                },
                {
                  "label": "dev 实施",
                  "value": "331",
                  "raw": 331
                },
                {
                  "label": "收尾复盘",
                  "value": "274",
                  "raw": 274
                },
                {
                  "label": "方案",
                  "value": "244",
                  "raw": 244
                },
                {
                  "label": "ops 核查",
                  "value": "242",
                  "raw": 242
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥46.1",
                  "raw": 6.471054
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "35,707,711",
                  "raw": 35707711
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "861,573,248 / 897,280,959 ≈ 96.0%",
                  "raw": 96.02
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "active",
                  "value": "11",
                  "raw": 11
                },
                {
                  "label": "done",
                  "value": "3",
                  "raw": 3
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 4.89M tokens（¥11.3），近 7 日合计 49.19M，运行中 1 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "4.89M",
              "raw": 4894013,
              "note": "in+out+reasoning · cache_read 217.65M · ¥11.3"
            },
            {
              "label": "近 7 日合计",
              "value": "49.19M",
              "raw": 49191811.0,
              "note": "7 自然日 · 含今日（部分日）"
            },
            {
              "label": "运行中任务",
              "value": "1",
              "raw": 1,
              "note": "跨项目 active 态（与 Task 页同口径）；单表明细见 Task 页"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "11-24",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-25",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-26",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-27",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "11-28",
                  "value": "5.19M",
                  "raw": 5186203
                },
                {
                  "label": "11-29",
                  "value": "39.11M",
                  "raw": 39111595
                },
                {
                  "label": "11-30",
                  "value": "4.89M",
                  "raw": 4894013
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 7 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "337 个会话花了 ¥43.8，cache 命中 97.1% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "337（3）",
              "raw": 337,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥43.8",
              "raw": 6.147015,
              "note": "本地会话库 sessions 真源；原值 $6.1470"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "18,284,283",
              "raw": 18284283,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "611,603,840 / 629,888,123 ≈ 97.1%",
              "raw": 97.1,
              "note": "会话级不重复计数；其中 36 个到点会话占 420.2%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "331",
                  "raw": 331
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "mimo-v2.6-pro",
                  "value": "3",
                  "raw": 3
                }
              ]
            },
            {
              "title": "Profile 成本 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "¥28.1",
                  "raw": 3.950132
                },
                {
                  "label": "review",
                  "value": "¥11.9",
                  "raw": 1.667053
                },
                {
                  "label": "personal",
                  "value": "¥1.9",
                  "raw": 0.263904
                },
                {
                  "label": "dev",
                  "value": "¥1.8",
                  "raw": 0.258267
                },
                {
                  "label": "default",
                  "value": "¥0.1",
                  "raw": 0.007658
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 100.0%（ops MEMORY），3 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（ops MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 3 + 预警 5 + 健康 8"
            },
            {
              "label": "超限 ≥95%",
              "value": "3",
              "raw": 3,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "5",
              "raw": 5,
              "note": "治理阈值（同 memory-health）"
            }
          ],
          "analysis": [
            {
              "title": "使用率 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops MEMORY",
                  "value": "100.0%",
                  "raw": 100.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "97.0%",
                  "raw": 97.0
                },
                {
                  "label": "review MEMORY",
                  "value": "96.0%",
                  "raw": 96.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "94.0%",
                  "raw": 94.0
                },
                {
                  "label": "ops USER",
                  "value": "94.0%",
                  "raw": 94.0
                },
                {
                  "label": "personal USER",
                  "value": "90.0%",
                  "raw": 90.0
                },
                {
                  "label": "personal-private MEMORY",
                  "value": "88.0%",
                  "raw": 88.0
                },
                {
                  "label": "personal-private USER",
                  "value": "87.0%",
                  "raw": 87.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "ops MEMORY",
                  "value": "2191/2200 字符 (100.0%)",
                  "raw": 100.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "2141/2200 字符 (97.0%)",
                  "raw": 97.0
                },
                {
                  "label": "review MEMORY",
                  "value": "3063/3200 字符 (96.0%)",
                  "raw": 96.0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "60 条定时任务（56 在跑），3 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "60（56 / 4）",
              "raw": 60,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "3",
              "raw": 3,
              "note": "failure_streak；另有 3 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "55",
                  "raw": 55
                },
                {
                  "label": "error",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "-",
                  "value": "2",
                  "raw": 2
                }
              ]
            },
            {
              "title": "连续失败 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops tokens-tracker-mirror",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops nightly-chain-verify",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops status-page-refresh-am",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "Profile 分布",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "52",
                  "raw": 52
                },
                {
                  "label": "personal",
                  "value": "5",
                  "raw": 5
                },
                {
                  "label": "default",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "personal-private",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "review",
                  "value": "1",
                  "raw": 1
                }
              ]
            }
          ]
        }
      ]
    }
  }
};
window.WEB_DATA_READY = true;
if (window.dispatchEvent) { window.dispatchEvent(new Event('web-data-ready')); }
