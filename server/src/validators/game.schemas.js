import { z } from "zod";

// Expected schema for main word
export const mainWordSchema = z.object({
  word: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Word is required"
          : "Must be a pure string",
    })
    .trim()
    .min(2, { error: "Must contain at least 2 letters" })
    .regex(/^[a-zA-Z]+$/, { error: "Must contain only letters (A-Z)" }),
});

// Expected schema for turn check(mainWord, words)
export const turnSchema = z.object({
  mainWord: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Word is required"
          : "Must be a pure string",
    })
    .trim()
    .min(2, { error: "Must contain at least 2 letters" })
    .regex(/^[a-zA-Z]+$/, { error: "Must contain only letters (A-Z)" }),
  words: z.array(
    z
      .string({
        error: (issue) =>
          issue.input === undefined
            ? "Word is required"
            : "Must be a pure string",
      })
      .trim()
      .regex(/^[a-zA-Z]+$/, { error: "Must contain only letters (A-Z)" }),
    {
      error: (issue) =>
        issue.input === undefined
          ? "Words array is required"
          : "Words must be an array",
    },
  ),
});
