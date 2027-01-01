# Knife gate valve 刀型闸阀 — 资产下载完整报告

- **来源页面:** https://decktwin.com/components/knife-gate-valve
- **检索日期:** 2027-01-01
- **交互式报告:** [`report/index.html`](report/index.html)（三维查看器 + 图表；通过 GitHub Pages 或任意 HTTP 服务打开）
- **结论速览:**
  - ✅ 页面公开数据（规格、端口、机读 Markdown、符号页说明）已完整抓取并入仓：`data/`
  - ✅ 依公开数据独立构建了参数化三维重建（`model/knife-gate-valve.js`）并导出 GLB（`model/knife-gate-valve-reconstruction-nps8-open.glb`），包围盒与公布值偏差 <0.7%
  - ⚠️ 二进制预览资产（缩略图、OG 图、P&ID SVG/DXF）为公开文件，但本次沙箱出站代理只放行 github/npm/pypi 等主机、文本抓取通道对二进制返回 500，故未能转存入仓；报告中以远程引用 + 独立重绘符号替代，仓内工具可在普通联网机器一键补下（见第 5 节）
  - 🔒 原始 GLB 需免费账号（个人使用）、参数化源代码在付费高计划、注册表条目 `/r/knife-gate-valve.json` 需令牌 —— 本归档不创建账号、不绕过登录/付费，也不再分发其模型文件

---

## 1. 这是什么阀门

刀型闸阀（knife gate valve）是隔离阀：一块带斜边的薄闸板如刀片般切过稠厚介质后关闭，适用于浆液、污泥、纸浆、产出砂和粉体——普通闸阀在这些介质中会堵塞。本件为 **lug 型**：薄阀体夹在两片管道法兰之间，以法兰螺柱孔定位并紧固。

页面描述的构造：

> One-piece lug-type knife gate valve with a thin body drilled through for the flange studs, a bevelled stainless gate plate that rises through a packing gland into a two-post yoke, a rising stem and a handwheel.

即：一体式 lug 阀体（钻通螺柱孔）→ 斜边不锈钢闸板穿过填料压盖升起 → 双柱轭架 → 升降杆 → 手轮。`open` 控制闸板升降，面间距为 MSS SP-81 典型值。

**使用限值（页面原文要点）：** 多数为低压阀门，小中口径约 10 bar（150 psi），大口径更低；很多只单向密封；是通断阀，不用于节流。MSS SP-81 覆盖不锈钢无盖（bonnetless）法兰端刀闸阀。

**不是厂商 CAD**：通用参数化模型，比例典型自 MSS SP-81 / ASME B16.34 / ASME B16.5；典型供应商 DeZURIK、Orbinox、Mueller (Pratt)。

## 2. 关键规格（NPS 8 默认设置）

| 项 | 值 | 来源 |
|---|---|---|
| 模型尺寸 | 0.47 × 0.47 × 1.17 m（长×宽×高，开度=1 时） | 页面及 `/r/knife-gate-valve.md` |
| 连接 | 2 端口，NPS 8，Class 150 | 同上 |
| 端口 A | 位置 (−0.035, 0, 0) m，方向 (−1,0,0) | 同上 |
| 端口 B | 位置 (+0.035, 0, 0) m，方向 (+1,0,0) | 同上 |
| 面间距 | 70 mm（两端口推出） | 同上 |
| 坐标系 | 原点=管中心线，流向 X，单位米 | 同上 |
| P&ID 标签 | HV（ISO 10628-2 / ISO 14617-8 / PIP PIC001） | 同上 |
| 标准 | MSS SP-81、ASME B16.34、ASME B16.5（钻孔） | 同上 |

Props：`nps` number 默认 8；`open` number 默认 1（0–1）；`tag` string 默认 `""`；另有通用 `...group` 变换。

## 3. 资产清单与下载状态

完整逐项清单（含哈希）见 [`data/asset-manifest.json`](data/asset-manifest.json)；它按 `downloaded / blocked / gated / partial` 分类计数，报告页面会按此清单动态绘制分布图与表格。归类口径：

| 类别 | 含义 | 本页资产 |
|---|---|---|
| downloaded（已入仓） | 公开文本/数据已抓取存入 `data/` | 组件页内容、`/r/knife-gate-valve.md`、符号页、结构化 `component.json` |
| blocked（沙箱拦截） | 公开二进制，但沙箱代理/文本通道不可转存 | 缩略图 `thumbs/knife-gate-valve.webp`、OG 图、P&ID SVG（两处 URL）、DXF |
| gated（账号/付费） | 需登录或计划内，未绕过 | GLB 下载（免费账号）、`/r/knife-gate-valve.json` 注册表条目（Bearer token）、参数化源代码（高计划） |
| partial（部分） | 公开但体积过程受限 | `/r/index.json`（全库索引巨大；本组件条目的事实已完整提取入 `component.json`） |

**替代交付物（本仓自有成果，非 Deck Twin 文件）：**
- `model/knife-gate-valve.js` — 参数化 three.js 构建器（prop 与原组件同名：`nps/open/tag`）
- `model/knife-gate-valve-reconstruction-nps8-open.glb` — 由其导出的 GLB（NPS 8、`open=1`、`tag=HV`），23 meshes / 9740 三角面，根节点 extras 带 props/端口/尺寸元数据
- `model/generate-glb.mjs` — 可复现的导出脚本
- `images/pid-symbol-redraw.svg` — 按页面文字描述独立重绘的 P&ID 符号（蝴蝶结 + 穿心薄刀片 + 杆/手轮 + HV）

## 4. 重建方法与验证

构建器以页面公布的 NPS 8 锚点标定，其余口径按内径缩放、法兰按 ASME B16.5 Class 150 表（`model/knife-gate-valve.js` 中 `FLANGE_CLASS150`）：

- 内径 `D = NPS×25.4 − 1 mm`（NPS 8 → 202.2 mm）
- 面间距 `= 0.028 + 0.21·D`（NPS 8 → 70.5 mm；公布端口推出 70 mm）
- 手轮外径 `= 2.31·D`（→ 467 mm；公布包围盒长/宽 0.47 m 由此决定）
- 手轮平面高 `= 4.48·D`，升降杆顶高出 `0.35·D·open`（→ 整机开高 1.169 m 对公布 1.17 m）
- 闸板 `1.55D × 2.25D × clamp(0.035D, 4–14 mm)`，下缘斜切；`open` 从盖孔到升出孔沿线性驱动
- 阀体：圆盘 Ø=法兰外径（NPS8→345 mm），中心通孔=内径，周边螺柱孔按节圆（298.5 mm，8×Ø22.2），两侧凸面 Ø269.7 mm

**验证（node + three@0.160.0 实测）：**

| 量 | 公布 | 重建实测 | 偏差 |
|---|---|---|---|
| 包围盒 X×Y×Z | 0.470×1.170×0.470 m | 0.467×1.169×0.467 m | <0.7% |
| 端口 | ±0.035 m | ±0.0352 m | 0.2 mm |
| 面间距 | 70 mm | 70.5 mm | 0.5 mm |

已用脚本逐块解析 GLB（头/JSON 块/索引计数）确认结构完整。全口径尺寸表：[`data/reconstruction-dimensions.json`](data/reconstruction-dimensions.json)（`dimensionsFor()` 生成）。

**与厂商典型值差异（选型须知）：** Deck Twin 是通用示意比例——手轮 Ø470、开高 1170 mm、面间距 70 mm；而某厂商 8″-150LB lug 不锈钢刀闸阀公布开高约 838 mm、手轮 Ø356 mm、面间距约 178 mm。数字孪生排布用 Deck Twin 端口即可；实物装配必须以厂商图样为准。重建简化：未建阀体内腔/密封座，配色与手轮样式为本仓选择。

## 5. 如何补全官方资产（在你的机器上）

> **2027-01-01 更新：** 账号已注册。沙箱出站代理仍拦截 decktwin.com（当日复测 curl /
> `npx decktwin info` 仍失败），且登录令牌不应在聊天中传递，故官方 GLB 请按以下任一方式交付：
>
> - **方式一（最快）**：登录后在组件页设置好尺寸/`open` → 点 Download GLB，把下载的 `.glb`
>   文件直接上传到本对话；我会校验并入仓（记录哈希、实测包围盒、与重建对比）并更新报告/PR。
> - **方式二（本地）**：在自己电脑运行 download_decktwin_assets.py
>   `python3 tools/download_decktwin_assets.py --import-glb <你下载的.glb> --write-manifest`
>   后把改动 push 到本分支；公开二进制与 `DECKTWIN_TOKEN` 的注册表条目在本地一次取齐
>   （令牌只留在你的机器上，不要发到聊天里）。
> - 导入的官方 GLB 按 Deck Twin 个人使用条款保存于 `model/knife-gate-valve-decktwin-original.glb`，
>   清单状态将由 `gated` 更新为 `downloaded` 并记录 SHA-256。

1. 全部公开资产（MD、缩略图、OG 图、SVG、DXF）：
   `python3 tools/download_decktwin_assets.py`（可加 `--write-manifest` 回写哈希）
2. GLB：注册免费账号（个人使用）后在组件页下载，或购买页面 “Model pass”（$5 / 30 天、任意尺寸）：
   https://decktwin.com/sign-up?next=%2Fcomponents%2Fknife-gate-valve
3. 注册表源文件（需令牌）：在 https://decktwin.com/account 创建 token 后 `npx decktwin login --token …`，再 `npx decktwin add knife-gate-valve`
4. 参数化源代码在更高计划：https://decktwin.com/contact

本归档不绕过登录/付费；Deck Twin 模型文件请仅按其条款个人使用与存放。

## 6. plant.json

放置在管线 `inline` 列表：`{ "component": "knife-gate-valve", "at": 0.5 }`（示例见 `data/plant.json`）。在可联网机器执行 `npx decktwin validate plant.json` 校验；本次尝试 `npx decktwin info knife-gate-valve` 因沙箱网络返回 fetch failed，未完成官方校验。

## 7. 目录

```
assets/knife-gate-valve/
├── README.md                  # 索引
├── REPORT.md                  # 本文件
├── report/index.html          # 交互可视化报告（3D + 图表）
├── data/
│   ├── knife-gate-valve.md    # 官方 Markdown 全文(检索快照)
│   ├── component.json         # 结构化事实(props/ports/标准/访问说明)
│   ├── reconstruction-dimensions.json
│   ├── plant.json
│   └── asset-manifest.json    # 逐项资产状态 + SHA-256
├── images/
│   ├── pid-symbol-redraw.svg  # 独立重绘 P&ID 符号
│   └── README.md              # 二进制资产未入仓原因与补下说明
├── model/
│   ├── knife-gate-valve.js    # 参数化构建器
│   ├── generate-glb.mjs
│   └── knife-gate-valve-reconstruction-nps8-open.glb
└── tools/download_decktwin_assets.py
```

## 8. 来源

- 组件页与机读版：https://decktwin.com/components/knife-gate-valve · https://decktwin.com/r/knife-gate-valve.md
- 符号页：https://decktwin.com/symbols/valve-knife-gate
- CLI/访问规则：npm `decktwin@0.5.0`（/r/*.json 需 token、GLB 需账号、源码在高计划 —— 本次实际核查其代码与 README 后记录）
- 厂商反例值：Savvy Valves 8″-150LB 产品页（高 838 mm、手轮 Ø356 mm、面间距约 178 mm）

商标与预览资产归 Deck Twin；本仓重建代码与 GLB 为原创生成物（仓库 MIT）。事实数据（端口、尺寸、标准引用）为公开规格信息。
