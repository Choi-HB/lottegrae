const combinations = [[1,2,3,4,5,6]];
let comboIdx = 0;
let ballIdx = 0;
let drawnCombinations = [];
let currentDrawnBalls = [];

const drawInterval = setInterval(() => {
  console.log(`Tick: comboIdx=${comboIdx}, ballIdx=${ballIdx}`);
  if (comboIdx < combinations.length) {
    if (ballIdx < 6) {
      const currentBall = combinations[comboIdx][ballIdx];
      currentDrawnBalls = [...currentDrawnBalls, currentBall];
      console.log(`  Added ball: ${currentBall}, currentDrawnBalls length: ${currentDrawnBalls.length}`);
      ballIdx++;
    } else {
      console.log(`  Pushing to drawnCombinations`);
      drawnCombinations = [...drawnCombinations, combinations[comboIdx]];
      currentDrawnBalls = [];
      comboIdx++;
      ballIdx = 0;
    }
  } else {
    console.log(`  Done! drawnCombinations length: ${drawnCombinations.length}`);
    clearInterval(drawInterval);
  }
}, 50);
