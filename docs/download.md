# 下载与安装

## 支持平台

| 平台 | 安装包 |
|---|---|
| Windows（64 位） | `.exe` 安装包 |
| macOS（Apple Silicon / Intel） | `.dmg` 安装包 |

## 下载

前往本仓库的 [Releases 页面](https://github.com/tooltagcn/china-student-xueban/releases)：

1. 选择**最新版本**（Latest）。
2. 按你的系统下载对应安装包：
   - Windows 下载 `*.exe`
   - macOS 下载 `*.dmg`（Apple Silicon 选 `aarch64`，Intel 选 `x86_64`）

## 安装

- **Windows**：双击 `.exe`，按提示安装。
- **macOS**：双击 `.dmg`，把「学伴」拖入「应用程序」。

> 提示：当前安装包未配置代码签名。首次运行时 Windows 可能出现 SmartScreen 拦截（点「更多信息 → 仍要运行」），macOS 可能提示「无法验证开发者」（在「系统设置 → 隐私与安全性」中允许打开）。

## 首次打开

安装完成后打开应用，会进入「引导页」，按提示配置大模型：

- **本地 Ollama**（推荐，默认 `http://localhost:11434`）：需先安装 [Ollama](https://ollama.com) 并拉取模型（如 `qwen2.5:3b`）。
- **或 OpenAI 兼容**：填地址 + API Key。

点「测试并保存」，显示「已连通」即完成。全程不需要任何命令行操作。

## 环境要求

- Windows 10 及以上 / macOS 11 及以上
- 本地需约 100MB+ 磁盘空间（含内置本地向量模型与文档解析运行时）
- 大模型按你选择的本地或云提供商收费，学伴本体不收费、不抽成

## 维护者说明（发布安装包）

应用安装包由 `china-student`（闭源仓库）的 CI 构建（macOS dmg + Windows exe），需手动上传发布到本仓库的 Releases：

1. 在 `china-student` 仓库触发 release workflow（push tag `v*`），下载构建产物（artifact）。
2. 到本仓库 GitHub 页面 → Releases → Draft a new release，选择版本标签。
3. 上传对应的 `.dmg` / `.exe` 作为附件，发布。
4. 上方「下载」链接指向的 Latest Releases 即会自动出现新版本。