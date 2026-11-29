# 学伴（china-student）

「学伴」是一款**本地优先**的 AI 学习搭子，面向 9 年义务教育阶段的学生与家长。

- 完全本地运行，教材与数据不出本机（可选用本地 Ollama）
- 大模型由你自己的 Key / 本地模型提供（BYOK），不收费、不上云
- 电脑安装，手机同 WiFi 扫码即可拍照/上传 + 讨论

本仓库是学伴的**文档 / 教程 / 安装包下载**仓库，承载三件事：

1. **使用教程** —— [快速上手](docs/quickstart.md) · [全部教程目录](docs/tutorials/README.md)
2. **安装包下载** —— [下载与安装](docs/download.md)
3. **授权激活** —— 关注微信公众号获取激活码，[查看激活说明](docs/license.md)

## 快速开始

1. [下载并安装](docs/download.md)（Windows / macOS）
2. 首次打开按引导配置大模型（本地 Ollama 或 OpenAI 兼容）
3. [扫码关注公众号获取激活码](docs/license.md)，在「设置 → 🔑 License 授权」粘贴激活
4. 按[快速上手](docs/quickstart.md)开始使用

## 目录

| 内容 | 说明 |
|---|---|
| [下载与安装](docs/download.md) | 各平台安装包下载、安装步骤、首次配置 |
| [快速上手](docs/quickstart.md) | 从零到用起来：配模型 → 建 Agent → 上传教材 → 解题 → 手机扫码 |
| [License 授权激活](docs/license.md) | 关注公众号获取激活码、激活 / 换绑说明 |
| [使用教程目录](docs/tutorials/README.md) | 全部功能的用户向教程索引 |

## 项目关系

- 应用本体 `china-student`（闭源）由 License 授权使用，授权校验由 ToolTag 平台后端提供。
- 未激活 / 已过期的 License 仅影响「生成（AI 产出）/ 下载（文件输出）」类功能，其余只读功能不受影响。