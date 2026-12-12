/* SYNC id=tokens-live producer=hermes-manager/dashboard-gen v=1 generated=2026-12-12T20:29:48+08:00 sha256=56e2dffbe4d0b117 */
window.WEB_DATA_META = {
  "generated_at": "2026-12-12T20:29:48+08:00",
  "generator": "hub-build",
  "generator_version": "79f0c21f",
  "max_age_ms": 86400000,
  "pages": [
    "dashboard"
  ]
};
window.DASHBOARD = {
  "board": {
    "counts": {
      "anomaly_total": 2,
      "committed": 6,
      "doc_hint": 5,
      "doc_missing": 2,
      "idle": 0,
      "ledger_total": 23,
      "pending": 10,
      "pickup": 0,
      "prompt": "【已过滤】1 条非白名单项目的异常明细（公开面不列）\n\n【任务】llm-radar · LLM-RADAR-CL028\n【现状】台账状态=done；进度=[6/6]；最近更新=2026-12-12（距今 0.85 天）\n【异常】复盘文档缺失 —— 台账进度已到 [6/6]，但没有可读的复盘文档\n【期望】补齐该笔的复盘文档，或把台账状态回退到与实际一致的阶段（二选一，别只改状态）\n【验收】`（本地命令）` 中含该条且带复盘文档；板上该行不再标 doc-missing\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态",
      "prompt_count": 2,
      "skipped": 5,
      "timeout": 0,
      "total": 18,
      "unknown": 0
    },
    "note": "台账 23 条 · 可判定任务 18 条（跳过无闭环编号 5 条）· 已提交待核实 6 条 · 仅文档笔提示 5 条 · 项目映射 13 个 · 异常 2 条（0 超时 / 2 文档不全 / 0 搁置）",
    "rows": [
      {
        "number": "LLM-RADAR-CL028",
        "project": "llm-radar",
        "status": "done",
        "level": "critical",
        "progress": "[6/6]",
        "updated_at": "2026-12-12",
        "signals": [
          "doc-missing"
        ],
        "desc": "**采集告警：证据优先根因 + 外部依赖行 + 睡眠抑制门 + 脚本入仓**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL205",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 20:15",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL205 gold DNS hang 根因未消…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL466",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 20:15",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL466 资源告警可复盘 + 文案/样式三件*…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL834",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**一条龙保障 + draft 轮转平滑对接（入队闸/rotate/口径/播报/…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL836",
        "project": "hermes-manager",
        "status": "committed",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**CL836 recover 重复回收同一笔**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL837",
        "project": "hermes-manager",
        "status": "committed",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**CL837 一条龙驱动确定性规划器 · 分工A**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL838",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**CL838 全局进度视图主题文档**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL839",
        "project": "hermes-manager",
        "status": "committed",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**CL839 进度页阶段名对齐 + 知识库 Web 入口 + 模块↔知识库覆盖…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL840",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**CL840 补 CL839 缺口 · 本仓 Web 入口 backing+t…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL841",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-12 19:56",
        "signals": [],
        "desc": "**进度台账加任务层：让两个全局视图能回答「这件事几成」**",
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
      "value": "2 条缺文档",
      "note": "到 [6/6] 但无可用 retro 文件",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】有 2 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：有 2 个任务已经走到 [6/6] 收尾，但没有可用的 retro（复盘）文件\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：闭环缺最后一笔就不算完成；台账判 done 的判据里含 retro 件，缺件会让「已收口」变成假绿\nHow：用 `（本地命令）` 列出这些任务键，逐个确认 retro 文档是否真的不存在（而不是换了路径），再决定补文档还是补台账登记；不要凭空新造复盘内容\nHow much：1 次只读列举 + 每缺件 1 次补记；补记属写操作，须我点头"
    },
    {
      "key": "memory_usage",
      "label": "Memory 使用率",
      "level": "critical",
      "action_label": "复制审计 Prompt（零写入）",
      "value": "最高 100.0%（personal MEMORY）",
      "note": "预警 ≥85.0% / 超限 ≥95.0%",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】personal MEMORY 的 memory 使用率 100.0%（上限 2200 字符）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：personal MEMORY 的 memory 使用率 100.0%（上限 2200 字符）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：记忆满了会挤掉旧条目：写入被截断 ⇒ 后续会话读不到关键约定，且失败是静默的\nHow：先跑 `（本地命令）`（dry-run，零写入）看可合并项，再给压缩建议；不要直接覆写 MEMORY/USER 文件\nHow much：1 次 dry-run 审计；确认后压缩属写操作，须我点头"
    },
    {
      "key": "task_timeout",
      "label": "Task 实施进度",
      "level": "ok",
      "action_label": "复制排查 Prompt",
      "value": "0 / 18 超时",
      "note": "阈值 >1.5h（自最近一次步骤推进起算）· 全台账口径",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】台账里有 0/18 个任务超过 1.5h 没有步骤推进\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：台账里有 0/18 个任务超过 1.5h 没有步骤推进\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：超时任务会占住队列、拖住复盘与收口；但卡住的原因可能是等授权、等窗口或真跑飞了\nHow：先跑 `（本地命令）` 定位超时任务键，再看每条停在哪个步骤（[N/6]）与最后一次动作时间；只读判断，不要直接改台账\nHow much：1 次只读查询；如需推进某条，走「开工 <编号>」，任何写操作须我点头"
    },
    {
      "key": "session_usage",
      "label": "Session 使用率",
      "level": "ok",
      "action_label": "",
      "value": "无在跑会话",
      "note": "0 条在跑会话 ≥75%（预警）/ ≥90%（超限）；usage = 累计 tokens ÷ 一次预算 ⇒ 是倍数不是剩余容量（含已结束会话最高 421.1%）",
      "copy_cmd": "（本地命令）",
      "prompt": ""
    },
    {
      "key": "verify_backlog",
      "label": "待核实积压",
      "level": "warn",
      "action_label": "复制待核实积压排查 Prompt",
      "value": "4",
      "note": "doing 中 交付待验收 4 + 自证通过·待核实 0（共 8 个项目）；与 done 分开：done 只算已核实完成",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】清掉 4 条待核实积压\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：清掉 4 条待核实积压\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：实现已完成但没人核 ⇒ done 长期滞后，治理视图失真\nHow：按项目列 doing 的 blockers，逐条跑验收并把回执写进 draft\nHow much：积压 4 条；阈值 1/10"
    },
    {
      "key": "automation_red",
      "label": "自动化红",
      "level": "ok",
      "action_label": "",
      "value": "红 0 · 瞬态 0",
      "note": "red = 同一 job 反复失败（0 个）；瞬态 = 单次失败（0 个） —— 分开列，别把瞬态当真断链；总执行 700，失败 2",
      "copy_cmd": "（本地命令）",
      "prompt": ""
    },
    {
      "key": "session_hygiene",
      "label": "会话卫生",
      "level": "critical",
      "action_label": "复制会话卫生排查 Prompt",
      "value": "5 已停 · 5 未映射",
      "note": "已停 = ended_at 缺失且空闲 >720m（5 个）；未映射 = 子状态判不出（5 个）；活会话 6 个",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】收口 5 个已停会话，并补 5 条未映射子状态\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：收口 5 个已停会话，并补 5 条未映射子状态\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：已停会话不写 ended_at 会让「在跑/没跑」失真；未映射子状态直接掉出治理视图\nHow：`（本地命令）` 预览后收口；未映射按 state3map 补词或改 draft 状态文本\nHow much：已停 5 / 未映射 5"
    },
    {
      "key": "gate",
      "label": "治理门禁",
      "level": "critical",
      "action_label": "复制治理门禁排查 Prompt",
      "value": "rc=1 · 8/10 通过",
      "note": "`（本地命令）` rc=1；首个红项：三态",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】让 report --check 回到 rc=0（当前首个红项：三态）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：让 report --check 回到 rc=0（当前首个红项：三态）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：十项门禁是治理视图的自检；红项意味着视图本身在说谎\nHow：跑 `（本地命令）` 看 三态 的 value 与 source\nHow much：rc=1，2 项红"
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
          "window": "近 30 天 · 展示窗 30 天 / 归因扫描窗 400 天（filename_date 起 20251108；域 = registered 注册项目）",
          "headline": "40 个任务键在账上，33 个会话已到 refs 上限（5）；未归属 863 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "40",
              "raw": 40,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥804.5",
              "raw": 112.985936,
              "note": "独占 $75.1842（659 会话）/ 共享池 $37.8018（83 会话，单列不重复计）；口径 = 会话归约 session_reduce_v1（件级 Σ 旧口径已于 2026-12-10 退役，不再提供对照值）；归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "33",
              "raw": 33,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 36；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "863",
              "raw": 863,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "3.2%",
              "raw": 3.19,
              "note": "真值（同 400 天扫描窗）¥25,187.38 ≈ $3,537.55（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1889 件）；model 来源: 信封 674 / 顶层 452 / 未记录 763",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "791",
                  "raw": 791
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
                  "value": "401",
                  "raw": 401
                },
                {
                  "label": "实现审计",
                  "value": "355",
                  "raw": 355
                },
                {
                  "label": "dev 实施",
                  "value": "351",
                  "raw": 351
                },
                {
                  "label": "收尾复盘",
                  "value": "280",
                  "raw": 280
                },
                {
                  "label": "方案",
                  "value": "252",
                  "raw": 252
                },
                {
                  "label": "ops 核查",
                  "value": "250",
                  "raw": 250
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥82.1",
                  "raw": 11.52636
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "47,995,662",
                  "raw": 47995662
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "97.0% ≈ 1,551,696,376 / 1,599,692,038",
                  "raw": 97.0
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done-exempt",
                  "value": "20",
                  "raw": 20
                },
                {
                  "label": "done",
                  "value": "9",
                  "raw": 9
                },
                {
                  "label": "stale",
                  "value": "7",
                  "raw": 7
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
          "headline": "今日 162.4K tokens（¥0.0），近 7 日合计 15.13M，运行中 0 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "162.4K",
              "raw": 162413,
              "note": "in+out+reasoning · cache_read 144.1K · ¥0.0"
            },
            {
              "label": "近 7 日合计",
              "value": "15.13M",
              "raw": 15127409.0,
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
              "value": "1",
              "raw": 1,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "20261212",
              "raw": "20261212",
              "note": "cache/closed-loop/20261212-hermes-manager-review-HERMES-MANAGER-CL353-recheck-usage.json（mtime 12-12 19:41；口径 = 目录扫描 1263 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20261210",
              "raw": "20261210",
              "note": "cache/closed-loop/20261210-script-miner-ops-SCRIPT-MINER-CL486-retro.json（mtime 12-10 20:44；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "12-06",
                  "value": "5.1M",
                  "raw": 5098562
                },
                {
                  "label": "12-07",
                  "value": "2.32M",
                  "raw": 2319333
                },
                {
                  "label": "12-08",
                  "value": "4.43M",
                  "raw": 4425078
                },
                {
                  "label": "12-09",
                  "value": "147.4K",
                  "raw": 147378
                },
                {
                  "label": "12-10",
                  "value": "2.97M",
                  "raw": 2974645
                },
                {
                  "label": "12-11",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-12",
                  "value": "162.4K",
                  "raw": 162413
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 30 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "2371 个会话花了 ¥418.2，cache 命中 97.4% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "2,371（6）",
              "raw": 2371,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥418.2",
              "raw": 58.739487,
              "note": "本地会话库 sessions 真源；原值 $58.7395"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "167,793,905",
              "raw": 167793905,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "97.4% ≈ 6,220,643,376 / 6,388,437,281",
              "raw": 97.37,
              "note": "会话级不重复计数；其中 2 / 38 个到点会话在本窗内，占 2.8%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "2,351",
                  "raw": 2351
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "15",
                  "raw": 15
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
                  "value": "¥269.9",
                  "raw": 37.90797
                },
                {
                  "label": "review",
                  "value": "¥104.0",
                  "raw": 14.606701
                },
                {
                  "label": "personal",
                  "value": "¥33.4",
                  "raw": 4.690991
                },
                {
                  "label": "dev",
                  "value": "¥7.3",
                  "raw": 1.029569
                },
                {
                  "label": "personal-private",
                  "value": "¥2.6",
                  "raw": 0.360349
                },
                {
                  "label": "summarizer",
                  "value": "¥0.6",
                  "raw": 0.086659
                },
                {
                  "label": "default",
                  "value": "¥0.4",
                  "raw": 0.057247
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 100.0%（personal MEMORY），5 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（personal MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 5 + 预警 3 + 健康 8"
            },
            {
              "label": "超限 ≥95%",
              "value": "5",
              "raw": 5,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "3",
              "raw": 3,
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
                  "value": "100.0%",
                  "raw": 100.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "99.0%",
                  "raw": 99.0
                },
                {
                  "label": "ops MEMORY",
                  "value": "99.0%",
                  "raw": 99.0
                },
                {
                  "label": "ops USER",
                  "value": "99.0%",
                  "raw": 99.0
                },
                {
                  "label": "review MEMORY",
                  "value": "99.0%",
                  "raw": 99.0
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
                  "value": "86.0%",
                  "raw": 86.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "personal MEMORY",
                  "value": "2190/2200 字符 (100.0%)",
                  "raw": 100.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "2168/2200 字符 (99.0%)",
                  "raw": 99.0
                },
                {
                  "label": "ops MEMORY",
                  "value": "2180/2200 字符 (99.0%)",
                  "raw": 99.0
                },
                {
                  "label": "ops USER",
                  "value": "1360/1375 字符 (99.0%)",
                  "raw": 99.0
                },
                {
                  "label": "review MEMORY",
                  "value": "3161/3200 字符 (99.0%)",
                  "raw": 99.0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "68 条定时任务（63 在跑），5 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "68（63 / 5）",
              "raw": 68,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "5",
              "raw": 5,
              "note": "failure_streak；另有 5 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "62",
                  "raw": 62
                },
                {
                  "label": "error",
                  "value": "5",
                  "raw": 5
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
                  "label": "ops tokens-tracker-mirror",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops fm-orphans-weekly",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops knowledge-weekly-check",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops nightly-chain-verify",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "review daily-tracker-review",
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
                  "value": "59",
                  "raw": 59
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
        },
        {
          "key": "progress",
          "label": "进度治理",
          "window": "状态快照（24h 慢报 + 1 分钟快照；两档范围共用一次采集）",
          "headline": "待核实积压 4 · 自动化红 0（瞬态 0） · 门禁 rc=1 —— 台账 48 条：todo 5 / doing 19 / done 19",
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
                  "value": "待核实 2",
                  "raw": 2
                },
                {
                  "label": "hermes-manager",
                  "value": "待核实 1",
                  "raw": 1
                },
                {
                  "label": "llm-radar.lab",
                  "value": "待核实 1",
                  "raw": 1
                },
                {
                  "label": "其他项目",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目.archived",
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
                },
                {
                  "label": "www.jaden.tech",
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
                  "label": "b50a871b2fc7",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "75a3a04902f5",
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
                  "label": "任务级 usage 缺失：no_session_id ×2",
                  "value": "缺",
                  "raw": 1
                },
                {
                  "label": "未映射子状态变体 2 个（只报不猜，补表须 governor 裁）",
                  "value": "缺",
                  "raw": 1
                }
              ]
            },
            {
              "title": "自动化队列",
              "note": "running=False；next=—",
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
          "window": "近 7 天 · 展示窗 7 天 / 归因扫描窗 400 天（filename_date 起 20251108；域 = registered 注册项目）",
          "headline": "20 个任务键在账上，33 个会话已到 refs 上限（5）；未归属 863 件成本不可考",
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
              "value": "¥804.5",
              "raw": 112.985936,
              "note": "独占 $75.1842（659 会话）/ 共享池 $37.8018（83 会话，单列不重复计）；口径 = 会话归约 session_reduce_v1（件级 Σ 旧口径已于 2026-12-10 退役，不再提供对照值）；归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "33",
              "raw": 33,
              "note": "refs >= 5 到点（含等于）；已达上限 5 个；最高 refs = 36；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "863",
              "raw": 863,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "3.2%",
              "raw": 3.19,
              "note": "真值（同 400 天扫描窗）¥25,187.38 ≈ $3,537.55（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（1889 件）；model 来源: 信封 674 / 顶层 452 / 未记录 763",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "791",
                  "raw": 791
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
                  "value": "401",
                  "raw": 401
                },
                {
                  "label": "实现审计",
                  "value": "355",
                  "raw": 355
                },
                {
                  "label": "dev 实施",
                  "value": "351",
                  "raw": 351
                },
                {
                  "label": "收尾复盘",
                  "value": "280",
                  "raw": 280
                },
                {
                  "label": "方案",
                  "value": "252",
                  "raw": 252
                },
                {
                  "label": "ops 核查",
                  "value": "250",
                  "raw": 250
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥35.9",
                  "raw": 5.039658
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "12,227,647",
                  "raw": 12227647
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "98.3% ≈ 688,914,424 / 701,142,071",
                  "raw": 98.26
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done-exempt",
                  "value": "15",
                  "raw": 15
                },
                {
                  "label": "active",
                  "value": "4",
                  "raw": 4
                },
                {
                  "label": "done",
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
          "headline": "今日 162.4K tokens（¥0.0），近 7 日合计 15.13M，运行中 0 个任务",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "今日 tokens（闭环落盘）",
              "value": "162.4K",
              "raw": 162413,
              "note": "in+out+reasoning · cache_read 144.1K · ¥0.0"
            },
            {
              "label": "近 7 日合计",
              "value": "15.13M",
              "raw": 15127409.0,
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
              "value": "1",
              "raw": 1,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "20261212",
              "raw": "20261212",
              "note": "cache/closed-loop/20261212-hermes-manager-review-HERMES-MANAGER-CL353-recheck-usage.json（mtime 12-12 19:41；口径 = 目录扫描 1263 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20261210",
              "raw": "20261210",
              "note": "cache/closed-loop/20261210-script-miner-ops-SCRIPT-MINER-CL486-retro.json（mtime 12-10 20:44；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "12-06",
                  "value": "5.1M",
                  "raw": 5098562
                },
                {
                  "label": "12-07",
                  "value": "2.32M",
                  "raw": 2319333
                },
                {
                  "label": "12-08",
                  "value": "4.43M",
                  "raw": 4425078
                },
                {
                  "label": "12-09",
                  "value": "147.4K",
                  "raw": 147378
                },
                {
                  "label": "12-10",
                  "value": "2.97M",
                  "raw": 2974645
                },
                {
                  "label": "12-11",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-12",
                  "value": "162.4K",
                  "raw": 162413
                }
              ]
            }
          ]
        },
        {
          "key": "session",
          "label": "Session",
          "window": "近 7 天 · 会话 started_at 滚动窗（本地会话库 sessions 真源; Session 页展示窗 = 近 14 天 / 每 profile ≤60 条）",
          "headline": "740 个会话花了 ¥134.4，cache 命中 97.4% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "740（6）",
              "raw": 740,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥134.4",
              "raw": 18.876688,
              "note": "本地会话库 sessions 真源；原值 $18.8767"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "54,362,521",
              "raw": 54362521,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "97.4% ≈ 2,017,719,222 / 2,072,081,743",
              "raw": 97.38,
              "note": "会话级不重复计数；其中 1 / 38 个到点会话在本窗内，占 5.7%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "733",
                  "raw": 733
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "7",
                  "raw": 7
                }
              ]
            },
            {
              "title": "Profile 成本 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "¥83.7",
                  "raw": 11.759588
                },
                {
                  "label": "review",
                  "value": "¥40.6",
                  "raw": 5.695522
                },
                {
                  "label": "personal",
                  "value": "¥6.0",
                  "raw": 0.846621
                },
                {
                  "label": "dev",
                  "value": "¥3.8",
                  "raw": 0.532019
                },
                {
                  "label": "summarizer",
                  "value": "¥0.2",
                  "raw": 0.025658
                },
                {
                  "label": "default",
                  "value": "¥0.1",
                  "raw": 0.017281
                }
              ]
            }
          ]
        },
        {
          "key": "memory",
          "label": "Memory",
          "window": "状态快照（不受时间范围影响）",
          "headline": "最高 100.0%（personal MEMORY），5 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（personal MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 5 + 预警 3 + 健康 8"
            },
            {
              "label": "超限 ≥95%",
              "value": "5",
              "raw": 5,
              "note": "治理阈值（同 memory-health）⇒ 需要压缩"
            },
            {
              "label": "预警 ≥85%",
              "value": "3",
              "raw": 3,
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
                  "value": "100.0%",
                  "raw": 100.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "99.0%",
                  "raw": 99.0
                },
                {
                  "label": "ops MEMORY",
                  "value": "99.0%",
                  "raw": 99.0
                },
                {
                  "label": "ops USER",
                  "value": "99.0%",
                  "raw": 99.0
                },
                {
                  "label": "review MEMORY",
                  "value": "99.0%",
                  "raw": 99.0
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
                  "value": "86.0%",
                  "raw": 86.0
                }
              ]
            },
            {
              "title": "超限明细",
              "note": "",
              "rows": [
                {
                  "label": "personal MEMORY",
                  "value": "2190/2200 字符 (100.0%)",
                  "raw": 100.0
                },
                {
                  "label": "dev MEMORY",
                  "value": "2168/2200 字符 (99.0%)",
                  "raw": 99.0
                },
                {
                  "label": "ops MEMORY",
                  "value": "2180/2200 字符 (99.0%)",
                  "raw": 99.0
                },
                {
                  "label": "ops USER",
                  "value": "1360/1375 字符 (99.0%)",
                  "raw": 99.0
                },
                {
                  "label": "review MEMORY",
                  "value": "3161/3200 字符 (99.0%)",
                  "raw": 99.0
                }
              ]
            }
          ]
        },
        {
          "key": "cron",
          "label": "Cron Job",
          "window": "状态快照（不受时间范围影响）",
          "headline": "68 条定时任务（63 在跑），5 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "68（63 / 5）",
              "raw": 68,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "5",
              "raw": 5,
              "note": "failure_streak；另有 5 条 last_error 非空（原文见 Cron 页详情）"
            }
          ],
          "analysis": [
            {
              "title": "上次状态分布",
              "note": "",
              "rows": [
                {
                  "label": "ok",
                  "value": "62",
                  "raw": 62
                },
                {
                  "label": "error",
                  "value": "5",
                  "raw": 5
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
                  "label": "ops tokens-tracker-mirror",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops fm-orphans-weekly",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops knowledge-weekly-check",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops nightly-chain-verify",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "review daily-tracker-review",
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
                  "value": "59",
                  "raw": 59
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
        },
        {
          "key": "progress",
          "label": "进度治理",
          "window": "状态快照（24h 慢报 + 1 分钟快照；两档范围共用一次采集）",
          "headline": "待核实积压 4 · 自动化红 0（瞬态 0） · 门禁 rc=1 —— 台账 48 条：todo 5 / doing 19 / done 19",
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
                  "value": "待核实 2",
                  "raw": 2
                },
                {
                  "label": "hermes-manager",
                  "value": "待核实 1",
                  "raw": 1
                },
                {
                  "label": "llm-radar.lab",
                  "value": "待核实 1",
                  "raw": 1
                },
                {
                  "label": "其他项目",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目.archived",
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
                },
                {
                  "label": "www.jaden.tech",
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
                  "label": "b50a871b2fc7",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "75a3a04902f5",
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
                  "label": "任务级 usage 缺失：no_session_id ×2",
                  "value": "缺",
                  "raw": 1
                },
                {
                  "label": "未映射子状态变体 2 个（只报不猜，补表须 governor 裁）",
                  "value": "缺",
                  "raw": 1
                }
              ]
            },
            {
              "title": "自动化队列",
              "note": "running=False；next=—",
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
