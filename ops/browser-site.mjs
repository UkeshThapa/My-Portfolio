// Build a disposable copy with reviewed-for-test records, then serve only its static output.
import {cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, symlinkSync, writeFileSync} from 'node:fs';
import {resolve, join, sep, extname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createServer} from 'node:http';
import {stringify} from 'yaml';
mkdirSync('.tmp',{recursive:true});
const stage=mkdtempSync(resolve('.tmp/browser-'));
const base=process.env.TEST_BASE || '/portfolio';
for(const path of ['src','public','astro.config.mjs','ops/sitemap.mjs','tsconfig.json','package.json','tests/preview']) cpSync(path,join(stage,path),{recursive:true});
symlinkSync(resolve('node_modules'),join(stage,'node_modules'),'dir');
const data=JSON.parse(readFileSync('tests/preview/records.json','utf8'));
for(const [name,records] of [['publications',data.papers],['grants',data.grants]]){
  writeFileSync(join(stage,'src/data/generated',name+'.json'),JSON.stringify(records.map(r=>({...r,draft:false}))));
}
writeFileSync(join(stage,'src/data/awards.yaml'),stringify(data.awards.map(a=>({...a,draft:false}))));
writeFileSync(join(stage,'src/data/highlights.yaml'),stringify({publication_ids:data.selectedIds}));
writeFileSync(join(stage,'src/data/under-review.yaml'),stringify([
  {id:'review-example',title:'Manuscript cleared for listing',authors:['Example Researcher'],draft:false},
  {id:'private-example',title:'Unlisted manuscript fixture',authors:['Example Researcher'],draft:true}
]));
for(const collection of ['blog','research','teaching']){
  const source='tests/preview/'+collection;
  for(const file of readdirSync(source)){
    let content=readFileSync(join(source,file),'utf8').replace(/^draft: true$/m,'draft: false');
    if(collection==='teaching') content=content.replace('youtube_id: null','youtube_id: "ExampleID01"');
    writeFileSync(join(stage,'src/content',collection,file),content);
  }
}
const build=spawnSync(process.execPath,[resolve('node_modules/astro/astro.js'),'build'],{cwd:stage,stdio:'inherit',env:{...process.env,PORTFOLIO_PREVIEW:'',PORTFOLIO_BASE:base,ASTRO_TELEMETRY_DISABLED:'1'}});
if(build.status!==0) process.exit(build.status||1);
const dist=join(stage,'dist');
const prefix=base==='/'?'':base.replace(/\/$/,'');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2'};
createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const relative=pathname.slice(prefix.length);
  let file=resolve(dist,'.'+relative);
  if(!(pathname===prefix||pathname.startsWith(prefix+'/')) || !(file===dist||file.startsWith(dist+sep))){res.writeHead(404).end();return;}
  if(existsSync(file)&&statSync(file).isDirectory()) file=join(file,'index.html');
  const status=existsSync(file)?200:404;
  if(status===404) file=join(dist,'404.html');
  res.writeHead(status,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(readFileSync(file));
}).listen(Number(process.env.TEST_PORT||4319),'127.0.0.1');
