import { NumberMerge } from "./numberMerge.js";

const canvas = document.getElementById("game-canvas");
const scorePoints = document.getElementById("score-points");
const scoreRecord = document.getElementById("score-record");
const ctx = canvas.getContext("2d");
const newGameButton = document.getElementById("new-game-button");

const numberMerge = new NumberMerge(ctx, scorePoints, scoreRecord);

newGameButton.addEventListener("click", () => {
  numberMerge.startGame();
});
