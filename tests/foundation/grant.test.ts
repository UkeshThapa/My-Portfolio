import test from 'node:test';
import assert from 'node:assert/strict';
import {grantStatus} from '../../src/lib/grants';
import type {Grant} from '../../src/lib/portfolio';
test('end date is inclusive',()=>{
 const g={start_date:'2025-01-01',end_date:'2025-01-02'} as Grant;
 assert.equal(grantStatus(g,'2025-01-02'),'Active');
 assert.equal(grantStatus(g,'2025-01-03'),'Completed');
});
