// The steps a scale may take.
const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];

// The numbers on a round scale: at most seven.
// scaleOf :: (Number, Number) -> [Number]
export const scaleOf = (min, max) => {
  const step = STEPS.find(s => (max - min) / s <= 6) ?? (max - min) / 5;
  const first = Math.ceil(min / step);
  return max <= min ? [] : Array.from({ length: Math.floor(max / step) - first + 1 }, (_, i) => (first + i) * step);
};
