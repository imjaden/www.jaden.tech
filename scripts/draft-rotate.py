#!/usr/bin/env python3
"""draft-rotate — 安全轮转 cache/draft，绝不丢 `- [x]` 完成节。

背景（JT-CL 台账 `hm-rotate-done`）：2026-11-15 23:24 的轮转把旧 draft 整份删除，
`## 完成` 节 5 条随之消失，且旧文件未留档 ⇒ 最近闭环查询与评审取数同时变空。

本脚本的轮转契约（与 todo-handoff-flow 技能一致，只搬条目不搬散文）：
  ① 新档 `cache/draft/TODO-<YYYYMMDD>.md`；
  ② `- [ ]` 与 `- [x]` **原文**逐条迁入对应节（完成节在前，保持阅读顺序）；
  ③ 旧档 **不删除**，move 进 `cache/archived/draft/`（可追溯）；
  ④ 表头统计行按实际条目数重算 `完成: X/Y`；
  ⑤ 幂等：今日档已存在 ⇒ 只做「补迁」不动既有条目，绝不覆盖。

用法:
  python3 scripts/draft-rotate.py                 # dry-run，打印计划
  python3 scripts/draft-rotate.py --apply         # 真正落盘
  python3 scripts/draft-rotate.py --selftest      # 沙箱 3 例（不碰真实台账）
"""
from __future__ import annotations

import datetime as _dt
import re
import shutil
import sys
import tempfile
from pathlib import Path

DRAFT_DIRNAME = Path("cache/draft")
ARCHIVE_DIRNAME = Path("cache/archived/draft")
STAT_RE = re.compile(r"(完成:\s*)(\d+)/(\d+)")
TODO_RE = re.compile(r"^- \[ \] ")
DONE_RE = re.compile(r"^- \[x\] ")


def _live_drafts(root: Path) -> list[Path]:
    d = root / DRAFT_DIRNAME
    return sorted(d.glob("TODO-*.md")) if d.is_dir() else []


def _date_key(p: Path) -> int:
    m = re.search(r"TODO-(\d{8})\.md$", p.name)
    return int(m.group(1)) if m else 0


def _entries(p: Path) -> tuple[list[str], list[str], list[str]]:
    """返回 (其他行, 待办条目, 完成条目)。"""
    other, todo, done = [], [], []
    for line in p.read_text(encoding="utf-8").splitlines():
        s = line.rstrip()
        if TODO_RE.match(s):
            todo.append(s)
        elif DONE_RE.match(s):
            done.append(s)
        else:
            other.append(s)
    return other, todo, done


def _compose(other: list[str], todo: list[str], done: list[str]) -> str:
    """新档正文：保留旧档散文骨架，但条目按 待办/完成 两节重排。"""
    head = []
    for line in other:
        if line.startswith("## "):
            break
        head.append(line)
    while head and not head[-1].strip():
        head.pop()
    out = head or ["# TODO", ""]
    out += ["", "## 待办", ""]
    out += todo or ["- （空）"]
    out += ["", "## 完成", ""]
    out += done or ["- （空）"]
    return "\n".join(out).rstrip() + "\n"


def _restat(text: str) -> str:
    done = len([l for l in text.splitlines() if DONE_RE.match(l)])
    todo = len([l for l in text.splitlines() if TODO_RE.match(l)])
    lines = text.splitlines()
    hit = next((i for i, l in enumerate(lines) if "杂思备忘" in l and STAT_RE.search(l)), None)
    if hit is None:
        lines.insert(1, f"> 杂思备忘 · 完成: {done}/{done + todo}")
    else:
        lines[hit] = STAT_RE.sub(lambda m: f"{m.group(1)}{done}/{done + todo}", lines[hit], count=1)
    return "\n".join(lines) + "\n"


def plan(root: Path, today: str) -> dict:
    drafts = _live_drafts(root)
    target = root / DRAFT_DIRNAME / f"TODO-{today}.md"
    older = [p for p in drafts if _date_key(p) < int(today)]
    src = max(older, key=_date_key) if older else None
    info = {"root": str(root), "target": str(target), "source": str(src) if src else None,
            "exists": target.exists(), "moved": [], "todo": 0, "done": 0}
    if src is None:
        info["action"] = "noop"
        return info
    _, todo, done = _entries(src)
    t_other, t_todo, t_done = _entries(target) if target.exists() else ([], [], [])
    merged_todo = list(dict.fromkeys(t_todo + todo))
    merged_done = list(dict.fromkeys(t_done + done))
    info.update(todo=len(merged_todo), done=len(merged_done),
                action="append" if target.exists() else "create")
    if not target.exists():
        info["text"] = _restat(_compose(_entries(src)[0], merged_todo, merged_done))
    else:
        base = target.read_text(encoding="utf-8")
        add = [e for e in merged_todo + merged_done if e not in base]
        merged = base.rstrip() + ("\n" + "\n".join(add) if add else "") + "\n"
        info["text"] = _restat(merged)          # 统计行始终按实际条目重算（含无新增时）
    info["archive_to"] = str(root / ARCHIVE_DIRNAME / src.name)
    # 标题行跟随新档日期（旧档 H1 带日期，不重写会让人以为没轮转）
    _t = _dt.datetime.strptime(today, "%Y%m%d").strftime("%Y-%m-%d")
    info["text"] = re.sub(r"(?m)^# TODO\b.*$", f"# TODO — {_t}", info["text"], count=1)
    return info


def apply_plan(info: dict) -> dict:
    if info["action"] == "noop":
        return info
    target = Path(info["target"])
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(info["text"], encoding="utf-8")
    src = Path(info["source"])
    if src.exists() and src != target:              # 旧档留档，绝不删除
        dst = Path(info["archive_to"])
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists():
            dst = dst.with_name(f"{dst.stem}-dup{_dt.datetime.now():%H%M%S}.md")
        shutil.move(str(src), str(dst))
        info["moved"].append(str(dst))
    return info


def _selftest() -> int:
    fails = []

    def case(name, fn):
        try:
            fn()
            print(f"  ✅ {name}")
        except AssertionError as exc:
            fails.append(f"{name}: {exc}")
            print(f"  ❌ {name}: {exc}")

    def c1():  # 完成节必须迁入且旧档留档
        root = Path(tempfile.mkdtemp())
        (root / DRAFT_DIRNAME).mkdir(parents=True)
        old = root / DRAFT_DIRNAME / "TODO-20261115.md"
        old.write_text("# TODO\n\n> 杂思备忘 · 完成: 0/0\n\n## 待办\n\n- [ ] A\n\n## 完成\n\n- [x] B\n- [x] C\n", encoding="utf-8")
        info = plan(root, "20261116")
        assert info["done"] == 2, f"完成条目 {info['done']}"
        assert info["todo"] == 1
        apply_plan(info)
        new = (root / DRAFT_DIRNAME / "TODO-20261116.md").read_text(encoding="utf-8")
        assert "- [x] B" in new and "- [x] C" in new, "完成节丢失"
        assert "完成: 2/3" in new, "统计行未重算"
        assert not old.exists(), "旧档未移走"
        assert list((root / ARCHIVE_DIRNAME).glob("TODO-20261115.md")), "旧档未留档"

    def c2():  # 今日档已存在 ⇒ 补迁，不重复、不覆盖
        root = Path(tempfile.mkdtemp())
        (root / DRAFT_DIRNAME).mkdir(parents=True)
        (root / DRAFT_DIRNAME / "TODO-20261115.md").write_text("## 待办\n\n- [ ] A\n\n## 完成\n\n- [x] B\n", encoding="utf-8")
        (root / DRAFT_DIRNAME / "TODO-20261116.md").write_text("# TODO\n\n> 杂思备忘 · 完成: 1/2\n\n## 待办\n\n- [ ] A\n- [ ] D\n\n## 完成\n\n- [x] B\n", encoding="utf-8")
        info = apply_plan(plan(root, "20261116"))
        new = (root / DRAFT_DIRNAME / "TODO-20261116.md").read_text(encoding="utf-8")
        assert new.count("- [ ] A") == 1 and new.count("- [x] B") == 1, "重复条目"
        assert "- [ ] D" in new, "既有条目被覆盖"
        assert "完成: 1/3" in new, new.splitlines()[2]

    def c3():  # 无旧档 / 已是今日 ⇒ noop
        root = Path(tempfile.mkdtemp())
        (root / DRAFT_DIRNAME).mkdir(parents=True)
        (root / DRAFT_DIRNAME / "TODO-20261116.md").write_text("## 待办\n\n- [ ] A\n", encoding="utf-8")
        info = plan(root, "20261116")
        assert info["action"] == "noop", info["action"]

    print("draft-rotate selftest")
    case("完成节迁入 + 旧档留档 + 统计重算", c1)
    case("今日档已存在 ⇒ 补迁不重复不覆盖", c2)
    case("无旧档 ⇒ noop", c3)
    print(f"\n结果: {'FAIL' if fails else 'PASS'} ({3 - len(fails)}/3)")
    return 1 if fails else 0


def main(argv: list[str]) -> int:
    if "--selftest" in argv:
        return _selftest()
    root = Path.cwd()
    today = _dt.date.today().strftime("%Y%m%d")
    info = plan(root, today)
    if info["action"] == "noop":
        print(f"无需轮转（源 {info['source']} 已是今日或不存在）")
        return 0
    print(f"计划: {info['action']} → {info['target']}")
    print(f"  源: {info['source']}")
    print(f"  迁入 待办 {info['todo']} 条 / 完成 {info['done']} 条")
    print(f"  旧档留档 → {info['archive_to']}")
    if "--apply" in argv:
        apply_plan(info)
        print("✅ 已落盘" + (f"；旧档 → {info['moved'][0]}" if info["moved"] else ""))
    else:
        print("（dry-run；加 --apply 落盘）")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
