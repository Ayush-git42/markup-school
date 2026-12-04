/**
 * Shared geometry & overlap helpers for bounding-rect verification inside Arcade sandbox iframes.
 */

export function rectOverlapMetrics(a, b) {
  if (!a || !b || a.width <= 0 || a.height <= 0 || b.width <= 0 || b.height <= 0) {
    return { intersectionArea: 0, ratioToTarget: 0, centerDist: Infinity, sizeDelta: Infinity };
  }

  const x1 = Math.max(a.left, b.left);
  const y1 = Math.max(a.top, b.top);
  const x2 = Math.min(a.right, b.right);
  const y2 = Math.min(a.bottom, b.bottom);

  const interW = Math.max(0, x2 - x1);
  const interH = Math.max(0, y2 - y1);
  const intersectionArea = interW * interH;

  const targetArea = b.width * b.height;
  const selfArea = a.width * a.height;
  const ratioToTarget =
    targetArea > 0 ? intersectionArea / Math.max(targetArea, selfArea) : 0;

  const ax = a.left + a.width / 2;
  const ay = a.top + a.height / 2;
  const bx = b.left + b.width / 2;
  const by = b.top + b.height / 2;
  const centerDist = Math.hypot(ax - bx, ay - by);

  const sizeDelta = Math.max(Math.abs(a.width - b.width), Math.abs(a.height - b.height));

  return { intersectionArea, ratioToTarget, centerDist, sizeDelta };
}

export function rectsCollide(a, b, tolerancePx = 3) {
  if (!a || !b || a.width <= 0 || a.height <= 0 || b.width <= 0 || b.height <= 0) {
    return false;
  }
  const interW = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const interH = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return interW > tolerancePx && interH > tolerancePx;
}

export function extractDeclarations(cssText, fallbackCss) {
  return (cssText || fallbackCss || '').trim();
}
