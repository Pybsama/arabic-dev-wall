const RE=/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
export function isValidGithubUsername(name){return typeof name==='string'&&RE.test(name)&&!name.includes('--');}
export function githubUrl(name){if(!isValidGithubUsername(name))throw new TypeError('invalid GitHub username: '+name);return 'https://github.com/'+name;}
export function avatarUrl(name,size=160){return githubUrl(name)+'.png?size='+size;}
