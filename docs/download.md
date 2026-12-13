# 下载与安装

## 支持平台

| 平台 | 安装包 |
|---|---|
| Windows（64 位） | `china-student-x86_64-pc-windows-msvc.zip` |
| macOS Apple Silicon（M1/M2/M3…） | `china-student-aarch64-apple-darwin.zip` |
| macOS Intel | `china-student-x86_64-apple-darwin.zip` |

> 目前发布的产物是 **zip 压缩包**（内含完整应用与内置 Python 运行时、本地向量模型，体积约 100–190MB），不是 `.dmg` / `.exe` 安装镜像。

## 下载

最新版本：[Releases · Latest](https://github.com/tooltagcn/china-student-xueban/releases/latest)

直接下载（始终指向最新版）：

| 平台 | 下载链接 |
|---|---|
| Windows 64 位 | [china-student-x86_64-pc-windows-msvc.zip](https://github.com/tooltagcn/china-student-xueban/releases/latest/download/china-student-x86_64-pc-windows-msvc.zip) |
| macOS Apple Silicon | [china-student-aarch64-apple-darwin.zip](https://github.com/tooltagcn/china-student-xueban/releases/latest/download/china-student-aarch64-apple-darwin.zip) |
| macOS Intel | [china-student-x86_64-apple-darwin.zip](https://github.com/tooltagcn/china-student-xueban/releases/latest/download/china-student-x86_64-apple-darwin.zip) |

不确定 Mac 是哪种芯片？点左上角  →「关于本机」，看「芯片」一栏：Apple M 系列选 **Apple Silicon**，Intel Core 选 **Intel**。

## 安装

**Windows**

1. 下载对应的 `.zip`，右键「全部解压缩」。
2. 进入解压后的目录，双击 `china-student.exe` 运行（免安装，可把该目录移动到任意位置）。

**macOS**

1. 下载对应的 `.zip`，双击解压得到「学伴.app」。
2. 把它拖进「应用程序」。
3. 首次打开请**右键点图标 →「打开」→「打开」**（首次需绕一次未签名提示，之后可直接双击）。
4. 若提示「已损坏，无法打开」，在「终端」执行：
   `xattr -dr com.apple.quarantine /Applications/学伴.app`

> 当前安装包未配置代码签名。Windows 可能出现 SmartScreen 拦截（点「更多信息 → 仍要运行」），macOS 可能出现「无法验证开发者」（到「系统设置 → 隐私与安全性」点「仍要打开」）。这不影响使用，签名与公证在补齐前属于已知限制。

## 首次打开

安装完成后打开应用，会进入「引导页」：

1. 在「License 授权」卡片输入授权码激活。激活后如果账号带 token 权益，可直接点「**使用 ToolTag 默认配置**」，对话 / 校验 / 语音模型会自动配好，无需自己填 Key。
2. 想用自己的模型（BYOK），展开「高级配置」，选本地 Ollama（默认 `http://localhost:11434`）或任意 OpenAI 兼容服务，填地址 + API Key，点「测试并保存」，显示已连通即完成。

全程不需要命令行操作。

## 环境要求

- Windows 10 及以上 / macOS 11 及以上
- 本地需约 300MB 磁盘空间（解压后）
- 大模型按你选择的本地或云提供商收费，学伴本体不收费、不抽成
