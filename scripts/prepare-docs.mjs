// 把仓库里的 README / docs / assets 整理成 MkDocs 的 docs_dir（site-src/）。
// Markdown 是唯一内容源：这里只做复制与少量链接改写，不修改仓库原文件。
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'site-src');

rmSync(src, { recursive: true, force: true });
mkdirSync(join(src, 'docs', 'tutorials'), { recursive: true });

// 图片与静态资源：README 用 assets/...，docs 用 ../assets/...，保持相对目录结构即可复用
cpSync(join(root, 'assets'), join(src, 'assets'), { recursive: true });

const rewrite = (text) =>
  text
    // *_/tutorials/README.md 在站点里映射为 docs/tutorials/index.md
    .replaceAll('tutorials/README.md', 'tutorials/index.md')
    // 原始 HTML（如 README 顶部居中块）里的 .md 链接 MkDocs 不会改写，这里统一改成 .html
    .replace(/href="(?!https?:|\/|#)([^"#]+?)\.md(#[^"]*)?"/g, 'href="$1.html$2"');

const pages = [
  ['README.md', 'overview.md'],
  ['docs/download.md', 'docs/download.md'],
  ['docs/quickstart.md', 'docs/quickstart.md'],
  ['docs/license.md', 'docs/license.md'],
  ['docs/tutorials/README.md', 'docs/tutorials/index.md'],
  ['docs/tutorials/documents-and-handouts.md', 'docs/tutorials/documents-and-handouts.md'],
];

for (const [from, to] of pages) {
  const text = readFileSync(join(root, from), 'utf8');
  const target = join(src, to);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, rewrite(text));
  console.log(`prepare-docs: ${from} -> site-src/${to}`);
}

// 站点补充样式（和落地页同一套配色）
cpSync(join(root, 'site', 'docs-extra.css'), join(src, 'assets', 'docs-extra.css'));
