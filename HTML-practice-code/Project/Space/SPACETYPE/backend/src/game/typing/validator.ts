export interface TypingValidationResult {
  valid: boolean;
  correctChars: number;
  incorrectChars: number;
  progress: number;
  wpm: number;
  accuracy: number;
  finished: boolean;
}

/**
 * Authoritative server-side validation of typed text against the race prompt.
 * Prevents client-side manipulation of WPM, progress, or accuracy.
 */
export function validateTypingProgress(
  raceText: string,
  typedText: string,
  elapsedMs: number
): TypingValidationResult {
  const safeElapsedMin = Math.max(elapsedMs / 60000, 1 / 60); // floor at 1 second
  let correctChars = 0;
  let incorrectChars = 0;

  const limit = Math.min(typedText.length, raceText.length);
  for (let i = 0; i < limit; i++) {
    if (typedText[i] === raceText[i]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }
  if (typedText.length > raceText.length) {
    incorrectChars += typedText.length - raceText.length;
  }

  // Only contiguous correct prefix advances the ship smoothly and fairly
  let contiguousCorrect = 0;
  for (let i = 0; i < limit; i++) {
    if (typedText[i] === raceText[i]) {
      contiguousCorrect++;
    } else {
      break;
    }
  }

  const totalTyped = correctChars + incorrectChars;
  const accuracy = totalTyped === 0 ? 100 : Math.round((correctChars / totalTyped) * 1000) / 10;
  const wpm = Math.round(((contiguousCorrect / 5) / safeElapsedMin));
  const progress = Math.min(100, Math.round((contiguousCorrect / raceText.length) * 1000) / 10);
  const finished = contiguousCorrect === raceText.length;

  return {
    valid: true,
    correctChars: contiguousCorrect,
    incorrectChars,
    progress,
    wpm: Math.min(wpm, 300), // anti-cheat ceiling
    accuracy,
    finished,
  };
}
