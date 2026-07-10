const fs = require('fs');

// 1. Fix text colors in index.html
let html = fs.readFileSync('index.html', 'utf-8');

// Replace text-text/XX with text-text/XX dark:text-darkText/XX
html = html.replace(/text-text\/(\d+)/g, 'text-text/$1 dark:text-darkText/$1');
// Replace standalone text-text with text-text dark:text-darkText
html = html.replace(/\btext-text\b(?!\/)/g, 'text-text dark:text-darkText');

// Remove custom cursor from index.html
html = html.replace('<div id="custom-cursor" class="hidden lg:block"></div>', '');

fs.writeFileSync('index.html', html);

// 2. Remove custom cursor from main.js
let js = fs.readFileSync('./assets/js/main.js', 'utf-8');
const cursorLogicRegex = /\/\/ --- Custom Cursor \(Desktop only\) ---[\s\S]*?\/\/ --- Dark Mode Toggle ---/;
js = js.replace(cursorLogicRegex, '// --- Dark Mode Toggle ---');
fs.writeFileSync('./assets/js/main.js', js);

// 3. Remove custom cursor from input.css
let css = fs.readFileSync('./src/input.css', 'utf-8');
const cursorCssRegex = /\/\* Custom Cursor \*\/[\s\S]*?\/\* Loading Screen \*\//;
css = css.replace(cursorCssRegex, '/* Loading Screen */');
fs.writeFileSync('./src/input.css', css);

console.log('Fixes applied successfully.');
