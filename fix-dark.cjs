const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Strip existing explicit dark prefixes without touching other spaces
  content = content.replace(/ dark:[a-zA-Z0-9\-\/:]+/g, '');
  content = content.replace(/dark:[a-zA-Z0-9\-\/:]+ /g, '');
  
  // Add dark variants safely
  content = content.replace(/bg-white(?!\/)/g, 'bg-white dark:bg-slate-900');
  content = content.replace(/bg-slate-50(?!\/)/g, 'bg-slate-50 dark:bg-slate-800');
  content = content.replace(/bg-stone-50(?!\/)/g, 'bg-stone-50 dark:bg-slate-900');
  content = content.replace(/border-slate-100(?!\/)/g, 'border-slate-100 dark:border-slate-800');
  content = content.replace(/border-slate-200(?!\/)/g, 'border-slate-200 dark:border-slate-700');
  content = content.replace(/text-slate-900/g, 'text-slate-900 dark:text-white');
  content = content.replace(/text-slate-800/g, 'text-slate-800 dark:text-slate-100');
  content = content.replace(/text-slate-600/g, 'text-slate-600 dark:text-slate-300');
  content = content.replace(/text-slate-500/g, 'text-slate-500 dark:text-slate-400');
  
  fs.writeFileSync(filePath, content);
}
console.log('Done');
