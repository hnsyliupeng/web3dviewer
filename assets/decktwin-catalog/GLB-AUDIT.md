# GLB 完整性审查（2027-01-01）

**结论：官方 GLB 未完整下载 —— 0/228。** 仓库内共 230 个 `.glb` 文件，全部是本地原创重建
（228 个为全库规格驱动重建，见 `reconstructions/`；另 2 个为 knife-gate-valve、subsea-tree 手工完整档案），
没有一个是 Deck Twin 官方分发件。

复跑审查：`python3 tools/audit_glb_completeness.py --write`（逐 slug 明细见 `data/glb-audit.json`）。

## 盘点结果

| 项 | 数量 |
| --- | --- |
| 组件总数 | 228 |
| 官方 GLB 已下载（`downloads/glb/<slug>.glb`，登录生成） | **0** |
| 官方 GLB 缺失 | 228 |
| 本地重建 GLB（不计入官方下载） | 230 个文件（228 目录级 + 2 手工档案） |
| 仓库 `.glb` 文件总数 | 230 |

## 为什么缺失

1. 沙箱出口白名单不含 decktwin.com：DNS 正常、TCP 可连，但 TLS Client Hello 发出后被掐断
   （`SSL_ERROR_SYSCALL`）。这是运行环境设计，与目标站点无关。
2. 官方 GLB 需免费账号登录组件页生成（或 registry Bearer token），沙箱无登录会话；
   文本抓取通道只能取 Markdown 文本，二进制 GLB 回 HTTP 500。
3. 结论与补齐路径不变：登录后逐页下载 → 存 `downloads/glb/<slug>.glb` →
   复跑本审计至 228/228。逐项清单见 `downloads/glb/CHECKLIST.md`。

> 重建件与官方件按路径/文件名标记严格分开计数（审计 `classify()`）：
> `*reconstruction*` 永远只算重建，`downloads/glb/` 下才算官方。
