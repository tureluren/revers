// NumberFormat :: {
//   -- Digits after the decimal mark. Left out: as many as the number has, at most two.
//   digits :: Number | Undefined,
//   -- Always a sign, also for a gain.
//   signed :: Boolean | Undefined,
//   -- The value is a fraction: 0.54 becomes 54%.
//   percent :: Boolean | Undefined
// }

const cache = new Map();

// formatter :: (String, Number | Undefined, Boolean) -> Any
const formatter = (locale, digits, percent) => {
  const key = [locale, digits, percent].join("|");
  const known = cache.get(key);
  if (known) return known;
  const made = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits ?? 0,
    maximumFractionDigits: digits ?? (percent ? 0 : 2)
  });
  cache.set(key, made);
  return made;
};

// A number as text, with a real minus sign. A missing number becomes a dash.
// formatNumber :: (Number | Null | Undefined, String, NumberFormat | Undefined) -> String
export const formatNumber = (value, locale, format = {}) => {
  if (value === null || value === undefined || Number.isNaN(value)) return "–";
  const { digits, signed = false, percent = false } = format;
  const text = formatter(locale, digits, percent).format(Math.abs(percent ? value * 100 : value));
  const isZero = !/[1-9]/.test(text);
  const sign = isZero ? "" : value < 0 ? "−" : signed ? "+" : "";
  return sign + text + (percent ? "%" : "");
};
