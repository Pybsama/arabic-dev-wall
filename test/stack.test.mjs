import test from 'node:test';import assert from 'node:assert/strict';
import{normalizeStack,stackProblems}from'../scripts/lib/stack.mjs';
test('dedupes and lowercases tags',()=>{assert.deepEqual(normalizeStack([' React ','react','Node  JS','']),['react','node js']);assert.deepEqual(stackProblems(['React']),[]);assert.equal(stackProblems([]).length,1);});
