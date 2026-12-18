import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build as viteBuild } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tmpOutDir = path.resolve(rootDir, '.tmp_mobile_build');
const outHtmlPath = path.resolve(rootDir, 'Island-Watch-Mobile.html');

async function main() {
  if (fs.existsSync(tmpOutDir)) {
    fs.rmSync(tmpOutDir, { recursive: true, force: true });
  }

  await viteBuild({
    root: rootDir,
    configFile: false,
    plugins: [react(), tailwindcss()],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': rootDir,
      },
    },
    build: {
      outDir: tmpOutDir,
      emptyOutDir: true,
      assetsInlineLimit: 100000000,
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          format: 'iife',
          inlineDynamicImports: true,
          entryFileNames: 'bundle.js',
          assetFileNames: 'bundle.[ext]',
        },
      },
    },
  });

  const jsPath = path.join(tmpOutDir, 'bundle.js');
  const cssPath = path.join(tmpOutDir, 'bundle.css');
  const indexHtmlPath = path.join(rootDir, 'index.html');

  const jsCode = fs.readFileSync(jsPath, 'utf8').replace(/<\/script/gi, '<\\/script');
  const cssCode = fs.existsSync(cssPath)
    ? fs.readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style')
    : '';

  const artDir = path.join(rootDir, 'public', 'art');
  const inlineAssets = {};
  for (const entry of fs.readdirSync(artDir)) {
    const full = path.join(artDir, entry);
    if (fs.statSync(full).isFile() && entry.toLowerCase().endsWith('.png')) {
      const b64 = fs.readFileSync(full).toString('base64');
      inlineAssets[entry] = `data:image/png;base64,${b64}`;
    }
  }

  const assetsScript = `window.__ISLAND_WATCH_INLINE_ASSETS__=${JSON.stringify(inlineAssets)};`;

  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  html = html.replace(
    /<script\s+type="module"\s+src="\/src\/main\.tsx"\s*><\/script>/i,
    ''
  );
  html = html.replace('</head>', () => `<style>${cssCode}</style>\n  </head>`);
  html = html.replace(
    '</body>',
    () => `<script>${assetsScript}</script>\n<script>${jsCode}</script>\n  </body>`
  );

  fs.writeFileSync(outHtmlPath, html, 'utf8');
  fs.rmSync(tmpOutDir, { recursive: true, force: true });

  const stats = fs.statSync(outHtmlPath);
  console.log(
    `Built ${outHtmlPath} (${(stats.size / (1024 * 1024)).toFixed(2)} MB, ${Object.keys(inlineAssets).length} inline sprites)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
