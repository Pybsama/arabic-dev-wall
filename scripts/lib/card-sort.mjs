const collator=new Intl.Collator(['ar','en'],{sensitivity:'base'});
export function compareProfiles(a,b){return collator.compare(a.name??'',b.name??'')||collator.compare(a.github??'',b.github??'');}
export function sortProfiles(profiles){return[...profiles].sort(compareProfiles);}
export function lookingForWorkFirst(profiles){return[...profiles].sort((a,b)=>Number(b.lookingForWork===true)-Number(a.lookingForWork===true)||compareProfiles(a,b));}
