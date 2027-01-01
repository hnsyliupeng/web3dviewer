# downloads/glb — 官方 GLB 落位目录

官方 GLB 必须由账号持有人登录后在 Deck Twin 组件页生成下载（免费 **personal use** 计划；`/r/<slug>.json` 注册表需 Bearer token，付费源码分块不取）。沙箱直连 decktwin.com 返回 000、文本抓取通道取不到二进制，故 228 个官方 GLB 全部待此目录补齐。

## 放入方式（二选一）

1. **浏览器逐个下载再上传到本会话**：打开 `CHECKLIST.md` 中每个组件页 → 下载 GLB → 改名为 `<slug>.glb` → 作为附件发到聊天，我来落盘并复跑审计。
2. **本地克隆直接放文件**：把文件存到 `assets/decktwin-catalog/downloads/glb/<slug>.glb`，`git add` + commit + push 到分支 `arena/3ca9c11b-web3dviewer`，我再复跑审计。

> 账号令牌（DECKTWIN_TOKEN 等）只留你本机，不要贴进聊天。

## 验证

    python3 assets/decktwin-catalog/tools/audit_glb_completeness.py --write

输出 `official GLB: X/228`；X=228 时全库官方 GLB 齐。审计按路径 `/downloads/glb/` 识别官方件，`*reconstruction*.glb` 只算重建不计数。清单逐项进度见 `CHECKLIST.md`，权威明细见 `../../data/glb-audit.json` 与 `../../GLB-AUDIT.md`。
