const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('raw_site.html', 'utf8');
const $ = cheerio.load(html);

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

const out = [];

// 1. Header layout
out.push('=================== 1. HEADER ===================');
$('#SITE_HEADER').each((_, el) => {
  out.push('Header outer HTML snippet:');
  out.push($.html(el).substring(0, 1500));
});

// Let's find all color and background styles in header
const headerRules = findCssRules('SITE_HEADER|comp-m29364hk|comp-m28qdpta|comp-m292tjql');
out.push('Header CSS rules: ' + headerRules.length);
headerRules.slice(0, 15).forEach(r => out.push('  CSS: ' + r));

// 2. Sections
out.push('\n=================== 2. SECTIONS ===================');
$('section').each((i, el) => {
  const id = $(el).attr('id') || '';
  const cls = $(el).attr('class') || '';
  out.push(`\n--- Section #${i} [${id}] (class="${cls}") ---`);
  
  // Find background colors / images in CSS for this section id
  if (id) {
    const rules = findCssRules(id);
    rules.forEach(r => out.push('   CSS rule: ' + r));
  }

  // Children strips and columns
  $(el).find('div[class*="column"], div[id*="comp-"]').each((_, col) => {
    const cid = $(col).attr('id') || '';
    const ccls = $(col).attr('class') || '';
    if (cid && (ccls.includes('column') || ccls.includes('strip') || ccls.includes('Container'))) {
      const crules = findCssRules(cid);
      if (crules.length) {
        out.push(`     Col #${cid} (${ccls.substring(0, 30)}):`);
        crules.forEach(r => out.push('       ' + r));
      }
    }
  });

  // Text contents
  $(el).find('h1, h2, h3, h4, p, span, a, button').each((_, tel) => {
    const text = $(tel).clone().children().remove().end().text().trim();
    const fullText = $(tel).text().replace(/\s+/g, ' ').trim();
    const tag = tel.tagName.toLowerCase();
    const tcls = $(tel).attr('class') || '';
    if (fullText && (tag.startsWith('h') || tag === 'p' || tag === 'a' || tag === 'button')) {
      out.push(`   <${tag} class="${tcls}"> ${fullText}`);
    }
  });

  // Images
  $(el).find('img').each((_, img) => {
    out.push(`   <img> src="${$(img).attr('src')}" srcset="${$(img).attr('srcset') || $(img).attr('srcSet')}" alt="${$(img).attr('alt')}"`);
  });
});

fs.writeFileSync('exact_styles_report.txt', out.join('\n'));
console.log('Saved exact_styles_report.txt');
