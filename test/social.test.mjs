import test from 'node:test';import assert from 'node:assert/strict';
import{isBareUsername,socialUrl,socialLinks}from'../scripts/lib/social.mjs';
test('builds URLs only from bare usernames',()=>{assert.equal(isBareUsername('mohmad'),true);assert.equal(isBareUsername('@mohmad'),false);assert.equal(socialUrl('twitter','mohmad'),'https://x.com/mohmad');assert.deepEqual(socialLinks({twitter:'a'}),[['twitter','https://x.com/a']]);});
