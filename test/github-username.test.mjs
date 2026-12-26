import test from 'node:test';import assert from 'node:assert/strict';
import{isValidGithubUsername,githubUrl,avatarUrl}from'../scripts/lib/github-username.mjs';
test('validates usernames like GitHub',()=>{assert.equal(isValidGithubUsername('mohmad-dev'),true);assert.equal(isValidGithubUsername('-bad'),false);assert.equal(isValidGithubUsername('a--b'),false);assert.equal(githubUrl('mohmad-dev'),'https://github.com/mohmad-dev');assert.match(avatarUrl('mohmad-dev'),/size=160/);});
