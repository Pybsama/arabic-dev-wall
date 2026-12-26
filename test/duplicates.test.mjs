import test from 'node:test';import assert from 'node:assert/strict';
import{findDuplicateUsernames,duplicateNames}from'../scripts/lib/duplicates.mjs';
test('detects duplicates case-insensitively',()=>{const p=[{github:'A',name:'Sara'},{github:'a',name:'sara'},{github:'b',name:'Omar'}];assert.deepEqual(findDuplicateUsernames(p),['a']);assert.deepEqual(duplicateNames(p),['sara']);});
