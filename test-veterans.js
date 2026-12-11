const fs=require('node:fs'); const assert=require('node:assert/strict');
const html=fs.readFileSync('veterans.html','utf8');
assert(html.includes('src="veterans.js"'),'Standalone tab enhancement must be loaded');
assert(!html.includes('src="app.js"'),'Hub must not load campus app');
assert(html.includes('id="benefits-contact"'),'Hero certification destination must exist');
assert(html.includes('href="#benefits-contact"'),'Hero routes to certification contact');
assert(html.includes('Deb Geiger'),'User-provided center contact is visible');
console.log('PASS: standalone enhancement, certification route, Deb contact');
