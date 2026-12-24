import { dictionary } from "./wordList.js";

const main = "SMARTPHONE";

function isWordValid(word) {
  if (dictionary.has(word.toLowerCase())) {
    return {
      valid: true,
      reason: null,
    };
  }
  return {
    valid: false,
    reason: "word_not_found",
  };
}

const result = isWordValid(main);
console.log(result);
