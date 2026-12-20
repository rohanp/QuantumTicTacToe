const esbuild = require('esbuild');
const fs = require('node:fs');
const path = require('node:path');

const out = path.join(__dirname, 'dist');
fs.mkdirSync(out, { recursive: true });
for (const name of fs.readdirSync(out))
  if (/^game-[A-Z0-9]+\.(js|css)$/.test(name)) fs.unlinkSync(path.join(out, name));
const result = esbuild.buildSync({
  absWorkingDir: __dirname,
  entryPoints: { game: 'entry.jsx' },
  outdir: out,
  entryNames: '[name]-[hash]',
  bundle: true,
  minify: true,
  metafile: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.js': 'jsx' },
  alias: { assert: path.join(__dirname, 'browser-assert.cjs') },
  nodePaths: [path.join(__dirname, 'node_modules')],
});
const basename = ext => path.basename(Object.keys(result.metafile.outputs).find(file => file.endsWith(ext)));
const html = fs.readFileSync(path.join(__dirname, 'index.template.html'), 'utf8')
  .replace('%%JAVASCRIPT%%', basename('.js'))
  .replace('%%STYLESHEET%%', basename('.css'));
for (const file of ['index.html', 'offline.html']) fs.writeFileSync(path.join(out, file), html);
fs.writeFileSync(path.join(out, '_redirects'), '/ /offline 302\n/g/* /offline 302\n');
fs.copyFileSync(path.join(__dirname, '../build/favicon.ico'), path.join(out, 'favicon.ico'));
