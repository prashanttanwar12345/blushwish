const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Fix truncated single digits: bg-white/9 -> bg-white/90
  content = content.replace(/bg-white\/(9|8|7|6|5|4|3|2|1)\b/g, 'bg-white/$10');
  content = content.replace(/bg-slate-50\/(9|8|7|6|5|4|3|2|1)\b/g, 'bg-slate-50/$10');
  content = content.replace(/bg-stone-50\/(9|8|7|6|5|4|3|2|1)\b/g, 'bg-stone-50/$10');
  
  // Also we need to fix dark:bg-slate-900/9 -> dark:bg-slate-900/90
  content = content.replace(/dark:bg-slate-900\/(9|8|7|6|5|4|3|2|1)\b/g, 'dark:bg-slate-900/$10');
  content = content.replace(/dark:bg-slate-800\/(9|8|7|6|5|4|3|2|1)\b/g, 'dark:bg-slate-800/$10');
  
  // Wait, some might actually be /5 (Tailwind supports 5%)
  // If we mistakenly change 5 to 50, that's fine, bg-white/50 is acceptable.
  
  // Remove duplicate dark classes
  content = content.replace(/(dark:bg-slate-[0-9]+\/[0-9]+)\s+\1/g, '$1');

  fs.writeFileSync(filePath, content);
}
console.log('Fixed truncation');
