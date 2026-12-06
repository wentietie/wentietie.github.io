/**
 * AI Agent Handbook —— mermaid 图表客户端渲染
 *
 * Rspress 2.x 的 .md 格式不支持 JSX/组件，mermaid 围栏会被渲染成普通代码块。
 * 这里用纯 DOM 脚本接管 ```mermaid 代码块：
 *   1. 找到 pre[data-lang="mermaid"]，取出源码；
 *   2. 按需懒加载自托管的 mermaid（vendor/mermaid.min.js）；
 *   3. 渲染成 SVG 并替换代码块。
 *
 * 页面通过 <script type="module"> 注入，随 SPA 路由切换自动生效（MutationObserver）。
 */

const BASE = new URL('./', import.meta.url);
const VENDOR_URL = new URL('vendor/mermaid.min.js', BASE).href;

let mermaidPromise = null;
let renderToken = 0;

function isDark() {
  return document.documentElement.classList.contains('dark');
}

function loadMermaid() {
  if (mermaidPromise) return mermaidPromise;
  mermaidPromise = new Promise((resolve, reject) => {
    if (window.mermaid) {
      resolve(window.mermaid);
      return;
    }
    const script = document.createElement('script');
    script.src = VENDOR_URL;
    script.async = true;
    script.onload = () => {
      if (window.mermaid) resolve(window.mermaid);
      else reject(new Error('mermaid 已加载但未暴露全局变量'));
    };
    script.onerror = () => reject(new Error('mermaid 资源加载失败: ' + VENDOR_URL));
    document.head.appendChild(script);
  }).catch((error) => {
    mermaidPromise = null;
    throw error;
  });
  return mermaidPromise;
}

/** 把所有 ```mermaid 代码块替换为渲染好的 SVG */
async function renderAll() {
  const token = ++renderToken;
  const blocks = Array.from(document.querySelectorAll('pre[data-lang="mermaid"]')).filter(
    (el) => el.dataset.mermaidState !== 'done' && el.dataset.mermaidState !== 'failed'
  );
  if (!blocks.length) return;

  let mermaid;
  try {
    mermaid = await loadMermaid();
  } catch (error) {
    console.warn('[handbook] mermaid 加载失败，保留源码展示', error);
    return;
  }
  if (token !== renderToken) return;

  mermaid.initialize({
    startOnLoad: false,
    theme: isDark() ? 'dark' : 'default',
    securityLevel: 'loose'
  });

  for (const pre of blocks) {
    if (token !== renderToken) return;
    const code = pre.querySelector('code');
    if (!code) continue;
    const source = code.textContent || '';
    if (!source.trim()) continue;
    try {
      const { svg } = await mermaid.render('mermaid-' + Math.random().toString(36).slice(2), source);
      const holder = document.createElement('div');
      holder.className = 'handbook-mermaid';
      holder.dataset.mermaidSource = source;
      holder.innerHTML = svg;
      pre.replaceWith(holder);
      pre.dataset.mermaidState = 'done';
    } catch (error) {
      console.warn('[handbook] mermaid 渲染失败，保留源码展示', error);
      pre.dataset.mermaidState = 'failed';
    }
  }
}

/** 主题切换（暗色/亮色）后按原源码重新渲染 */
function rerenderAll() {
  const holders = Array.from(document.querySelectorAll('.handbook-mermaid[data-mermaid-source]'));
  if (!holders.length) return;
  for (const holder of holders) {
    const pre = document.createElement('pre');
    pre.setAttribute('data-lang', 'mermaid');
    const code = document.createElement('code');
    code.textContent = holder.dataset.mermaidSource || '';
    pre.appendChild(code);
    holder.replaceWith(pre);
  }
  renderAll();
}

let timer = null;
function scheduleRender() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    renderAll();
  }, 50);
}

function observe() {
  const observer = new MutationObserver(() => scheduleRender());
  observer.observe(document.body, { childList: true, subtree: true });
}

function observeTheme() {
  const observer = new MutationObserver(() => rerenderAll());
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}

function boot() {
  observe();
  observeTheme();
  scheduleRender();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
