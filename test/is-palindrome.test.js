import { test } from "node:test";
import assert from "node:assert/strict";
import { isPalindrome } from "../src/is-palindrome.js";

test("returns true for a single-word palindrome", () => {
  assert.equal(isPalindrome("level"), true);
});

test("returns false for a single word that is not a palindrome", () => {
  assert.equal(isPalindrome("hello"), false);
});

test("ignores case and spaces", () => {
  assert.equal(isPalindrome("Never odd or even"), true);
});

test("returns true for an empty string", () => {
  assert.equal(isPalindrome(""), true);
});

test("returns true for text that is only spaces", () => {
  assert.equal(isPalindrome("   "), true);
});

test("returns false when only the spacing hides a difference", () => {
  assert.equal(isPalindrome("ab ba"), true);
  assert.equal(isPalindrome("ab ca"), false);
});

test("keeps characters outside the basic plane intact", () => {
  assert.equal(isPalindrome("😀"), true);
  assert.equal(isPalindrome("a😀b😀a"), true);
  assert.equal(isPalindrome("😀a"), false);
});

test("rejects values that are not strings", () => {
  assert.throws(() => isPalindrome(7), TypeError);
  assert.throws(() => isPalindrome(null), TypeError);
  assert.throws(() => isPalindrome(undefined), TypeError);
  assert.throws(() => isPalindrome(["a"]), TypeError);
});