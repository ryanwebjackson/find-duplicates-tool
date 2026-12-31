const users = [
  { id: 1, email: "a@test.com", name: "A" },
  { id: 2, email: "b@test.com", name: "B" },
  { id: 3, email: "a@test.com", name: "A" },
  { id: 4, email: "c@test.com", name: "B" }
];

console.log(findDuplicates(users, ["email", "name"]));
