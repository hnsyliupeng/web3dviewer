# Subsea Xmas tree — Deck Twin 资产归档与可视化报告

来源：<https://decktwin.com/components/subsea-tree> · 检索日期 2027-01-01

> 说明：本目录源于你 2027-01-01 粘贴的页面 HTML——经核对，那是 **Subsea Xmas tree** 页
> （canonical `/components/subsea-tree`），不是刀型闸阀页。该 HTML 为 SPA 源码
> （参考 `/assets/index-BWMBt1Hy.js` 及按组件懒加载分块），GLB 不在 HTML 内，
> 是登录后在浏览器按所设参数生成的。已与官方机读 Markdown 交叉核对，关键事实一致。

## 已入仓

| 文件 | 说明 |
|---|---|
| [`data/subsea-tree.md`](data/subsea-tree.md) | 官方机读 Markdown 全文快照（`/r/subsea-tree.md`） |
| [`data/component.json`](data/component.json) | 结构化事实：props（`treeType/productionNps/annulusNps/choke/hubOrientation/tag`）、双端口、5.30×4.82×5.48 m、API 17D 等标准、访问说明 |

关键规格（起始参数）：垂直树、生产 5" / 环空 2"、含 choke；端口 `production` (2.500, 2.300, 0) → +X，`annulus` (−2.400, 2.300, 0) → −X；海床 y=0，hub 无法兰等级。

## 已完成（阶段二）

| 入口 | 说明 |
|---|---|
| [`report/index.html`](report/index.html) | **完整可视化报告**：交互 3D(树型/NPS/choke/hub 可调)、变体包围盒与尺寸图表、P&ID、资产清单 |
| [`REPORT.md`](REPORT.md) | 文字版完整报告：规格、下载状态、重建验证、补下方法 |
| [`model/subsea-tree.js`](model/subsea-tree.js) | 参数化 three.js 重建构建器(props 与原组件同名) |
| [`model/subsea-tree-reconstruction-default.glb`](model/subsea-tree-reconstruction-default.glb) | 重建 GLB(默认变体;实测 5.320×5.480×4.820 m vs 公布 5.30×5.48×4.82 m) |
| [`data/asset-manifest.json`](data/asset-manifest.json) | 逐项资产状态 + SHA-256 |
| [`data/reconstruction-variants.json`](data/reconstruction-variants.json) | 六变体实测包围盒 |

## 未完成（与刀闸阀相同的门控）

- **GLB/STEP/STL**：需登录账号在页面下载（个人使用）。下载后把 `.glb` 上传到对话，
  或本地运行刀闸阀归档的 `tools/download_decktwin_assets.py` 同类流程后推送本分支。
- **源代码**：仅更高计划；本归档不从网页查看器 JS 分块中提取/逆向其参数化源代码。
- **官方 GLB 入仓与对比验证**：待账号持有人下载后按上方流程导入。

## 刀型闸阀（上一任务）的正确下载路径

请打开 <https://decktwin.com/components/knife-gate-valve>（标题应为 *Knife gate valve*），
设置 NPS/`open` 后点 **Download GLB**——下载的是 `.glb` 文件本身，请直接把该文件作为
附件发到对话（不要粘贴网页 HTML），我会完成校验入仓并更新 knife-gate-valve 报告。
