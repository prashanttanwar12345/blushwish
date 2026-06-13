const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/bg-white\/([0-9]+)(?! dark:bg-slate-900)/g, 'bg-white/$1 dark:bg-slate-900/$1');
  content = content.replace(/bg-slate-50\/([0-9]+)(?! dark:bg-slate-800)/g, 'bg-slate-50/$1 dark:bg-slate-800/$1');
  content = content.replace(/bg-stone-50\/([0-9]+)(?! dark:bg-slate-900)/g, 'bg-stone-50/$1 dark:bg-slate-900/$1');

  fs.writeFileSync(filePath, content);
}
console.log('Fixed transparency');
