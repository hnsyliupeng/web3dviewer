# GLB 完整性审查（2027-01-01）

**结论：官方 GLB 未完整下载 —— 0/228。** 仓库内只有 2 个 `.glb` 文件，且都是本地原创重建（非 Deck Twin 官方分发）。

复跑审查：`python3 tools/audit_glb_completeness.py --write`（逐 slug 明细见 `data/glb-audit.json`）。

## 盘点结果

| 项 | 数量 |
| --- | --- |
| 组件总数 | 228 |
| 官方 GLB 已下载 | **0** |
| 官方 GLB 缺失（signed-in 下载受限） | 228 |
| 本地重建 GLB（不计入官方下载） | 2 |
| 仓库内 `.glb` 文件总数 | 2 |

仓库内仅有的 2 个 GLB（均为本方用 three.js 按官方参数/标准重新生成的近似重建，已通过 glTF 头校验，magic `glTF`、版本 2、长度自洽）：

| 文件 | 类型 | meshes | 大小 | SHA-256（前16） |
| --- | --- | --- | --- | --- |
| `assets/knife-gate-valve/model/knife-gate-valve-reconstruction-nps8-open.glb` | 重建 | 23 | 740,700 B | `5267e187d5fcd2e9…` |
| `assets/subsea-tree/model/subsea-tree-reconstruction-default.glb` | 重建 | 127 | 683,044 B | `988e8f730ba0ea0b…` |

全库 228 个组件的 `glb_access` 一致：*“free account (personal use) via component page signed-in download; registry item needs bearer token”* —— 即 GLB 只能由免费账号登录后在组件页按参数生成下载，`/r/<slug>.json` 注册表条目需 Bearer token。无一例外。

按分类：16 个分类官方 GLB 均为 0（valves、drilling 各有 1 个本地重建，其余分类连重建都没有）。

## 为什么官方 GLB 不在本仓库

1. **需登录态生成**：Deck Twin 的 GLB 是登录后在浏览器按该组件参数实时生成的，没有免登录静态下载地址；JSON 注册表需账号令牌。两者均未、也不能绕过（不绕过登录/付费墙是既定约束）。
2. **沙箱网络不可达**：沙箱代理白名单不含 decktwin.com，本次审查复测 `curl https://decktwin.com/components` 与 `/r/ball-valve.md` 均为 HTTP 000、0 字节；页面文本通道只能取回 Markdown 类文本，二进制 GLB 无法经此通道传输（fetch_page 取二进制一律 HTTP 500）。
3. **账号令牌不可用**：账号持有人已注册，但令牌不得在聊天中传递（代理拦截、发来也用不了），只能在持有人本机使用。

## 与“已下载”资产的区分

- **Markdown（公开文本）**：已下载 60/228（Valves 15/15、Piping 31/31、Vessels 11/11、Environment 2/2、subsea-tree 1），存于 `downloads/markdown/`，见 `downloads/download-manifest.json`。这是公开可得部分，不等于 GLB。
- **2 个重建 GLB**：仅用于 knife-gate-valve 与 subsea-tree 两份完整档案的可视化，是原创重建，不得冒充官方模型。

## 如何补齐到 228/228（账号持有人操作）

1. 登录 Deck Twin，逐个打开组件页下载 GLB（或在对话中上传 `.glb` 文件）；批量清单：`python3 tools/download_all_decktwin.py --glb-checklist`。
2. 官方文件存放位置（二选一，审计脚本均可识别）：
   - `assets/decktwin-catalog/downloads/glb/<slug>.glb`，或
   - 用各组件档案的导入工具 `--import-glb`（落盘为 `model/<slug>-decktwin-original.glb` 并回写 manifest）。
3. 复跑审查并核对：`python3 tools/audit_glb_completeness.py --write` —— `official_glb_downloaded` 应变为 228/228，逐文件 SHA-256 由审计输出记录。

重建在案的 knife-gate / subsea-tree 官方 GLB 到货后，还需与重建做包围盒/网格对照并将对应档案 manifest 中 GLB 条目由 `gated-free-account` 改为 `downloaded`。
