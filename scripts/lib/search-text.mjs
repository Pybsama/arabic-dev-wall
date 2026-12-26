export function normalizeSearchText(text){return String(text).toLowerCase().replace(/[\u064B-\u0652\u0670]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();}
export function profileSearchText(profile){return normalizeSearchText([profile.name,profile.country,profile.tagline,...(profile.stack??[])].filter(Boolean).join(' '));}
export function matchesQuery(profile,query){const q=normalizeSearchText(query);return q===''||profileSearchText(profile).includes(q);}
