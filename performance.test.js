import { findDuplicates } from "./findDuplicates.js";

function makeUsers(n) {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    email: `user${i % (n / 2)}@test.com`, // each email appears twice
    name: `Name${i % (n / 2)}`
  }));
}

for (const n of [10_000, 100_000, 1_000_000]) {
  const data = makeUsers(n);
  findDuplicates(data, ["email", "name"]); // warm-up
  const start = performance.now();
  const result = findDuplicates(data, ["email", "name"]);
  const ms = performance.now() - start;
  console.log(n, `${ms.toFixed(1)} ms`, `groups: ${result.length}`);
}
