/**
 * 把 mermaid 的自包含产物拷贝到站点静态目录。
 *
 * 手册正文是 Rspress 的 .md 页面（不支持 JSX/组件），mermaid 围栏由
 * docs/public/agent-handbook/mermaid-render.js 在浏览器端渲染，
 * 因此需要把 mermaid 的单文件产物随站点一起托管，避免依赖 CDN。
 */
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'node_modules/mermaid/dist/mermaid.min.js');
const target = join(root, 'docs/public/agent-handbook/vendor/mermaid.min.js');

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`mermaid vendored -> ${target}`);
