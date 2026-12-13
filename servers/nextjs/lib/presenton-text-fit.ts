const AUTO_FIT_HEADING_MIN_FONT_SIZE = 32;
const AUTO_FIT_MIN_SCALE = 0.4;
const MIN_HORIZONTAL_OVERLAP = 4;

const HEADING_NAME_PATTERN = /(^|[_\-\s])(title|heading|headline)(?=$|[_\-\s])/i;

export type TextFitBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function isAutoFitHeading(
  name: unknown,
  fontSize: number | null | undefined,
): boolean {
  if (typeof name !== "string" || !HEADING_NAME_PATTERN.test(name.trim())) {
    return false;
  }
  return typeof fontSize === "number" && fontSize >= AUTO_FIT_HEADING_MIN_FONT_SIZE;
}

export function availableTextFitHeight(
  box: TextFitBox,
  laterTextBoxes: TextFitBox[],
): number {
  let available = box.height;

  for (const later of laterTextBoxes) {
    if (later.y <= box.y + 0.5) continue;
    const horizontalOverlap =
      Math.min(box.x + box.width, later.x + later.width) -
      Math.max(box.x, later.x);
    if (horizontalOverlap <= MIN_HORIZONTAL_OVERLAP) continue;
    available = Math.min(available, later.y - box.y);
  }

  return Math.max(1, available);
}

export function largestFittingScale(
  fits: (scale: number) => boolean,
  minScale: number = AUTO_FIT_MIN_SCALE,
  maxScale = 1,
): number {
  if (fits(maxScale)) return maxScale;

  let low = minScale;
  let high = maxScale;
  if (!fits(low)) return low;

  for (let step = 0; step < 12; step += 1) {
    const mid = (low + high) / 2;
    if (fits(mid)) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return low;
}
