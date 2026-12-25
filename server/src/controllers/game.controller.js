// Responsibility: Receive request data and call game logic

import { checkTurn, isWordValid } from "../services/wordChecker.js";

export function checkMainWord(req, res) {
  const result = isWordValid(req.body.word);
  res.status(200).json(result);
}

export function findTurn(req, res) {
  const result = checkTurn(req.body.mainWord, req.body.words);
  res.status(200).json(result);
}
