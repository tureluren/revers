// A place on the field, both from 0 to 100. `x` runs from the own goal to the other one, `y` from left to right as the team attacks.
// FieldPlace :: {
//   x :: Number,
//   y :: Number
// }

// ACROSS :: Object String [Number]
const ACROSS = { 1: [50], 2: [34, 66], 3: [20, 50, 80] };

// across :: Number -> [Number]
const across = count =>
  ACROSS[count] ?? Array.from({ length: count }, (_, i) => 13 + (i * 74) / (count - 1));

// Reads "4-2-3-1" as `[4, 2, 3, 1]`. Something else gives an empty list.
// formationLines :: String -> [Number]
export const formationLines = formation => {
  const lines = (formation.match(/\d+/g) ?? []).map(Number);
  return lines.length > 0 && lines.every(n => n > 0 && n < 10) ? lines : [];
};

// Shares players without a known formation over lines: 10 becomes 4-3-3.
// guess :: Number -> [Number]
const guess = outfield => {
  if (outfield <= 0) return [];
  if (outfield <= 3) return [outfield];
  const back = Math.ceil(outfield * 0.36);
  const middle = Math.ceil((outfield - back) / 2);
  return [back, middle, outfield - back - middle].filter(n => n > 0);
};

// The places for a formation: first the goalkeeper, then line after line from the
// back to the front, each from left to right. A formation that does not fit the
// number of players is replaced by one that does, so nobody disappears.
// formationPlaces :: (String | Undefined, Number | Undefined) -> [FieldPlace]
export const formationPlaces = (formation, players = 11) => {
  if (players <= 0) return [];
  const given = formationLines(formation ?? "");
  const lines = given.reduce((t, n) => t + n, 0) === players - 1 ? given : guess(players - 1);
  // depth :: Number -> Number
  const depth = i => (lines.length === 1 ? 50 : 32 + (i * 54) / (lines.length - 1));
  return [{ x: 8, y: 50 }].concat(lines.flatMap((n, i) => across(n).map(y => ({ x: depth(i), y }))));
};
