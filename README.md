# 记得 · V1.0

一句话，一张图，让 AI 帮你记得。

随手记录，智能整理。  
支持系统日历、提醒事项和桌面小组件。  
无需配置 AI 即可随手记录，接入 AI 后解锁智能识别。

[一键导入](https://scripting.fun/import_scripts?urls=%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fw526433357%2Fscripting%2Fmain%2FJide.scripting%22%5D) · [下载安装包](./Jide.scripting) · [查看源码](./scripts/记得)

## 界面预览

| 首页总览 | 智能录入（一句话拆多条） | 图片 / 车票识别 |
| :---: | :---: | :---: |
| <img src="./assets/jide/01-home.png" alt="首页总览" width="260" /> | <img src="./assets/jide/02-smart-entry.png" alt="智能录入" width="260" /> | <img src="./assets/jide/03-image-recognition.png" alt="图片识别" width="260" /> |

| 事项详情与系统同步 | 多服务商设置 |
| :---: | :---: |
| <img src="./assets/jide/04-detail.png" alt="事项详情" width="260" /> | <img src="./assets/jide/05-settings.png" alt="AI 服务设置" width="260" /> |

## 桌面小组件

| 小号 | 中号 |
| :---: | :---: |
| <img src="./assets/jide/06-widget-small.png" alt="小号桌面小组件" width="220" /> | <img src="./assets/jide/07-widget-medium.png" alt="中号桌面小组件" width="400" /> |

<p align="center">
  <img src="./assets/jide/08-widget-large.png" alt="大号桌面小组件" width="360" />
</p>

## 核心功能

- **随手记录**：直接输入文字即可保存事项，识别常见日期、时间与分类，保留原文并随时手动编辑。
- **智能识别**：配置 AI 后，支持一段文字自动拆分为多条事项，支持识别照片、车票截图与带文字层的 PDF。
- **系统日历与提醒事项**：自动或手动同步到 Apple 日历和提醒事项，支持双向更新、分类日历规则与提前提醒。
- **桌面小组件**：支持小号、中号、大号三种尺寸，未完成逾期提醒置顶、已结束日程自动隐藏，点击右上角图标直达系统日历。

## 使用模式

- **无 AI 模式（开箱即用）**：不填写 API Key 也能直接使用文字录入、查看、编辑、完成、删除与日历 / 提醒同步。常见日期与关键词（如「添加日程」「提醒我」「明天下午3点」）会自动解析；日期不明确或无效时保留为无日期事项，不会擅自补全。
- **AI 模式（按需配置）**：在「设置 → AI 服务」中选择服务商并填入你自己的 API Key，即可启用自然语言多条拆分、图片与 PDF 识别及语义分类。

支持的 AI 服务商：DeepSeek、OpenAI、Gemini、通义千问、Kimi、OpenRouter，以及自定义 OpenAI 兼容接口（需 HTTPS 地址）。识别图片请选择支持视觉能力的模型。

## Scripting 版本说明

基于 Scripting 官方文档核对：

- **普通版可用**：安装运行、文字与 AI 录入（自备 API Key 经 `fetch` 请求外部服务）、编辑管理、系统日历与提醒事项同步，以及 iOS 桌面小组件（小 / 中 / 大号）均不依赖 PRO 接口。
- **PRO 可选增强**：将「记得」固定为 Scripting App 内的首页标签页（`home_screen_default_ui.tsx`）属于 Scripting 的 PRO 特性；未开通 PRO 不影响上述全部核心功能。

## 隐私与权限

- 记录与设置保存在本机。开启 iCloud Drive 后，每天打开「记得」时会自动备份记录，图片与 PDF 附件优先保存到你的 iCloud Drive。记录备份不包含 API 密钥和录入原文。
- 仅在配置并触发 AI 识别时，才将对应文字、图片或 PDF 提取的文本发送至你自行选择的 AI 服务商。
- 使用日历、提醒事项、相册或文件选择时，按 iOS 系统提示按需授权。
