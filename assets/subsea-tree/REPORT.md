# Subsea Xmas tree 水下采油树 — 资产下载完整报告

- **来源页面:** https://decktwin.com/components/subsea-tree
- **检索日期:** 2027-01-01（公开文本与官方 Markdown 经抓取通道取得，并与用户粘贴的页面 HTML 交叉核对）
- **交互式报告:** [`report/index.html`](report/index.html)
- **结论速览:**
  - ✅ 规格/参数/端口等公开数据已完整入仓：`data/subsea-tree.md`、`data/component.json`
  - ✅ 参数化三维重建已构建并导出 GLB（`model/subsea-tree-reconstruction-default.glb`）；默认变体包围盒实测 5.320×5.480×4.820 m，对公布值 5.30×5.48×4.82 m（X 高差 +0.4%，其余精确）
  - ⚠️ 二进制公开资产（缩略图、OG 图、P&ID SVG）因沙箱代理拦截未能转存，清单逐项登记，仓内工具可一键补下
  - 🔒 官方 GLB/STEP/STL 需免费账号、注册表条目需令牌、源代码在付费计划内——未绕过，登录下载后按第 5 节导入即可翻转清单状态

## 1. 这是什么设备

水下采油树（subsea Xmas tree, XT）是装在海底井口上的阀门、节流与连接总成：控制油气流出、提供检修通道、必要时关井。由水下控制模块（SCM）经脐带缆液压驱动，带 ROV 超控接口；按 API 17D / ISO 13628-4。

页面描述的构造（5"×2" 井、18-3/4" 井口）：

> Permanent guide base with four guideposts on a 6 ft radius → hydraulic collet connector locks the tree to the wellhead → vertical: master/swab valves (PMV, PSV, AMV, ASV) stacked in a valve block under a re-entry mandrel and tree cap; horizontal: valves on a spool body with full-bore top mandrel and debris cap → every valve has a fail-safe hydraulic actuator with a labelled ROV bucket on the front panel (hot stabs, paddle valves) → production wing through a retrievable choke module and flowloop to the hub; crossover links annulus/production wings → back: SCM, flying-lead plate (MQC + wet-mate receptacles), hydraulic tubing → 4.2 x 3.5 m protection frame with guide funnels, lifting padeyes, anodes. Seabed at y=0; hub ports carry no flange rating.

典型供应商：OneSubsea (SLB)、TechnipFMC、Baker Hughes。通用参数化模型，不是厂商 CAD。

## 2. 关键规格（起始参数）

| 项 | 值 |
|---|---|
| 模型尺寸 | 5.30 × 4.82 × 5.48 m（长×宽×高） |
| 连接 | 2 端口：`production` NPS 5、最小—最大 NPS 2~5 口径范围 |
| 端口 production | (2.500, 2.300, 0.000) → +X，5"（默认） |
| 端口 annulus | (−2.400, 2.300, 0.000) → −X，2"（默认） |
| 坐标系 | 原点=保护架中心 footprint、deck 面 y=0（海床） |
| P&ID 标签 | XT、SXT、W、XV、PT、TT |
| 标准 | API 17D、ISO 13628-4、API 17H、API 6A |

Props：`treeType` vertical/horizontal（默认 vertical）；`productionNps` 默认 5（界面 4/5/6）；`annulusNps` 默认 2（界面 2/2.5/3）；`choke` 默认 true；`hubOrientation` horizontal/vertical（默认 horizontal）；`tag` 默认 `"XT-S01"`；通用 `...group`。

## 3. 资产清单与下载状态

逐项清单（含哈希）见 [`data/asset-manifest.json`](data/asset-manifest.json)：已入仓 3（组件页内容、机读 Markdown、用户粘贴 HTML 的事实提取——HTML 本身含 SPA/统计脚本样板未逐字保存）、沙箱拦截 3（缩略图/OG/P&ID SVG）、门控 4（GLB、STEP/STL、注册表条目、源代码）、部分 1（全库索引）。

## 4. 重建方法与验证

构建器 `model/subsea-tree.js` 按公布锚点标定：保护架 3.5(X)×4.2(Z) m、四导向柱 6 ft 半径、双端口坐标原值、翼线 y=2.3 m、树帽吊耳顶 5.48 m；管径/轮毂随 NPS 缩放（生产管 OD≈1.12×NPS 英寸、hub Ø≈2.6×管 OD）。`choke=false` 隐藏 choke 模块恢复直通管；`hubOrientation=vertical` 时翼线端头上弯进 landing funnel（端口随之移动，偏离公布的默认水平端口，报告已注明）。

**验证（node + three@0.160.0，GLB 脚本解析核验：127 meshes / 10904 三角面）：**

| 变体 | 实测包围盒 X×Y×Z (m) | 备注 |
|---|---|---|
| 默认（vertical, 5×2, choke, 水平 hub） | **5.320 × 5.480 × 4.820** | 对公布 5.30×5.48×4.82 |
| horizontal | 5.320 × 4.200 × 4.820 | spool 式，顶部 mandrel/debris cap |
| choke=false | 5.320 × 5.480 × 4.820 | 直通 spool 替代 |
| hubOrientation=vertical | 5.289 × 5.480 × 4.820 | hub 上弯进 funnel |
| 4"/3"、6"/2.5" | 与默认同外廓 | 仅管径/轮毂变化 |

全变体明细：[`data/reconstruction-variants.json`](data/reconstruction-variants.json)。简化项：阀门/执行器/ROV 桶为示意方块+圆筒，未复刻内部流道与厂商细节；配色为本仓选择。

## 5. 如何补全官方资产

登录组件页设置参数后点下载栏（GLB/STEP/STL）→ 把文件上传到对话由我入仓核验，或本地运行：

```bash
python3 assets/subsea-tree/tools/download_decktwin_assets.py --write-manifest
python3 assets/subsea-tree/tools/download_decktwin_assets.py --import-glb <下载的.glb> --write-manifest
```

令牌在 https://decktwin.com/account 创建、只留在本机；源代码在更高计划（https://decktwin.com/contact）。刀闸阀的正确下载页为 https://decktwin.com/components/knife-gate-valve（见 `../knife-gate-valve/REPORT.md`），请上传 `.glb` 本身而非网页 HTML。

## 6. plant.json

`subsea-tree` 走顶层 `items`（非 inline）：`{"tag":"TAG-1","component":"subsea-tree","position":[0,0,0]}`（示例 `data/plant.json`），以其双端口连管线。

## 7. 目录

```
assets/subsea-tree/
├── README.md / REPORT.md
├── report/index.html
├── data/  subsea-tree.md, component.json, plant.json,
│          reconstruction-variants.json, asset-manifest.json
├── images/pid-symbol-redraw.svg
├── model/ subsea-tree.js, generate-glb.mjs, subsea-tree-reconstruction-default.glb
└── tools/download_decktwin_assets.py
```

## 8. 来源

组件页 https://decktwin.com/components/subsea-tree ；机读版 `/r/subsea-tree.md`（入仓快照）；用户 2027-01-01 粘贴的同页 HTML（事实交叉核对）。商标归各自权利人；本仓重建代码与 GLB 为原创生成物（仓库 MIT），规格事实为公开发布信息。
