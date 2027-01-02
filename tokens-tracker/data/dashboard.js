/* SYNC id=tokens-live producer=hermes-manager/dashboard-gen v=1 generated=2027-01-02T00:00:01+08:00 sha256=019ef51ecb8dad7a */
window.WEB_DATA_META = {
  "generated_at": "2027-01-02T00:00:01+08:00",
  "generator": "hub-build",
  "generator_version": "9d4c29cb",
  "max_age_ms": 86400000,
  "pages": [
    "dashboard"
  ]
};
window.DASHBOARD = {
  "board": {
    "counts": {
      "anomaly_total": 4,
      "committed": 1,
      "doc_hint": 10,
      "doc_missing": 0,
      "idle": 4,
      "ledger_total": 20,
      "pending": 16,
      "pickup": 0,
      "prompt": "【任务】llm-radar · LLM-RADAR-CL039\n【现状】台账状态=pending；进度=-；最近更新=2026-12-24（已搁置 8.43 天）\n【异常】长时间搁置 —— 「待执行」条目长期未更新\n【期望】决定开工或关闭该条：能做的拆出第一步，不能做的写明搁置原因并关掉\n【验收】`（本地命令）` 不再包含该条（或状态前进）\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态\n\n【任务】llm-radar · LLM-RADAR-CL041\n【现状】台账状态=pending；进度=-；最近更新=2026-12-24（已搁置 8.43 天）\n【异常】长时间搁置 —— 「待执行」条目长期未更新\n【期望】决定开工或关闭该条：能做的拆出第一步，不能做的写明搁置原因并关掉\n【验收】`（本地命令）` 不再包含该条（或状态前进）\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态\n\n【任务】llm-radar · LLM-RADAR-CL042\n【现状】台账状态=pending；进度=-；最近更新=2026-12-24（已搁置 8.43 天）\n【异常】长时间搁置 —— 「待执行」条目长期未更新\n【期望】决定开工或关闭该条：能做的拆出第一步，不能做的写明搁置原因并关掉\n【验收】`（本地命令）` 不再包含该条（或状态前进）\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态\n\n【任务】llm-radar · LLM-RADAR-CL043\n【现状】台账状态=pending；进度=-；最近更新=2026-12-24（已搁置 8.43 天）\n【异常】长时间搁置 —— 「待执行」条目长期未更新\n【期望】决定开工或关闭该条：能做的拆出第一步，不能做的写明搁置原因并关掉\n【验收】`（本地命令）` 不再包含该条（或状态前进）\n【刷新】本条处置完无需手动刷：看板数据每 10 分钟由 cron 重算（:09/:19/…/:59），页面 30 分钟自刷；F5 立即取最新\n【边界】先只读定位再动手；不要改其他仓的代码；不要直接改 closed-loop 记录来「修」状态",
      "prompt_count": 4,
      "skipped": 3,
      "timeout": 0,
      "total": 17,
      "unknown": 0
    },
    "note": "台账 20 条 · 可判定任务 17 条（跳过无闭环编号 3 条）· 已提交待核实 1 条 · 仅文档笔提示 10 条 · 项目映射 13 个 · 异常 4 条（0 超时 / 0 文档不全 / 4 搁置）",
    "rows": [
      {
        "number": "LLM-RADAR-CL039",
        "project": "llm-radar",
        "status": "pending",
        "level": "warn",
        "progress": "-",
        "updated_at": "2026-12-24 13:43",
        "signals": [
          "idle"
        ],
        "desc": "**ops-hub 面板改两页 + llm-radar crontab 只读分区…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL041",
        "project": "llm-radar",
        "status": "committed",
        "level": "warn",
        "progress": "-",
        "updated_at": "2026-12-24 13:43",
        "signals": [
          "idle"
        ],
        "desc": "**存量失败测试 test_main_still_alerts_when_awa…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL042",
        "project": "llm-radar",
        "status": "pending",
        "level": "warn",
        "progress": "-",
        "updated_at": "2026-12-24 13:43",
        "signals": [
          "idle"
        ],
        "desc": "**cli-registry wrapper 去 conda activate …",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "LLM-RADAR-CL043",
        "project": "llm-radar",
        "status": "pending",
        "level": "warn",
        "progress": "-",
        "updated_at": "2026-12-24 13:43",
        "signals": [
          "idle"
        ],
        "desc": "**知识库 gen-check 菜单命名红 2 条历史债**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "DAILY-CHECKER-CL475",
        "project": "daily-checker",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2027-01-01 00:35",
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
        "updated_at": "2027-01-01 00:35",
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
        "updated_at": "2027-01-01 00:35",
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
        "updated_at": "2027-01-01 00:35",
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
        "updated_at": "2027-01-01 00:35",
        "signals": [],
        "desc": "**DAILY-CHECKER-CL483 顶部导航单源 nav.js + 设计…",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL852",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-31 14:25",
        "signals": [],
        "desc": "**CL852 进度任务层 S7/S8 收尾**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL1069",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-31 14:25",
        "signals": [],
        "desc": "**存量测试红清理观察项**",
        "copy_cmd": "（本地命令）"
      },
      {
        "number": "HERMES-MANAGER-CL1070",
        "project": "hermes-manager",
        "status": "pending",
        "level": "ok",
        "progress": "-",
        "updated_at": "2026-12-31 14:25",
        "signals": [],
        "desc": "**上游失败播报模板去泄漏与投递层硬闸**",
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
      "value": "0 / 17 超时",
      "note": "阈值 >1.5h（自最近一次步骤推进起算）· 全台账口径",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】台账里有 0/17 个任务超过 1.5h 没有步骤推进\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：台账里有 0/17 个任务超过 1.5h 没有步骤推进\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 本地会话库 与 台账\nWhy：超时任务会占住队列、拖住复盘与收口；但卡住的原因可能是等授权、等窗口或真跑飞了\nHow：先跑 `（本地命令）` 定位超时任务键，再看每条停在哪个步骤（[N/6]）与最后一次动作时间；只读判断，不要直接改台账\nHow much：1 次只读查询；如需推进某条，走「开工 <编号>」，任何写操作须我点头"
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
      "note": "0 条在跑会话 ≥75%（预警）/ ≥90%（超限）；usage = 累计 tokens ÷ 一次预算 ⇒ 是倍数不是剩余容量（含已结束会话最高 674.9%）",
      "copy_cmd": "（本地命令）",
      "prompt": ""
    },
    {
      "key": "verify_backlog",
      "label": "待核实积压",
      "level": "warn",
      "action_label": "复制待核实积压排查 Prompt",
      "value": "5",
      "note": "doing 中 交付待验收 5 + 自证通过·待核实 0（共 8 个项目）；与 done 分开：done 只算已核实完成",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】清掉 5 条待核实积压\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：清掉 5 条待核实积压\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：实现已完成但没人核 ⇒ done 长期滞后，治理视图失真\nHow：按项目列 doing 的 blockers，逐条跑验收并把回执写进 draft\nHow much：积压 5 条；阈值 1/10"
    },
    {
      "key": "automation_red",
      "label": "自动化红",
      "level": "ok",
      "action_label": "",
      "value": "红 0 · 瞬态 0",
      "note": "red = 同一 job 反复失败（0 个）；瞬态 = 单次失败（0 个） —— 分开列，别把瞬态当真断链；总执行 455，失败 4",
      "copy_cmd": "（本地命令）",
      "prompt": ""
    },
    {
      "key": "session_hygiene",
      "label": "会话卫生",
      "level": "critical",
      "action_label": "复制会话卫生排查 Prompt",
      "value": "5 已停 · 7 未映射",
      "note": "已停 = ended_at 缺失且空闲 >720m（5 个）；未映射 = 子状态判不出（7 个）；活会话 0 个",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】收口 5 个已停会话，并补 7 条未映射子状态\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：收口 5 个已停会话，并补 7 条未映射子状态\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：已停会话不写 ended_at 会让「在跑/没跑」失真；未映射子状态直接掉出治理视图\nHow：`（本地命令）` 预览后收口；未映射按 state3map 补词或改 draft 状态文本\nHow much：已停 5 / 未映射 7"
    },
    {
      "key": "gate",
      "label": "治理门禁",
      "level": "critical",
      "action_label": "复制治理门禁排查 Prompt",
      "value": "rc=1 · 7/10 通过",
      "note": "`（本地命令）` rc=1；首个红项：三态",
      "copy_cmd": "（本地命令）",
      "prompt": "【任务】让 report --check 回到 rc=0（当前首个红项：三态）\nWho：Hermes ops（profile=ops）会话；读数由本仓 Dashboard 生成器汇总\nWhat：让 report --check 回到 rc=0（当前首个红项：三态）\nWhen：数据窗口见卡片 note（页面刷新时刻见页脚）\n仓 hermes-manager；页面 页面壳；数据 数据层；真值源 `（本地命令）`\nWhy：十项门禁是治理视图的自检；红项意味着视图本身在说谎\nHow：跑 `（本地命令）` 看 三态 的 value 与 source\nHow much：rc=1，3 项红"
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
          "window": "近 30 天 · 展示窗 30 天 / 归因扫描窗 400 天（filename_date 起 20251128；域 = registered 注册项目）",
          "headline": "42 个任务键在账上，34 个会话已到 refs 上限（5）；未归属 1114 件成本不可考",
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
              "value": "¥737.8",
              "raw": 103.626576,
              "note": "独占 $73.3441（662 会话）/ 共享池 $30.2825（51 会话，单列不重复计）；口径 = 会话归约 session_reduce_v1（件级 Σ 旧口径已于 2026-12-10 退役，不再提供对照值）；归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "34",
              "raw": 34,
              "note": "refs >= 5 到点（含等于）；已达上限 6 个；最高 refs = 50；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "1,114",
              "raw": 1114,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "2.8%",
              "raw": 2.82,
              "note": "真值（同 400 天扫描窗）¥26,130.94 ≈ $3,670.08（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（2008 件）；model 来源: 信封 779 / 顶层 466 / 未记录 763",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "911",
                  "raw": 911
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
                  "value": "426",
                  "raw": 426
                },
                {
                  "label": "实现审计",
                  "value": "373",
                  "raw": 373
                },
                {
                  "label": "dev 实施",
                  "value": "370",
                  "raw": 370
                },
                {
                  "label": "收尾复盘",
                  "value": "298",
                  "raw": 298
                },
                {
                  "label": "方案",
                  "value": "272",
                  "raw": 272
                },
                {
                  "label": "ops 核查",
                  "value": "269",
                  "raw": 269
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥382.5",
                  "raw": 53.726647
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "182,612,309",
                  "raw": 182612309
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "97.7% ≈ 7,656,410,868 / 7,839,023,177",
                  "raw": 97.67
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": [
                {
                  "label": "done",
                  "value": "20",
                  "raw": 20
                },
                {
                  "label": "done-exempt",
                  "value": "15",
                  "raw": 15
                },
                {
                  "label": "stale",
                  "value": "7",
                  "raw": 7
                }
              ]
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 0 tokens（¥0.0），近 7 日合计 0，运行中 0 个任务",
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
              "value": "0",
              "raw": 0.0,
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
              "value": "0",
              "raw": 0,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "HERMES-M",
              "raw": "HERMES-M",
              "note": "cache/closed-loop/HERMES-MANAGER-CL1060-step1.json（mtime 12-29 13:34；口径 = 目录扫描 1412 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20261224",
              "raw": "20261224",
              "note": "cache/closed-loop/20261224-hermes-manager-dev-HERMES-MANAGER-CL1041-impl-audit.json（mtime 12-24 14:16；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "12-26",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-27",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-28",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-29",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-30",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-31",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "01-01",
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
          "headline": "2561 个会话花了 ¥546.6，cache 命中 97.2% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "2,561（3）",
              "raw": 2561,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥546.6",
              "raw": 76.765388,
              "note": "本地会话库 sessions 真源；原值 $76.7654"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "206,474,778",
              "raw": 206474778,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "97.2% ≈ 7,257,423,554 / 7,463,898,332",
              "raw": 97.23,
              "note": "会话级不重复计数；其中 4 / 40 个到点会话在本窗内，占 9.3%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "2,222",
                  "raw": 2222
                },
                {
                  "label": "mimo-v2.6-pro",
                  "value": "243",
                  "raw": 243
                },
                {
                  "label": "deepseek-v4-pro",
                  "value": "43",
                  "raw": 43
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "35",
                  "raw": 35
                },
                {
                  "label": "deepseek-flash",
                  "value": "18",
                  "raw": 18
                }
              ]
            },
            {
              "title": "Profile 成本 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops",
                  "value": "¥357.7",
                  "raw": 50.244794
                },
                {
                  "label": "review",
                  "value": "¥122.2",
                  "raw": 17.158131
                },
                {
                  "label": "personal",
                  "value": "¥42.5",
                  "raw": 5.963607
                },
                {
                  "label": "dev",
                  "value": "¥20.9",
                  "raw": 2.942187
                },
                {
                  "label": "summarizer",
                  "value": "¥2.4",
                  "raw": 0.33696
                },
                {
                  "label": "default",
                  "value": "¥0.8",
                  "raw": 0.107921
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
          "headline": "最高 100.0%（ops MEMORY），1 处已超限 —— 记忆会先满",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "最高使用率",
              "value": "100.0%（ops MEMORY）",
              "raw": 100.0,
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 1 + 预警 3 + 健康 12"
            },
            {
              "label": "超限 ≥95%",
              "value": "1",
              "raw": 1,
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
                  "label": "ops MEMORY",
                  "value": "100.0%",
                  "raw": 100.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "91.0%",
                  "raw": 91.0
                },
                {
                  "label": "ops USER",
                  "value": "87.0%",
                  "raw": 87.0
                },
                {
                  "label": "review MEMORY",
                  "value": "86.0%",
                  "raw": 86.0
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
                  "label": "ops MEMORY",
                  "value": "2197/2200 字符 (100.0%)",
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
          "headline": "72 条定时任务（66 在跑），8 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "72（66 / 6）",
              "raw": 72,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "8",
              "raw": 8,
              "note": "failure_streak；另有 8 条 last_error 非空（原文见 Cron 页详情）"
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
                  "value": "8",
                  "raw": 8
                }
              ]
            },
            {
              "title": "连续失败 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops knowledge-weekly-check",
                  "value": "4",
                  "raw": 4
                },
                {
                  "label": "personal daily-checker-heal",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "review daily-tracker-review",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops 控制台-orchestrator",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops tokens-tracker-mirror",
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
                  "value": "62",
                  "raw": 62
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
          "headline": "待核实积压 5 · 自动化红 0（瞬态 0） · 门禁 rc=1 —— 台账 66 条：todo 8 / doing 6 / done 42",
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
                  "value": "待核实 5",
                  "raw": 5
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
                  "label": "llm-radar.lab",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "www.jaden.tech",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目",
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
                  "label": "b50a871b2fc7",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "9b4bfd327b19",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "75a3a04902f5",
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
              "note": "共 1 项；此处列出是因为卡片值只覆盖已取到的记录",
              "rows": [
                {
                  "label": "未映射子状态变体 4 个（只报不猜，补表须 governor 裁）",
                  "value": "缺",
                  "raw": 1
                }
              ]
            },
            {
              "title": "自动化队列",
              "note": "running=False；next=SCRIPT-MINER-CL594",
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
          "window": "近 7 天 · 展示窗 7 天 / 归因扫描窗 400 天（filename_date 起 20251128；域 = registered 注册项目）",
          "headline": "0 个任务键在账上，34 个会话已到 refs 上限（5）；未归属 1114 件成本不可考",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务键数",
              "value": "0",
              "raw": 0,
              "note": "键 = (项目, 编号)，编号取生产解析（禁裸编号回落）"
            },
            {
              "label": "归因成本（独占 + 共享）",
              "value": "¥737.8",
              "raw": 103.626576,
              "note": "独占 $73.3441（662 会话）/ 共享池 $30.2825（51 会话，单列不重复计）；口径 = 会话归约 session_reduce_v1（件级 Σ 旧口径已于 2026-12-10 退役，不再提供对照值）；归因扫描窗 400 天"
            },
            {
              "label": "超限会话（上限 5）",
              "value": "34",
              "raw": 34,
              "note": "refs >= 5 到点（含等于）；已达上限 6 个；最高 refs = 50；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "未归属件",
              "value": "1,114",
              "raw": 1114,
              "note": "会话查无 / 无 session_id ⇒ 成本不可知（不猜测、不计入任务级）；口径 = 归因扫描窗 400 天"
            },
            {
              "label": "归因占比（对全 profile 真值）",
              "value": "2.8%",
              "raw": 2.82,
              "note": "真值（同 400 天扫描窗）¥26,130.94 ≈ $3,670.08（@7.12）；占比 = 归因合计 / 真值"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（件）",
              "note": "单位 = 入域 step JSON 件（2008 件）；model 来源: 信封 779 / 顶层 466 / 未记录 763",
              "rows": [
                {
                  "label": "deepseek-v4-flash",
                  "value": "911",
                  "raw": 911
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
                  "value": "426",
                  "raw": 426
                },
                {
                  "label": "实现审计",
                  "value": "373",
                  "raw": 373
                },
                {
                  "label": "dev 实施",
                  "value": "370",
                  "raw": 370
                },
                {
                  "label": "收尾复盘",
                  "value": "298",
                  "raw": 298
                },
                {
                  "label": "方案",
                  "value": "272",
                  "raw": 272
                },
                {
                  "label": "ops 核查",
                  "value": "269",
                  "raw": 269
                }
              ]
            },
            {
              "title": "成本构成（窗口内任务步骤）",
              "note": "step JSON 记会话累计值 ⇒ 同会话被多步引用会重复计数（诊断面）；不重复的口径见 Session 域",
              "rows": [
                {
                  "label": "step 成本 Σ（旧口径, 信封归一）",
                  "value": "¥0.0",
                  "raw": 0.0
                },
                {
                  "label": "tokens(in+out+reasoning)",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "cache_read tokens（占全部 tokens）",
                  "value": "— ≈ 0 / 0",
                  "raw": null
                }
              ]
            },
            {
              "title": "任务状态分布",
              "note": "运行态 + 历史态任务键",
              "rows": []
            }
          ]
        },
        {
          "key": "task_runtime",
          "label": "Task 运行态",
          "window": "近 7 日 · 快照",
          "headline": "今日 0 tokens（¥0.0），近 7 日合计 0，运行中 0 个任务",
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
              "value": "0",
              "raw": 0.0,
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
              "value": "0",
              "raw": 0,
              "note": "口径 = token-usage --closed-loop 的日聚合 files 字段（今日）；0 且工作时间已过 ⇒ 采集或落盘可能滞后；与下方两条「最近」非同一集合"
            },
            {
              "label": "最近一件落盘",
              "value": "HERMES-M",
              "raw": "HERMES-M",
              "note": "cache/closed-loop/HERMES-MANAGER-CL1060-step1.json（mtime 12-29 13:34；口径 = 目录扫描 1412 件全体最大，含日聚合件）"
            },
            {
              "label": "最近一件 step 本体",
              "value": "20261224",
              "raw": "20261224",
              "note": "cache/closed-loop/20261224-hermes-manager-dev-HERMES-MANAGER-CL1041-impl-audit.json（mtime 12-24 14:16；口径 = 日期前缀 + stage 后缀白名单）"
            }
          ],
          "analysis": [
            {
              "title": "近 7 日 tokens 趋势（逐日）",
              "note": "口径 = in+out+reasoning（cache_read 单列不计入）；与 Task 页 BOARD_STATS 同源同算",
              "rows": [
                {
                  "label": "12-26",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-27",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-28",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-29",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-30",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "12-31",
                  "value": "0",
                  "raw": 0
                },
                {
                  "label": "01-01",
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
          "headline": "380 个会话花了 ¥53.6，cache 命中 90.3% —— 钱主要花在上下文复用，不是新读",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "会话数（未结束）",
              "value": "380（0）",
              "raw": 380,
              "note": "未结束 = ended_at 缺失，耗时/成本仍在增长"
            },
            {
              "label": "成本合计",
              "value": "¥53.6",
              "raw": 7.52874,
              "note": "本地会话库 sessions 真源；原值 $7.5287"
            },
            {
              "label": "tokens(in+out+reasoning)",
              "value": "18,187,024",
              "raw": 18187024,
              "note": "cache_read 单列，不计入"
            },
            {
              "label": "cache_read tokens（占全部 tokens）",
              "value": "90.3% ≈ 169,311,735 / 187,498,759",
              "raw": 90.3,
              "note": "会话级不重复计数；其中 0 / 40 个到点会话在本窗内，占 0.0%"
            }
          ],
          "analysis": [
            {
              "title": "模型分布（会话）",
              "note": "",
              "rows": [
                {
                  "label": "mimo-v2.6-pro",
                  "value": "238",
                  "raw": 238
                },
                {
                  "label": "deepseek-v4-flash",
                  "value": "107",
                  "raw": 107
                },
                {
                  "label": "deepseek-flash",
                  "value": "18",
                  "raw": 18
                },
                {
                  "label": "mimo-v2.6-flash",
                  "value": "14",
                  "raw": 14
                },
                {
                  "label": "deepseek-v4-pro",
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
                  "value": "¥50.3",
                  "raw": 7.068723
                },
                {
                  "label": "review",
                  "value": "¥1.9",
                  "raw": 0.261676
                },
                {
                  "label": "dev",
                  "value": "¥1.0",
                  "raw": 0.144954
                },
                {
                  "label": "default",
                  "value": "¥0.4",
                  "raw": 0.053387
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
              "note": "使用率 = 字符数 / 上限（config.yaml）；共 16 行 = 超限 1 + 预警 3 + 健康 12"
            },
            {
              "label": "超限 ≥95%",
              "value": "1",
              "raw": 1,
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
                  "label": "ops MEMORY",
                  "value": "100.0%",
                  "raw": 100.0
                },
                {
                  "label": "personal MEMORY",
                  "value": "91.0%",
                  "raw": 91.0
                },
                {
                  "label": "ops USER",
                  "value": "87.0%",
                  "raw": 87.0
                },
                {
                  "label": "review MEMORY",
                  "value": "86.0%",
                  "raw": 86.0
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
                  "label": "ops MEMORY",
                  "value": "2197/2200 字符 (100.0%)",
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
          "headline": "72 条定时任务（66 在跑），8 条连续失败 —— 无人值守链路有断点",
          "href": "",
          "unavailable": null,
          "stats": [
            {
              "label": "任务总数（启用 / 暂停）",
              "value": "72（66 / 6）",
              "raw": 72,
              "note": "9 profile cron/jobs.json 聚合"
            },
            {
              "label": "连续失败 >0",
              "value": "8",
              "raw": 8,
              "note": "failure_streak；另有 8 条 last_error 非空（原文见 Cron 页详情）"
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
                  "value": "8",
                  "raw": 8
                }
              ]
            },
            {
              "title": "连续失败 Top",
              "note": "",
              "rows": [
                {
                  "label": "ops knowledge-weekly-check",
                  "value": "4",
                  "raw": 4
                },
                {
                  "label": "personal daily-checker-heal",
                  "value": "3",
                  "raw": 3
                },
                {
                  "label": "review daily-tracker-review",
                  "value": "2",
                  "raw": 2
                },
                {
                  "label": "ops 控制台-orchestrator",
                  "value": "1",
                  "raw": 1
                },
                {
                  "label": "ops tokens-tracker-mirror",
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
                  "value": "62",
                  "raw": 62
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
          "headline": "待核实积压 5 · 自动化红 0（瞬态 0） · 门禁 rc=1 —— 台账 66 条：todo 8 / doing 6 / done 42",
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
                  "value": "待核实 5",
                  "raw": 5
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
                  "label": "llm-radar.lab",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "www.jaden.tech",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目",
                  "value": "待核实 0",
                  "raw": 0
                },
                {
                  "label": "其他项目",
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
                  "label": "b50a871b2fc7",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "9b4bfd327b19",
                  "value": "1 次",
                  "raw": 1
                },
                {
                  "label": "75a3a04902f5",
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
              "note": "共 1 项；此处列出是因为卡片值只覆盖已取到的记录",
              "rows": [
                {
                  "label": "未映射子状态变体 4 个（只报不猜，补表须 governor 裁）",
                  "value": "缺",
                  "raw": 1
                }
              ]
            },
            {
              "title": "自动化队列",
              "note": "running=False；next=SCRIPT-MINER-CL594",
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
