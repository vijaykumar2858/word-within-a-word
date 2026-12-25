import { dictionary } from "./wordList.js";

const mainWord = "Phone";
const normalizedMainWord = mainWord.toLowerCase();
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

function validateWord(word, duplicateWords) {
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
  // console.log("Set is ", duplicateWords);
  duplicateWords.add(normalizedWord);

  return {
    word: word,
    valid: true,
    reason: null,
    message: "Valid word.",
  };
}

function countScore(result, final) {
  let score = 0;

  if (result.valid) {
    score++;
  }
  const add = final.filter((obj, index) => obj.valid);
  score += add.length;
  // console.log("score:", score);
  return score;
}

// console.log(result);

function checkTurn() {
  const duplicateWords = new Set();
  const result = isWordValid(normalizedMainWord);

  if (!result.valid) {
    return {
      valid: false,
      reason: "word_not_found",
      message: "Invalid main word. Please enter a valid English word.",
      score: 0,
      results: [],
    };
  }

  const final = words.map((word) => {
    const success = validateWord(word, duplicateWords);
    // console.log(success);
    return success;
  });

  // console.log(final);

  const totalscore = countScore(result, final);

  return {
    valid: true,
    reason: null,
    message: "Turn validated successfully.",
    score: totalscore,
    results: final,
  };
}

const finalResult = checkTurn();
console.log(finalResult);
