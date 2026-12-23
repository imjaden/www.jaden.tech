/* SYNC id=tokens-live producer=hermes-manager/dashboard-gen v=1 generated=2026-12-23T20:30:02+08:00 sha256=d09d0bb03354192e */
window.WEB_DATA_META = {
  "generated_at": "2026-12-23T20:30:02+08:00",
  "generator": "hub-build",
  "generator_version": "41aaaf2b",
  "max_age_ms": 86400000,
  "pages": [
    "dashboard"
  ]
};
window.DASHBOARD = {
  "board": {
    "counts": {
      "anomaly_total": 1,
      "committed": 1,
      "doc_hint": 6,
      "doc_missing": 0,
      "idle": 0,
      "ledger_total": 21,
      "pending": 14,
      "pickup": 1,
      "prompt": "【已过滤】1 条非白名单项目的异常明细（公开面不列）",
      "prompt_count": 1,
      "skipped": 5,
      "timeout": 0,
      "total": 16,
      "unknown": 0
    },
    "note": "台账 21 条 · 可判定任务 16 条（跳过无闭环编号 5 条）· 已提交待核实 1 条 · 仅文档笔提示 6 条 · 项目映射 13 个 · 异常 1 条（0 超时 / 0 文档不全 / 0 搁置）",
    "rows": [
      {
        "number": "DAILY-CHECKER-CL484",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:52",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL484 检查项 message 统一带处置出…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL475",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:52",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL475 info-digest --cron…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL205",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:52",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL205 gold DNS hang 根因未消…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL476",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:52",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL476 notify_tiers.burst…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL477",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:52",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL477 资源告警 TOP 进程 %CPU 口…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL483",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:52",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL483 顶部导航单源 nav.js + 设计…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL039",
        "project": "llm-radar",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:42",
        "signals": [],
        "desc": "**ops-hub 面板改两页 + llm-radar crontab 只读分区…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL040",
        "project": "llm-radar",
        "status": "committed",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:42",
        "signals": [],
        "desc": "**lr status 的 message 带处置出口 CL040**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL852",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-23 17:40",
        "signals": [],
        "desc": "**CL852 进度任务层 S7/S8 收尾**",
        "copy_cmd": "（本地命令）"
      }
    ],
    "status": "ok"
  },
  "caliber": "口径：四域指标由本机 Dashboard 生成器按 C1 新口径聚合（独占会话归因 + 共享池单列 + 上限 + model 分布）。公开镜像只列白名单项目的任务行与聚合数字，不列项目明细与本地命令。",
  "cards": [
    {
      "key": "memory_usage",
      "label": "Memory 使用率",
      "level": "warn",
      "action_label": "复制审计 Prompt（零写入）",
      "value": "最高 87.0%（personal MEMORY）",
      "note": "预警 ≥85.0% / 超限 ≥95.0%",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】personal MEMORY 的 memory 使用率 87.0%（上限 2200 字符）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：personal MEMORY 的 memory 使用率 87.0%（上限 2200 字符）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：记忆满了会挤掉旧条目：写入被截断 ⇒ 后续会话读不到关键约定，且失败是静默的\nHow：先跑 `（本地命令）`（dry-run，零写入）看可合并项，再给压缩建议；不要直接覆写 MEMORY/USER 文件\nHow much：1 次 dry-run 审计；确认后压缩属写操作，须我点头"
    },
    {
      "key": "task_timeout",
      "label": "Task 实施进度",
      "level": "ok",
      "action_label": "复制排查 Prompt",
      "value": "0 / 16 超时",
      "note": "阈值 >1.5h（自最近一次步骤推进起算）· 全台账口径",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】台账里有 0/16 个任务超过 1.5h 没有步骤推进\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：台账里有 0/16 个任务超过 1.5h 没有步骤推进\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：超时任务会占住队列、拖住复盘与收口；但卡住的原因可能是等授权、等窗口或真跑飞了\nHow：先跑 `（本地命令）` 定位超时任务键，再看每条停在哪个步骤（[N/6]）与最后一次动作时间；只读判断，不要直接改台账\nHow much：1 次只读查询；如需推进某条，走「开工 <编号>」，任何写操作须我点头"
    },
    {
      "key": "task_doc",
      "label": "Task 复盘文档",
      "level": "ok",
      "action_label": "复制补记 Prompt",
      "value": "0 条缺文档",
      "note": "到 [6/6] 但无可用 retro 文件",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】有 0 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：有 0 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：闭环缺最后一笔就不算完成；台账判 done 的判据里含 retro 件，缺件会让「已收口」变成假绿\nHow：用 `（本地命令）` 列出这些任务键，逐个确认 retro 文档是否真的不存在（而不是换了路径），再决定补文档还是补台账登记；不要凭空新造复盘内容\nHow much：1 次只读列举 + 每缺件 1 次补记；补记属写操作，须我点头"
    },
    {
      "key": "session_usage",
      "label": "Session 使用率",
      "level": "ok",
      "action_label": "",
      "value": "无在跑会话",
      "note": "0 条在跑会话 ≥75%（预警）/ ≥90%（超限）；usage = 累计 tokens ÷ 一次预算 ⇒ 是倍数不是剩余容量（含已结束会话最高 810.0%）",
      "copy_cmd": "（本地命令）",
      "prompt": ""
    },
    {
      "key": "verify_backlog",
      "label": "待核实积压",
      "level": "warn",
      "action_label": "复制待核实积压排查 Prompt",
      "value": "8",
      "note": "doing 中 交付待验收 8 + 自证通过·待核实 0（共 8 个项目）；与 done 分开：done 只算已核实完成",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】清掉 8 条待核实积压\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：清掉 8 条待核实积压\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：实现已完成但没人核 ⇒ done 长期滞后，治理视图失真\nHow：按项目列 doing 的 blockers，逐条跑验收并把回执写进 draft\nHow much：积压 8 条；阈值 1/10"
    },
    {
      "key": "automation_red",
      "label": "自动化红",
      "level": "critical",
      "action_label": "复制自动化红排查 Prompt",
      "value": "红 1 · 瞬态 1",
      "note": "red = 同一 job 反复失败（1 个）；瞬态 = 单次失败（1 个） —— 分开列，别把瞬态当真断链；总执行 641，失败 5",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】处置 1 个真红 job 与 1 个瞬态失败\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：处置 1 个真红 job 与 1 个瞬态失败\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：无人值守链路断点靠它暴露；瞬态混进真红会让告警失去信噪比\nHow：按 failed_by_job 取 err 原文定位，真红修根因，瞬态登记观察\nHow much：红 1 / 瞬态 1"
    },
    {
      "key": "session_hygiene",
      "label": "会话卫生",
      "level": "critical",
      "action_label": "复制会话卫生排查 Prompt",
      "value": "5 已停 · 13 未映射",
      "note": "已停 = ended_at 缺失且空闲 >720m（5 个）；未映射 = 子状态判不出（13 个）；活会话 6 个",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】收口 5 个已停会话，并补 13 条未映射子状态\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：收口 5 个已停会话，并补 13 条未映射子状态\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：已停会话不写 ended_at 会让「在跑/没跑」失真；未映射子状态直接掉出治理视图\nHow：`（本地命令）` 预览后收口；未映射按 state3map 补词或改 draft 状态文本\nHow much：已停 5 / 未映射 13"
    },
    {
      "key": "gate",
      "label": "治理门禁",
      "level": "critical",
      "action_label": "复制治理门禁排查 Prompt",
      "value": "rc=1 · 6/10 通过",
      "note": "`（本地命令）` rc=1；首个红项：三态",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】让 report --check 回到 rc=0（当前首个红项：三态）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：让 report --check 回到 rc=0（当前首个红项：三态）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：十项门禁是治理视图的自检；红项意味着视图本身在说谎\nHow：跑 `（本地命令）` 看 三态 的 value 与 source\nHow much：rc=1，4 项红"
    },
    {
      "key": "quality_backlog",
      "label": "质量待清理",
      "level": "unknown",
      "action_label": "复制质量待清理排查 Prompt",
      "value": "—",
      "note": "P1（§D4 质量旗标）未实施：缺闭环号 / subject 非标号 / 状态字段形态错 / 勾选冲突 / 卡片 stale",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】实现质量旗标后再给数（P1）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：实现质量旗标后再给数（P1）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：质量不合规 ≠ 未完成，混进 done 会掩盖问题\nHow：按 §D4 类型枚举接 board anomaly + state3map.malformed + （本地命令）\nHow much：P1 独立批"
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
          "window": "近 30 天 · 展示窗 30 天 / 归因扫描窗 400 天（filename_date 起 20251119；域 = registered 注册项目）",
          "headline": "57 个任务键在账上，34 个会话已到 refs 上限（5）；未归属 1013 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "57",
              "raw": 57,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥776.1",
              "raw": 109.000391,
              "note": "独占 $73.9174（674 会话）/ 共享池 $35.0830（60 会话，单列不重复计）；口径 = 会话归约 session_reduce_v1（件级 Σ 旧口径已于 2026-12-10 退役，不再提供对照值）；归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "34",
              "raw": 34,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 50；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "1,013",
              "raw": 1013,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "2.9%",
              "raw": 2.91,
              "note": "真值（同 400 天扫描窗）¥26,630.43 ≈ $3,740.23（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1998 件）；model 来源: 信封 769 / 顶层 466 / 未记录 763",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "901",
                  "raw": 901
                },
                {
                  "label": "unrecorded",
                  "value": "763",
                  "raw": 763
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "261",
                  "raw": 261
                },
                {
                  "label": "deepseek-flash",
                  "value": "55",
                  "raw": 55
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
                  "value": "423",
                  "raw": 423
                },
                {
                  "label": "实现审计",
                  "value": "371",
                  "raw": 371
                },
                {
                  "label": "dev 实施",
                  "value": "369",
                  "raw": 369
                },
                {
                  "label": "收尾复盘",
                  "value": "297",
                  "raw": 297
                },
                {
                  "label": "方案",
                  "value": "271",
                  "raw": 271
                },
                {
                  "label": "ops 核查",
                  "value": "267",
                  "raw": 267
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥418.3",
                  "raw": 58.755661
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "214,062,472",
                  "raw": 214062472
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "97.5% ≈ 8,344,160,120 / 8,558,222,592",
                  "raw": 97.5
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done",
                  "value": "25",
                  "raw": 25
                },
                {
                  "label": "done-exempt",
                  "value": "18",
                  "raw": 18
                },
                {
                  "label": "stale",
                  "value": "10",
                  "raw": 10
                },
                {
                  "label": "active",
                  "value": "4",
                  "raw": 4
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 0 tokens（¥0.0），近 7 日合计 223.98M，运行中 1 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "0",
              "raw": 0,
              "note": "in+out+reasoning · cache_read 0 · ¥0.0"
            },
            {
              "label": "近 7 日合计",
              "value": "223.98M",
              "raw": 223979075.0,
              "note": "7 自然日 · 含今日（部分日）"
            },
            {
              "label": "运行中任务",
              "value": "1",
              "raw": 1,
              "note": "跨项目 active 态（与 Task 页同口径）；单表明细见 Task 页"
            },
            {
              "label": "今日 step 件数",
              "value": "0",
              "raw": 0,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "20261012",
              "raw": "20261012",
              "note": "cache/closed-loop/20261012-hermes-manager-ops-HERMES-MANAGER-CL117-design.json（mtime 12-22 20:48；口径 = 目录扫描 1390 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20261012",
              "raw": "20261012",
              "note": "cache/closed-loop/20261012-hermes-manager-ops-HERMES-MANAGER-CL117-design.json（mtime 12-22 20:48；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "12-17",
                  "value": "662.3K",
                  "raw": 662274
                },
                {
                  "label": "12-18",
                  "value": "158.3M",
                  "raw": 158302243
                },
                {
                  "label": "12-19",
                  "value": "3.83M",
                  "raw": 3825049
                },
                {
                  "label": "12-20",
                  "value": "614.9K",
                  "raw": 614897
                },
                {
                  "label": "12-21",
                  "value": "15.69M",
                  "raw": 15691119
                },
                {
                  "label": "12-22",
                  "value": "44.88M",
                  "raw": 44883493
                },
                {
                  "label": "12-23",
                  "value": "0",
                  "raw": 0
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 30 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "2435 个会话花了 ¥543.2，cache 命中 97.5% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "2,435（9）",
              "raw": 2435,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥543.2",
              "raw": 76.287353,
              "note": "本地会话库 sessions 真源；原值 $76.2874"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "210,388,118",
              "raw": 210388118,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "97.5% ≈ 8,227,270,558 / 8,437,658,676",
              "raw": 97.51,
              "note": "会话级不重复计数；其中 3 / 39 个到点会话在本窗内，占 5.6%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "2,385",
                  "raw": 2385
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "34",
                  "raw": 34
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "13",
                  "raw": 13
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
                  "value": "¥341.7",
                  "raw": 47.998421
                },
                {
                  "label": "review",
                  "value": "¥136.1",
                  "raw": 19.112121
                },
                {
                  "label": "personal",
                  "value": "¥42.4",
                  "raw": 5.950619
                },
                {
                  "label": "dev",
                  "value": "¥19.7",
                  "raw": 2.766594
                },
                {
                  "label": "summarizer",
                  "value": "¥2.7",
                  "raw": 0.381614
                },
                {
                  "label": "default",
                  "value": "¥0.4",
                  "raw": 0.061062
                },
                {
                  "label": "personal-private",
                  "value": "¥0.1",
                  "raw": 0.016921
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 87.0%（personal MEMORY），0 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "87.0%（personal MEMORY）",
              "raw": 87.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 0 + 预警 2 + 健康 14"
            },
            {
              "label": "超限 ≥95%",
              "value": "0",
              "raw": 0,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "2",
              "raw": 2,
              "note": "治理阈值（同 memory-health）"
            }
          ],
          "analysis": [
            {
              "title": "使用率 Top",
              "note": "",
              "rows": [
                {
                  "label": "personal MEMORY",
                  "value": "87.0%",
                  "raw": 87.0
                },
                {
                  "label": "review MEMORY",
                  "value": "86.0%",
                  "raw": 86.0
                },
                {
                  "label": "ops MEMORY",
                  "value": "84.0%",
                  "raw": 84.0
                },
                {
                  "label": "ops USER",
                  "value": "80.0%",
                  "raw": 80.0
                },
                {
                  "label": "summarizer MEMORY",
                  "value": "80.0%",
                  "raw": 80.0
                },
                {
                  "label": "default USER",
                  "value": "78.0%",
                  "raw": 78.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "78.0%",
                  "raw": 78.0
                },
                {
                  "label": "personal-private MEMORY",
                  "value": "78.0%",
                  "raw": 78.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "（无超限）",
                  "value": "0",
                  "raw": 0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "71 条定时任务（68 在跑），6 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "71（68 / 3）",
              "raw": 71,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "6",
              "raw": 6,
              "note": "failure_streak；另有 6 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "64",
                  "raw": 64
                },
                {
                  "label": "error",
                  "value": "6",
                  "raw": 6
                },
                {
                  "label": "-",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "连续失败 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops knowledge-weekly-check",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "ops skill-mirror-sync",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops status-page-refresh-am",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops morning-check-dc",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "personal llm-radar-host-health",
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
                  "value": "61",
                  "raw": 61
                },
                {
                  "label": "personal",
                  "value": "7",
                  "raw": 7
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
        },
        {
          "key": "progress",
          "label": "进度治理",
          "window": "状态快照（24h 慢报 + 1 分钟快照；两档范围共用一次采集）",
          "headline": "待核实积压 8 · 自动化红 1（瞬态 1） · 门禁 rc=1 —— 台账 96 条：todo 3 / doing 10 / done 67",
          "href": "",
          "unavailable": null,
          "stats": [],
          "analysis": [
            {
              "title": "项目 · 待核实与阻塞（doing）",
              "note": "",
              "rows": [
                {
                  "label": "daily-checker",
                  "value": "待核实 7",
                  "raw": 7
                },
                {
                  "label": "其他项目",
                  "value": "待核实 1",
                  "raw": 1
                },
                {
                  "label": "www.jaden.tech",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "llm-radar.lab",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "hermes-manager",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目.cli",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目.cli",
                  "value": "待核实 0",
                  "raw": 0
                }
              ]
            },
            {
              "title": "自动化 · 失败 job 明细",
              "note": "red 与瞬态在卡片上分列；此处按 job 列失败次数",
              "rows": [
                {
                  "label": "9b4bfd327b19",
                  "value": "11 次",
                  "raw": 11
                },
                {
                  "label": "e91f2fd29e01",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "0c0e264c79fd",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "06ff9aa274c0",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "02a2cdc5db20",
                  "value": "1 次",
                  "raw": 1
                }
              ]
            },
            {
              "title": "数据缺失 · 局部（未进卡片口径）",
              "note": "共 2 项；此处列出是因为卡片值只覆盖已取到的记录",
              "rows": [
                {
                  "label": "任务级 usage 缺失：usage_source=none ×3",
                  "value": "缺",
                  "raw": 1
                },
                {
                  "label": "未映射子状态变体 3 个（只报不猜，补表须 governor 裁）",
                  "value": "缺",
                  "raw": 1
                }
              ]
            },
            {
              "title": "自动化队列",
              "note": "running=False；next=SCRIPT-MINER-CL589",
              "rows": [
                {
                  "label": "（队列空）",
                  "value": "—",
                  "raw": 0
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
          "window": "近 7 天 · 展示窗 7 天 / 归因扫描窗 400 天（filename_date 起 20251119；域 = registered 注册项目）",
          "headline": "20 个任务键在账上，34 个会话已到 refs 上限（5）；未归属 1013 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "20",
              "raw": 20,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥776.1",
              "raw": 109.000391,
              "note": "独占 $73.9174（674 会话）/ 共享池 $35.0830（60 会话，单列不重复计）；口径 = 会话归约 session_reduce_v1（件级 Σ 旧口径已于 2026-12-10 退役，不再提供对照值）；归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "34",
              "raw": 34,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 50；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "1,013",
              "raw": 1013,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "2.9%",
              "raw": 2.91,
              "note": "真值（同 400 天扫描窗）¥26,630.43 ≈ $3,740.23（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1998 件）；model 来源: 信封 769 / 顶层 466 / 未记录 763",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "901",
                  "raw": 901
                },
                {
                  "label": "unrecorded",
                  "value": "763",
                  "raw": 763
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "261",
                  "raw": 261
                },
                {
                  "label": "deepseek-flash",
                  "value": "55",
                  "raw": 55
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
                  "value": "423",
                  "raw": 423
                },
                {
                  "label": "实现审计",
                  "value": "371",
                  "raw": 371
                },
                {
                  "label": "dev 实施",
                  "value": "369",
                  "raw": 369
                },
                {
                  "label": "收尾复盘",
                  "value": "297",
                  "raw": 297
                },
                {
                  "label": "方案",
                  "value": "271",
                  "raw": 271
                },
                {
                  "label": "ops 核查",
                  "value": "267",
                  "raw": 267
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥335.1",
                  "raw": 47.060768
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "165,639,890",
                  "raw": 165639890
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "97.6% ≈ 6,767,948,928 / 6,933,588,818",
                  "raw": 97.61
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done",
                  "value": "16",
                  "raw": 16
                },
                {
                  "label": "active",
                  "value": "4",
                  "raw": 4
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 0 tokens（¥0.0），近 7 日合计 223.98M，运行中 1 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "0",
              "raw": 0,
              "note": "in+out+reasoning · cache_read 0 · ¥0.0"
            },
            {
              "label": "近 7 日合计",
              "value": "223.98M",
              "raw": 223979075.0,
              "note": "7 自然日 · 含今日（部分日）"
            },
            {
              "label": "运行中任务",
              "value": "1",
              "raw": 1,
              "note": "跨项目 active 态（与 Task 页同口径）；单表明细见 Task 页"
            },
            {
              "label": "今日 step 件数",
              "value": "0",
              "raw": 0,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "20261012",
              "raw": "20261012",
              "note": "cache/closed-loop/20261012-hermes-manager-ops-HERMES-MANAGER-CL117-design.json（mtime 12-22 20:48；口径 = 目录扫描 1390 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20261012",
              "raw": "20261012",
              "note": "cache/closed-loop/20261012-hermes-manager-ops-HERMES-MANAGER-CL117-design.json（mtime 12-22 20:48；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "12-17",
                  "value": "662.3K",
                  "raw": 662274
                },
                {
                  "label": "12-18",
                  "value": "158.3M",
                  "raw": 158302243
                },
                {
                  "label": "12-19",
                  "value": "3.83M",
                  "raw": 3825049
                },
                {
                  "label": "12-20",
                  "value": "614.9K",
                  "raw": 614897
                },
                {
                  "label": "12-21",
                  "value": "15.69M",
                  "raw": 15691119
                },
                {
                  "label": "12-22",
                  "value": "44.88M",
                  "raw": 44883493
                },
                {
                  "label": "12-23",
                  "value": "0",
                  "raw": 0
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 7 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "650 个会话花了 ¥163.0，cache 命中 97.6% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "650（6）",
              "raw": 650,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥163.0",
              "raw": 22.887765,
              "note": "本地会话库 sessions 真源；原值 $22.8878"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "58,363,226",
              "raw": 58363226,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "97.6% ≈ 2,369,775,152 / 2,428,138,378",
              "raw": 97.6,
              "note": "会话级不重复计数；其中 1 / 39 个到点会话在本窗内，占 12.1%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "622",
                  "raw": 622
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "27",
                  "raw": 27
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "Profile 成本 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "¥94.3",
                  "raw": 13.248389
                },
                {
                  "label": "review",
                  "value": "¥41.0",
                  "raw": 5.76413
                },
                {
                  "label": "personal",
                  "value": "¥16.4",
                  "raw": 2.30116
                },
                {
                  "label": "dev",
                  "value": "¥8.9",
                  "raw": 1.250992
                },
                {
                  "label": "summarizer",
                  "value": "¥2.1",
                  "raw": 0.294955
                },
                {
                  "label": "default",
                  "value": "¥0.1",
                  "raw": 0.016352
                },
                {
                  "label": "personal-private",
                  "value": "¥0.1",
                  "raw": 0.011787
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 87.0%（personal MEMORY），0 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "87.0%（personal MEMORY）",
              "raw": 87.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 0 + 预警 2 + 健康 14"
            },
            {
              "label": "超限 ≥95%",
              "value": "0",
              "raw": 0,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "2",
              "raw": 2,
              "note": "治理阈值（同 memory-health）"
            }
          ],
          "analysis": [
            {
              "title": "使用率 Top",
              "note": "",
              "rows": [
                {
                  "label": "personal MEMORY",
                  "value": "87.0%",
                  "raw": 87.0
                },
                {
                  "label": "review MEMORY",
                  "value": "86.0%",
                  "raw": 86.0
                },
                {
                  "label": "ops MEMORY",
                  "value": "84.0%",
                  "raw": 84.0
                },
                {
                  "label": "ops USER",
                  "value": "80.0%",
                  "raw": 80.0
                },
                {
                  "label": "summarizer MEMORY",
                  "value": "80.0%",
                  "raw": 80.0
                },
                {
                  "label": "default USER",
                  "value": "78.0%",
                  "raw": 78.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "78.0%",
                  "raw": 78.0
                },
                {
                  "label": "personal-private MEMORY",
                  "value": "78.0%",
                  "raw": 78.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "（无超限）",
                  "value": "0",
                  "raw": 0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "71 条定时任务（68 在跑），6 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "71（68 / 3）",
              "raw": 71,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "6",
              "raw": 6,
              "note": "failure_streak；另有 6 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "64",
                  "raw": 64
                },
                {
                  "label": "error",
                  "value": "6",
                  "raw": 6
                },
                {
                  "label": "-",
                  "value": "1",
                  "raw": 1
                }
              ]
            },
            {
              "title": "连续失败 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops knowledge-weekly-check",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "ops skill-mirror-sync",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops status-page-refresh-am",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops morning-check-dc",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "personal llm-radar-host-health",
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
                  "value": "61",
                  "raw": 61
                },
                {
                  "label": "personal",
                  "value": "7",
                  "raw": 7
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
        },
        {
          "key": "progress",
          "label": "进度治理",
          "window": "状态快照（24h 慢报 + 1 分钟快照；两档范围共用一次采集）",
          "headline": "待核实积压 8 · 自动化红 1（瞬态 1） · 门禁 rc=1 —— 台账 96 条：todo 3 / doing 10 / done 67",
          "href": "",
          "unavailable": null,
          "stats": [],
          "analysis": [
            {
              "title": "项目 · 待核实与阻塞（doing）",
              "note": "",
              "rows": [
                {
                  "label": "daily-checker",
                  "value": "待核实 7",
                  "raw": 7
                },
                {
                  "label": "其他项目",
                  "value": "待核实 1",
                  "raw": 1
                },
                {
                  "label": "www.jaden.tech",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "llm-radar.lab",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "hermes-manager",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目.cli",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目.cli",
                  "value": "待核实 0",
                  "raw": 0
                }
              ]
            },
            {
              "title": "自动化 · 失败 job 明细",
              "note": "red 与瞬态在卡片上分列；此处按 job 列失败次数",
              "rows": [
                {
                  "label": "9b4bfd327b19",
                  "value": "11 次",
                  "raw": 11
                },
                {
                  "label": "e91f2fd29e01",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "0c0e264c79fd",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "06ff9aa274c0",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "02a2cdc5db20",
                  "value": "1 次",
                  "raw": 1
                }
              ]
            },
            {
              "title": "数据缺失 · 局部（未进卡片口径）",
              "note": "共 2 项；此处列出是因为卡片值只覆盖已取到的记录",
              "rows": [
                {
                  "label": "任务级 usage 缺失：usage_source=none ×3",
                  "value": "缺",
                  "raw": 1
                },
                {
                  "label": "未映射子状态变体 3 个（只报不猜，补表须 governor 裁）",
                  "value": "缺",
                  "raw": 1
                }
              ]
            },
            {
              "title": "自动化队列",
              "note": "running=False；next=SCRIPT-MINER-CL589",
              "rows": [
                {
                  "label": "（队列空）",
                  "value": "—",
                  "raw": 0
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
