#!/usr/bin/env python3
"""draft-rotate — 薄包装：轮转一律交给全局 `draft current`（口径与所有仓一致）。

## 为什么不再自己实现

2026-12-11 本仓曾自建轮转（`- [x]` 直接搬入新档，且把合并条目计入表头），与全局 `draft` CLI 口径分叉：

| 维度 | 全局 `draft` CLI（script-miner v1.32） | 本仓旧实现（2026-12-11 废弃） |
|---|---|---|
| 旧档 | 整文件归档到 `cache/archived/draft/` | 同 |
| 待办 | 迁入并加标记 `> 📋 迁移自 MM-DD: N 条` | 直接搬入，无标记 |
| 完成 | 迁入并加标记 `> 📋 归档合并完成自 YYYY-MM-DD: N 条` | 直接搬入，无标记 |
| 表头 | `完成: X/Y` 只算**当日活动条目**（合并段不计） | 把合并条目计入 ⇒ 读数偏高 |

同一台账两种读数会让入口页/看板/评审三处不一致，故本脚本保留为**委托器 + 一条回归判据**。

## 用法

```
python3 scripts/draft-rotate.py            # 委托 `draft current --path <root>`（幂等：今日档已存在则零写入）
python3 scripts/draft-rotate.py --check    # 只读判据：今日档存在 + 表头口径与 CLI 一致
python3 scripts/draft-rotate.py --selftest # 沙箱 2 例，验证「委托 + 上游语义」没被改坏
```
"""
from __future__ import annotations

import datetime as _dt
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

DRAFT = Path("cache/draft")
DONE_MARK = re.compile(r"^>\s*📋\s*归档合并完成自\s*(\d{4}-\d{2}-\d{2}):\s*(\d+)\s*条", re.M)
STAT = re.compile(r"(完成:\s*)(\d+)/(\d+)")


def _today() -> str:
    return _dt.date.today().strftime("%Y%m%d")


def _draft_cli() -> str | None:
    return shutil.which("draft")


def rotate(root: Path) -> dict:
    """委托全局 CLI。今日档已存在时 CLI 零写入（幂等）。"""
    exe = _draft_cli()
    if not exe:
        return {"ok": False, "rc": None, "out": "", "err": "draft CLI 不在 PATH（全局轮转依赖它）"}
    r = subprocess.run([exe, "current", "--path", str(root)],
                       capture_output=True, text=True, timeout=120)
    return {"ok": r.returncode == 0, "rc": r.returncode,
            "out": (r.stdout or "").strip()[:200], "err": (r.stderr or "").strip()[:300]}


def check(root: Path) -> tuple[bool, list[str]]:
    """只读判据：今日档在不在 + 表头是否按 CLI 口径（合并段不计入完成数）。"""
    problems: list[str] = []
    p = root / DRAFT / f"TODO-{_today()}.md"
    if not p.exists():
        return False, [f"今日档不存在: {p}"]
    lines = p.read_text(encoding="utf-8").splitlines()
    m = next((STAT.search(l) for l in lines if "杂思备忘" in l and STAT.search(l)), None)
    if not m:
        problems.append("表头缺 `完成: X/Y`")
        done_claimed = None
    else:
        done_claimed = int(m.group(2))
    merge_at = next((i for i, l in enumerate(lines) if DONE_MARK.match(l.strip())), None)
    if merge_at is None and done_claimed:
        # 无合并标记合法（当日完成的条目本就不带标记）；只有「非当日完成的条目」缺标记才说明口径未知
        today = _dt.date.today().isoformat()
        foreign = [l for l in lines
                   if l.strip().startswith("- [x] ") and f"完成: {today}" not in l]
        if foreign:
            problems.append(f"有 {len(foreign)} 条非当日完成却无「归档合并完成自」标记（口径未知）")
    if merge_at is not None and done_claimed is not None:
        today_done = sum(1 for l in lines[:merge_at] if l.strip().startswith("- [x] "))
        if done_claimed != today_done:
            problems.append(f"表头完成数 {done_claimed} != 当日活动完成 {today_done}（口径漂移：合并段被计入）")
    return not problems, problems


def _selftest() -> int:
    fails: list[str] = []

    def case(name, fn):
        try:
            fn()
            print(f"  ✅ {name}")
        except AssertionError as exc:
            fails.append(f"{name}: {exc}")
            print(f"  ❌ {name}: {exc}")

    def c1():  # 委托轮转 + 上游语义（标记 + 表头只算当日）
        if not _draft_cli():
            print("  ⏭️  draft CLI 不在 PATH，跳过委托用例")
            return
        root = Path(tempfile.mkdtemp())
        (root / DRAFT).mkdir(parents=True)
        y = (_dt.date.today() - _dt.timedelta(days=1)).strftime("%Y%m%d")
        (root / DRAFT / f"TODO-{y}.md").write_text(
            "# TODO\n\n> 杂思备忘 · 完成: 2/3\n\n## 待办\n\n- [ ] 待办X\n\n## 完成\n\n- [x] 完成Y\n- [x] 完成Z\n",
            encoding="utf-8")
        res = rotate(root)
        assert res["ok"], f"委托失败 rc={res['rc']} err={res['err']}"
        today = (root / DRAFT / f"TODO-{_today()}.md").read_text(encoding="utf-8")
        assert "- [ ] 待办X" in today, "待办未迁入"
        assert "- [x] 完成Y" in today and "- [x] 完成Z" in today, "完成节未迁入"
        assert DONE_MARK.search(today), "缺「归档合并完成自」标记"
        assert list((root / "cache/archived/draft").glob(f"TODO-{y}.md")), "旧档未整文件归档"
        ok, probs = check(root)
        assert ok, f"口径判据误报: {probs}"

    def c3():  # 当日完成条目（无合并标记）必须通过 —— 合法形态，不许误报
        root = Path(tempfile.mkdtemp())
        (root / DRAFT).mkdir(parents=True)
        (root / DRAFT / f"TODO-{_today()}.md").write_text(
            "# TODO\n\n> 杂思备忘 · 完成: 2/2\n\n## 待办\n\n- （空）\n\n## 完成\n\n"
            f"- [x] 今日甲（分类: 工具; 状态: 完成; 完成: {_dt.date.today().isoformat()}）\n"
            f"- [x] 今日乙（分类: 工具; 状态: 完成; 完成: {_dt.date.today().isoformat()}）\n",
            encoding="utf-8")
        ok, probs = check(root)
        assert ok, f"当日完成被误判: {probs}"

    def c2():  # 旧实现形态（完成计入表头）必须被 --check 抓到
        root = Path(tempfile.mkdtemp())
        (root / DRAFT).mkdir(parents=True)
        (root / DRAFT / f"TODO-{_today()}.md").write_text(
            "# TODO\n\n> 杂思备忘 · 完成: 3/3\n\n## 待办\n\n- [ ] A\n\n## 完成\n\n"
            "> 📋 归档合并完成自 2026-01-01: 2 条\n\n- [x] B\n- [x] C\n", encoding="utf-8")
        ok, probs = check(root)
        assert not ok and any("口径漂移" in p for p in probs), f"未抓到口径漂移: {probs}"

    print("draft-rotate（薄包装）selftest")
    case("委托 draft current：待办/完成迁入 + 标记 + 整文件归档", c1)
    case("负控：完成数被合并段污染 ⇒ --check 必红", c2)
    case("正控：当日完成条目（无合并标记）不误报", c3)
    print(f"\n结果: {'FAIL' if fails else 'PASS'} ({3 - len(fails)}/3)")
    return 1 if fails else 0


def main(argv: list[str]) -> int:
    if "--selftest" in argv:
        return _selftest()
    root = Path.cwd()
    if "--check" in argv:
        ok, probs = check(root)
        if ok:
            print(f"✅ 口径一致 · {root / DRAFT / f'TODO-{_today()}.md'}")
            return 0
        for p in probs:
            print(f"✗ {p}")
        return 1
    res = rotate(root)
    if res["ok"]:
        print(f"✅ 已委托全局 draft current（幂等）· {res['out'] or root}")
        return 0
    print(f"✗ 委托失败 rc={res['rc']} · {res['err']}")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
