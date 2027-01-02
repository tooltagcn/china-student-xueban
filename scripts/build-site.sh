#!/usr/bin/env bash
# 构建 GitHub Pages 站点：落地页（site/） + MkDocs 文档（README / docs）
set -euo pipefail
cd "$(dirname "$0")/.."

node scripts/prepare-docs.mjs

if ! command -v mkdocs >/dev/null 2>&1; then
  echo "未找到 mkdocs，请先执行：pip install -r requirements-docs.txt" >&2
  exit 1
fi

mkdocs build --clean

# 落地页覆盖 MkDocs 生成的首页，并放入静态资源与 .nojekyll
cp site/index.html site/landing.css site/landing.js _site/
touch _site/.nojekyll

echo "站点已构建到 _site/"
echo "本地预览：make dev  (然后打开 http://localhost:8080/)"
