export class NumberMerge {
  ctx;
  playingField;
  numberOfPoints;
  viewPoints;
  scoreRecord;

  constructor(ctx, viewPoints, scoreRecord) {
    this.ctx = ctx;
    this.viewPoints = viewPoints;
    this.scoreRecord = scoreRecord;
    this.numberOfPoints = 0;
    this.controller();
    this.updateRecord(this.numberOfPoints);
  }

  startGame() {
    let isSure = true;
    if (this.numberOfPoints > 0) {
      isSure = confirm(
        "Вы уверены что хотите начать новую игру? Весь прогресс скинеться."
      );
    }

    if (isSure) {
      this.playingField = Array.from({ length: 4 }, () => Array(4).fill(0));
      this.numberOfPoints = 0;
      this.addPoints(this.numberOfPoints);
      this.randomCell();
      this.randomCell();
      this.drawCells();
    }
  }

  finishGame() {
    this.updateRecord(this.numberOfPoints);
    alert(`Игра окончена, ваш конечный счет = ${this.numberOfPoints}`);
    this.numberOfPoints = 0;
    this.playingField = Array.from({ length: 4 }, () => Array(4).fill(0));
  }

  addPoints(quantity) {
    this.numberOfPoints += quantity;
    this.viewPoints.innerHTML = this.numberOfPoints;
  }

  updateRecord(points) {
    if (
      localStorage.getItem("record") &&
      localStorage.getItem("record") > points
    ) {
      this.scoreRecord.innerHTML = localStorage.getItem("record") || 0;
    } else {
      localStorage.setItem("record", points);
      this.scoreRecord.innerHTML = localStorage.getItem("record");
    }
  }

  moveCell(variant) {
    let isMoved = false;
    switch (variant) {
      case "down":
        for (let x = 0; x < this.playingField[0].length; x++) {
          let column = [];

          for (let y = this.playingField.length - 1; y >= 0; y--) {
            if (this.playingField[y][x] !== 0) {
              column.push(this.playingField[y][x]);
              isMoved = true;
            }
          }

          for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
              this.addPoints(column[i] * 2);
              column[i] *= 2;
              column.splice(i + 1, 1);
            }
          }

          for (let y = this.playingField.length - 1, i = 0; y >= 0; y--, i++) {
            this.playingField[y][x] = column[i] ?? 0;
          }
        }
        break;
      case "up":
        for (let x = 0; x < this.playingField[0].length; x++) {
          let column = [];

          for (let y = 0; y < this.playingField.length; y++) {
            if (this.playingField[y][x] !== 0) {
              column.push(this.playingField[y][x]);
              isMoved = true;
            }
          }

          for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
              this.addPoints(column[i] * 2);
              column[i] *= 2;
              column.splice(i + 1, 1);
            }
          }

          for (let y = 0; y < this.playingField.length; y++) {
            this.playingField[y][x] = column[y] ?? 0;
          }
        }
        break;

      case "left":
        for (let y = 0; y < this.playingField.length; y++) {
          let column = [];

          for (let x = 0; x < this.playingField[0].length; x++) {
            if (this.playingField[y][x] !== 0) {
              column.push(this.playingField[y][x]);
              isMoved = true;
            }
          }

          for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
              this.addPoints(column[i] * 2);
              column[i] *= 2;
              column.splice(i + 1, 1);
            }
          }

          for (let x = 0; x < this.playingField[0].length; x++) {
            this.playingField[y][x] = column[x] ?? 0;
          }
        }
        break;

      case "right":
        for (let y = 0; y < this.playingField.length; y++) {
          let column = [];

          for (let x = this.playingField[0].length - 1; x >= 0; x--) {
            if (this.playingField[y][x] !== 0) {
              column.push(this.playingField[y][x]);
              isMoved = true;
            }
          }

          for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
              this.addPoints(column[i] * 2);
              column[i] *= 2;
              column.splice(i + 1, 1);
            }
          }

          for (
            let x = this.playingField[0].length - 1, i = 0;
            x >= 0;
            x--, i++
          ) {
            this.playingField[y][x] = column[i] ?? 0;
          }
        }
        break;

      default:
        break;
    }
    if (isMoved) {
      this.randomCell();
    }

    this.drawCells();
  }

  controller() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        this.moveCell("up");
      }
      if (e.key === "ArrowDown") {
        this.moveCell("down");
      }
      if (e.key === "ArrowLeft") {
        this.moveCell("left");
      }
      if (e.key === "ArrowRight") {
        this.moveCell("right");
      }
    });
  }

  updateCanvas() {
    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
  }

  drawCell(x, y, color = "#756452") {
    this.ctx.fillStyle = "#ccc0b3";
    this.ctx.fillRect(x * 100, y * 100, 100, 100);

    this.ctx.fillStyle = color;
    this.ctx.font = "40px Arial";
    this.ctx.textAlign = "center";
    this.ctx.font = "900 40px Arial";
    this.ctx.textBaseline = "middle";

    const value = this.playingField[y][x];
    if (value !== 0) {
      this.ctx.fillText(value, x * 100 + 50, y * 100 + 50);
    }
  }

  drawCells() {
    this.updateCanvas();
    for (let y = 0; y < this.playingField.length; y++) {
      for (let x = 0; x < this.playingField[y].length; x++) {
        if (this.playingField[y][x] > 0) {
          this.drawCell(x, y);
        }
      }
    }
  }

  randomCell() {
    let numberOfEmployees = 0;

    for (let y = 0; y < this.playingField.length; y++) {
      for (let x = 0; x < this.playingField[0].length; x++) {
        if (this.playingField[y][x] > 0) {
          numberOfEmployees++;
        }
      }
    }

    if (numberOfEmployees !== 16) {
      const x = Math.floor(Math.random() * this.playingField[0].length);
      const y = Math.floor(Math.random() * this.playingField.length);

      if (this.playingField[y][x] > 0) {
        this.randomCell();
      } else {
        this.playingField[y][x] = 2;
      }
    } else {
      this.finishGame();
    }
  }
}