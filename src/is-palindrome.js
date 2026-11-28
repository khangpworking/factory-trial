// Reports whether text reads the same in both directions, ignoring case and spaces.
export function isPalindrome(text) {
  if (typeof text !== "string") {
    throw new TypeError("text must be a string");
  }

  const normalized = text.toLowerCase().replace(/\s+/g, "");
  const reversed = Array.from(normalized).reverse().join("");
  return normalized === reversed;
}