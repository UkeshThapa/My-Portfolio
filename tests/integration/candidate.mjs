import assert from 'node:assert/strict';
import {cpSync,existsSync,mkdirSync,mkdtempSync,readFileSync,symlinkSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {parse,stringify} from 'yaml';
mkdirSync('.tmp',{recursive:true});
const stage=mkdtempSync(resolve('.tmp/candidate-site-'));
const file=p=>join(stage,p);
for(const p of ['src','public','tests/preview','tests/fixtures','astro.config.mjs','ops/sitemap.mjs','package.json','tsconfig.json'])cpSync(p,file(p),{recursive:true});
symlinkSync(resolve('node_modules'),file('node_modules'),'dir');
const overrides=file('tests/fixtures/publications.yaml');
const manual=parse(readFileSync(overrides,'utf8'));
Object.assign(manual[0],{title:'Reviewed fixture correction',year:2022});
writeFileSync(overrides,stringify(manual));
execFileSync('uv',['run','python','scripts/sync.py','--fixtures',file('tests/fixtures'),'--output',file('candidate')]);
for(const name of ['grants','publications','meta'])cpSync(file('candidate/'+name+'.json'),file('src/data/generated/'+name+'.json'));
assert.doesNotMatch(readFileSync(file('candidate/grants.json'),'utf8'),/public_amount/);
writeFileSync(file('src/data/awards.yaml'),'[]');
writeFileSync(file('src/data/highlights.yaml'),'publication_ids: [fixture-paper]');
for(const [slug,date,draft] of [['qa-draft','2020-01-01',true],['qa-future','2999-01-01',false]]){
 const post=readFileSync('tests/preview/blog/example.md','utf8').replace(/slug: one-bellman-update/, 'slug: '+slug).replace(/course_slug:.*/, 'course_slug: null').replace(/published:.*/, 'published: "'+date+'"').replace('draft: true','draft: '+draft);
 writeFileSync(file('src/content/blog/'+slug+'.md'),post);
}
execFileSync(process.execPath,[resolve('node_modules/astro/astro.js'),'build'],{cwd:stage,env:{...process.env,PORTFOLIO_BASE:'/portfolio',PORTFOLIO_SITE:'https://portfolio.example',PORTFOLIO_PREVIEW:'',ASTRO_TELEMETRY_DISABLED:'1'},stdio:'pipe'});
for(const route of ['','publications/','publications/fixture-paper/','cv/'])assert.match(readFileSync(file('dist/'+route+'index.html'),'utf8'),/Reviewed fixture correction/);
assert.match(readFileSync(file('dist/publications/index.html'),'utf8'),/year-2022/);
for(const slug of ['qa-draft','qa-future']){
 assert.equal(existsSync(file('dist/blog/'+slug)),false);
 assert.ok(!readFileSync(file('dist/blog/index.html'),'utf8').includes(slug));
}
const sitemap=readFileSync(file('dist/sitemap.xml'),'utf8');
assert.match(sitemap,/https:\/\/portfolio\.example\/portfolio\/publications\/fixture-paper/);
assert.doesNotMatch(sitemap,/qa-draft|qa-future|portfolio\/portfolio|404/);
console.log('Importer candidate passed archive, homepage, CV, amount and article-visibility checks.');
