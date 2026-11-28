# Goal
Add `isPalindrome(text)` for the request "Thử reviewer mới" (live test of the agent reviewer, #49).

## Files it may change
- `src/is-palindrome.js` (new)
- `test/is-palindrome.test.js` (new)

## Acceptance checks
- `npm test` exits 0.
- `isPalindrome('level')` gives `true`; `isPalindrome('hello')` gives `false`.
- Case and spaces are ignored: `isPalindrome('Never odd or even')` gives `true`.
- `isPalindrome('')` gives `true`.
- A value that is not a string throws a `TypeError`.

## What not to do
- Do not add dependencies.
- Do not change any other module or its tests.
