import fs from 'fs';

const html = fs.readFileSync('raw_site.html', 'utf8');

// Find all CSS rules for specific components
const ids = [
  'SITE_HEADER',
  'comp-m292tjql',
  'comp-m29364hk',
  'comp-m28qdpta',
  'comp-mouhgcf1',
  'comp-mp566h5h',
  'comp-jqm6p3fl',
  'comp-jx00e3f6',
  'comp-m28yofgk',
  'comp-m28z1dt0',
  'comp-lt8rnhbj',
  'comp-mopy6zpa',
  'comp-mopy6zpa2',
  'comp-lt8rnhbl',
  'comp-lt8rnhbl1',
  'comp-jl53vn53',
  'comp-lt8rnhbk',
  'comp-joquzgad',
  'comp-jl53vn26',
  'SITE_FOOTER',
  'comp-mqe7o5r6',
  'comp-jkwgukha'
];

ids.forEach(id => {
  console.log(`\n================ ID: #${id} ================`);
  let idx = 0;
  while (true) {
    const matchIdx = html.indexOf(id, idx);
    if (matchIdx === -1) break;
    // Check if it is within a style block
    const prevStyle = html.lastIndexOf('<style', matchIdx);
    const nextStyleEnd = html.indexOf('</style>', matchIdx);
    const nextTag = html.indexOf('<', matchIdx);
    
    if (prevStyle !== -1 && nextStyleEnd !== -1 && nextStyleEnd > matchIdx && prevStyle < matchIdx) {
      // Find the rule enclosing this
      const ruleStart = html.lastIndexOf('{', matchIdx);
      const selStart = html.lastIndexOf('}', ruleStart);
      const ruleEnd = html.indexOf('}', matchIdx);
      if (ruleStart !== -1 && ruleEnd !== -1) {
        console.log('CSS:', html.substring(selStart + 1, ruleEnd + 1).replace(/\s+/g, ' ').trim());
      }
    }
    idx = matchIdx + id.length;
  }
});
