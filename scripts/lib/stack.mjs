export function normalizeTag(tag){return String(tag).trim().toLowerCase().replace(/\s+/g,' ');}
export function normalizeStack(stack){if(!Array.isArray(stack))return[];return[...new Set(stack.map(normalizeTag).filter(Boolean))].slice(0,8);}
export function stackProblems(stack){if(!Array.isArray(stack)||stack.length<1||stack.length>8)return['stack must contain 1-8 tags'];return stack.filter(s=>typeof s!=='string'||!s.trim()||s.length>30).map(s=>'invalid stack tag: '+s);}
