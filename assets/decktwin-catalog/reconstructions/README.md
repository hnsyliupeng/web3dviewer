# 全库原创重建模型（228/228）

2027-01-01 用 `../tools/generate_reconstructions.mjs` 为目录中全部 228 个部件生成了原创重建 GLB，
每个部件一个文件 `<slug>-reconstruction.glb`，共 **228 个、约 7.2 MB**，零失败。
逐文件清单（大小、SHA-256、网格数、接口数、目标尺寸与来源）见 `manifest.json`。

## 方法（只用公开规格，原创实现）

- 数据来源：`../downloads/markdown/<slug>.md`（已归档的 228/228 公开规格：公布模型尺寸、
  接口 Port 坐标表、参数表、适用标准）。**没有读取或复刻官网的组件源码**——那是付费高配专属，
  与本目录无关；这里全部是原创 three.js 代码，和 knife-gate / subsea-tree 两套完整档案同法。
- 按部件类别用基本体建模（容器/换热器/泵机组/阀门/管件/钢结构/电气柜/室内家具/吊装设备等
  共 30 余种体型），接口接管与法兰按规格坐标落位（共 348 个接口）。
- 包围盒逐轴校准到公布模型尺寸，原点在足迹中心、基面 y=0。
- ocean / sky 无公布尺寸，`manifest.json` 中 `size_source` 标为 `fallback-ocean` / `fallback-sky`；
  其余 226 个均为 `published`。

## 局限（请按重建件看待）

- 这是按公开规格做的**外形体量模型**：长宽高与接口位置对得上规格，
  但内部结构、细节件、厂商特有外形不在表达范围。
- 每部件只生成**默认参数**（起始设置）下的一种构型，不展开 props 变体
  （如 NPS 系列：knife-gate 的精细变体仍在 `../../knife-gate-valve/` 单独档案里）。
- 精细程度分级：knife-gate-valve、subsea-tree 另有手工完整档案（含参数化 JS 源码、校准 GLB、报告），
  优先看那两套；其余 226 个是目录级重建。

## 与官方 GLB 的关系（严格分开计数）

这些重建件**不计入**官方下载。官方 GLB 仍为 **0/228**，待账号登录后逐页下载到
`../downloads/glb/<slug>.glb`（清单见 `../downloads/glb/CHECKLIST.md`）。
`../tools/audit_glb_completeness.py` 按文件名标记区分：`*reconstruction*` 只算重建，
`downloads/glb/` 下才算官方。

## 重新生成

```bash
mkdir /tmp/gen && cd /tmp/gen && npm init -y && npm i three@0.160.0
cp <repo>/assets/decktwin-catalog/tools/generate_reconstructions.mjs .
node gen.mjs <repo>/assets/decktwin-catalog
python3 <repo>/assets/decktwin-catalog/tools/audit_glb_completeness.py --write
```
