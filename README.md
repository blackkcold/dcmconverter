<div align="center">

# Local DICOM JPEG Tool

**本地优先的 DICOM 查看与 JPEG 导出工具 · Local-first DICOM viewer & JPEG exporter**

所有文件在浏览器本地处理，绝不上传服务器。导出的 JPEG 仅用于非诊断场景。

_All files are processed locally in the browser and never leave your device. Exported JPEGs are for non-diagnostic use only._

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-1f883d?style=for-the-badge)](https://blackkcold.github.io/dcmconverter/)
[![Release](https://img.shields.io/github/v/release/blackkcold/dcmconverter?style=for-the-badge&label=Release&color=0b7285)](https://github.com/blackkcold/dcmconverter/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/blackkcold/dcmconverter/ci.yml?style=for-the-badge&label=CI)](https://github.com/blackkcold/dcmconverter/actions)
[![License: MITNC-1.0](https://img.shields.io/badge/project%20license-MITNC--1.0-blue.svg)](LICENSE)

</div>

---

## ✨ 特性亮点 / Features

| 能力 / Capability | 说明 / Description |
| --- | --- |
| 🗂️ 本地导入 / Local import | 支持单个或多个 `.dcm` / `.dicom` / `.ima` 文件，也支持目录递归导入。 |
| 🩻 影像查看 / Viewing | 基于 **Cornerstone3D** 渲染本地 DICOM，提供标准化 metadata 展示。 |
| 🎨 主题切换 / Theme switcher | 内置 **跟随系统 / 浅色 / 深色 / 科幻** 四套主题，默认跟随系统，选择持久化。 |
| 📤 批量导出 / Batch export | 可导出当前图像、当前序列或全部导入文件。 |
| 💾 文件写入 / File output | Chrome / Edge 可直接写入目标文件夹，并支持 manifest 断点续传。 |
| 📦 兼容回退 / Fallback | 不支持文件夹写入的浏览器自动退回 ZIP 下载。 |
| 📱 可安装 PWA / Installable app | 支持 PWA 安装与离线打开应用壳；仅缓存构建资源，不缓存用户 DICOM。 |
| 🔒 隐私边界 / Privacy boundary | 默认本地处理，隐私信息默认匿名，绝不静默扫描本地磁盘。 |

> [!IMPORTANT]
> 本项目**仅用于非诊断用途**，所有文件都在浏览器本地处理，不上传服务器。
>
> **For non-diagnostic use only.** All files are processed locally in the browser and are never uploaded to a server.

---

## 🚀 快速开始 / Quick Start

### 直接使用 / Open the browser app

[打开 Local DICOM JPEG Tool / Open the browser app](https://blackkcold.github.io/dcmconverter/) — no installation required for the hosted version.

选择本地 DICOM 文件或目录，查看 Study/Series，再按当前图像、序列或全部文件导出 JPEG。默认不烧录个人信息；请勿把此工具或导出结果用于诊断，也请在分享前人工检查像素中是否包含患者信息。

Select the local DICOM files or folder, inspect the study/series, then export the selected image, series or imported files as non-diagnostic JPEG. See the [product guide](docs/README_PRODUCT.md) and [privacy boundaries](docs/SECURITY_PRIVACY.md). Pixel-embedded identifying information is not automatically scrubbed.

### 开发运行 / Run from source

```bash
# 1. 安装依赖 / Install dependencies
npm install

# 2. 启动开发服务器 / Start dev server
npm run dev
```

打开 <http://127.0.0.1:5173> 即可使用。

---

## 🛠️ 验证命令 / Verification

```bash
npm run typecheck   # TypeScript 类型检查
npm run lint        # ESLint 检查
npm run test        # Vitest 单元 / 集成测试
npm run build       # 生产构建（含 PWA）
```

E2E（首次需安装浏览器）：

```bash
npx playwright install chromium
npm run test:e2e
```

---

## 🏗️ 技术栈 / Tech Stack

| 领域 / Area | 技术 / Technology |
| --- | --- |
| 框架 / Framework | React 19 + TypeScript (strict) |
| 构建 / Build | Vite 8 |
| 状态管理 / State | Zustand |
| DICOM 渲染 / Rendering | Cornerstone3D (core / tools / dicom-image-loader) |
| DICOM 解析 / Parsing | dicom-parser |
| 动效 / Motion | Motion (React) |
| 图标 / Icons | lucide-react |
| 压缩 / Compression | fflate (ZIP) |
| 测试 / Testing | Vitest + Playwright |
| PWA | vite-plugin-pwa (injectManifest) |

---

## 📁 项目结构 / Project Structure

```text
src/
├── app/            # App 入口、Shell 布局、Provider（主题 / 语言）
├── components/     # UI 组件（导入 / 树 / viewer / 导出 / 语言 / 主题）
├── dicom/          # 文件导入、metadata 解析、Transfer Syntax、Study 分组、Cornerstone 注册
├── export/         # Canvas 克隆、overlay 烧录、JPEG 编码、ZIP 打包、命名规则
├── i18n/           # 中英文案与国际化
├── pwa/            # Service Worker 与生产 PWA 注册
├── store/          # DICOM / viewer / export / theme 状态
├── utils/          # 错误、日志、Result 等工具
├── viewer/         # Cornerstone 初始化、viewport 生命周期、窗宽窗位、stack 导航
└── styles.css      # 主题 token（light / dark / sci-fi + system）与全部样式
```

---

## 📚 文档 / Documentation

| 文档 / Doc | 说明 / Description |
| --- | --- |
| [产品说明](docs/README_PRODUCT.md) | 目标 / 非目标 / 用户流程 / 导出命名 |
| [架构](docs/ARCHITECTURE.md) | 模块边界 / 数据流 / 约束 |
| [安全与隐私](docs/SECURITY_PRIVACY.md) | 隐私边界与安全模型 |
| [功能规范](docs/specs/) | F1–F5：导入 / 目录 / viewer / 导出 / overlay |
| [架构决策 (ADR)](docs/adr/) | 关键架构决策记录 |
| [测试计划](docs/TEST_PLAN.md) | 单元 / 集成 / E2E 覆盖 |
| [错误处理](docs/ERROR_HANDLING.md) | 错误码与原则 |
| [DICOM 范围](docs/DICOM_SCOPE.md) | 支持的 DICOM / Transfer Syntax 范围 |
| [导出规范](docs/EXPORT_SPEC.md) | JPEG 导出与 metadata 规范 |
| [代码风格](docs/CODE_STYLE.md) | 编码规范 |
| [发布清单](docs/RELEASE_CHECKLIST.md) | 发版检查项 |
| [许可说明](docs/LICENSE_GUIDE.md) | MITNC-1.0 许可指引 |

---

## 🔐 隐私与安全 / Privacy & Security

- **默认匿名**：PatientName 显示为 `Anonymous`，PatientID 显示为 `Hidden`；仅在显式开启个人信息模式时才会烧录患者信息。
- **不静默扫描**：必须由用户通过文件 / 目录选择器授权，浏览器无法读取未授权的本地路径。
- **不泄露路径结构**：导出报告和断点续传 manifest 只记录导出相对路径，不写入原始源目录结构。
- **PWA 边界**：仅预缓存应用壳和构建产物；用户选择的 DICOM 文件、File/blob URL 和导出结果不会写入 Service Worker 缓存。
- **永久水印**：JPEG 底部固定显示 `Non-diagnostic JPEG · Exported from local DICOM tool`。

> [!WARNING]
> 图像像素中可能已包含患者信息，V1 **不会**自动检测或清除。导出前请确认图像内容。

---

## 🖥️ 支持范围 / Scope

- **DICOM 格式**：V1 只承诺标准 DICOM P10 文件，不承诺支持全部 Transfer Syntax（支持未压缩、JPEG Baseline、JPEG-LS、JPEG 2000、RLE）。
- **文件名模板**：只暴露主字段白名单，不支持自由文本拼接。
- **诊断边界**：导出的 JPEG 反映当前窗宽窗位渲染，不等价于原始 DICOM，不可用于诊断。

---

## 🤝 参与贡献 / Contributing

欢迎提交 issue 与 PR。请遵循：

1. 保持 TypeScript **strict**，禁止 `any`。
2. 业务逻辑放入 `dicom/`、`viewer/`、`export/`，UI 组件只负责交互与展示。
3. 核心模块优先补充单元测试；改动需通过 `typecheck` / `lint` / `test` / `build`。
4. 涉及隐私边界或导出行为时，同步更新对应文档（`docs/`）。

开发规范详见 [docs/CODE_STYLE.md](docs/CODE_STYLE.md) 与 [docs/TEST_PLAN.md](docs/TEST_PLAN.md)。

---

## 📄 许可 / License

本仓库可依法许可的原创材料采用 [MITNC-1.0](LICENSE)（`LicenseRef-MITNC-1.0`），属于源码可用（source-available），并非 OSI 认可的开源许可。第 2 节明确排除 Anthropic 及定义的相关方的授权，包括训练、评估及其他使用；历史 MIT 授权及第三方许可证继续有效。详见 [NOTICE](NOTICE) 和 [许可说明](docs/LICENSE_GUIDE.md)。

Project-owned material is source-available under MITNC-1.0, not an OSI-approved open-source license; Section 2 reserves rights against Anthropic and defined excluded parties. Earlier MIT grants and third-party terms remain intact.

> 本项目仅面向非诊断用途，不应替代专业医疗判断。
