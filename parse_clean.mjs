import fs from 'fs';

const html = fs.readFileSync('raw_site.html', 'utf8');

// Helper to extract text from a slice
function extractBetween(str, startStr, endStr) {
  const start = str.indexOf(startStr);
  if (start === -1) return '';
  const end = str.indexOf(endStr, start + startStr.length);
  if (end === -1) return str.slice(start);
  return str.slice(start, end + endStr.length);
}

console.log('=== HEADER SNIPPET ===');
const headerSnippet = extractBetween(html, '<header', '</header>');
console.log(headerSnippet.substring(0, 3000));

console.log('\n=== HERO SNIPPET (comp-lt8rnhbj) ===');
const heroSnippet = extractBetween(html, 'id="comp-lt8rnhbj"', '</section>');
console.log(heroSnippet.substring(0, 3000));

console.log('\n=== PRODUCTS SNIPPET (comp-lt8rnhbl) ===');
const prodSnippet = extractBetween(html, 'id="comp-lt8rnhbl"', '</section>');
console.log(prodSnippet.substring(0, 3000));

console.log('\n=== VIDEO SNIPPET (comp-lt8rnhbl1) ===');
const vidSnippet = extractBetween(html, 'id="comp-lt8rnhbl1"', '</section>');
console.log(vidSnippet.substring(0, 3000));

console.log('\n=== PHILOSOPHY SNIPPET (comp-lt8rnhbk) ===');
const philSnippet = extractBetween(html, 'id="comp-lt8rnhbk"', '</section>');
console.log(philSnippet.substring(0, 3000));

console.log('\n=== TRUST BADGES SNIPPET (comp-mqe7o5r6) ===');
const trustSnippet = extractBetween(html, 'id="comp-mqe7o5r6"', '</section>');
console.log(trustSnippet.substring(0, 3000));

console.log('\n=== FOOTER SNIPPET (SITE_FOOTER) ===');
const footerSnippet = extractBetween(html, '<footer', '</footer>');
console.log(footerSnippet.substring(0, 3000));
