export function isBareUsername(value){return typeof value==='string'&&value.length>0&&!/[\s/]/.test(value)&&!value.startsWith('@');}
export function socialUrl(network,username){if(!isBareUsername(username))return null;const base={twitter:'https://x.com/',linkedin:'https://www.linkedin.com/in/'}[network];return base?base+username:null;}
export function socialLinks(profile){return['twitter','linkedin'].map(n=>[n,socialUrl(n,profile[n])]).filter(([,url])=>url);}
