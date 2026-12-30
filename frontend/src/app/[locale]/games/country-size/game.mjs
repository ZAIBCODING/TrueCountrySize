export const levels = ['easy', 'medium', 'hard'];
export function buildPools(countries) {
  const pools = Object.fromEntries(levels.map(level => [level, []]));
  for (let i = 0; i < countries.length; i++) for (let j = i + 1; j < countries.length; j++) {
    const a = countries[i], b = countries[j];
    if (a.area === b.area) continue;
    const ratio = Math.max(a.area,b.area)/Math.min(a.area,b.area);
    const level = ratio >= 3 ? 'easy' : ratio >= 1.3 ? 'medium' : 'hard';
    pools[level].push([a,b]);
  }
  return pools;
}
export function draw(pool, previous, random = Math.random) {
  if (!pool.length) return null;
  let index = Math.floor(random()*pool.length);
  if (pool.length > 1 && index === previous) index = (index + 1 + Math.floor(random()*(pool.length-1))) % pool.length;
  const pair = pool[index];
  return {index, options: random() < .5 ? [...pair] : [pair[1],pair[0]]};
}
