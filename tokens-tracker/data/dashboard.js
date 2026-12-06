/* SYNC id=tokens-live producer=hermes-manager/dashboard-gen v=1 generated=2026-12-06T20:29:58+08:00 sha256=5bf0c325489a7c74 */
window.WEB_DATA_META = {
  "generated_at": "2026-12-06T20:29:58+08:00",
  "generator": "hub-build",
  "generator_version": "36eacbd2",
  "max_age_ms": 86400000,
  "pages": [
    "dashboard"
  ]
};
window.DASHBOARD = {
  "board": {
    "counts": {
      "anomaly_total": 16,
      "committed": 2,
      "doc_hint": 2,
      "doc_missing": 16,
      "idle": 0,
      "ledger_total": 82,
      "pending": 24,
      "pickup": 0,
      "prompt": "【已过滤】15 条非白名单项目的异常明细（公开面不列）\n\n【任务】daily-checker · DAILY-CHECKER-CL440\n【现状】台账状态=done；进度=[6/6]；最近更新=2026-12-06（距今 0.85 天）\n【异常】复盘文档缺失 —— 台账进度已到 [6/6]，但没有可读的复盘文档\n【期望】补齐该笔的复盘文档，或把台账状态回退到与实际一致的阶段（二选一，别只改状态）\n【验收】`（本地命令）` 中含该条且带复盘文档；板上该行不再标 doc-missing\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态",
      "prompt_count": 16,
      "skipped": 40,
      "timeout": 0,
      "total": 42,
      "unknown": 0
    },
    "note": "台账 82 条 · 可判定任务 42 条（跳过无闭环编号 40 条）· 已提交待核实 2 条 · 仅文档笔提示 2 条 · 项目映射 13 个 · 异常 16 条（0 超时 / 16 文档不全 / 0 搁置）",
    "rows": [
      {
        "number": "DAILY-CHECKER-CL440",
        "project": "daily-checker",
        "status": "done",
        "level": "critical",
        "progress": "[6/6]",
        "updated_at": "2026-12-06",
        "signals": [
          "doc-missing"
        ],
        "desc": "账号登录扩 8 项 + `dk check accounts --help` 静…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL616",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**CL568 漂移范围说明补进 review-log（审计第 16 轮 🟡-L…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL617",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**🟡-D（暂缓项·需先改提示面）scope_check 落 reason**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL618",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**🟢-14 assume-unchanged / skip-worktree …",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL619",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**🟢-K3/K4 目录内「safe 形状」手改与未跟踪整目录**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL460",
        "project": "hermes-manager",
        "status": "committed",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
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
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**消息通道实机联调 + 主菜单 TODO 入口**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL336",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**SEC-571-16：深探 key 轮换**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL338",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**P6 判读：消息通道通知降噪 24h 取证**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL403",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**`discover_base` 多实例归属确定化（同端口双栈/SO_REUS…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL408",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**AGENTS.md 治理实施清单（A1–A7 独立任务登记，未开工）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL420",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**jv index 跨仓清单汇总（设计待批，未开工）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL602",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**转交件 CL584 开工前置订正（3 条实测不符，开工时按实测走）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL606",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**待做",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL607",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**待做",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL608",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**待裁",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL610",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**🟡-8 global `--stats` 信封缺 `done_archive…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL611",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**`hm-push-guarded.py` 缺 KeyboardInterru…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL612",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**F-2 daily-checker 补 hm-memory-health 的…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL613",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**F-3 daily-checker memory actions 升级到上游…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL614",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**F-4 daily-checker 守护白名单补新子指令（用户授权本侧实施）…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL615",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**F-5 daily-checker runbook 点明 target 与复…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL585",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 20:25",
        "signals": [],
        "desc": "**三口令共用「事后进展说明」表（开工 · 一条龙 · 进展 + 收工）**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL304",
        "project": "daily-checker",
        "status": "committed",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 18:51",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL304 monitor 采样面停摆约 20h…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL264",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 18:51",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL264 15 号并入台账口径两类判据（缺复盘…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL205",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-06 18:51",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL205 gold DNS hang 根因未消…",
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
      "value": "16 条缺文档",
      "note": "到 [6/6] 但无可用 retro 文件",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】有 16 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：有 16 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：闭环缺最后一笔就不算完成；台账判 done 的判据里含 retro 件，缺件会让「已收口」变成假绿\nHow：用 `（本地命令）` 列出这些任务键，逐个确认 retro 文档是否真的不存在（而不是换了路径），再决定补文档还是补台账登记；不要凭空新造复盘内容\nHow much：1 次只读列举 + 每缺件 1 次补记；补记属写操作，须我点头"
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
      "value": "0 / 42 超时",
      "note": "阈值 >1.5h（自最近一次步骤推进起算）· 全台账口径",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】台账里有 0/42 个任务超过 1.5h 没有步骤推进\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：台账里有 0/42 个任务超过 1.5h 没有步骤推进\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：超时任务会占住队列、拖住复盘与收口；但卡住的原因可能是等授权、等窗口或真跑飞了\nHow：先跑 `（本地命令）` 定位超时任务键，再看每条停在哪个步骤（[N/6]）与最后一次动作时间；只读判断，不要直接改台账\nHow much：1 次只读查询；如需推进某条，走「开工 <编号>」，任何写操作须我点头"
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
          "window": "近 30 天 · 展示窗 30 天 / 归因扫描窗 400 天（filename_date 起 20251102；域 = registered 注册项目）",
          "headline": "44 个任务键在账上，32 个会话已到 refs 上限（5）；未归属 803 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "44",
              "raw": 44,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥822.7",
              "raw": 115.554367,
              "note": "独占 $75.0664（658 会话）/ 共享池 $40.4880（89 会话，单列不重复计）；旧口径 Σ $13.3270 已弃用（2026-09-29 后移除）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "32",
              "raw": 32,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 36；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "803",
              "raw": 803,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "3.4%",
              "raw": 3.44,
              "note": "真值（同 400 天扫描窗）¥23,918.47 ≈ $3,359.34（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1860 件）；model 来源: 信封 650 / 顶层 452 / 未记录 758",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "767",
                  "raw": 767
                },
                {
                  "label": "unrecorded",
                  "value": "758",
                  "raw": 758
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
                  "value": "399",
                  "raw": 399
                },
                {
                  "label": "实现审计",
                  "value": "353",
                  "raw": 353
                },
                {
                  "label": "dev 实施",
                  "value": "336",
                  "raw": 336
                },
                {
                  "label": "收尾复盘",
                  "value": "277",
                  "raw": 277
                },
                {
                  "label": "方案",
                  "value": "248",
                  "raw": 248
                },
                {
                  "label": "ops 核查",
                  "value": "247",
                  "raw": 247
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥94.9",
                  "raw": 13.326958
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "65,298,948",
                  "raw": 65298948
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "96.2% ≈ 1,659,761,400 / 1,725,060,348",
                  "raw": 96.21
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done-exempt",
                  "value": "23",
                  "raw": 23
                },
                {
                  "label": "done",
                  "value": "13",
                  "raw": 13
                },
                {
                  "label": "stale",
                  "value": "7",
                  "raw": 7
                },
                {
                  "label": "active",
                  "value": "1",
                  "raw": 1
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 5.1M tokens（¥15.6），近 7 日合计 11.23M，运行中 0 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "5.1M",
              "raw": 5098562,
              "note": "in+out+reasoning · cache_read 322.87M · ¥15.6"
            },
            {
              "label": "近 7 日合计",
              "value": "11.23M",
              "raw": 11230038.0,
              "note": "7 自然日 · 含今日（部分日）"
            },
            {
              "label": "运行中任务",
              "value": "0",
              "raw": 0,
              "note": "跨项目 active 态（与 Task 页同口径）；单表明细见 Task 页"
            },
            {
              "label": "今日 step 件数",
              "value": "8",
              "raw": 8,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "20261206",
              "raw": "20261206",
              "note": "cache/closed-loop/20261206-hermes-manager-review-HERMES-MANAGER-CL353-recheck-usage.json（mtime 12-06 08:31；口径 = 目录扫描 1233 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20260828",
              "raw": "20260828",
              "note": "cache/closed-loop/20260828-hermes-manager-ops-HERMES-MANAGER-CL018-design-review.json（mtime 11-29 17:03；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "11-30",
                  "value": "5.16M",
                  "raw": 5161372
                },
                {
                  "label": "12-01",
                  "value": "159.9K",
                  "raw": 159929
                },
                {
                  "label": "12-02",
                  "value": "134.5K",
                  "raw": 134533
                },
                {
                  "label": "12-03",
                  "value": "135.1K",
                  "raw": 135095
                },
                {
                  "label": "12-04",
                  "value": "165.4K",
                  "raw": 165382
                },
                {
                  "label": "12-05",
                  "value": "375.2K",
                  "raw": 375165
                },
                {
                  "label": "12-06",
                  "value": "5.1M",
                  "raw": 5098562
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 30 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "2342 个会话花了 ¥408.4，cache 命中 97.2% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "2,342（9）",
              "raw": 2342,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥408.4",
              "raw": 57.353643,
              "note": "本地会话库 sessions 真源；原值 $57.3536"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "161,216,692",
              "raw": 161216692,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "97.2% ≈ 5,693,279,864 / 5,854,496,556",
              "raw": 97.25,
              "note": "会话级不重复计数；其中 1 / 37 个到点会话在本窗内，占 1.0%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "2,321",
                  "raw": 2321
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "8",
                  "raw": 8
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "8",
                  "raw": 8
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
                  "value": "¥242.2",
                  "raw": 34.018367
                },
                {
                  "label": "review",
                  "value": "¥114.2",
                  "raw": 16.043007
                },
                {
                  "label": "personal",
                  "value": "¥29.7",
                  "raw": 4.164553
                },
                {
                  "label": "dev",
                  "value": "¥15.9",
                  "raw": 2.234668
                },
                {
                  "label": "personal-private",
                  "value": "¥5.5",
                  "raw": 0.77751
                },
                {
                  "label": "summarizer",
                  "value": "¥0.4",
                  "raw": 0.061001
                },
                {
                  "label": "default",
                  "value": "¥0.4",
                  "raw": 0.054538
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 100.0%（ops MEMORY），1 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（ops MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 1 + 预警 6 + 健康 9"
            },
            {
              "label": "超限 ≥95%",
              "value": "1",
              "raw": 1,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "6",
              "raw": 6,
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
                  "label": "dev MEMORY",
                  "value": "94.0%",
                  "raw": 94.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "92.0%",
                  "raw": 92.0
                },
                {
                  "label": "ops USER",
                  "value": "91.0%",
                  "raw": 91.0
                },
                {
                  "label": "review MEMORY",
                  "value": "89.0%",
                  "raw": 89.0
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
                },
                {
                  "label": "personal USER",
                  "value": "82.0%",
                  "raw": 82.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "ops MEMORY",
                  "value": "2193/2200 字符 (100.0%)",
                  "raw": 100.0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "64 条定时任务（60 在跑），4 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "64（60 / 4）",
              "raw": 64,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "4",
              "raw": 4,
              "note": "failure_streak；另有 4 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "58",
                  "raw": 58
                },
                {
                  "label": "error",
                  "value": "4",
                  "raw": 4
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
                  "label": "ops nightly-chain-verify",
                  "value": "7",
                  "raw": 7
                },
                {
                  "label": "default cmb-gold-grid-check",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops status-page-refresh-am",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops status-page-refresh-pm",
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
                  "value": "55",
                  "raw": 55
                },
                {
                  "label": "personal",
                  "value": "6",
                  "raw": 6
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
          "window": "近 7 天 · 展示窗 7 天 / 归因扫描窗 400 天（filename_date 起 20251102；域 = registered 注册项目）",
          "headline": "7 个任务键在账上，32 个会话已到 refs 上限（5）；未归属 803 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "7",
              "raw": 7,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥822.7",
              "raw": 115.554367,
              "note": "独占 $75.0664（658 会话）/ 共享池 $40.4880（89 会话，单列不重复计）；旧口径 Σ $8.2418 已弃用（2026-09-29 后移除）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "32",
              "raw": 32,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 36；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "803",
              "raw": 803,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "3.4%",
              "raw": 3.44,
              "note": "真值（同 400 天扫描窗）¥23,918.47 ≈ $3,359.34（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1860 件）；model 来源: 信封 650 / 顶层 452 / 未记录 758",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "767",
                  "raw": 767
                },
                {
                  "label": "unrecorded",
                  "value": "758",
                  "raw": 758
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
                  "value": "399",
                  "raw": 399
                },
                {
                  "label": "实现审计",
                  "value": "353",
                  "raw": 353
                },
                {
                  "label": "dev 实施",
                  "value": "336",
                  "raw": 336
                },
                {
                  "label": "收尾复盘",
                  "value": "277",
                  "raw": 277
                },
                {
                  "label": "方案",
                  "value": "248",
                  "raw": 248
                },
                {
                  "label": "ops 核查",
                  "value": "247",
                  "raw": 247
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥58.7",
                  "raw": 8.241758
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "20,824,666",
                  "raw": 20824666
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "98.2% ≈ 1,162,394,744 / 1,183,219,410",
                  "raw": 98.24
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done",
                  "value": "4",
                  "raw": 4
                },
                {
                  "label": "done-exempt",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "active",
                  "value": "1",
                  "raw": 1
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 5.1M tokens（¥15.6），近 7 日合计 11.23M，运行中 0 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "5.1M",
              "raw": 5098562,
              "note": "in+out+reasoning · cache_read 322.87M · ¥15.6"
            },
            {
              "label": "近 7 日合计",
              "value": "11.23M",
              "raw": 11230038.0,
              "note": "7 自然日 · 含今日（部分日）"
            },
            {
              "label": "运行中任务",
              "value": "0",
              "raw": 0,
              "note": "跨项目 active 态（与 Task 页同口径）；单表明细见 Task 页"
            },
            {
              "label": "今日 step 件数",
              "value": "8",
              "raw": 8,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "20261206",
              "raw": "20261206",
              "note": "cache/closed-loop/20261206-hermes-manager-review-HERMES-MANAGER-CL353-recheck-usage.json（mtime 12-06 08:31；口径 = 目录扫描 1233 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20260828",
              "raw": "20260828",
              "note": "cache/closed-loop/20260828-hermes-manager-ops-HERMES-MANAGER-CL018-design-review.json（mtime 11-29 17:03；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "11-30",
                  "value": "5.16M",
                  "raw": 5161372
                },
                {
                  "label": "12-01",
                  "value": "159.9K",
                  "raw": 159929
                },
                {
                  "label": "12-02",
                  "value": "134.5K",
                  "raw": 134533
                },
                {
                  "label": "12-03",
                  "value": "135.1K",
                  "raw": 135095
                },
                {
                  "label": "12-04",
                  "value": "165.4K",
                  "raw": 165382
                },
                {
                  "label": "12-05",
                  "value": "375.2K",
                  "raw": 375165
                },
                {
                  "label": "12-06",
                  "value": "5.1M",
                  "raw": 5098562
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 7 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "728 个会话花了 ¥67.4，cache 命中 95.9% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "728（4）",
              "raw": 728,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥67.4",
              "raw": 9.469093,
              "note": "本地会话库 sessions 真源；原值 $9.4691"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "30,345,729",
              "raw": 30345729,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "95.9% ≈ 709,991,930 / 740,337,659",
              "raw": 95.9,
              "note": "会话级不重复计数；其中 1 / 37 个到点会话在本窗内，占 8.3%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "728",
                  "raw": 728
                }
              ]
            },
            {
              "title": "Profile 成本 Top",
              "note": "",
              "rows": [
                {
                  "label": "review",
                  "value": "¥42.9",
                  "raw": 6.019899
                },
                {
                  "label": "ops",
                  "value": "¥12.9",
                  "raw": 1.817709
                },
                {
                  "label": "personal",
                  "value": "¥9.5",
                  "raw": 1.329837
                },
                {
                  "label": "dev",
                  "value": "¥1.6",
                  "raw": 0.223154
                },
                {
                  "label": "summarizer",
                  "value": "¥0.4",
                  "raw": 0.061001
                },
                {
                  "label": "default",
                  "value": "¥0.1",
                  "raw": 0.012359
                },
                {
                  "label": "personal-private",
                  "value": "¥0.0",
                  "raw": 0.005134
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 100.0%（ops MEMORY），1 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（ops MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 1 + 预警 6 + 健康 9"
            },
            {
              "label": "超限 ≥95%",
              "value": "1",
              "raw": 1,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "6",
              "raw": 6,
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
                  "label": "dev MEMORY",
                  "value": "94.0%",
                  "raw": 94.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "92.0%",
                  "raw": 92.0
                },
                {
                  "label": "ops USER",
                  "value": "91.0%",
                  "raw": 91.0
                },
                {
                  "label": "review MEMORY",
                  "value": "89.0%",
                  "raw": 89.0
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
                },
                {
                  "label": "personal USER",
                  "value": "82.0%",
                  "raw": 82.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "ops MEMORY",
                  "value": "2193/2200 字符 (100.0%)",
                  "raw": 100.0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "64 条定时任务（60 在跑），4 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "64（60 / 4）",
              "raw": 64,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "4",
              "raw": 4,
              "note": "failure_streak；另有 4 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "58",
                  "raw": 58
                },
                {
                  "label": "error",
                  "value": "4",
                  "raw": 4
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
                  "label": "ops nightly-chain-verify",
                  "value": "7",
                  "raw": 7
                },
                {
                  "label": "default cmb-gold-grid-check",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops status-page-refresh-am",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops status-page-refresh-pm",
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
                  "value": "55",
                  "raw": 55
                },
                {
                  "label": "personal",
                  "value": "6",
                  "raw": 6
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
