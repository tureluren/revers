// The lines between ships: where they run, given where everything lies.
// Pure, so it can be tested without a browser.

// Box :: { x :: Number, y :: Number, w :: Number, h :: Number }
// -- One end of a line: the ship it is on (itself, when it floats alone), and the thing itself.
// End :: { ship :: Box, at :: Box }
// Tie :: { from :: End, to :: End, lane :: Number, intent :: String }
// Line :: { d :: String, x :: Number, y :: Number, intent :: String, behind :: Boolean }

const FIRST_LANE = 10;
const LANE = 8;
const BEND = 8;
// From the side: how far above its waterline the hull of a ship is closed.
const HULL = 40;

// midOf :: Box -> Number
const midOf = box => box.x + box.w / 2;

// sameRow :: (Box, Box) -> Boolean
const sameRow = (a, b) => a.y < b.y + b.h && b.y < a.y + a.h;

// Out of the ship, along the lane, and in again; with round bends.
// aroundOf :: (Number, Number, Number, Number, Number) -> String
const aroundOf = (x0, y0, lane, x1, y1) => {
  const across = x1 > x0 ? 1 : -1;
  const bend = Math.min(BEND, Math.abs(x1 - x0) / 2);
  const out = lane > y0 ? 1 : -1;
  const back = lane > y1 ? 1 : -1;
  return `M${x0} ${y0}V${lane - out * bend}Q${x0} ${lane} ${x0 + across * bend} ${lane}H${x1 - across * bend}Q${x1} ${lane} ${x1} ${lane - back * bend}V${y1}`;
};

// Ships in one row: every target has its own lane, below the row (from above) or over it (from the side), so
// lines to the same target run together. Ships below each other: a straight line, behind what lies between.
// linesOf :: (Boolean, Number, [Box]) -> [Tie] -> [Line]
export const linesOf = (side, lanes, ships) => ties => ties.map(({ from, to, lane, intent }) => {
  const x0 = midOf(from.at) + (lane - (lanes - 1) / 2) * LANE;
  const x1 = midOf(to.at);
  if (!sameRow(from.ship, to.ship)) {
    const [y0, y1] = [from, to].map(end => end.ship.y + (side ? Math.max(end.ship.h - HULL, 0) : end.ship.h / 2));
    return { d: `M${x0} ${y0}L${x1} ${y1}`, x: x1, y: y1, intent, behind: true };
  }
  const row = ships.concat([from.ship, to.ship]).filter(ship => sameRow(ship, to.ship));
  const at = side
    ? Math.min(...row.map(ship => ship.y)) - FIRST_LANE - lane * LANE
    : Math.max(...row.map(ship => ship.y + ship.h)) + FIRST_LANE + lane * LANE;
  // From above a line stops at the edge of the ship, below the thing itself: it never runs over the words.
  // edgeOf :: End -> Number
  const edgeOf = end => (side ? end.at.y : end.ship.y + end.ship.h);
  const y1 = edgeOf(to);
  return { d: aroundOf(x0, edgeOf(from), at, x1, y1), x: x1, y: y1, intent, behind: false };
});
