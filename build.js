/* Build a single-file GitHub Pages release from the source files.
   Usage: node build.js  →  dist/index.html (+ dist/.nojekyll) */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');

const cssTag = '<link rel="stylesheet" href="css/styles.css">';
const jsTag = '<script src="js/app.js"></script>';

if (!html.includes(cssTag) || !html.includes(jsTag)) {
  throw new Error('Could not find asset tags in index.html — check the source file.');
}

const out = html
  .replace(cssTag, () => `<style>\n/* Inlined by build.js from css/styles.css */\n${css}\n</style>`)
  .replace(jsTag, () => `<script>\n/* Inlined by build.js from js/app.js */\n${js.replace(/<\/script>/gi, '<\\/script>')}\n</script>`);

fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'index.html'), out, 'utf8');
fs.writeFileSync(path.join(dist, '.nojekyll'), '', 'utf8');

console.log(`Built dist/index.html (${(Buffer.byteLength(out) / 1024).toFixed(1)} KB) with CSS and JS inlined.`);
