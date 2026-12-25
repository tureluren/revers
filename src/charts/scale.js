// Domain :: [Number, Number]

// Maps a value to a place in pixels.
// scale :: (Domain, Domain) -> Number -> Number
export const scale = ([from, to], [start, end]) => value =>
  to === from ? (start + end) / 2 : start + ((value - from) / (to - from)) * (end - start);

// The lowest and the highest, or `[0, 1]` without values.
// extent :: [Number | Null | Undefined] -> Domain
export const extent = values => {
  let low = Infinity;
  let high = -Infinity;
  for (const v of values) {
    if (v === null || v === undefined || Number.isNaN(v)) continue;
    if (v < low) low = v;
    if (v > high) high = v;
  }
  return low > high ? [0, 1] : [low, high];
};

// Round steps: 1, 2, 2.5 or 5 times a power of ten.
// niceStep :: (Number, Number) -> Number
export const niceStep = (span, count) => {
  if (span <= 0) return 1;
  const raw = span / Math.max(1, count);
  const power = 10 ** Math.floor(Math.log10(raw));
  const factor = [1, 2, 2.5, 5, 10].find(f => f * power >= raw * 0.999) ?? 10;
  return factor * power;
};

// Round numbers inside the domain.
// ticksOf :: (Domain, Number) -> [Number]
export const ticksOf = ([from, to], count) => {
  const step = niceStep(to - from, count);
  const first = Math.ceil(from / step - 1e-9);
  const last = Math.floor(to / step + 1e-9);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, i) => Number(((first + i) * step).toPrecision(12)));
};

// The domain up to round numbers, so that the line does not touch the edge.
// niceDomain :: (Domain, Number) -> Domain
export const niceDomain = ([from, to], count) => {
  if (from === to) return from === 0 ? [0, 1] : [from - Math.abs(from) * 0.1, to + Math.abs(to) * 0.1];
  const step = niceStep(to - from, count);
  return [Number((Math.floor(from / step) * step).toPrecision(12)), Number((Math.ceil(to / step) * step).toPrecision(12))];
};

const MINUTE = 60000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const STEPS = [MINUTE, 5 * MINUTE, 15 * MINUTE, 30 * MINUTE, HOUR, 2 * HOUR, 3 * HOUR, 6 * HOUR, 12 * HOUR];

// Round moments in local time: on the hour, at midnight, on the first of the month.
// timeTicks :: (Domain, Number) -> [Number]
export const timeTicks = ([from, to], count) => {
  const span = to - from;
  const start = new Date(from);
  // collect :: (Date, Date -> ()) -> [Number]
  const collect = (first, move) => {
    // found :: [Number]
    const found = [];
    for (const d = first; d.getTime() <= to && found.length < 100; move(d)) {
      if (d.getTime() >= from) found.push(d.getTime());
    }
    return found;
  };
  const midnight = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const step = STEPS.find(s => span / s <= count);
  if (step !== undefined) return collect(midnight, d => d.setTime(d.getTime() + step));
  const days = [1, 2, 7, 14].find(n => span / (n * DAY) <= count);
  if (days !== undefined) return collect(midnight, d => d.setDate(d.getDate() + days));
  const months = [1, 2, 3, 6, 12, 24, 60, 120].find(n => span / (n * 30.4 * DAY) <= count) ?? 120;
  const firstMonth = months >= 12 ? 0 : Math.floor(start.getMonth() / months) * months;
  return collect(new Date(start.getFullYear(), firstMonth, 1), d => d.setMonth(d.getMonth() + months));
};

// Text for a moment that fits the distance between the ticks.
// timeFormat :: (String, Domain) -> Number -> String
export const timeFormat = (locale, [from, to]) => {
  const span = to - from;
  // options :: Any
  const options =
    span <= 2 * DAY ? { hour: "2-digit", minute: "2-digit" }
      : span <= 200 * DAY ? { day: "numeric", month: "short" }
        : span <= 1500 * DAY ? { month: "short", year: "2-digit" }
          : { year: "numeric" };
  const format = new Intl.DateTimeFormat(locale, options);
  return time => format.format(time);
};

// The middle one of the sorted places that is nearest to the value.
// nearestIndex :: ([Number], Number) -> Number
export const nearestIndex = (sorted, value) => {
  let low = 0;
  let high = sorted.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if ((sorted[middle] ?? 0) <= value) low = middle;
    else high = middle;
  }
  return Math.abs((sorted[low] ?? 0) - value) <= Math.abs((sorted[high] ?? 0) - value) ? low : high;
};
