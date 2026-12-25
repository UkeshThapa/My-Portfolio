import {readdirSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile());
for(const f of files){
 const path=f.parentPath+'/'+f.name;
 assert.doesNotMatch(path,/briefs\/|AGENTS\.md|records\.json|\.env$/);
 if(/\.(html|js|xml|json)$/.test(path))assert.doesNotMatch(readFileSync(path,'utf8'),/Example Researcher|Example Research Fund|Example paper recognition|one-bellman-update|anatomical-order/);
}
console.log('Scanned '+files.length+' public files for fixture data and internal documents.');
