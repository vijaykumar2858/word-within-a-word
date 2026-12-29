// Responsibility: Game validation and scoring logic

import { dictionary } from "./wordList.js";

export function isWordValid(word) {
  const normalizedWord = word.toLowerCase();
  if (dictionary.has(normalizedWord)) {
    return {
      valid: true,
      reason: null,
      message: null,
    };
  }
  return {
    valid: false,
    reason: "word_not_found",
    message: "This word was not found in our English dictionary.",
  };
}

function validateWord(word, duplicateWords, normalizedMainWord) {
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

  // check Main-word exclusion.
  if (normalizedMainWord === normalizedWord) {
    return {
      word: word,
      valid: false,
      reason: "main_word_not_allowed",
      message: "You cannot submit main word.",
    };
  }

  // Check consecutive-letter occurrence.
  if (!normalizedMainWord.includes(normalizedWord))
    return {
      word: word,
      valid: false,
      reason: "not_consecutive",
      message: "The letters must appear consecutively in the main word.",
    };

  // Check Duplicate detection
  if (duplicateWords.has(normalizedWord)) {
    return {
      word: word,
      valid: false,
      reason: "duplicate_word",
      message: "You have already submitted this word.",
    };
  }

  // Add valid word to duplicate Set.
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
  return score;
}

export function checkTurn(mainWord, words) {
  const normalizedMainWord = mainWord.toLowerCase();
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
    const success = validateWord(word, duplicateWords, normalizedMainWord);
    return success;
  });

  const totalscore = countScore(result, final);

  return {
    valid: true,
    reason: null,
    message: "Turn validated successfully.",
    score: totalscore,
    results: final,
  };
}
