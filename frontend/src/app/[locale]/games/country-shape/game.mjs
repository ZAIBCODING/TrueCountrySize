import shapes from './shapes.json';
export const levels=['easy','medium','hard'];
const easy=new Set('CA US MX BR AR CL GB IT FR ES DE PT NO SE FI IS RU CN IN JP KR AU NZ ZA EG SA TR GR ID MG CU'.split(' '));
const medium=new Set('CO PE VE BO UY PY EC IE PL UA RO BG HU AT CH NL BE DK CZ SK HR RS AL MA DZ TN LY SD ET KE TZ NG GH SN SO PK BD LK NP TH VN KH MY PH MN KZ IR IQ IL SY JO OM YE'.split(' '));
export const pools={easy:shapes.filter(c=>easy.has(c.code)),medium:shapes.filter(c=>medium.has(c.code)),hard:shapes.filter(c=>!easy.has(c.code)&&!medium.has(c.code))};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function draw(pool,previous){const target=shuffle(pool.filter(c=>c.code!==previous))[0]||pool[0];const regional=shapes.filter(c=>c.code!==target.code&&c.region===target.region);const others=shapes.filter(c=>c.code!==target.code);const candidates=pool===pools.easy?shuffle(others):[...shuffle(regional),...shuffle(others)];const unique=[...new Map(candidates.map(c=>[c.code,c])).values()];return {target,index:target.code,options:shuffle([target,...unique.slice(0,3)])}}
