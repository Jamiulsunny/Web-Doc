export interface TypingMetrics {
  grossWpm: number;
  netWpm: number;
  cpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  errorRate: number;
  progress: number;
}

export function calculateTypingMetrics(
  targetText: string,
  typedText: string,
  elapsedSeconds: number
): TypingMetrics {
  const safeMinutes = Math.max(elapsedSeconds / 60, 1 / 60);
  let correctChars = 0;
  let incorrectChars = 0;

  const limit = Math.min(typedText.length, targetText.length);
  for (let i = 0; i < limit; i++) {
    if (typedText[i] === targetText[i]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }
  if (typedText.length > targetText.length) {
    incorrectChars += typedText.length - targetText.length;
  }

  const totalTyped = correctChars + incorrectChars;
  const grossWpm = Math.round((totalTyped / 5) / safeMinutes);
  const netWpm = Math.max(0, Math.round((correctChars / 5) / safeMinutes));
  const cpm = Math.round(correctChars / safeMinutes);
  const accuracy = totalTyped === 0 ? 100 : Math.round((correctChars / totalTyped) * 1000) / 10;
  const errorRate = totalTyped === 0 ? 0 : Math.round((incorrectChars / totalTyped) * 1000) / 10;

  let contiguousCorrect = 0;
  for (let i = 0; i < limit; i++) {
    if (typedText[i] === targetText[i]) contiguousCorrect++;
    else break;
  }
  const progress = targetText.length === 0 ? 0 : Math.min(100, Math.round((contiguousCorrect / targetText.length) * 1000) / 10);

  return {
    grossWpm,
    netWpm,
    cpm,
    accuracy,
    correctChars,
    incorrectChars,
    errorRate,
    progress,
  };
}
