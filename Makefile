SHELL := /bin/bash
PYTHON ?= python3
PORT ?= 8080
VENV := .venv
MKDOCS := $(VENV)/bin/mkdocs

.PHONY: dev build clean

# 本地预览：构建站点并启动 http://localhost:$(PORT)/
# 用法：make dev   （或 make dev PORT=9000）
dev: build
	@echo "本地预览：http://localhost:$(PORT)/  （Ctrl+C 停止）"
	$(PYTHON) -m http.server -d _site $(PORT)

# 构建 GitHub Pages 站点到 _site/
build: $(MKDOCS)
	PATH="$(CURDIR)/$(VENV)/bin:$$PATH" bash scripts/build-site.sh

# 安装文档构建依赖（mkdocs-material）到 .venv/
$(MKDOCS): requirements-docs.txt
	$(PYTHON) -m venv $(VENV)
	$(VENV)/bin/pip install -q -r requirements-docs.txt
	@touch $(MKDOCS)

# 清理构建产物与虚拟环境
clean:
	rm -rf site-src _site $(VENV)
