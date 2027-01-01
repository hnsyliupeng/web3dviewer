# Subsea Xmas tree — Deck Twin 数据建档（阶段一）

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

## 未完成（与刀闸阀相同的门控）

- **GLB/STEP/STL**：需登录账号在页面下载（个人使用）。下载后把 `.glb` 上传到对话，
  或本地运行刀闸阀归档的 `tools/download_decktwin_assets.py` 同类流程后推送本分支。
- **源代码**：仅更高计划；本归档不从网页查看器 JS 分块中提取/逆向其参数化源代码。
- **独立重建模型/可视化报告**：尚未实施。确认需要后可按刀闸阀归档的模式再建
  （`assets/knife-gate-valve/`，PR #15）：
  参数化 three.js 构建器 + GLB 导出校验 + 交互报告。

## 刀型闸阀（上一任务）的正确下载路径

请打开 <https://decktwin.com/components/knife-gate-valve>（标题应为 *Knife gate valve*），
设置 NPS/`open` 后点 **Download GLB**——下载的是 `.glb` 文件本身，请直接把该文件作为
附件发到对话（不要粘贴网页 HTML），我会完成校验入仓并更新 knife-gate-valve 报告。
