const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('raw_site.html', 'utf8');
const $ = cheerio.load(html);

console.log('==============================================');
console.log('EXACT STYLES & LAYOUT EXTRACTION FROM RAW WIX');
console.log('==============================================');

// Extract all style blocks to find specific classes
const styleTexts = [];
$('style').each((_, el) => styleTexts.push($(el).html()));
const fullCss = styleTexts.join('\n');

function findCssRules(selectorPattern) {
  const matches = [];
  const regex = new RegExp(`([^}{]+${selectorPattern}[^}{]*\\{[^}]+\\})`, 'gi');
  let m;
  while ((m = regex.exec(fullCss)) !== null) {
    matches.push(m[1].trim());
  }
  return matches;
}

// 1. Header layout
console.log('\n--- 1. HEADER CLASSES & STYLES ---');
$('#SITE_HEADER [id]').each((_, el) => {
  const id = $(el).attr('id');
  const cls = $(el).attr('class');
  const style = $(el).attr('style');
  console.log(`Header Element #${id} (class: ${cls}) style: ${style}`);
  const rules = findCssRules(id);
  if (rules.length) console.log('  Rules:', rules.slice(0, 3));
});

// 2. Sections
console.log('\n--- 2. SECTIONS BREAKDOWN ---');
$('section').each((i, el) => {
  const id = $(el).attr('id');
  const cls = $(el).attr('class');
  const style = $(el).attr('style');
  console.log(`\nSection [${i}] #${id} class="${cls}" style="${style}"`);
  
  // Find child columns / containers
  $(el).find('[id]').each((_, child) => {
    const cid = $(child).attr('id');
    const ccls = $(child).attr('class') || '';
    const cstyle = $(child).attr('style') || '';
    if (ccls.includes('column') || ccls.includes('strip') || ccls.includes('grid') || cstyle.includes('background') || cstyle.includes('color')) {
      console.log(`   Child #${cid} class="${ccls.substring(0, 50)}" style="${cstyle}"`);
    }
  });

  // Find all text and their styles
  $(el).find('h1, h2, h3, h4, p, span, a, button').each((_, tel) => {
    const text = $(tel).clone().children().remove().end().text().trim();
    if (text) {
      console.log(`   Text <${tel.tagName}> class="${$(tel).attr('class')}" style="${$(tel).attr('style')}": "${text}"`);
    }
  });

  // Find images
  $(el).find('img').each((_, img) => {
    console.log(`   Img: src="${$(img).attr('src')}" srcset="${$(img).attr('srcset') || $(img).attr('srcSet')}" alt="${$(img).attr('alt')}" style="${$(img).attr('style')}"`);
  });
});
