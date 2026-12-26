import{normalizeStack}from'./stack.mjs';
function countBy(values){const map=new Map();for(const v of values)if(v)map.set(v,(map.get(v)??0)+1);return[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));}
export function profileStats(profiles){return{total:profiles.length,lookingForWork:profiles.filter(p=>p.lookingForWork).length,byCountry:countBy(profiles.map(p=>p.country)),topStack:countBy(profiles.flatMap(p=>normalizeStack(p.stack)))};}
