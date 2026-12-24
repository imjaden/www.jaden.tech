# web/shortcut · Shortcut 视图导航（html-gen graph 模板页）

本目录是 `web/shortcut/index.html` 的**数据源 + 生成说明**。页面不再手写，改由 html-gen 3.18 的
**E 型拓扑图模板（graph）** 生成，便于随 html-gen 升级。

## 重新生成

```bash
cd ~/CodeSpace/www.jaden.tech
python3 ~/CodeSpace/html-gen.cli/html-gen.py graph \
  -d web/shortcut/data/shortcut-topology.json \
  -o web/shortcut/index.html \
  --strict \
  --favicon "../../static/img/favicon-64.png?t=1797923066"
```

- `--favicon` 必须显式传相对路径 + 戳：模板缺省注入绝对域 `https://www.jaden.tech/static/img/favicon.png`，
  违反本站「静态资源一律相对路径 + `?t=` 戳」的约定。
- 改节点 / 连线 / 分组只改 `shortcut-topology.json`，不要手改 `index.html`（重生成会覆盖）。
- 字段表：`python3 ~/CodeSpace/html-gen.cli/html-gen.py help graph`。

## 数据映射（原手写页 → graph JSON）

| 原手写页 | 现在 |
|:--|:--|
| `NODES[] {id,type,col,name,sub,file,outs}` | `components[] {id,type,label,sublabel,col,tag,file}` |
| `type: shortcut / template / output` | `frontend`（蓝）/ `backend`（绿）/ `database`（黄），`meta.legend` 改名成 SHORTCUT 实例 / HTML 模板 / HTML 产出 |
| `EDGES[] kind:"load"/"gen"` | `connections[]`：load = 实线 + 标签「加载」，gen = `variant:"dashed"` + 标签「生成」 |
| 三列（col 0/1/2） | `component.col` 原样，行序由模板按声明序叠列 |
| `sc-*.outs[0]` → 点节点载入产出 | 直接写 `component.file = render/xxx.html` |
| 右侧 iframe 预览 | `"layout": {"split": true}` |
| 「Shortcut」回 portal 按钮 | `"meta": {"parentHref": "../../bmi-tracker.html"}`（模板头部渲染成「← 返回」） |

## 原手写页装饰件的去留

- **保留**：`↗ 新页签` 角标（模板原生，节点带 `file` 即出）；缩放/拖拽/`0` 或「重置视图」复位（模板原生）；错误卡 + 重试/新页签/忽略（模板原生）。
- **丢掉**：标题栏收起（`btnHdrHide`/`btnHdrShow`）、图谱折叠（`btnToggle`）、缩放锁定（`btnZoomLock`）、
  版本角标（`v1.4 · 20261217` 写进 `meta.subtitle`）、预览过渡 spinner 与桌面源 `localStorage` 键 `gather-view:v1.3`。
  理由：模板已有等价能力或属于手写页特有交互；本页不再写 JS 补丁。
- **语义差异（非缺陷）**：`sc-body-record` 原页 `outs: []` 无产出可预览，现在同样不带 `file`，
  点击只高亮 + 展开 `detail` 说明；上一张预览保持不变。

## 配色 / 布局差异

原页：shortcut 琥珀 / template 蓝 / output 绿；现按模板类型色（蓝 / 绿 / 黄）。
几何一致：`nodeW 176 · nodeH 56 · gapY 27 · gapX 74`（模板默认值与原页 `CFG.LAYOUT` 相同）。
