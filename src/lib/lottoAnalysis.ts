export interface CombinationAnalysis {
  numbers: number[];
  sum: number;
  isBalancedSum: boolean;
  oddCount: number;
  evenCount: number;
  isBalancedOddEven: boolean;
  lowCount: number; // 1 ~ 22
  highCount: number; // 23 ~ 45
  isBalancedLowHigh: boolean;
  acValue: number; // Arithmetic Complexity (0 ~ 10)
  isGoodAC: boolean;
  consecutivePairs: number;
  lastDigitSum: number;
  sameLastDigitMax: number;
  zoneCounts: {
    yellow: number; // 1-10
    blue: number;   // 11-20
    red: number;    // 21-30
    gray: number;   // 31-40
    green: number;  // 41-45
  };
  balanceScore: number; // 0 ~ 100
}

/**
 * Calculates Arithmetic Complexity (AC) for a sorted 6-number combination.
 * Formula: number of distinct pairwise differences - (r - 1), where r = 6.
 * Range for 6 numbers: 0 to 10.
 */
export function calculateACValue(numbers: number[]): number {
  const sorted = [...numbers].sort((a, b) => a - b);
  const diffs = new Set<number>();
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      diffs.add(sorted[j] - sorted[i]);
    }
  }
  return Math.max(0, diffs.size - (sorted.length - 1));
}

export function analyzeCombination(rawNumbers: number[]): CombinationAnalysis {
  const numbers = [...rawNumbers].sort((a, b) => a - b);
  const sum = numbers.reduce((acc, n) => acc + n, 0);
  const isBalancedSum = sum >= 100 && sum <= 170;

  const oddCount = numbers.filter((n) => n % 2 === 1).length;
  const evenCount = numbers.length - oddCount;
  const isBalancedOddEven = oddCount >= 2 && oddCount <= 4;

  const lowCount = numbers.filter((n) => n <= 22).length;
  const highCount = numbers.length - lowCount;
  const isBalancedLowHigh = lowCount >= 2 && lowCount <= 4;

  const acValue = calculateACValue(numbers);
  const isGoodAC = acValue >= 7;

  let consecutivePairs = 0;
  for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i + 1] - numbers[i] === 1) {
      consecutivePairs++;
    }
  }

  const lastDigits = numbers.map((n) => n % 10);
  const lastDigitSum = lastDigits.reduce((acc, d) => acc + d, 0);
  const digitFreq: Record<number, number> = {};
  for (const d of lastDigits) {
    digitFreq[d] = (digitFreq[d] || 0) + 1;
  }
  const sameLastDigitMax = Math.max(...Object.values(digitFreq));

  const zoneCounts = {
    yellow: numbers.filter((n) => n <= 10).length,
    blue: numbers.filter((n) => n >= 11 && n <= 20).length,
    red: numbers.filter((n) => n >= 21 && n <= 30).length,
    gray: numbers.filter((n) => n >= 31 && n <= 40).length,
    green: numbers.filter((n) => n >= 41).length,
  };

  let balanceScore = 0;
  if (isBalancedSum) balanceScore += 25;
  else if (sum >= 85 && sum <= 185) balanceScore += 12;

  if (isBalancedOddEven) balanceScore += 25;
  else if (oddCount === 1 || oddCount === 5) balanceScore += 10;

  if (isBalancedLowHigh) balanceScore += 20;
  else if (lowCount === 1 || lowCount === 5) balanceScore += 8;

  if (isGoodAC) balanceScore += 20;
  else if (acValue >= 5) balanceScore += 10;

  if (sameLastDigitMax <= 2) balanceScore += 10;
  else if (sameLastDigitMax === 3) balanceScore += 5;

  return {
    numbers,
    sum,
    isBalancedSum,
    oddCount,
    evenCount,
    isBalancedOddEven,
    lowCount,
    highCount,
    isBalancedLowHigh,
    acValue,
    isGoodAC,
    consecutivePairs,
    lastDigitSum,
    sameLastDigitMax,
    zoneCounts,
    balanceScore,
  };
}
