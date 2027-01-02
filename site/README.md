# 在线站点（GitHub Pages）

线上地址：<https://tooltagcn.github.io/china-student-xueban/>

站点由两部分组成，**内容仍以仓库 Markdown 为唯一来源**，不重复维护：

| 部分 | 来源 | 说明 |
|---|---|---|
| 首页落地页 | `site/index.html`、`site/landing.css`、`site/landing.js` | 纯静态，无外部依赖，深色 / 浅色自适应 |
| 文档站（MkDocs Material） | `README.md` → `overview.html`，`docs/**` | 自动带侧边导航、目录、本地搜索 |

## 目录结构

```
site/                  落地页源码（index.html / landing.css / landing.js / docs-extra.css）
scripts/prepare-docs.mjs  把 README / docs / assets 复制整理到 site-src/（构建用，已 gitignore）
scripts/build-site.sh     一键构建到 _site/
mkdocs.yml             文档站配置（导航、主题、搜索）
requirements-docs.txt  Python 依赖（mkdocs-material）
.github/workflows/pages.yml  push 到 main 后自动构建并部署
```

## 本地预览

```bash
make dev            # 安装依赖 → 构建 → 启动 http://localhost:8080/
make dev PORT=9000  # 换端口
make build          # 只构建到 _site/，不起服务
make clean          # 清理 _site/、site-src/ 与 .venv/
```

> 只改了文字 / 图片时无需手动同步：修改 `README.md`、`docs/*.md` 或 `assets/` 后重新执行构建即可。
> 如果新增了文档页面，记得在 `scripts/prepare-docs.mjs` 的 `pages` 和 `mkdocs.yml` 的 `nav` 里各加一行。

## 部署（首次需要开启）

1. 推送到 `main` 分支，`.github/workflows/pages.yml` 会自动构建并部署。
2. 首次需要在 GitHub 仓库 **Settings → Pages → Build and deployment** 把 Source 选为 **GitHub Actions**（仓库已公开，免费可用）。
3. 之后每次推送 `main` 自动更新，也可以在 Actions 页面手动触发 `workflow_dispatch`。
