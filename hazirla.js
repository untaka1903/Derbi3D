// oyun.html -> www/index.html (Three.js oyunun içine alınır, internetsiz çalışır)
const fs = require('fs');
let html = fs.readFileSync('oyun.html', 'utf8');
html = html.replace(/^\s*```html\s*/, '').replace(/```\s*$/, '');
html = html.replace(/<script>window\.THREE \|\| document\.write.*\r?\n/g, '');
html = html.replace(/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js/, 'three.min.js');
if (!html.includes('src="three.min.js"')) throw new Error('oyun.html içinde Three.js satırı bulunamadı');
fs.mkdirSync('www', { recursive: true });
fs.writeFileSync('www/index.html', html);
fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
