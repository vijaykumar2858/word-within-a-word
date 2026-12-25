import { dictionary } from "./wordList.js";

const mainWord = "smartphone";
const normalizedMainWord = mainWord.toLowerCase();
// const words = ["SMART", "NE", "SMART", "NE", "ART", "A", "A"];
// const words = ["SMART", "SMART", "A", "A"];
const words = [
  "SMART",
  "SMART",
  "A",
  "A",
  "XYZ",
  "XYZ",
  "PHONE",
  "SHONE",
  "ART",
  "smart",
  "ONE",
];

function isWordValid(word) {
  if (dictionary.has(word)) {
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

const result = isWordValid(normalizedMainWord);
// console.log(result);

const duplicateWords = new Set();

function validateWord(word) {
  const normalizedWord = word.toLowerCase();

  // Check minimum length
  if (!(normalizedWord.length >= 2))
    return {
      word: word,
      valid: false,
      reason: "word_too_short",
      message: "Word must contain at least 2 letters.",
    };

  // Check dictionary membership.
  const result = isWordValid(normalizedWord);
  if (!result.valid)
    return {
      word: word,
      valid: false,
      reason: "word_not_found",
      message: "This word is not in our English dictionary.",
    };

  // Check consecutive-letter occurrence.
  if (!normalizedMainWord.includes(normalizedWord))
    return {
      word: word,
      valid: false,
      reason: "not_consecutive",
      message: "The letters must appear consecutively in the main word.",
    };

  // Check whether it already exists in the Set.
  if (duplicateWords.has(normalizedWord)) {
    return {
      word: word,
      valid: false,
      reason: "duplicate_word",
      message: "You have already submitted this word.",
    };
  }
  console.log("Set is ", duplicateWords);
  duplicateWords.add(normalizedWord);

  return {
    word: word,
    valid: true,
    reason: null,
    message: "Valid word.",
  };
}

const final = words.map((word) => {
  const success = validateWord(word);
  console.log(success);
  return success;
});

console.log(final);
