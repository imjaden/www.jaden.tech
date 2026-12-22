#!/usr/bin/env python3
"""JT-CL001 [4/6] ops 核查 harness（静态面）。

用法:
    python3 scripts/portal-check.py --mode pre     # 修前自检：必须全绿
    python3 scripts/portal-check.py --mode post    # 修后核查
    python3 scripts/portal-check.py --selftest     # V10 判别力自证（注入 .now-desc 后 V1 必红）

判据（与设计稿 §4 对应）:
    S1  V1  卡片内容面：post 无 .now-desc/.now-action 节点，emoji/标题各 2
    S2  V2  链接面：href/target/rel 不退化
    S3  V6  可读名：title + aria-label 各 2 且非空（post），pre 为可选项不判
    S4  V7  三态：cursor:pointer + :hover/:focus-visible/:active 规则存在（post）
    S5  V8  缓存戳：index.html 与 wechat.html 首个 ?t= 相等；post 档须 != 旧值
    S6  V9  死规则清零：css/html 中 now-desc/now-action/now-body 计数为 0（post）
    S7  V4  移动端不堆叠的静态前提：css 移动端块内 .now-card 不再 width:100%（post）
    S14 V11 改版文案面：WHAT I'M TRACKING（zh/en 双份 + 可见值）+ BMI/BWH + TOKENS + 旧名/旧标题零残留
    S15 V12 首帧分层进场：keyframes/6 档延迟/backwards/同会话开关/reduced-motion + 载体不碰 scale 与 hover + 图标 lazy
只读脚本：不写任何仓内文件。
"""
import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"
CSS = ROOT / "static" / "css" / "index.css"
WECHAT = ROOT / "wechat.html"
OLD_TS = "1788947889"

results = []


def check(cid, desc, ok, detail=""):
    results.append((cid, desc, ok, detail))


def read(p):
    return p.read_text(encoding="utf-8").replace("\r\n", "\n")


def count_attr(html, attr):
    return len(re.findall(rf'\b{attr}="[^"]+"', html))


def mobile_block(css):
    """返回 ≤767px 媒体查询中**含 .now-card 的那一块**（文件里还有 #logo/#main 的同名断点块）。"""
    for m in re.finditer(r"@media screen and \(max-width: 767px\) \{(.*?)\n\}", css, re.S):
        if "now-card" in m.group(1):
            return m.group(1)
    return ""


def section_html(html, cls):
    """截取 `<section class="[<其它类> ]<cls>[ …]">` … 首个 `</section>` 之间的片段（跨行）。

    CL003 起 section 可带多个类（如 poetry-section intro intro-5），故按「类名 token 命中」匹配，
    不再要求 class 属性恰好等于 cls（旧写法在加 .intro 后会静默取到空串）。
    """
    m = re.search(rf'<section class="[^"]*\b{re.escape(cls)}\b[^"]*"[^>]*>(.*?)</section>', html, re.S)
    return m.group(1) if m else ""


def run(mode, html=None, css=None):
    html = read(HTML) if html is None else html
    css = read(CSS) if css is None else css
    wechat = read(WECHAT)
    now_html = section_html(html, "now-section")
    po_html = section_html(html, "poetry-section")

    # S1 卡片内容面（Now 区作用域；诗词区同构后页面共 3 张 .now-card：Now 2 + 诗词 1）
    n_desc = len(re.findall(r'class="[^"]*now-desc', html))
    n_act = len(re.findall(r'class="[^"]*now-action', html))
    n_emoji = len(re.findall(r'class="[^"]*now-emoji', now_html))
    n_name = len(re.findall(r'class="[^"]*now-name', now_html))
    n_card = len(re.findall(r'class="[^"]*now-card"', now_html))
    if mode == "pre":
        check("S1", "修前存在描述/动作节点（2/2）", n_desc == 2 and n_act == 2,
              f"desc={n_desc} action={n_act}")
    else:
        check("S1", "卡片只剩 emoji+标题（desc/action = 0）", n_desc == 0 and n_act == 0,
              f"desc={n_desc} action={n_act}")
        n_body = len(re.findall(r'class="[^"]*now-body', html))
        check("S1b", "Now 区 emoji/标题各 2、卡片 2 个、无 now-body",
              n_emoji == 2 and n_name == 2 and n_card == 2 and n_body == 0,
              f"emoji={n_emoji} name={n_name} card={n_card} body={n_body}")

    # S2 链接面（Now 区作用域：守功能不回退）
    anchors = re.findall(r'<a\b[^>]*class="[^"]*\bnow-card\b[^"]*"[^>]*>', now_html)
    hrefs = [m for a in anchors for m in re.findall(r'href="([^"]+)"', a)]
    targets = [m for a in anchors for m in re.findall(r'target="([^"]+)"', a)]
    ok_link = (len(hrefs) == 2
               and any(h.endswith("bmi-tracker.html") for h in hrefs)
               and any("/tokens-tracker/" in h for h in hrefs)
               and len(targets) == 2 and all(t == "_blank" for t in targets)
               and now_html.count('rel="noopener"') >= 2)
    check("S2", "Now 两卡 href/target=_blank/rel=noopener 不退化", ok_link,
          f"hrefs={hrefs} target={targets}")

    # S3 title（post 必判，**只判 Now 两张卡**）：Q5′ 已删 aria-label ⇒ 卡上 aria-label 必须为 0；title 不得含裸 &
    if mode == "post":
        card_titles = [m for a in anchors for m in re.findall(r'title="([^"]*)"', a)]
        card_arias = [m for a in anchors for m in re.findall(r'aria-label="([^"]*)"', a)]
        bare_amp = [t for t in card_titles if re.search(r"&(?!amp;|lt;|gt;|quot;|#)", t)]
        check("S3", "Now 两卡 title 非空、卡上无 aria-label、title 无裸 &",
              len(card_titles) == 2 and all(t.strip() for t in card_titles)
              and not card_arias and not bare_amp,
              f"card_title={len(card_titles)} card_aria={len(card_arias)} bare_amp={len(bare_amp)}")

    # S4 三态（post 必判；pre 记录现状）
    has_hover = ".now-card:hover" in css
    has_focus = ".now-card:focus-visible" in css
    has_active = ".now-card:active" in css
    has_pointer = "cursor: pointer" in css
    if mode == "pre":
        check("S4", "[现状记录] 三态规则数（pre 不判）", True,
              f"hover={has_hover} focus={has_focus} active={has_active} pointer={has_pointer}")
    else:
        check("S4", "cursor:pointer + hover/focus-visible/active 三态齐备",
              has_hover and has_focus and has_active and has_pointer,
              f"hover={has_hover} focus={has_focus} active={has_active} pointer={has_pointer}")

    # S5 缓存戳
    ts_idx = re.search(r"\?t=(\d+)", html)
    ts_wx = re.search(r"\?t=(\d+)", wechat)
    a = ts_idx.group(1) if ts_idx else None
    b = ts_wx.group(1) if ts_wx else None
    if mode == "pre":
        check("S5", "两文件戳一致（pre 允许为旧值）", a is not None and a == b, f"index={a} wechat={b}")
    else:
        check("S5", "两文件戳一致且已换新（!= 旧值）",
              a is not None and a == b and a != OLD_TS, f"index={a} wechat={b} old={OLD_TS}")

    # S6 死规则清零
    dead_css = len(re.findall(r"\.now-(?:desc|action|body)", css))
    dead_html = len(re.findall(r'class="[^"]*now-(?:desc|action|body)', html))
    if mode == "pre":
        check("S6", "[现状记录] 死规则计数（pre 不判）", True, f"css={dead_css} html={dead_html}")
    else:
        check("S6", "now-desc/action/body 残留 = 0", dead_css == 0 and dead_html == 0,
              f"css={dead_css} html={dead_html}")

    # S7 移动档 = P2 尺码（F8 实测唯一能在 360-414 并排的组合）；gap 断言限定在 .now-card 块内（AUD-03①）
    mb = mobile_block(css)
    if mode == "pre":
        check("S7", "[现状记录] 移动端 width:100%（pre 不判）", True,
              f"block_len={len(mb)} width100={'width: 100%' in mb or 'width:100%' in mb}")
    else:
        m_card = re.search(r"\.now-card\s*\{([^}]*)\}", mb or "")
        m_cards = re.search(r"\.now-cards\s*\{([^}]*)\}", mb or "")
        card_blk = (m_card.group(1) if m_card else "").replace(" ", "").replace("\n", "")
        cards_blk = (m_cards.group(1) if m_cards else "").replace(" ", "").replace("\n", "")
        ok_p2 = (bool(mb) and "width:100%" not in card_blk and "width:auto" in card_blk
                 and "padding:10px12px" in card_blk and "gap:8px" in card_blk
                 and "font-size:20px" in mb.replace(" ", "").replace("\n", "")
                 and "font-size:14px" in mb.replace(" ", "").replace("\n", "")
                 and "gap:8px" in cards_blk)
        check("S7", "移动档 P2 且卡内 gap:8px（作用域限定 .now-card 块）", ok_p2,
              f"card_blk_gap8={'gap:8px' in card_blk} cards_blk_gap8={'gap:8px' in cards_blk}")

    # S8 纯视觉声明（AUD-01 (a)：药丸形态的核心声明需机器守卫，限定在桌面 .now-card 基础块）
    if mode == "post":
        base_blk = ""
        mm = re.search(r"(?m)^\.now-card\s*\{([^}]*)\}", css)
        if mm:
            base_blk = mm.group(1).replace(" ", "").replace("\n", "")
        vis_ok = all(tok in base_blk for tok in
                     ("border-radius:999px", "padding:12px22px", "gap:10px",
                      "justify-content:center", "cursor:pointer"))
        check("S8", "桌面 .now-card 视觉声明齐备（999px/pad12x22/gap10/居中/pointer）",
              vis_ok, f"len={len(base_blk)}")

    # S9 诗词区与 Now 区同构（诗词区同构批次）：标题 + 药丸卡，旧一行文本类清零，定位交由 .bottom-stack
    if mode == "post":
        po_cards = re.findall(r'<a\b[^>]*class="[^"]*\bnow-card\b[^"]*"[^>]*>', po_html)
        po_href = [m for a in po_cards for m in re.findall(r'href="([^"]+)"', a)]
        po_target = [m for a in po_cards for m in re.findall(r'target="([^"]+)"', a)]
        legacy = len(re.findall(r'class="[^"]*(?:poetry-label|poetry-sep|poetry-link)', html))
        po_title = ('class="now-title"' in po_html)
        po_wrap = ('class="now-cards"' in po_html)
        stack_css = ".bottom-stack {" in css
        po_blk = re.search(r"\.poetry-section \{([^}]*)\}", css)
        po_static = bool(po_blk) and "position: absolute" not in (po_blk.group(1) if po_blk else "")
        check("S9", "诗词区同构（now-title + now-cards + 1 药丸）+ 旧类清零 + 底部栈定位",
              bool(po_cards) and len(po_cards) == 1
              and po_href[:1] == ["./daily-poetry.html"]
              and po_target[:1] == ["_blank"]
              and po_html.count('rel="noopener"') >= 1
              and po_html.count('class="now-emoji"') == 1
              and len(re.findall(r'class="[^"]*now-name', po_html)) == 1
              and po_title and po_wrap and legacy == 0 and stack_css and po_static,
              f"cards={len(po_cards)} href={po_href} legacy={legacy} title={po_title} wrap={po_wrap} stack={stack_css} static={po_static}")


    # S11 底部栈锚定（P-01：R1 删 position:absolute 时旧判据全绿 ⇒ 补静态守卫）
    if mode == "post":
        st_blk = re.search(r"(?m)^\.bottom-stack\s*\{([^}]*)\}", css)
        st_body = (st_blk.group(1) if st_blk else "").replace(" ", "").replace("\n", "").replace("\r", "")
        # 移动档的 .bottom-stack 独立于「含 .now-card」的媒体块 ⇒ 遍历全部 ≤767px 块找它
        mb_body = ""
        for m in re.finditer(r"@media screen and \(max-width: 767px\) \{(.*?)\n\}", css, re.S):
            mm = re.search(r"\.bottom-stack\s*\{([^}]*)\}", m.group(1))
            if mm:
                mb_body = mm.group(1).replace(" ", "").replace("\n", "").replace("\r", "")
                break
        check("S11", "底部栈锚定视口底部（桌面 absolute + bottom:80px；移动 bottom:72px）",
              "position:absolute" in st_body and "bottom:80px" in st_body and "bottom:72px" in mb_body,
              f"desktop={st_body[:40]!r} mobile={mb_body[:30]!r}")


    # S12 外链安全 + 诗词卡 tooltip + 矮视口收敛（review P-04/P-05/P-06 收口）
    if mode == "post":
        blanks = re.findall(r'<a\b[^>]*target="_blank"[^>]*>', html)
        no_rel = [a for a in blanks if 'rel="noopener"' not in a]
        po_anchor = re.search(r'<a\b[^>]*id="poetryName"[^>]*>', html)
        po_a = po_anchor.group(0) if po_anchor else ""
        po_title = re.search(r'title="([^"]*)"', po_a)
        t = po_title.group(1) if po_title else ""
        short_view = re.search(r"@media screen and \(max-height: 680px\) \{(.*?)\n\}", css, re.S)
        sv_body = (short_view.group(1) if short_view else "")
        sv_ok = (bool(short_view) and "bottom:52px" in sv_body.replace(" ", "")
                 and "#logo" in sv_body)
        check("S12", "所有 _blank 链带 noopener + 诗词卡双语 title + 矮视口(max-height:680)收敛",
              bool(blanks) and not no_rel and bool(t.strip()) and "｜" in t and sv_ok,
              f"blank={len(blanks)} no_rel={len(no_rel)} title={t[:24]!r} shortview={sv_ok}")


    # S13 矮视口横向 padding 与 ≤767 档对齐（FU-01）+ 空态按当前语言写 textContent（FU-02）
    if mode == "post":
        sv = re.search(r"@media screen and \(max-height: 680px\) \{(.*?)\n\}", css, re.S)
        svb = sv.group(1) if sv else ""
        card_in_sv = re.search(r"\.now-card\s*\{([^}]*)\}", svb)
        pad = re.search(r"padding:\s*(\d+)px\s+(\d+)px", card_in_sv.group(1)) if card_in_sv else None
        pad_ok = bool(pad) and int(pad.group(2)) <= 12
        lang_ok = ("function poetryLang()" in html
                   and "textContent = poetryLang() === 'en' ? enText : zh" in html)
        check("S13", "矮视口 .now-card 横向 padding<=12px（345 档不折行）+ 空态 textContent 按语言落值",
              pad_ok and lang_ok,
              f"hpad={pad.group(2) if pad else None} lang_branch={lang_ok}")

    # S14 改版文案面（WHAT I'M TRACKING / BMI/BWH / TOKENS）
    if mode == "post":
        h2m = re.search(r'<h2 class="[^"]*now-title[^"]*" id="nowTitle"[^>]*>([^<]*)</h2>', html)
        h2_tag_ok = bool(h2m) and ("data-zh=\"我在追踪的事项\"" in h2m.group(0)
                                   and "data-en=\"What I'm Tracking\"" in h2m.group(0)
                                   and h2m.group(1).strip() == "我在追踪的事项")
        names = re.findall(r'<span class="[^"]*now-name[^"]*">([^<]*)</span>', now_html)
        card_titles = [m for a in anchors for m in re.findall(r'title="([^"]*)"', a)]
        t1 = card_titles[0] if len(card_titles) > 0 else ""
        t2 = card_titles[1] if len(card_titles) > 1 else ""
        tool_ok = (len(card_titles) == 2 and "｜" in t1 and "｜" in t2
                   and ("BWH" in t1 or "围度" in t1) and "Token" in t2)
        aria_m = re.search(r'<section class="[^"]*now-section[^"]*" aria-label="([^"]*)"', html)
        aria_ok = bool(aria_m) and aria_m.group(1) == "Currently tracking"
        old_left = [s for s in ("What I'm Doing Now", "我正在做的事项",
                                "BMI-Tracker", "Tokens-Tracker") if s in html]
        check("S14", "改版文案：标题双语+可见值 / BMI/BWH + TOKENS + tooltip 解释 / 无旧名残留",
              h2_tag_ok and names == ["BMI/BWH", "TOKENS"] and tool_ok and aria_ok and not old_left,
              f"h2={h2_tag_ok} names={names} tool={tool_ok} aria={aria_ok} old={old_left}")

    # S15 首帧分层进场机制（改版第二条需求）
    if mode == "post":
        cc = css.replace(" ", "").replace("\n", "")
        kf_ok = "@keyframesintro-rise" in cc
        delays = all(f".intro-{i}{{animation-delay:{ms}ms;}}" in cc
                     for i, ms in ((1, 0), (2, 120), (3, 240), (4, 360), (5, 480), (6, 600)))
        back_ok = "animation:intro-rise.5scubic-bezier(.2,.7,.2,1)backwards" in cc
        skip_ok = "html.intro-skip.intro{animation:none" in cc
        rm_ok = bool(re.search(r"@media \(prefers-reduced-motion: reduce\) \{[^}]*\.intro", css, re.S))
        layers = len(re.findall(r'class="[^"]*\bintro\b', html))
        # 载体安全：不加在 .container 上（scale 冲突）；基础 .now-card 块不得有 transform 声明
        #（transition: transform … 是过渡属性，不是 transform 声明，须排除，否则恒红）
        container_ok = 'class="container intro' not in html
        base = re.search(r"(?m)^\.now-card\s*\{([^}]*)\}", css)
        card_no_tf = bool(base) and not re.search(r"(?:^|[;{\s])transform\s*:", base.group(1))
        # 资源：归档图标 lazy；背景与 logo 保持 eager；QR 不在 HTML 里（点击时才注入）
        icons = re.search(r'<div class="icon-links[^"]*">(.*?)</div>', html, re.S)
        icons_lazy = bool(icons) and icons.group(1).count('loading="lazy"') == 2
        bg_tag = re.search(r'<img id="background"[^>]*>', html)
        logo_tag = re.search(r'<img id="logo"[^>]*>', html)
        bg_eager = bool(bg_tag) and 'loading="lazy"' not in bg_tag.group(0)
        logo_eager = bool(logo_tag) and 'loading="lazy"' not in logo_tag.group(0)
        qr_ondemand = "wechat-qr-400.png" in read(ROOT / "static" / "js" / "index.js") \
            and "wechat-qr-400.png" not in html
        once = ("jt-intro-seen" in html
                and "jt-intro-seen" in read(ROOT / "static" / "js" / "index.js"))
        check("S15", "分层进场：keyframes+6 档延迟+backwards+会话开关+reduced-motion；载体不碰 scale/hover；图标 lazy",
              kf_ok and delays and back_ok and skip_ok and rm_ok and layers == 6
              and container_ok and card_no_tf and icons_lazy and bg_eager and logo_eager
              and qr_ondemand and once,
              f"kf={kf_ok} delays={delays} backwards={back_ok} skip={skip_ok} rm={rm_ok} "
              f"layers={layers} container_ok={container_ok} card_no_tf={card_no_tf} "
              f"icons_lazy={icons_lazy} bg_eager={bg_eager} logo_eager={logo_eager} "
              f"qr_ondemand={qr_ondemand} once={once}")

    # S17 同步面契约（JT-CL005）
    check_s17()
    # S20 隐私面回归钉（JT-SEC-032）
    check_s20()
    # S22 镜像页导航契约（2026-11-16 决策 A1/B1）
    check_s22()
    # S24 台账外置（JT-SEC-044）
    _ok24, _d24 = ledger_guard()
    check("S24", "台账面外置私有仓：公开仓不得再跟踪 review-log / .review-level / documents/", _ok24, _d24)
    # S25 状态页 + 首页小球契约（2026-11-16）
    check_s25()
    # S27 状态页可读性 + 三件套（2026-11-17）
    check_s27()
    # S28 站点外壳一致性（2026-11-17 方案 C）
    check_s28()
    # S29 daily-poetry 头部自指声明（2026-12-06）
    check_s29()
    # S30 加载体验契约（2026-12-22 规范 v1：骨架占位 + 数据门 + 失败可见）
    check_s30()
    # S31 首屏主图满屏（2026-12-22 用户裁定：竖屏 cover 撑满、不给 contain 覆写）
    check_s31()


# S17（JT-CL005）：同步面契约齐备 —— 清单存在、公开面脱敏、校验器不红
MANIFEST = ROOT / "config/sync-manifest.json"


def sync_gate(manifest_path=None):
    """返回 (ok, detail)。清单缺失/含绝对路径/校验器结构违规 ⇒ 红。"""
    path = Path(manifest_path or MANIFEST)
    if not path.exists():
        return False, "manifest missing"
    try:
        raw = path.read_text(encoding="utf-8")
    except OSError as exc:
        return False, f"manifest unreadable: {exc}"
    if "/Users/" in raw or "jadenli" in raw:
        return False, "absolute path / username in manifest (公开面脱敏违规)"
    try:
        version = json.loads(raw).get("version")
    except (json.JSONDecodeError, AttributeError, TypeError):
        return False, "manifest unparsable (non-JSON or non-object)"
    import subprocess as _sp
    proc = _sp.run([sys.executable, "scripts/sync-check.py", "--json"], cwd=str(ROOT),
                   capture_output=True, text=True)
    try:
        payload = json.loads(proc.stdout)
        rc = payload.get("rc", proc.returncode)
        arts = len(payload.get("artifacts", []))
    except json.JSONDecodeError:
        return False, f"sync-check json unparsable (rc={proc.returncode})"
    return rc <= 1, f"manifest v{version} / artifacts={arts} / rc={rc}"


def check_s17(manifest_path=None):
    ok, detail = sync_gate(manifest_path)
    check("S17", "同步面契约：清单在、公开面脱敏、sync-check rc<=1（0 全绿 / 1 过渡态）", ok, detail)
    return ok


# S20（JT-SEC-032 回归钉）：`_config.yml` 是隐私面的**唯一载体** —— 删掉或改错即静默回退
# （`/review-log` `/scripts/*` `/documents/*` 又变 200），且站点无任何报错。钉住必填项与 keep_files。
SITE_CONFIG = ROOT / "_config.yml"
REQUIRED_EXCLUDES = {"*.md", "documents/", "scripts/", "cache/", ".review-level.yaml", "AGENTS.md"}
REQUIRED_KEEP = {"static", "tokens-tracker"}


def config_guard(config_path=None):
    """返回 (ok, detail)。缺文件 / 缺必填 exclude / keep_files 不足 ⇒ 红。"""
    path = Path(config_path or SITE_CONFIG).resolve()      # B1'：入参统一归一
    if not path.exists():
        return False, "_config.yml missing（隐私面已静默失守）"
    # O-24：`.nojekyll` 一旦出现，GitHub Pages 跳过 Jekyll ⇒ 所有 exclude 静默失效，
    # 而配置本身仍然「正确」——必须单独钉死这个前提。
    # 判据随 `config_path` 走（与 exclude/keep_files 同源），而不是绑死 ROOT —— 便于隔离探针。
    if (path.parent / ".nojekyll").exists():
        return False, ".nojekyll 存在 ⇒ Pages 不走 Jekyll，exclude 全部失效（隐私面回退）"
    try:
        import yaml
        cfg = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except Exception as exc:  # noqa: BLE001  —— 解析失败同样视为失守
        return False, f"_config.yml unparsable: {type(exc).__name__}"
    if not isinstance(cfg, dict):
        return False, "_config.yml top-level is not a mapping"
    got = {str(x).strip() for x in (cfg.get("exclude") or [])}
    keep = {str(x).strip() for x in (cfg.get("keep_files") or [])}
    miss = sorted(REQUIRED_EXCLUDES - got)
    keep_miss = sorted(REQUIRED_KEEP - keep)
    if miss or keep_miss:
        return False, f"exclude missing={miss} keep_files missing={keep_miss}"
    return True, f"exclude={len(got)} keep={len(keep)}"


def check_s20(config_path=None):
    ok, detail = config_guard(config_path)
    check("S20", "隐私面回归钉：_config.yml 存在、必填 exclude 齐、keep_files 保留 static/tokens-tracker", ok, detail)
    return ok


# S22（2026-11-16 决策 A1/B1）：镜像页顶部导航必须「结构保留 + 非本页项禁用」。
# 只用静态属性（aria-disabled + title）表达不可达，不引入 JS；无 href ⇒ 不产生死链、
# 也不违 JT-SEC-018。项数钉死：上游改菜单必须同步改这里（否则红）。
BOARD_NAV = ROOT / "tokens-tracker" / "index.html"
NAV_DISABLED_TITLE = "仅本地服务可访问"
NAV_DISABLED_EXPECT = 10     # 12 项 - 本页 1 项 - 「飞书」1 项（命中敏感词，整项不列）
NAV_ACTIVE_EXPECT = 1
# 2026-12-20：上游 hermes-manager 顶栏加了两项（项目列表 / 进度治理），12-17~12-19 的自动同步把
# 11 项带进镜像页 ⇒ 期望值 8 → 10；上游再加项仍要走这里跟着改（S22 的设计意图）。
NAV_ACTIVE_LABEL = "Dashboard"   # 2026-11-16 A 方案：镜像源 = Dashboard 页


def nav_guard(board_path=None):
    """返回 (ok, detail)。导航块缺失 / 项数不符 / 禁用项缺 title / 存在 href ⇒ 红。"""
    path = Path(board_path or BOARD_NAV)
    if not path.exists():
        return False, "tokens-tracker/index.html missing"
    html = path.read_text(encoding="utf-8", errors="replace")
    m = re.search(r'<div class="wc-nav">.*?</div>', html, re.S)
    if not m:
        return False, "wc-nav block missing（导航区被删或改结构）"
    nav = m.group(0)
    dis = nav.count('class="wc-nav-item is-disabled"')
    act = nav.count('class="wc-nav-item is-active"')
    titled = nav.count(f'title="{NAV_DISABLED_TITLE}"')
    if 'href=' in nav:
        return False, "导航区出现 href（禁用项必须无链接）"
    if 'class="tab-bar' in html:
        return False, "产物出现 tab-bar（B1 已废弃旧双层导航）"
    if dis != NAV_DISABLED_EXPECT or act != NAV_ACTIVE_EXPECT:
        return False, f"disabled={dis}（期望 {NAV_DISABLED_EXPECT}）active={act}（期望 {NAV_ACTIVE_EXPECT}）"
    if titled != dis:
        return False, f"禁用项带 title 的只有 {titled}/{dis}"
    # 2026-11-16（A 方案）：本页从 1ACL Task 板切到 Dashboard ⇒ active 项必须是 Dashboard，
    # 否则「镜像的还是 Task 板」这类回退会静默通过（S22 只看计数的话两种页都合规）。
    m_act = re.search(r'class="wc-nav-item is-active"[^>]*>([^<]+)<', nav)
    if not m_act or m_act.group(1).strip() != NAV_ACTIVE_LABEL:
        got = m_act.group(1).strip() if m_act else "—"
        return False, f"active 项是 {got!r}（期望 {NAV_ACTIVE_LABEL!r}）"
    return True, f"disabled={dis} active={act}({m_act.group(1).strip()}) title={titled} href=0"


# S24（2026-11-16 JT-SEC-044）：台账面已外置私有仓 —— 公开仓不得再跟踪台账。
# 判据走 `git ls-files`（跟踪面），不是文件存在性：本地副本仍在（review 写入缓冲），但不进公开仓。
LEDGER_PATHS = ("review-log.md", ".review-level.yaml", "documents/")


def ledger_guard(root=None):
    """返回 (ok, detail)。公开仓被跟踪了台账 ⇒ 红。"""
    root = Path(root or ROOT)
    try:
        out = subprocess.run(["git", "-C", str(root), "ls-files"], capture_output=True, text=True, timeout=30)
    except (OSError, subprocess.SubprocessError) as exc:
        return False, f"git ls-files 失败: {type(exc).__name__}"
    if out.returncode:
        return False, f"git ls-files rc={out.returncode}"
    tracked = [ln.strip() for ln in out.stdout.splitlines() if ln.strip()]
    # 🟡4（第 10 轮）：macOS 大小写不敏感 FS —— `Documents/` 与 `documents/` 是同一目录，
    # 索引路径却不同；扩展名变体（`.yml`）同理。判据统一小写化后再比。
    _names = {"review-log.md", ".review-level.yaml", ".review-level.yml"}
    hit = [f for f in tracked
           if f.lower() in _names or f.lower().startswith("documents/")]
    if hit:
        return False, f"公开仓仍跟踪台账 {len(hit)} 个文件（如 {hit[0]}）"
    if not tracked:
        return False, "git ls-files 为空 —— 判据可能失效"
    return True, f"台账 0 个被跟踪（全仓 {len(tracked)} 个文件）"


def check_s22(board_path=None):
    ok, detail = nav_guard(board_path)
    check("S22", "镜像页导航：非本页项禁用 + 悬浮提示「仅本地服务可访问」，且无 href", ok, detail)
    return ok


# S25（2026-11-16）：状态页 + 首页小球契约 —— 三处同源（页面横幅 / 小球 / 机器 JSON）。
STATUS_PAGE = ROOT / "sync-status.html"
FAVICON_STAMP = "static/img/favicon-64.png?t="
FAVICON_NAME = "static/img/favicon-64.png"
# 2026-11-20（CL322 v1.3）：状态页条带 90 天 → 15 天，与每组件色块同窗口。改这里要同批改生成器。
STATUS_DAYS = 15
ROWS_CELL = '<td data-l="产物"'
DOT_OF_BANNER = {"ok": "is-ok", "warn": "is-warn", "bad": "is-bad"}


def status_page_guard(root=None):
    """返回 (ok, detail)。任一条不符即红；用于钉住「球绿页红」这类不同源漂移。"""
    root = Path(root or ROOT)
    page, index = root / "sync-status.html", root / "index.html"
    if not page.exists():
        return False, "sync-status.html 缺失"
    html = page.read_text(encoding="utf-8", errors="replace")

    problems = []
    m_banner = re.search(r'<div class="banner (ok|warn|bad)"', html)
    if not m_banner:
        problems.append("横幅缺结论类")
    # 2026-11-20：CL322 把 favicon 改成 https://www.jaden.tech/... 绝对域名 ⇒ 拆成四条各判各的
    _m_fav = re.search(r'<link[^>]*rel="(?:shortcut )?icon"[^>]*href="([^"]*)"', html)
    if not _m_fav:
        problems.append("缺 favicon link")
    else:
        _href = _m_fav.group(1)
        if re.match(r"(?i)https?://", _href):
            problems.append("favicon 用绝对域名（须相对路径；本地预览与域名迁移会失效）")
        elif FAVICON_NAME not in _href:
            problems.append(f"favicon 路径异常（应为 {FAVICON_NAME}）")
        elif "?t=" not in _href:
            problems.append("favicon 缺 ?t= 缓存戳")
    # 根绝对路径会 404（页面在站点根，但仍统一要求相对引用，避免迁目录再翻车）
    if re.search(r'(?:href|src)="/', html):
        problems.append("存在根绝对引用")
    # 2026-11-17：banner 元信息段已按用户口径删除，provenance 落在页脚（人读 yyyy-mm-dd HH:MM:SS）
    if not re.search(r"生成于 \d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}", html):
        problems.append("页脚缺「生成于 yyyy-mm-dd HH:MM:SS」provenance")
    if "下次生成" not in html:
        problems.append("缺「下次生成」说明")
    # 状态列徽章类必须取自四档枚举（新增档位若忘记加样式会渲染成无底色）
    _badge_hits = re.findall(r'<td data-l="状态"[^>]*><span class="badge badge-([a-z]+)"', html)
    _rows_now = html.count(ROWS_CELL)
    if not _badge_hits:
        # 正则一条都没命中时 `set() <= enum` 恒真 ⇒ 标记法一漂移（引号换单引号/整块 td 被删）就真空放行
        problems.append(f"状态徽章解析 0 命中（行数 {_rows_now}，疑标记法漂移）")
    elif len(_badge_hits) != _rows_now:
        problems.append(f"状态徽章数 {len(_badge_hits)} != 组件表行数 {_rows_now}")
    if not set(_badge_hits) <= {"ok", "warn", "bad", "muted"}:
        problems.append(f"状态徽章类越界 {sorted(set(_badge_hits))}")
    for _cls in set(_badge_hits) - {"ok"}:
        if f".badge-{_cls}{{" not in html:
            problems.append(f"徽章类 badge-{_cls} 无对应样式定义（会渲染成无底色）")
    bars = len(re.findall(r'<span class="(?:ok|warn|bad|none)" title=', html))
    colored = len(re.findall(r'<span class="(?:ok|warn|bad)" title=', html))
    try:
        hist = json.loads((root / "data/sync-history.json").read_text(encoding="utf-8"))
        # 页面只画最近 STATUS_DAYS 天窗口，历史文件不裁剪 ⇒ 拿全量天数比会在第 N+1 天起恒红。
        _days = sorted((hist.get("days") or {}).keys())
        # 基准取**页面快照**（`快照 YYYY-MM-DDTHH:MM（UTC）`）而不是 now()：
        # 采集到审计之间跨过 UTC 午夜时，now() 的窗口会比页面对齐的窗口多一天 ⇒ 每日约 14h 误红。
        _snap = re.search(r"生成于 (\d{4}-\d{2}-\d{2}) ", html)
        _base = (datetime.fromisoformat(_snap.group(1)).date() if _snap
                 else datetime.now(timezone.utc).date())
        _cut = (_base - timedelta(days=STATUS_DAYS - 1)).isoformat()
        _top = _base.isoformat()
        # 历史不得含「晚于快照日」的键：那条通道曾能塞未来日骗过窗口计数（review r6 🟢）
        _future = [d for d in _days if d > _top]
        if _future:
            problems.append(f"历史含晚于快照日的键 {_future[:2]}（快照 {_top}）")
        days_recorded = sum(1 for d in _days if _cut <= d <= _top)
        if colored != days_recorded:
            problems.append(f"彩色格数 {colored} != 历史记录天数 {days_recorded}")
    except (OSError, json.JSONDecodeError, AttributeError):
        problems.append("data/sync-history.json 不可读，无法核对彩色格数")
    if bars != STATUS_DAYS:
        problems.append(f"{STATUS_DAYS} 天条格数 {bars} != {STATUS_DAYS}")
    try:
        manifest = json.loads((root / "config/sync-manifest.json").read_text(encoding="utf-8"))
        # 只核对「页面展示的集合」：可见集合由机器 JSON 的 components[].visible 决定（单一真源）
        _sj = json.loads((root / "data" / "sync-status.json").read_text(encoding="utf-8"))
        want = sum(1 for c in (_sj.get("components") or []) if c.get("visible"))
        got = html.count(ROWS_CELL)
        if got != want:
            problems.append(f"组件表行数 {got} != 可见产物数 {want}")
    except (OSError, json.JSONDecodeError, KeyError):
        problems.append("清单不可读，无法核对行数")

    # 三处同源：页面横幅类 ↔ index.html 小球类 ↔ 机器 JSON rc
    ih = index.read_text(encoding="utf-8", errors="replace") if index.exists() else ""
    m_dot = re.search(r'class="sync-dot (is-ok|is-warn|is-bad)"', ih)
    if not m_dot:
        problems.append("index.html 小球缺失")
    elif 'href="./sync-status.html"' not in ih:
        problems.append("小球 href 不指向 ./sync-status.html")
    elif m_banner and DOT_OF_BANNER[m_banner.group(1)] != m_dot.group(1):
        problems.append(f"小球 {m_dot.group(1)} 与横幅 {m_banner.group(1)} 不同源")
    status_json = root / "data" / "sync-status.json"     # 走 root，副本/负控才有判别力
    if status_json.exists():
        try:
            _j = json.loads(status_json.read_text(encoding="utf-8"))
            rc = _j.get("rc")
            # 机器 JSON 的 days_recorded 必须与页面彩色格同口径（r6 🟢：此前无任何门禁读它）
            _jr = _j.get("days_recorded")
            if not isinstance(_jr, int) or isinstance(_jr, bool):
                problems.append(f"JSON days_recorded 缺失或非整数（{_jr!r}）")   # fail-closed，原为静默放行
            elif colored != min(_jr, STATUS_DAYS):
                # 两个口径不同：JSON 的 days_recorded 是 90 天窗口（sync-status-gen.py 的 _window_keys），
                # 页面彩格只画最近 STATUS_DAYS=15 天 ⇒ 历史攒满 15 天后应比 min(两者)，否则第 16 天起恒红
                problems.append(f"JSON days_recorded {_jr} 与彩格 {colored} 不同源"
                                f"（期望 min({_jr},{STATUS_DAYS})={min(_jr, STATUS_DAYS)}）")
            elif _jr < days_recorded:
                problems.append(f"JSON days_recorded {_jr} < 15 天窗口记录数 {days_recorded}（90 天窗不可能是子集）")
            want_cls = {0: "ok", 1: "warn", 2: "bad", 3: "warn"}.get(rc)
            if m_banner and want_cls and m_banner.group(1) != want_cls:
                problems.append(f"横幅类与机器 JSON rc={rc} 不一致")
        except (OSError, json.JSONDecodeError):
            problems.append("data/sync-status.json 不可读")
    else:
        problems.append("data/sync-status.json 缺失")

    if problems:
        return False, "；".join(problems[:4])
    if not (m_banner and m_dot):
        return False, "横幅/小球解析失败"
    return True, (f"横幅={m_banner.group(1)} 小球={m_dot.group(1)} 条={STATUS_DAYS} "
                  f"行数={html.count(ROWS_CELL)} favicon✓ 相对引用✓")


def check_s25(root=None):
    ok, detail = status_page_guard(root)
    check("S25", f"状态页契约：三处同源 + favicon 相对且带戳 + {STATUS_DAYS} 格 + 行数=清单 + 快照/下次生成标注 + 小球 href", ok, detail)
    return ok


# S27（2026-11-17）：状态页「可读性 + 三件套」契约。
# 判据只认机械事实：三件套四件、分组行、每组件色块数、可用率样本数、事件区不再是空壳、人机入口分离。
DOCS_BLOCK = "SYNC_STATUS_DOCS"
PC_DAYS = STATUS_DAYS  # 与 sync-status-gen.py 的每组件窗口一致（v1.3 起 15；改生成器要同批改这里）


def status_docs_guard(root=None):
    """返回 (ok, detail)。任一不符即红：用于钉住「重设计被下一次改版悄悄回退」。"""
    root = Path(root or ROOT)
    page = root / "sync-status.html"
    if not page.exists():
        return False, "sync-status.html 缺失"
    html = page.read_text(encoding="utf-8", errors="replace")
    problems = []

    if 'id="sdocsOpen"' not in html or 'id="sdocs"' not in html:
        problems.append("缺版本行入口或抽屉容器（三件套未落）")
    if html.count("data-docs-tab=") != 3 or html.count("data-docs-pane=") != 3:
        problems.append(f"抽屉 tab/pane 数 {html.count('data-docs-tab=')}/{html.count('data-docs-pane=')} != 3/3")
    m = re.search(r'<script id="' + DOCS_BLOCK + r'" type="application/json">(.*?)</script>', html, re.S)
    if not m:
        problems.append("缺内联文档数据块")
    else:
        try:
            d = json.loads(m.group(1))
            pv = (d.get("page") or {}).get("version")
            if not pv:
                problems.append("内联数据缺 page.version")
            if "version" in d:
                problems.append("内联数据顶层出现 version（§2-17 语义分层）")
            rec = (d.get("changelog_recent") or [{}])[0].get("ver")
            if pv and rec != pv:
                problems.append(f"版本行 {pv} 与变更日志首条 {rec} 错位")
        except json.JSONDecodeError:
            problems.append("内联文档数据块不可解析")

    # 可见集合 = 机器 JSON 的 components[].visible（页面与门禁同源，不在门禁里硬编码 id）
    want, hidden_n = None, 0
    try:
        _sj = json.loads((root / "data" / "sync-status.json").read_text(encoding="utf-8"))
        _comps = _sj.get("components") or []
        want = sum(1 for c in _comps if c.get("visible"))
        hidden_n = len(_comps) - want
    except (OSError, json.JSONDecodeError):
        problems.append("机器 JSON 不可读，无法核对可见集合")

    grp = html.count('tr class="grp"')
    if grp < 2:
        problems.append(f"组件分组行 {grp}（应 ≥2，按用户视角分组）")
    prows = html.count('<div class="prow">')
    pcs = html.count('<span class="pc pc-')
    if want is not None:
        if prows != want:
            problems.append(f"每组件行 {prows} != 清单产物 {want}")
        if pcs != want * PC_DAYS:
            problems.append(f"色块数 {pcs} != {want}×{PC_DAYS}")
    if "样本 " not in html:
        problems.append("可用率缺样本数（1/1 会被读成 100%）")

    if "暂时无可用数据" in html:
        problems.append("出现兜底空文案（生成失败残留）")
    if "自动派生" not in html and "起无事件" not in html:
        problems.append("事件区既无派生行、也无事实陈述")
    if "暂无事件记录" in html:
        problems.append("事件区回落旧空壳文案")

    if "机器：" not in html or "人读：" not in html:
        problems.append("页脚未分离人读 / 机器入口")
    if "本地时区" not in html:
        problems.append("缺「时间为本地时区」说明（无后缀时只能靠这句定口径）")
    _plain = re.sub(r'<script[^>]*type="application/json">.*?</script>', "", html, flags=re.S)
    if re.search(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}", _plain):
        problems.append("正文仍有 ISO 时间串（人读面须统一 yyyy-mm-dd HH:MM:SS）")
    if hidden_n and "项非门户产物" not in html:
        problems.append(f"隐藏了 {hidden_n} 项却没在页脚说明（黄页会找不到对应行）")
    if "<h2>门禁 · Gates</h2>" in html:
        problems.append("门禁段仍在正文（2026-11-17 口径：已移入抽屉机器接口）")

    if problems:
        return False, "；".join(problems[:4])
    return True, f"三件套✓ 分组={grp} 每组件={prows} 色块={pcs} 事件✓ 入口分离✓ 时区✓"


def check_s27(root=None):
    ok, detail = status_docs_guard(root)
    check("S27", "状态页可读性：三件套（版本行/抽屉/内联数据）+ 分组 + 每组件色块 + 样本数 + 事件非空壳 + 人机入口分离",
          ok, detail)
    return ok


# ── S28 站点外壳一致性（2026-11-17 方案 C；上游 daily-tracker 起自带 jt-nav）───────────────
# 只看「规则还在不在」：渲染后的几何（宽度差、吸顶位置、徽章是否被压）由真机三档人工复核，
# 静态判据负责「上游改版 / 我方注入把规则冲掉」这类静默失效。
S28_FILES = ("bmi-tracker.html", "tokens-tracker/index.html", "scripts/site_chrome.py")
_NAV_LINKS = ('href="./"', 'href="./sync-status.html"',
              'href="./tokens-tracker/"', 'href="./bmi-tracker.html"')


def _sq(s):
    return re.sub(r"\s+", " ", s)


def shell_guard(root=None):
    """返回 (ok, detail)。六组判据：宽度同源 / 顶栏同高 / 导航齐全 / 分页行为 / 标题字体 / 防双写。"""
    root = Path(root or ROOT)
    try:
        bmi = (root / "bmi-tracker.html").read_text(encoding="utf-8", errors="replace")
        tok = (root / "tokens-tracker/index.html").read_text(encoding="utf-8", errors="replace")
        chrome_src = (root / "scripts/site_chrome.py").read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return False, f"读取失败: {exc}"
    b, k = _sq(bmi), _sq(tok)
    problems = []

    # A1 宽度同源 1200：上游 --jt-maxw / 站点 --page-max + .dash-wrap 覆写
    if "--jt-maxw:1200px" not in b:
        problems.append("bmi 缺 --jt-maxw:1200px")
    if not re.search(r"\.dash-wrap\s*\{[^}]*max-width:\s*var\(--page-max,\s*1200px\)", k):
        problems.append("tokens .dash-wrap 未绑定 --page-max（容器宽会与 bmi 差 200px）")
    if "--page-max: 1200px" not in k:
        problems.append("tokens 未声明 --page-max:1200px")

    # A2 顶栏同高 48
    if not re.search(r"\.jt-nav\{[^}]*height:48px", b):
        problems.append("bmi .jt-nav 不是 48px")
    if "body .wc-nav { min-height: 48px" not in k:
        problems.append("tokens 未把 wc-nav 对齐到 48px")

    # A2b/A3 导航两形态（2026-12-16 用户裁定：5 个 tab 搬进 nav.jt-nav、.jt-subnav 退场）
    #   旧形态（2026-11-17~12-16）：nav 内 4 条站内链接 + 分页在 div.jt-subnav
    #   新形态（上游 daily-tracker 待落地）：nav 内 ≥5 个 tab-btn（onclick=switchTab）且无 div.jt-subnav
    # 任一成立即绿 —— 上游整页覆盖与判据切换不同步时不会假红；两形态都不成立才报红。
    nav_m = re.search(r'<nav class="jt-nav">.*?</nav>', bmi, re.S)
    nav_html = nav_m.group(0) if nav_m else ""
    _old_form = all(link in bmi for link in _NAV_LINKS) and 'class="jt-subnav"' in b
    _new_form = (bool(nav_m) and 'class="jt-subnav"' not in b
                 and nav_html.count('class="tab-btn') >= 5
                 and nav_html.count('onclick="switchTab(') >= 5)
    if 'class="jt-nav"' not in b:
        problems.append("bmi 缺 .jt-nav")
    elif not (_old_form or _new_form):
        problems.append("bmi 导航两形态都不成立"
                        "（旧: 4 条站内链接 + jt-subnav ／ 新: 5 个 tab-btn 在 nav 内且无 jt-subnav）")

    # A3 分页行为不回归（两形态都要）
    if "switchTab(" not in bmi:
        problems.append("bmi 的 switchTab 行为丢失")

    # A4 标题 16px/700 且不再整行绿字（绿色只作左边框）
    if "h2{font-size:16px;font-weight:700" not in b:
        problems.append("bmi h2 不是 16px/700")
    if re.search(r"h2\{[^}]*color:#7ee787", b):
        problems.append("bmi h2 仍是整行绿字")

    # A5 字体继承（原回落 Arial）
    if not re.search(r"\.tab-btn\{[^}]*font-family:inherit", b):
        problems.append("bmi .tab-btn 未继承字体栈")

    # A6 页脚 provenance
    if 'class="jt-foot"' not in b or "来源 daily-tracker" not in b:
        problems.append("bmi 缺 .jt-foot 页脚")

    # A8 前置：站点注入的 Home 按钮还在（每晚 21:10 由 wrapper 补回）
    if 'class="jt-home"' not in b:
        problems.append("bmi 缺 .jt-home（chrome 注入被覆盖后没补）")

    # A7 home 按钮契约（2026-11-20 起由上游原生输出，我方去重后不再注入）
    # 必须 border-box：tokens 页上游是 content-box，漏写会渲染成 42×42（实测差 2px）；
    # 必须 40×40：44px 在 754 档会压住卡片徽章；元素必须唯一：我方去重分支失效会并出两个按钮。
    _rule = re.search(r"\.jt-home\s*\{[^}]*\}", b)
    if not _rule:
        problems.append("bmi 页缺 .jt-home 规则")
    else:
        _rc = _rule.group(0).replace(" ", "")
        if "box-sizing:border-box" not in _rc:
            problems.append(".jt-home 缺 box-sizing:border-box（content-box 页会渲染成 42×42）")
        if "width:40px" not in _rc or "height:40px" not in _rc:
            problems.append(".jt-home 尺寸非 40×40（44px 会压住卡片徽章）")
        if "right:10px" not in _rc:
            problems.append(".jt-home 右边距非 10px")
    _home_n = b.count('class="jt-home"')
    if _home_n != 1:
        problems.append(f"bmi 页 .jt-home 元素数 {_home_n} != 1（去重失效或按钮丢失）")
    # 角标同理（2026-11-20 起 site_chrome 也对 .jt-gh 去重，防上游原生输出后并出两个）
    _gh_n = b.count('class="jt-gh"')
    if _gh_n != 1:
        problems.append(f"bmi 页 .jt-gh 元素数 {_gh_n} != 1（去重失效或角标丢失）")

    # A9 防双写：站点侧不得再注入布局（回执 §五.1 的机制化）
    for bad in ("--jt-maxw", "jt-nav", "dash-wrap"):
        if bad in chrome_src:
            problems.append(f"site_chrome.py 出现布局注入痕迹 {bad}")
    m = re.search(r'<style id="jt-chrome-css">.*?</style>', bmi, re.S)
    if m and ("--jt-maxw" in m.group(0) or "jt-nav" in m.group(0)):
        problems.append("注入块里出现布局规则（双写）")

    _form = "新" if (_new_form and not _old_form) else ("旧" if _old_form and not _new_form else
                                                      ("旧+新" if _old_form else "-"))
    detail = (f"宽=1200 nav=48 导航形态={_form} 分页✓ 标题✓ 字体✓ 页脚✓ 无双写✓"
              if not problems else "; ".join(problems[:3]))
    return (not problems), detail


def check_s28(root=None):
    ok, detail = shell_guard(root)
    check("S28", "站点外壳一致：两页 1200 宽 / nav 48 / 二级分页 / h2 16px / 字体继承 / 页脚 / 站点侧不注入布局",
          ok, detail)
    return ok


# ── S29 daily-poetry 头部自指声明（2026-12-03 转交件 → 2026-12-06 判据；上游 v1.3.5 已注入）──
POETRY_HTML = "daily-poetry.html"
POETRY_CANONICAL = "https://www.jaden.tech/daily-poetry.html"


def poetry_head_guard(root=None):
    """返回 (ok, detail)。两站一对一重复内容，canonical/og:url 必须**自指**本站（互指成环）。"""
    base = Path(root or ROOT)
    try:
        html = (base / POETRY_HTML).read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return False, f"{POETRY_HTML} 读不到: {exc}"
    # rel/href 顺序不固定 ⇒ 先抓整条 link/meta 标签再取属性
    links = re.findall(r"<link\b[^>]*>", html, re.I)
    metas = re.findall(r"<meta\b[^>]*>", html, re.I)
    canon = [m.group(1) for tag in links
             if (m := re.search(r'rel\s*=\s*"canonical"', tag, re.I))
             and (m := re.search(r'href\s*=\s*"([^"]*)"', tag, re.I))]
    ogurl = [m.group(1) for tag in metas
             if (m := re.search(r'property\s*=\s*"og:url"', tag, re.I))
             and (m := re.search(r'content\s*=\s*"([^"]*)"', tag, re.I))]
    problems = []
    if len(canon) != 1:
        problems.append(f"canonical 条数 {len(canon)}（期望 1）")
    elif canon[0] != POETRY_CANONICAL:
        problems.append(f"canonical={canon[0]!r} 非自指本站（期望 {POETRY_CANONICAL}）")
    if len(ogurl) != 1:
        problems.append(f"og:url 条数 {len(ogurl)}（期望 1）")
    elif canon and ogurl[0] != canon[0]:
        problems.append(f"og:url={ogurl[0]!r} 与 canonical={canon[0]!r} 不同值")
    # favicon：必须相对路径 + 日粒度戳（绝对域名在本地预览与域名迁移时失效，JT-SEC-018 同族）
    icons = [m.group(1) for tag in links
             if (m := re.search(r'rel\s*=\s*"(?:shortcut )?icon"', tag, re.I))
             and (m := re.search(r'href\s*=\s*"([^"]*)"', tag, re.I))]
    if len(icons) != 1:
        problems.append(f"favicon 条数 {len(icons)}（期望 1）")
    else:
        _ic = icons[0]
        if re.match(r"(?:https?:)?//", _ic):
            problems.append(f"favicon 用绝对域名 {_ic!r}（应相对路径，禁 http(s)://）")
        elif not re.search(r"\?t=\d+$", _ic):
            problems.append(f"favicon 缺 ?t=<unix> 戳：{_ic!r}")
    detail = (f"canonical={canon[0] if canon else '-'} og:url={ogurl[0] if ogurl else '-'}"
              f" icon={icons[0] if icons else '-'}")
    return (not problems), ("; ".join(problems) if problems else detail)


def check_s29(root=None):
    ok, detail = poetry_head_guard(root)
    check("S29", f"{POETRY_HTML} 头部契约：canonical 指本站 + og:url 同值 + favicon 相对带戳",
          ok, detail)
    return ok


def loading_ux_guard(root=None):
    """返回 (ok, detail)。首屏加载体验契约（2026-12-22 用户裁定 / 首屏与加载体验规范 v1 的 L2/L3）。

    只钉「静态可判」的三件事，不量运行时（运行时耗时不进这颗钉子）：
      L2 结构占位：异步数据区在首帧 HTML 里有骨架节点 + 「加载中」文案
      L4 数据门  ：数据由脚本后置注入时，页面必须有到达哨兵（WEB_DATA_READY）
      L3 失败可见：数据未到时必须有显式占位（不用 0 / 空白冒充数据）+ 失败哨兵
    """
    base = Path(root or ROOT)
    problems = []
    try:
        idx = (base / "index.html").read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return False, f"index.html 读不到: {exc}"
    try:
        tk = (base / "tokens-tracker/index.html").read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return False, f"tokens-tracker/index.html 读不到: {exc}"

    # 首页诗词卡片：骨架节点（class token，精确串会被动画类打空）+ 加载中文案
    if not re.search(r'class="[^"]*\bnow-name\b[^"]*\bis-loading\b', idx):
        problems.append("index 诗词卡片缺 is-loading 骨架节点")
    if "加载中…" not in idx:
        problems.append("index 缺「加载中…」占位文案")
    # tokens 镜像：壳里的占位段 + 到达哨兵 + 失败占位
    if not re.search(r'class="[^"]*\bdash-loading\b', tk):
        problems.append("tokens 缺 dash-loading 首帧占位")
    if "指标加载中" not in tk:
        problems.append("tokens 缺「指标加载中」提示文案")
    if "WEB_DATA_READY" not in tk:
        problems.append("tokens 缺 WEB_DATA_READY 数据门（壳/数据分层契约）")
    if "dash-unavailable" not in tk:
        problems.append("tokens 缺 dash-unavailable 失败占位（dataPlaceholder 运行时建节点 ⇒ 按字面量判）")
    if "数据暂不可用" not in tk:
        problems.append("tokens 缺「数据暂不可用」失败文案")

    detail = "index 骨架✓ 加载中✓ ｜ tokens 占位✓ 数据门✓ 失败占位✓"
    return (not problems), ("; ".join(problems) if problems else detail)


def check_s30(root=None):
    ok, detail = loading_ux_guard(root)
    check("S30", "加载体验：首屏骨架占位 + 数据门 + 加载中/失败文案（规范 v1 L2/L3）", ok, detail)
    return ok


def hero_fill_guard(root=None):
    """返回 (ok, detail)。首屏主图满屏契约（2026-12-22 用户裁定：移动端 hero 高度自适应撑满、宽度自动裁切）。

    实现是 `#background{...;object-fit:cover;height:110%}`（index.html 内联 + static/css/index.css 基础规则）。
    竖屏若再被 `object-fit: contain` 覆写 ⇒ 图按宽度贴合、上下露 LQIP 模糊带（用户报的「上下一大片空白」）。
    判据：两份文件**去掉注释后**都必须有 cover、不得再出现 contain。
    """
    base = Path(root or ROOT)
    problems = []
    inline = None
    try:
        html = (base / "index.html").read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return False, f"index.html 读不到: {exc}"
    try:
        css = (base / "static/css/index.css").read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return False, f"static/css/index.css 读不到: {exc}"

    def _strip_comments(text):
        text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
        return re.sub(r"<!--.*?-->", "", text, flags=re.S)

    html_code = _strip_comments(html)
    css_code = _strip_comments(css)
    if not re.search(r"#background\s*\{[^}]*object-fit:\s*cover", html_code):
        problems.append("index.html 内联 #background 缺 object-fit: cover")
    if not re.search(r"#background\s*\{[^}]*object-fit:\s*cover", css_code):
        problems.append("static/css/index.css #background 缺 object-fit: cover")
    for name, code in (("index.html", html_code), ("static/css/index.css", css_code)):
        if re.search(r"object-fit:\s*contain", code):
            problems.append(f"{name} 出现 object-fit: contain（会覆盖 cover ⇒ 竖屏上下露 LQIP 带）")

    detail = "cover✓ 无 contain✓（index.html 内联 + index.css）"
    return (not problems), ("; ".join(problems) if problems else detail)


def check_s31(root=None):
    ok, detail = hero_fill_guard(root)
    check("S31", "首屏主图满屏：#background 保持 object-fit: cover、竖屏不得 contain 覆写", ok, detail)
    return ok


def _seed_hero_css(root):
    """S31 判据读 index.html（已由 _seed_s25 拷入）+ static/css/index.css（这里补）。"""
    import shutil
    dest = Path(root) / "static/css/index.css"
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(ROOT / "static/css/index.css", dest)


def _seed_poetry(root):
    import shutil
    dest = Path(root) / POETRY_HTML
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(ROOT / POETRY_HTML, dest)


S25_FILES = ("sync-status.html", "index.html", "data/sync-status.json",
             "config/sync-manifest.json", "data/sync-history.json")


def _seed_s25(root):
    """把 S25 判据读到的**全部**输入拷进副本（少一个 ⇒ 每条变异都会被同一个原因判红）。"""
    import shutil
    missing = [rel for rel in S25_FILES if not (ROOT / rel).exists()]
    if missing:
        raise FileNotFoundError("S25 判据输入缺失: " + ", ".join(missing))
    for rel in S25_FILES:
        dest = root / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / rel, dest)


def _spoil_events(t: str) -> str:
    """把事件区打回旧空壳文案。两种正常形态都要能命中，否则变异空转、负控假绿。"""
    for anchor in ("起无事件", "自动派生"):
        if anchor in t:
            return t.replace(anchor, "暂无事件记录", 1)
    raise RuntimeError("S27 事件区负控无法构造：页面既无「起无事件」也无「自动派生」")


def _add_hist_day(root):
    """历史多一天、页面没重出 —— 只该由「彩色格数 != 天数」抓到（90 格不动）。

    ⚠️ 必须落在**页面快照的 STATUS_DAYS 天窗口内**：窗口基准取快照日（不是 now()），
    所以 2999-01-01 这类未来日会落在窗口外 ⇒ 变异失效（实测过一次）。
    """
    page = (Path(root) / "sync-status.html").read_text(encoding="utf-8", errors="replace")
    m = re.search(r"快照 (\d{4}-\d{2}-\d{2})T", page)
    base = datetime.fromisoformat(m.group(1)).date() if m else datetime.now(timezone.utc).date()
    p = Path(root) / "data/sync-history.json"
    data = json.loads(p.read_text(encoding="utf-8"))
    # 取窗口内**第一个空缺日**：写死「快照日-5」在历史攒满 5 天后会撞上已有记录 ⇒ 变异空转、
    # 负控恒 ❌（review 指出 2026-11-21 起必现）。
    days = data.get("days") or {}
    day = next(((base - timedelta(days=i)).isoformat() for i in range(1, STATUS_DAYS)
                if (base - timedelta(days=i)).isoformat() not in days), None)
    if day is None:                    # 窗口全满：删一条入窗记录，彩色 N vs 历史 N-1 必红
        _victim = next((d for d in sorted(days) if d >= (base - timedelta(days=STATUS_DAYS - 1)).isoformat()), None)
        if _victim is None:
            raise RuntimeError("S25 负控无法构造：窗口内既无空缺日也无入窗记录")
        _n1 = len(days)
        days.pop(_victim)
        if len(days) != _n1 - 1:
            raise RuntimeError(f"S25 负控未生效：期望删 1 天，实得 {_n1} → {len(days)}")
        p.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        return
    _before = len(days)
    data.setdefault("days", {})[day] = {"rc": 0, "verdict": "PASS",
                                        "artifacts": {}, "ok_ratio": 1.0}
    p.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    if len(data["days"]) != _before + 1:      # 后置断言：变异没生效就别让「判据失效」冒充「判据失效」
        raise RuntimeError(f"S25 负控未生效：期望 +1 天，实得 {_before} → {len(data['days'])}")


def _add_future_day(root):
    """历史里塞一个晚于快照日的键：窗口计数会忽略它，必须由「未来日」判据单独抓。"""
    page = (Path(root) / "sync-status.html").read_text(encoding="utf-8", errors="replace")
    m = re.search(r"快照 (\d{4}-\d{2}-\d{2})T", page)
    base = datetime.fromisoformat(m.group(1)).date() if m else datetime.now(timezone.utc).date()
    p = Path(root) / "data/sync-history.json"
    data = json.loads(p.read_text(encoding="utf-8"))
    data.setdefault("days", {})[(base + timedelta(days=1)).isoformat()] = {
        "rc": 0, "verdict": "PASS", "artifacts": {}, "ok_ratio": 1.0}
    p.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")


def _bump_days_recorded(root):
    """JSON 的 days_recorded **少报**（小于 15 天窗口）⇒ 只该由 JSON 门禁抓到。

    2026-12-03：原变异是「+1」（多报）。多报属合法 —— JSON 记 90 天窗、页面只画 STATUS_DAYS=15 格，
    攒满 15 天后前者必然更大，判据已改比 min(days_recorded, STATUS_DAYS)。
    少报仍然是指标面失真 ⇒ 变异固定成「压到 1」，保证判别力不随时间失效。
    """
    p = Path(root) / "data/sync-status.json"
    data = json.loads(p.read_text(encoding="utf-8"))
    data["days_recorded"] = 1
    p.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")


_MUT_N = 0


def status_selftest():
    """S25 判别力自证：副本基线必绿 + 12 种破坏各自必红（共 14 条断言）。"""
    import tempfile
    import shutil

    results = []
    src = ROOT
    # 副本基线（无变异）必须绿：否则下面每条「必红」都可能红在同一个无关原因上
    tmp = Path(tempfile.mkdtemp(prefix="s25-base-"))
    try:
        _seed_s25(tmp)
        ok, detail = status_page_guard(tmp)
        results.append((f"副本基线（无变异）通过", ok if ok else False))
        if not ok:
            results.append((f"副本基线红因: {detail[:60]}", False))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    for name, breaker in (
        ("历史多一天而页面未重出", _add_hist_day),
        ("历史塞未来日", _add_future_day),
        ("JSON days_recorded 与彩格不符", _bump_days_recorded),
        ("球色与横幅不同源", lambda d: _mutate(d, "index.html", _flip_dot)),
        ("删 favicon 戳", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace(FAVICON_STAMP, "static/img/nope.png?t="))),
        ("favicon 改绝对域名", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: re.sub(r'(rel="(?:shortcut )?icon"[^>]*href=")[^"]*"',
                                                      r'\1https://www.jaden.tech/static/img/favicon-64.png?t=1"',
                                                      t, count=1))),
        ("根绝对引用回流", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("<footer>", '<footer><a href="/x">x</a>', 1))),
        ("删页脚 provenance 时间", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("生成于 ", "时间 "))),
        ("删下次生成说明", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("下次生成", "生成"))),
        ("小球 href 改坏", lambda d: _mutate(d, "index.html",
                                     lambda t: t.replace('href="./sync-status.html"', 'href="./nope.html"'))),
        ("删一格条带格", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: re.sub(r'<span class="(?:ok|warn|bad|none)" title="[^"]*"></span>',
                                                      "", t, count=1))),
        ("横幅类与 JSON rc 不同源", lambda d: _flip_banner_or_json(d)),
        ("组件表少一行", lambda d: _mutate(d, "sync-status.html",
                                    lambda t: re.sub(r'<tr>' + re.escape(ROWS_CELL) + r'.*?</tr>', "",
                                                     t, count=1, flags=re.S))),
        # ── S27 负控（2026-11-17）：每条对应一条判据
        ("S27 删版本行入口", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace('id="sdocsOpen"', 'id="sdocsGone"'))),
        ("S27 内联数据版本与变更日志错位", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: re.sub(r'"version": "\d+\.\d+"', '"version": "9.9"', t, count=1))),
        ("S27 每组件色块少一格", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace('<span class="pc pc-', '<span class="pc-x pc-', 1))),
        ("S27 事件区回落旧空壳", lambda d: _mutate(d, "sync-status.html", _spoil_events)),
        ("S27 页脚回到人机混排", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("机器：", "入口：", 1))),
        ("S27 删「本地时区」说明", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("本地时区", "特定时区"))),   # 两处（页脚 + 抽屉判据）都要换，否则变异没生效
        ("S27 删非门户产物说明", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("项非门户产物", "项其它产物", 1))),
        ("S27 门禁段回流正文", lambda d: _mutate(d, "sync-status.html",
                                     lambda t: t.replace("<footer>", "<h2>门禁 · Gates</h2>\n<footer>", 1))),
        # ── S28 负控（2026-11-17）：每条对应一条外壳判据
        ("S28 宽度回退 1400", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: t.replace("--jt-maxw:1200px", "--jt-maxw:1400px"))),
        ("S28 tokens 宽度变量被改回 1400", lambda d: _mutate(d, "tokens-tracker/index.html",
                                     lambda t: t.replace("--page-max: 1200px", "--page-max: 1400px"))),
        ("S28 顶栏高度回退 43", lambda d: _mutate(d, "tokens-tracker/index.html",
                                     lambda t: t.replace("body .wc-nav { min-height: 48px;", "body .wc-nav { min-height: 43px;"))),
        ("S28 导航少一条链接", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: _to_old_nav(t).replace('href="./tokens-tracker/"', 'href="./nope/"'))),
        ("S28 tab 未降级为 subnav", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: _to_old_nav(t).replace('class="jt-subnav"', 'class="tab-bar"'))),
        ("S28 h2 回落 14px", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: t.replace("h2{font-size:16px;font-weight:700", "h2{font-size:14px;font-weight:700"))),
        ("S28 字体回落 Arial", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: t.replace("font-family:inherit", "font-family:Arial", 1))),
        ("S28 home 缺 box-sizing", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: t.replace("box-sizing:border-box;", "", 1))),
        ("S28 home 元素双写", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: t.replace("</body>", '<a href="./" class="jt-home">dup</a></body>', 1))),
        ("S28 角标元素双写", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: t.replace("</body>", '<a href="https://github.com/" class="jt-gh">dup</a></body>', 1))),
        ("S28 新形态 nav 少一个 tab", lambda d: _mutate(d, "bmi-tracker.html",
                                     lambda t: _to_new_nav(t, tabs=4))),
        # ── S29 负控（2026-12-06）：每条对应一条头部声明判据
        ("S29 canonical 指向对方站", lambda d: _mutate(d, POETRY_HTML,
                                     lambda t: t.replace(f'href="{POETRY_CANONICAL}"',
                                                         'href="https://tools.cli.jaden.tech/daily-poetry.html"', 1))),
        ("S29 canonical 降级为 http", lambda d: _mutate(d, POETRY_HTML,
                                     lambda t: t.replace(f'href="{POETRY_CANONICAL}"',
                                                         'href="http://www.jaden.tech/daily-poetry.html"', 1))),
        ("S29 favicon 改绝对域名", lambda d: _mutate(d, POETRY_HTML,
                                     lambda t: re.sub(r'href="static/img/favicon-64\.png\?t=\d+"',
                                                      'href="https://www.jaden.tech/static/img/favicon-64.png"', t, count=1))),
        ("S29 favicon 丢日戳", lambda d: _mutate(d, POETRY_HTML,
                                     lambda t: re.sub(r'href="(static/img/favicon-64\.png)\?t=\d+"',
                                                      r'href="\1"', t, count=1))),
        ("S29 og:url 缺失", lambda d: _mutate(d, POETRY_HTML,
                                     lambda t: t.replace(f'<meta property="og:url" content="{POETRY_CANONICAL}">', '', 1))),
        ("S28 站点侧双写布局", lambda d: _mutate(d, "scripts/site_chrome.py",
                                     lambda t: t.replace("GH_CSS = \"\"\"", "GH_CSS = \"\"\"body{--jt-maxw:1200px}", 1))),
        # ── S30 负控（2026-12-22）：每条对应一条加载体验判据（规范 v1 L2/L3）
        ("S30 首页缺 is-loading 骨架", lambda d: _mutate(d, "index.html",
                                     lambda t: t.replace("now-name is-loading", "now-name"))),
        ("S30 首页缺加载中文案", lambda d: _mutate(d, "index.html",
                                     lambda t: t.replace("加载中…", ""))),
        ("S30 tokens 缺首帧占位", lambda d: _mutate(d, "tokens-tracker/index.html",
                                     lambda t: t.replace("dash-loading", "dash-x"))),
        ("S30 tokens 缺数据门", lambda d: _mutate(d, "tokens-tracker/index.html",
                                     lambda t: t.replace("WEB_DATA_READY", "WEB_DATA_GONE"))),
        ("S30 tokens 缺失败占位", lambda d: _mutate(d, "tokens-tracker/index.html",
                                     lambda t: t.replace("dash-unavailable", "dash-gone"))),
        # ── S31 首屏主图满屏负控（2026-12-22）：两种回落都必须被 S31 抓到
        ("S31 首页内联回 contain", lambda d: _mutate(d, "index.html",
                                     lambda t: t.replace("</style>",
                                                          "  @media (max-aspect-ratio: 1/1) { #background { object-fit: contain; } }\n</style>", 1))),
        ("S31 样式表回 contain 覆写", lambda d: _mutate(d, "static/css/index.css",
                                     lambda t: t + "\n@media (max-aspect-ratio: 1/1) { #background { object-fit: contain; } }\n")),
        ("S31 首页内联缺 cover", lambda d: _mutate(d, "index.html",
                                     lambda t: t.replace("object-fit: cover", "object-fit: fill"))),
    ):
        tmp = Path(tempfile.mkdtemp(prefix="s25-"))
        try:
            _seed_s25(tmp)
            _seed_s28(tmp)
            _seed_poetry(tmp)
            _seed_hero_css(tmp)
            breaker(tmp)
            ok25, _ = status_page_guard(tmp)
            ok27, _ = status_docs_guard(tmp)
            ok28, _ = shell_guard(tmp)
            ok29, _ = poetry_head_guard(tmp)
            ok30, _ = loading_ux_guard(tmp)
            ok31, _ = hero_fill_guard(tmp)
            # 每条负控必须由自己的判据抓到（不能借别人的红混过去，否则判别力是假的）
            if name.startswith("S31"):
                caught = not ok31
            elif name.startswith("S30"):
                caught = not ok30
            elif name.startswith("S29"):
                caught = not ok29
            elif name.startswith("S28"):
                caught = not ok28
            elif name.startswith("S27"):
                caught = not ok27
            else:
                caught = not ok25
            results.append((name, caught))
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    # S28 新形态正控（2026-12-16）：上游落地后的形态必须判绿，否则「兼容双判据」形同虚设
    _tmp_new = Path(tempfile.mkdtemp(prefix="s28new-"))
    try:
        _seed_s28(_tmp_new)
        _mutate(_tmp_new, "bmi-tracker.html", _to_new_nav)
        okn, dnl = shell_guard(_tmp_new)
        results.append((f"S28 新形态正控（5 tab 进 nav、无 jt-subnav）通过"
                        + ("" if okn else f": {dnl[:60]}"), okn))
    finally:
        shutil.rmtree(_tmp_new, ignore_errors=True)
    # S28 旧形态正控（2026-12-16）：新产物上转回旧形态的夹具本身必须绿，否则两条旧形态负控会假通过
    _tmp_old = Path(tempfile.mkdtemp(prefix="s28old-"))
    try:
        _seed_s28(_tmp_old)
        _mutate(_tmp_old, "bmi-tracker.html", _to_old_nav)
        oko, dol = shell_guard(_tmp_old)
        results.append((f"S28 旧形态正控（4 条站内链接 + jt-subnav）通过"
                        + ("" if oko else f": {dol[:60]}"), oko))
    finally:
        shutil.rmtree(_tmp_old, ignore_errors=True)
    ok, detail = status_page_guard()
    results.append(("未破坏时通过", ok))
    for name, cond in results:
        print(f"  {'✅' if cond else '❌'} {name}")
    print(f"\n{sum(1 for _, c in results if c)}/{len(results)} 通过（S25 判别力）")
    global _MUT_N
    _MUT_N = sum(1 for name, _ in results if not name.startswith("副本基线"))
    return all(c for _, c in results)


def _flip_banner_or_json(root):
    """横幅 ↔ 机器 JSON 不同源：优先把 JSON rc 改成与横幅不一致的值（两边都在就必红）。"""
    p = Path(root) / "data" / "sync-status.json"
    page = Path(root) / "sync-status.html"
    if not p.exists() or not page.exists():
        return page
    try:
        data = json.loads(p.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return page
    cur = data.get("rc")
    data["rc"] = 2 if cur != 2 else 0
    p.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return page


def _flip_dot(text):
    """把小球换成「与当前不同」的类（恒产生变异，避免当前色恰好等于注入色时假绿）。"""
    m = re.search(r'class="sync-dot (is-ok|is-warn|is-bad)"', text)
    if not m:
        return text
    other = {"is-ok": "is-warn", "is-warn": "is-bad", "is-bad": "is-ok"}[m.group(1)]
    return text[:m.start()] + f'class="sync-dot {other}"' + text[m.end():]


def _seed_s28(root):
    """S28 判据读三份输入；少一份会让所有变异红在同一个原因上。"""
    import shutil
    for rel in S28_FILES:
        dest = Path(root) / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / rel, dest)
        if rel.endswith(".py"):      # 判据是「源码里不许出现布局注入痕迹」，副本要可读
            dest.chmod(0o644)


def _to_old_nav(text: str) -> str:
    """S28 旧形态夹具（2026-12-16 起产物已切新形态）：把新形态转回「4 条站内链接 + div.jt-subnav」。

    旧形态负控（导航缺链接 / subnav 退化）依赖它；只改夹具副本，不动真文件。
    """
    m = re.search(r'<nav class="jt-nav">.*?</nav>', text, re.S)
    if not m:
        return text
    nav = m.group(0)
    tabs_m = re.search(r'<div class="jt-nav-tabs"[^>]*>.*?</div>', nav, re.S)
    subnav = (tabs_m.group(0).replace("jt-nav-tabs", "jt-subnav")
              if tabs_m else '<div class="jt-subnav"></div>')
    old_nav = ('<nav class="jt-nav">\n'
               '  <div class="jt-brandwrap"><a class="jt-brand" href="./">每日追踪</a>'
               '<span class="jt-tag">上游产物</span></div>\n'
               '  <a href="./">首页</a><a href="./sync-status.html">状态</a>'
               '<a href="./tokens-tracker/">看板</a><a href="./bmi-tracker.html">体重</a>\n'
               '</nav>\n' + subnav)
    return text[:m.start()] + old_nav + text[m.end():]


def _to_new_nav(text: str, tabs: int = 5) -> str:
    """S28 新形态夹具（2026-12-16）：把旧形态 bmi 转成「5 个 tab 进 nav.jt-nav、删 div.jt-subnav」。

    tabs<5 用于负控（缺 tab 必须判红）；只改夹具副本，不动真文件。
    """
    m = re.search(r'<nav class="jt-nav">.*?</nav>', text, re.S)
    if not m:
        return text
    _tabs = ('<button class="tab-btn active" role="tab" onclick="switchTab(\'today\')">📊 BMI/BWH</button>',
             '<button class="tab-btn" role="tab" onclick="switchTab(\'omad\')">🍽 OMAD</button>',
             '<button class="tab-btn" role="tab" onclick="switchTab(\'faq\')">❓ FAQ</button>',
             '<button class="tab-btn" role="tab" onclick="switchTab(\'refs\')">🔗 References</button>',
             '<button class="tab-btn" role="tab" onclick="switchTab(\'shortcut\')">🧭 Shortcut</button>')[:tabs]
    new_nav = ('<nav class="jt-nav">\n'
               '  <span class="jt-title">减重追踪<span class="jt-tag">上游产物</span></span>\n'
               '  <span class="jt-tabs">\n    ' + '\n    '.join(_tabs) + '\n  </span>\n</nav>')
    out = text[:m.start()] + new_nav + text[m.end():]
    return re.sub(r'<div class="jt-subnav".*?</div>\n?', '', out, count=1, flags=re.S)


def _mutate(root, rel, fn):
    path = Path(root) / rel
    path.write_text(fn(path.read_text(encoding="utf-8")), encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["pre", "post"], default="post")
    ap.add_argument("--selftest", action="store_true")
    args = ap.parse_args()

    run(args.mode)
    base_results = list(results)
    if args.selftest:
        # 注入点必须在 Now 区作用域内（S1/S1b 已按 .now-section 截取），且同时触发 S6 的死类计数
        # 注意：不得再硬编码具体卡名（CL003 改版后卡名会变），按 now-name span 结构注入
        html_probe = re.sub(r'(<span class="now-name">)([^<]*)(</span>)',
                            r'\1\2\3<span class="now-desc">probe</span>', read(HTML), count=1)
        css = read(CSS)
        results.clear()
        run("post", html=html_probe, css=css)
        s1 = [r for r in results if r[0] == "S1"][0]
        s6 = [r for r in results if r[0] == "S6"][0]
        probe1 = (s1[2] is False and s6[2] is False)

        # S16 改版文案判别力自证：把标题/卡名回退成旧文案 ⇒ S14 必红（非恒真断言）
        html_old = (read(HTML)
                    .replace('data-en="What I\'m Tracking"', 'data-en="What I\'m Doing Now"')
                    .replace(">我在追踪的事项</h2>", ">我正在做的事项</h2>")
                    .replace(">BMI/BWH</span>", ">BMI-Tracker</span>"))
        results.clear()
        run("post", html=html_old, css=css)
        s14 = [r for r in results if r[0] == "S14"]
        probe2 = bool(s14) and s14[0][2] is False

        # 报告口径：基础档结果 + 两条自证（注入档的红是**预期内**的判别力证明，不计入失败）
        results.clear()
        results.extend(base_results)
        check("S10", "V10 判别力自证：注入 .now-desc 后 S1 与 S6 必红",
              probe1, f"S1_ok={s1[2]} S6_ok={s6[2]}")
        check("S16", "V13 判别力自证：回退旧文案后 S14 必红",
              probe2, f"S14_ok={s14[0][2] if s14 else None}")

        # S18 判别力自证：清单里塞一条绝对路径 ⇒ S17 必红
        import tempfile
        ok_probe = None
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as fh:
            fh.write(json.dumps({"version": 1, "artifacts": [{"id": "probe", "producer": {"repo": "/Users/probe/repo"}}]}))
            probe_path = fh.name
        try:
            ok_probe = sync_gate(probe_path)[0]
        finally:
            Path(probe_path).unlink(missing_ok=True)
        check("S18", "V14 判别力自证：清单含绝对路径后 S17 必红", ok_probe is False, f"S17_ok={ok_probe}")

        # F-2 回归：畸形 JSON 清单不得让 S17 崩溃（应判红并给出 unparsable）
        bad_path = None
        try:
            with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as fh:
                fh.write("{not valid json")
                bad_path = fh.name
            bad_ok, bad_detail = sync_gate(bad_path)
        except Exception as exc:  # noqa: BLE001
            bad_ok, bad_detail = None, f"raised {type(exc).__name__}: {exc}"
        finally:
            if bad_path:
                Path(bad_path).unlink(missing_ok=True)
        check("S19", "F-2 回归：畸形清单 ⇒ S17 判红不崩", bad_ok is False, str(bad_detail))

        # S20 判别力自证：配置里删掉 `documents/` ⇒ S20 必红（钉不是恒真）
        probe_ok = None
        probe_dir = None
        try:
            import shutil as _shutil
            import yaml as _yaml
            # B2：用专属目录而不是系统 temp 文件 —— 判据随 config_path 走（含 .nojekyll 探测），
            # 落在共享 temp 根上会受外部残留影响。
            probe_dir = Path(tempfile.mkdtemp(prefix="portal-s21-"))
            cfg = _yaml.safe_load(SITE_CONFIG.read_text(encoding="utf-8")) or {}
            cfg["exclude"] = [x for x in (cfg.get("exclude") or []) if str(x).strip() != "documents/"]
            probe_path = probe_dir / "_config.yml"
            probe_path.write_text(_yaml.safe_dump(cfg, allow_unicode=True), encoding="utf-8")
            probe_ok = config_guard(probe_path)[0]
        except Exception as exc:  # noqa: BLE001
            probe_ok = f"raised {type(exc).__name__}"
        finally:
            if probe_dir:
                _shutil.rmtree(probe_dir, ignore_errors=True)
        check("S21", "V15 判别力自证：_config.yml 删 documents/ ⇒ S20 必红", probe_ok is False, f"S20_ok={probe_ok}")

        # S22 判别力自证（两个方向）：① 某个禁用项被改回 <a href> ② 某项丢了 title
        _probe_dir = Path(tempfile.mkdtemp(prefix="portal-s22-"))
        try:
            _html = BOARD_NAV.read_text(encoding="utf-8")
            _a = _html.replace('<span class="wc-nav-item is-disabled" aria-disabled="true" '
                               'title="仅本地服务可访问">Session</span>',
                               '<a class="wc-nav-item is-disabled" href="/session/">Session</a>', 1)
            (_probe_dir / "a.html").write_text(_a, encoding="utf-8")
            _ok_a = nav_guard(_probe_dir / "a.html")[0]
            _b = _html.replace(' title="仅本地服务可访问">Memory</span>', '>Memory</span>', 1)
            (_probe_dir / "b.html").write_text(_b, encoding="utf-8")
            _ok_b = nav_guard(_probe_dir / "b.html")[0]
            # 🟢1：tab-bar 回流的判别力也要有人守（只看代码不看探针 ⇒ 下次可能被顺手改坏）
            _c = _html.replace('<div class="wc-nav">',
                               '<div class="tab-bar home-tab"><span class="tab-btn">首页</span></div>\n<div class="wc-nav">', 1)
            (_probe_dir / "c.html").write_text(_c, encoding="utf-8")
            _ok_c = nav_guard(_probe_dir / "c.html")[0]
            # 第 4 个方向：本页项回退成 Task（计数不变，只有 active 标签变了）⇒ 也必须红
            _d = _html.replace('class="wc-nav-item is-active" aria-current="page">Dashboard<',
                               'class="wc-nav-item is-active" aria-current="page">Task<', 1)
            (_probe_dir / "d.html").write_text(_d, encoding="utf-8")
            _ok_d = nav_guard(_probe_dir / "d.html")[0]
        except Exception as exc:  # noqa: BLE001
            _ok_a = _ok_b = _ok_c = _ok_d = f"raised {type(exc).__name__}"
        finally:
            import shutil as _shutil2
            _shutil2.rmtree(_probe_dir, ignore_errors=True)
        check("S23", "V16 判别力自证：禁用项带 href / 丢 title / tab-bar 回流 / 本页项回退 Task ⇒ S22 必红",
              _ok_a is False and _ok_b is False and _ok_c is False and _ok_d is False,
              f"href={_ok_a} no_title={_ok_b} tabbar={_ok_c} active={_ok_d}")

        # S25 判别力自证：四种破坏（球色/ favicon / 根绝对 / 少一行）⇒ 判据必红
        _ok26 = status_selftest()
        check("S26", f"V18 判别力自证：{_MUT_N} 个变异（S25 契约类 + S27 可读性类 + S28 外壳/按钮契约类 + S29 头部声明类 + S30 加载体验类 + S31 首屏满屏类）⇒ 各自判据必红",
              _ok26, "")

    fails = [r for r in results if not r[2]]
    for cid, desc, ok, detail in results:
        print(f"{'✅' if ok else '❌'} {cid} {desc}" + (f"  [{detail}]" if detail else ""))
    print(f"\n{len(results) - len(fails)}/{len(results)} 通过（mode={args.mode}{', selftest' if args.selftest else ''}）")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
