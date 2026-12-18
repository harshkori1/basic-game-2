const test = require("node:test");
const assert = require("node:assert/strict");
const { getResult } = require("./game");

// Winning conditions
test("Rock beats scissors", () => {
  assert.equal(getResult("rock", "scissors"), "win");
});

test("Paper beats rock", () => {
  assert.equal(getResult("paper", "rock"), "win");
});

test("Scissors beats paper", () => {
  assert.equal(getResult("scissors", "paper"), "win");
});

// Losing conditions
test("Rock loses to paper", () => {
  assert.equal(getResult("rock", "paper"), "lose");
});

test("Paper loses to scissors", () => {
  assert.equal(getResult("paper", "scissors"), "lose");
});

test("Scissors loses to rock", () => {
  assert.equal(getResult("scissors", "rock"), "lose");
});

// Draw conditions
test("Rock vs rock is a draw", () => {
  assert.equal(getResult("rock", "rock"), "draw");
});

test("Paper vs paper is a draw", () => {
  assert.equal(getResult("paper", "paper"), "draw");
});

test("Scissors vs scissors is a draw", () => {
  assert.equal(getResult("scissors", "scissors"), "draw");
});