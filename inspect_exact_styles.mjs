import fs from 'fs';

const html = fs.readFileSync('raw_site.html', 'utf8');

// Find all style tags and extract CSS
const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n');

function findCssRules(pattern) {
  const matches = [];
  const regex = new RegExp(`([^}{]*${pattern}[^}{]*\\{[^}]+\\})`, 'gi');
  let m;
  while ((m = regex.exec(styles)) !== null) {
    matches.push(m[1].replace(/\s+/g, ' ').trim());
  }
  return matches;
}

const out = [];

out.push('=== 1. COLOR VARIABLES & VALUES ===');
const cssVars = [...styles.matchAll(/(--(?:color|wix-color|font)[a-zA-Z0-9_-]*\s*:\s*[^;{}]+;)/gi)].map(m => m[1]);
cssVars.slice(0, 50).forEach(v => out.push(v));

out.push('\n=== 2. HEADER & STRIPS CSS ===');
['SITE_HEADER', 'comp-m29364hk', 'comp-m28qdpta', 'comp-m292tjql', 'comp-lt8rnhbj', 'comp-mopy6zpa', 'comp-mopy6zpa2', 'comp-lt8rnhbl', 'comp-lt8rnhbl1', 'comp-jl53vn53', 'comp-lt8rnhbk', 'comp-joquzgad', 'comp-jl53vn26', 'SITE_FOOTER'].forEach(id => {
  out.push(`\n--- ID: #${id} ---`);
  const rules = findCssRules(id);
  rules.forEach(r => out.push('  Rule: ' + r));
});

// Let's also find all background-color or background rules
out.push('\n=== 3. ALL BACKGROUND DEFINITIONS IN CSS ===');
const bgRules = [...styles.matchAll(/(\.[a-zA-Z0-9_-]+[^{]*\{[^}]*background[^}]*\})/gi)].map(m => m[1].replace(/\s+/g, ' ').trim());
bgRules.slice(0, 40).forEach(r => out.push(r));

fs.writeFileSync('exact_styles_report.txt', out.join('\n'));
console.log('Done! Wrote exact_styles_report.txt');
