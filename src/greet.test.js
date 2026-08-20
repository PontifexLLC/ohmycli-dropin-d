import { test } from "node:test";
import assert from "node:assert/strict";
import { greet } from "./greet.js";

test("greet default", () => {
  assert.equal(greet(), "hello, world");
});

test("greet named", () => {
  assert.equal(greet("qwen"), "hello, qwen");
});
