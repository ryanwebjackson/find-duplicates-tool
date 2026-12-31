export function findDuplicates(items, keys) {
  const groups = new Map();
  for (const item of items) {
    const key = JSON.stringify(keys.map(k => item[k]));
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return [...groups.values()].filter(group => group.length > 1);
}
