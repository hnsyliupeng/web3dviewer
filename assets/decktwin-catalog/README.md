# Deck Twin 全组件目录（228）与批量下载

来源：<https://decktwin.com/components> · 普查日期 2027-01-01

## 目录文件

| 文件 | 说明 |
|---|---|
| [`report/index.html`](report/index.html) | 可视化目录：分类分布图 + 可搜索的全部 228 组件表（每行含 page/md/thumb 直达链接） |
| [`data/components.json`](data/components.json) | 机器可读目录：slug、标题、分类、标准行、page/markdown/registry/thumbnail/og 直达 URL、访问方式、归档状态 |
| [`data/components.csv`](data/components.csv) | 同上表格版 |
| [`tools/download_all_decktwin.py`](tools/download_all_decktwin.py) | 批量下载器：公开资产（免登录）/ 注册表条目（令牌）/ 官方 CLI 安装（你的登录）/ GLB 下载清单 |

分类计数（与页面标题一致，合计 **228**）：Piping & fittings 31、Valves 15、Vessels & tanks 11、
Heat transfer & flare 12、Rotating equipment 18、Wells & pipelines 10、Drilling & subsea 12、
Instruments 15、Fire gas & safety 30、Structure & access 15、Power & buildings 12、
Control room & interiors 11、Lifting & logistics 8、Packages & skids 12、Onshore & terminals 14、Environment 2。

## 在你的机器上跑完“全部下载”

```bash
# 1) 公开资产（免登录）：每组件 Markdown + 缩略图 + OG 图，断点续传、并发、SHA-256 清单
python3 assets/decktwin-catalog/tools/download_all_decktwin.py --public

# 2) 注册表条目 /r/<slug>.json（Bearer 令牌，在 decktwin.com/account 创建；只留在本机，不要发到聊天）
DECKTWIN_TOKEN=… python3 assets/decktwin-catalog/tools/download_all_decktwin.py --registry

# 3) 官方 CLI 用你的登录批量安装组件到项目
npx decktwin login
python3 assets/decktwin-catalog/tools/download_all_decktwin.py --cli-add ./decktwin-components

# 4) GLB/STEP/STL：登录态在各组件页按参数生成下载（无匿名批量端点）
python3 assets/decktwin-catalog/tools/download_all_decktwin.py --glb-checklist
# 或 --glb-checklist --open-browser 逐页打开；下载的 .glb 可上传到对话做校验入仓，
# 也可用各组件归档（knife-gate-valve / subsea-tree）的 --import-glb 流程
```

可选过滤：`--category valves`、`--slug ball-valve`、`--limit N`、`--dry-run`、`--workers 16`。

## 本归档的实测状态（诚实说明）

- 普查本身经页面抓取通道完成（总页 6 分块全量核对，分类计数闭合 228）。
- 沙箱内对下载器做了样本实测（ball-valve + elbow 共 6 个文件）：出站代理拦截 decktwin.com，**0/6 成功**
  并正确生成失败清单——这正是批量下载必须在你机器上执行的原因；公开 Markdown 经文本通道可抓
  （已抽验 ball-valve、knife-gate-valve、subsea-tree 的 `/r/<slug>.md` 均可取）。
- GLB 对全站统一为“免费账号、个人使用”，源代码在付费高计划内；本目录不含源代码、不绕过登录。
- 进度 2027-01-01：Valves 类 15/15 个官方 Markdown 已下载入 `downloads/markdown/`（含哈希清单 `downloads/download-manifest.json`）；其余 213 个按分类逐批以同样方式补下，或在你的机器上用 `--public` 一次取齐。
- **GLB 完整性审查（2027-01-01）**：官方 GLB **0/228** 已下载（228 个均需免费账号登录后在组件页生成下载）；仓内仅 2 个本地重建 GLB（knife-gate、subsea-tree），不计入官方下载。明细与复跑方法见 [`GLB-AUDIT.md`](GLB-AUDIT.md) 与 `tools/audit_glb_completeness.py`（输出 `data/glb-audit.json`）。
- 进度更新 2027-01-01：已下载 Markdown **228/228**（完整分类：drilling 12/12、electrical 12/12、environment 2/2、instruments 15/15、interiors 11/11、lifting 8/8、onshore 14/14、packages 12/12、piping 31/31、rotating 18/18、safety 30/30、structure 15/15、thermal 12/12、valves 15/15、vessels 11/11、wellhead 10/10，另含已建档的 subsea-tree）；剩余分类：——继续逐批下或在本机 `--public` 一次取齐。
- 已完整建档的组件：`knife-gate-valve`、`subsea-tree`（见 `../knife-gate-valve/`、`../subsea-tree/`，PR #15）；
  其余模型在你的机器完成下载后，如需逐个做参数化归档/可视化报告，按同样模式增量进行即可。
- 进度更新 2027-01-01：全库 228 个部件的原创重建 GLB 已生成（`reconstructions/<slug>-reconstruction.glb`，约 7.2 MB，由 `tools/generate_reconstructions.mjs` 按已归档公开规格建模并校准包围盒/接口；不读官网源码）。官方 GLB 仍 0/228，待登录下载至 `downloads/glb/`（清单 `downloads/glb/CHECKLIST.md`），审计分开计数。
