import test from 'node:test';import assert from 'node:assert/strict';
import{sortProfiles,lookingForWorkFirst}from'../scripts/lib/card-sort.mjs';
test('sorts by name without mutating input',()=>{const p=[{name:'Ziad'},{name:'Amal'}];assert.deepEqual(sortProfiles(p).map(x=>x.name),['Amal','Ziad']);assert.equal(p[0].name,'Ziad');assert.equal(lookingForWorkFirst([{name:'Amal'},{name:'Ziad',lookingForWork:true}])[0].name,'Ziad');});
