import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, mergeConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import baseConfig from './vite.config.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.resolve(__dirname, 'public')

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

/**
 * 把 public/ 下的图片与 JSON 以数据形式内嵌到单文件 HTML 中。
 * 运行时通过 error 事件 + fetch 拦截，把外部相对路径替换为内嵌 data URI。
 */
function inlinePublicAssets() {
  return {
    name: 'sckcy-inline-public-assets',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const files = walk(PUBLIC_DIR)
        const imgMap = {}
        const jsonMap = {}

        files.forEach((file) => {
          const key = path.relative(PUBLIC_DIR, file).split(path.sep).join('/')
          const ext = path.extname(file).toLowerCase()
          if (ext === '.json') {
            jsonMap[key] = fs.readFileSync(file, 'utf8')
          } else if (MIME[ext]) {
            imgMap[key] = `data:${MIME[ext]};base64,${fs.readFileSync(file).toString('base64')}`
          }
        })

        const shim = `
(function () {
  var imgEl = document.getElementById('preview-img-assets');
  var jsonEl = document.getElementById('preview-json-assets');
  if (!imgEl) return;
  var imgMap = JSON.parse(imgEl.textContent || '{}');
  var jsonMap = jsonEl ? JSON.parse(jsonEl.textContent || '{}') : {};

  function norm(u) {
    if (!u) return '';
    try { u = new URL(u, document.baseURI).pathname; } catch (e) {}
    try { u = decodeURIComponent(u); } catch (e) {}
    return String(u).replace(/^\\/+/, '');
  }

  function pick(map, key) {
    if (!key) return null;
    if (map[key]) return map[key];
    for (var k in map) {
      if (key.slice(-k.length) === k) return map[k];
    }
    return null;
  }

  function fixImg(img) {
    if (!img || img.dataset.pvFixed === '1') return;
    var raw = img.getAttribute('src') || '';
    if (raw.indexOf('data:') === 0) return;
    var hit = pick(imgMap, norm(raw));
    if (hit) {
      img.dataset.pvFixed = '1';
      img.src = hit;
    }
  }

  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') fixImg(t);
  }, true);

  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var hit = pick(jsonMap, norm(url));
      if (hit !== null) {
        return Promise.resolve(new Response(hit, {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        }));
      }
    } catch (e) {}
    return origFetch.apply(this, arguments);
  };

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.tagName === 'IMG') fixImg(root);
    if (root.querySelectorAll) {
      root.querySelectorAll('img').forEach(fixImg);
    }
  }

  document.addEventListener('DOMContentLoaded', function () { scan(document.body); });
  new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      m.addedNodes && m.addedNodes.forEach(scan);
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
`

        return {
          html,
          tags: [
            {
              tag: 'script',
              attrs: { type: 'application/json', id: 'preview-img-assets' },
              children: JSON.stringify(imgMap),
              injectTo: 'body-prepend',
            },
            {
              tag: 'script',
              attrs: { type: 'application/json', id: 'preview-json-assets' },
              children: JSON.stringify(jsonMap),
              injectTo: 'body-prepend',
            },
            {
              tag: 'script',
              children: shim,
              injectTo: 'body-prepend',
            },
          ],
        }
      },
    },
  }
}

export default mergeConfig(
  baseConfig,
  defineConfig({
    base: './',
    define: {
      __PREVIEW_SINGLE__: 'true',
    },
    plugins: [
      viteSingleFile({ removeViteModuleLoader: true }),
      inlinePublicAssets(),
    ],
    build: {
      outDir: 'dist-single',
      emptyOutDir: true,
      assetsInlineLimit: 100000000,
      cssCodeSplit: false,
      chunkSizeWarningLimit: 100000,
    },
  })
)
