import test from 'node:test';
import assert from 'node:assert/strict';
import {byDate,citation,fold,honors,resources,yearOrder} from '../../src/features/papers/archive';
import type {Award,Paper} from '../../src/lib/portfolio';
const paper:Paper={id:'p',slug:'p',year:2024,title:'Évidence',doi:null,venue:null,draft:false,authors:[{name:'B'},{name:'A'}]};
test('search supports unaccented text; citations preserve byline order',()=>{
 assert.equal(fold(' Évidence'),'evidence');
 assert.equal(citation(paper),'B, A. (2024). Évidence');
});
test('year and paper sort leave unknown dates last in both directions',()=>{
 for(const oldest of [true,false]){
   assert.equal(['2024','unknown','2025'].sort((a,b)=>yearOrder(a,b,oldest)).at(-1),'unknown');
   assert.equal(byDate(paper,{...paper,published:'2024-03-04'},oldest),1);
   assert.ok(byDate(paper,{...paper,id:'z'},oldest)<0);
 }
});
test('recognition requires the exact paper id and unsafe resource links are omitted',()=>{
 assert.equal(honors(paper,[{paper_id:'extension'},{paper_id:'p'}] as Award[]).length,1);
 assert.deepEqual(resources({...paper,code_url:'javascript:alert(1)',full_text:'https://example.org/p'}),[{label:'Full text',href:'https://example.org/p'}]);
});
