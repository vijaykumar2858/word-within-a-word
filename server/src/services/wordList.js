// Responsibility: Load and maintain the application's English word list.

import fs from "node:fs/promises";

async function mergeWordFiles(filePath1, filePath2) {
  const text1 = await fs.readFile(filePath1, "utf-8");
  const text2 = await fs.readFile(filePath2, "utf-8");

  const word = `${text1}\n${text2}`
    .split(/\r?\n/)
    .map((word) => word.trim().toLowerCase())
    .filter(Boolean);

  return new Set(word);
}

export const dictionary = await mergeWordFiles(
  "data/enable1.txt",
  "data/additions.txt",
);

// console.log(`Total unique words: ${dictionary.size}`);
// console.log(dictionary.has("xyzpqr")); // true or false


