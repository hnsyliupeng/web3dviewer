# Knife gate valve（刀型闸阀）— Deck Twin 资产归档

来源：<https://decktwin.com/components/knife-gate-valve> · 检索日期 2027-01-01

| 入口 | 说明 |
|---|---|
| [`report/index.html`](report/index.html) | **完整可视化报告**：交互 3D 查看器（开度/NPS 可调）、尺寸图表、P&ID、资产清单（需 HTTP 服务打开） |
| [`REPORT.md`](REPORT.md) | 文字版完整报告：规格、下载状态、重建验证、补下官方资产的方法 |
| [`data/asset-manifest.json`](data/asset-manifest.json) | 逐项资产：公开已下载 / 沙箱拦截 / 账号付费门控，含 SHA-256 |
| [`data/knife-gate-valve.md`](data/knife-gate-valve.md) | 官方机读 Markdown 全文快照 |
| [`data/component.json`](data/component.json) | 结构化数据（props、端口、标准、plant.json 用法） |
| [`model/knife-gate-valve.js`](model/knife-gate-valve.js) | 参数化 three.js 重建构建器（依据公布尺寸 + ASME B16.5） |
| [`model/knife-gate-valve-reconstruction-nps8-open.glb`](model/knife-gate-valve-reconstruction-nps8-open.glb) | 重建导出的 GLB（NPS 8，open=1）——**非 Deck Twin 原始 GLB** |
| [`images/pid-symbol-redraw.svg`](images/pid-symbol-redraw.svg) | 按页面描述独立重绘的 P&ID 符号 |
| [`tools/download_decktwin_assets.py`](tools/download_decktwin_assets.py) | 在可联网机器上补下全部公开官方资产的工具 |

注意：Deck Twin 原始 GLB 需免费账号、源代码在付费计划内，本归档未绕过登录/付费，亦不分发其模型文件；二进制预览图因本次沙箱网络限制未能入仓，报告中以远程引用替代，工具可一键补下。详见 `REPORT.md`。
