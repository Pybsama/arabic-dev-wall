import test from 'node:test';import assert from 'node:assert/strict';
import{profileStats}from'../scripts/lib/profile-stats.mjs';
test('counts countries, stack, and job seekers',()=>{const s=profileStats([{country:'Egypt',stack:['React'],lookingForWork:true},{country:'Egypt',stack:['react','Node']}]);assert.equal(s.total,2);assert.equal(s.lookingForWork,1);assert.deepEqual(s.byCountry,[['Egypt',2]]);assert.deepEqual(s.topStack[0],['react',2]);});
