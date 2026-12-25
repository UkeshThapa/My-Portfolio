import test from 'node:test';
import assert from 'node:assert/strict';
import {grantStatus} from '../../src/lib/grants';
import type {Grant} from '../../src/lib/portfolio';
test('unconfirmed grant periods and reviewed extensions',()=>{
 const record={start_date:null,end_date:null} as Grant;
 assert.equal(grantStatus(record,'2026-01-01'),null);
 assert.equal(grantStatus({...record,status_override:'Extended'},'2026-01-01'),'Extended');
 assert.throws(()=>grantStatus({...record,start_date:'2026-05-01',end_date:'2026-04-30'},'2026-01-01'));
});

test('month-only periods include the whole end month',()=>{
 const record={start_date:'2024-02-18',end_date:'2024-02'} as Grant;
 assert.equal(grantStatus(record,'2024-02-17'),'Upcoming');
 assert.equal(grantStatus(record,'2024-02-29'),'Active');
 assert.equal(grantStatus(record,'2024-03-01'),'Completed');
});
