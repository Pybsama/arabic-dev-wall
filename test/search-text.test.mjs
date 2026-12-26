import test from 'node:test';import assert from 'node:assert/strict';
import{normalizeSearchText,matchesQuery}from'../scripts/lib/search-text.mjs';
test('matches Arabic text ignoring hamza and diacritics',()=>{assert.equal(normalizeSearchText('أَحْمَد'),'احمد');assert.equal(matchesQuery({name:'أحمد',country:'Egypt',stack:['React']},'احمد'),true);assert.equal(matchesQuery({name:'Sara',stack:[]},'react'),false);});
