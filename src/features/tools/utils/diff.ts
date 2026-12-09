export interface DiffLine {
  type: "equal" | "added" | "removed";
  leftLine?: number;
  rightLine?: number;
  text: string;
}

/**
 * Clean LCS line-level diff engine with graceful large-input cap.
 */
export function computeLineDiff(
  leftText: string,
  rightText: string,
  options: { ignoreWhitespace?: boolean; ignoreCase?: boolean } = {}
): { lines: DiffLine[]; added: number; removed: number; unchanged: number; truncated: boolean } {
  const MAX_LINES = 800;
  const rawLeft = leftText.split(/\r?\n/);
  const rawRight = rightText.split(/\r?\n/);
  const truncated = rawLeft.length > MAX_LINES || rawRight.length > MAX_LINES;

  const left = rawLeft.slice(0, MAX_LINES);
  const right = rawRight.slice(0, MAX_LINES);

  const normalize = (s: string) => {
    let v = options.ignoreWhitespace ? s.trim().replace(/\s+/g, " ") : s;
    if (options.ignoreCase) v = v.toLowerCase();
    return v;
  };

  const normL = left.map(normalize);
  const normR = right.map(normalize);

  const n = left.length;
  const m = right.length;

  // Flat Int32Array DP matrix for speed & low GC pressure
  const dp = new Int32Array((n + 1) * (m + 1));
  const stride = m + 1;

  for (let i = n - 1; i >= 0; i--) {
    const rowOff = i * stride;
    const nextRowOff = (i + 1) * stride;
    for (let j = m - 1; j >= 0; j--) {
      if (normL[i] === normR[j]) {
        dp[rowOff + j] = 1 + dp[nextRowOff + j + 1];
      } else {
        const down = dp[nextRowOff + j];
        const across = dp[rowOff + j + 1];
        dp[rowOff + j] = down >= across ? down : across;
      }
    }
  }

  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  while (i < n && j < m) {
    if (normL[i] === normR[j]) {
      result.push({ type: "equal", leftLine: i + 1, rightLine: j + 1, text: right[j] });
      unchanged++;
      i++;
      j++;
    } else if (dp[(i + 1) * stride + j] >= dp[i * stride + j + 1]) {
      result.push({ type: "removed", leftLine: i + 1, text: left[i] });
      removed++;
      i++;
    } else {
      result.push({ type: "added", rightLine: j + 1, text: right[j] });
      added++;
      j++;
    }
  }

  while (i < n) {
    result.push({ type: "removed", leftLine: i + 1, text: left[i] });
    removed++;
    i++;
  }

  while (j < m) {
    result.push({ type: "added", rightLine: j + 1, text: right[j] });
    added++;
    j++;
  }

  return { lines: result, added, removed, unchanged, truncated };
}
