import { test } from "node:test";
import assert from "node:assert/strict";
import { findDuplicates } from "./findDuplicates.js";

const keys = ["email", "name"];
const user = (id, email, name) => ({ id, email, name });
const ids = items =>
  findDuplicates(items, keys).map(g => g.map(u => u.id));

test("finds a duplicate pair", () => {
  assert.deepEqual(ids([
    user(1, "a@test.com", "John"),
    user(2, "b@test.com", "Mike"),
    user(3, "a@test.com", "John"),
  ]), [[1, 3]]);
});

test("handles several groups, including triples", () => {
  assert.deepEqual(ids([
    user(1, "a", "A"), user(2, "b", "B"), user(3, "a", "A"),
    user(4, "b", "B"), user(5, "a", "A"),
  ]), [[1, 3, 5], [2, 4]]);
});

test("requires both properties to match", () => {
  assert.deepEqual(ids([
    user(1, "a", "John"), user(2, "a", "Mike"), user(3, "b", "John"),
  ]), []);
});

// Case-sensitivity=true is an arguable requirement:
// update this test and the implementation code if deemed necessary. 
test("is case-sensitive", () => {
  assert.deepEqual(ids([user(1, "a", "John"), user(2, "a", "john")]), []);
});

test("avoids delimiter collisions", () => {
  assert.deepEqual(ids([user(1, "a|b", "c"), user(2, "a", "b|c")]), []);
});

test("handles empty input", () => {
  assert.deepEqual(ids([]), []);
});
