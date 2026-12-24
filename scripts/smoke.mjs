// Read-only checks against your running, built website and actual MySQL database.
import assert from 'node:assert/strict';
const base=process.env.TEST_URL || 'http://localhost:5000';
async function json(path) { const r=await fetch(base+path); assert.equal(r.status,200,path);return r.json(); }
const health=await json('/api/health');assert.equal(health.status,'ok');
const cats=await json('/api/categories'); assert.ok(cats.length>=7,'Expected seven categories');
for(const cat of cats){for(const kind of ['right','scheme']){const items=await json(`/api/items/${kind}?category=${cat.category_id}`);assert.ok(items.length>0,`${cat.category_name}: ${kind} empty`);}}
for(const p of ['/','/login','/register','/dashboard','/categories','/categories/1','/rights','/schemes','/finder','/admin','/contact','/help']){const r=await fetch(base+p,{headers:{Accept:'text/html'}});assert.equal(r.status,200,p);assert.match(r.headers.get('content-type')||'',/text\/html/);assert.match(await r.text(),/id="root"/);}
for(const p of ['/api/does-not-exist','/assets/does-not-exist.js']){const r=await fetch(base+p);assert.equal(r.status,404,p);}
for(const p of ['/api/auth/me','/api/admin/stats','/api/bookmarks']){const r=await fetch(base+p);assert.equal(r.status,401,p);}
console.log('PASS: database health, category content, deep links, missing asset/API handling and unauthenticated access.');
