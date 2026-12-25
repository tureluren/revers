// ::types ../index.js
// ::types ../index.js
import { dartPlace } from "../sport/Dartboard.jsx";

// Random, but the same every time.
// seeded :: Number -> () -> Number
export const seeded = seed => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// walk :: (Number, Number, Number, Number, Number | Undefined) -> [Number]
export const walk = (seed, count, start, step, drift = 0) => {
  const random = seeded(seed);
  let now = start;
  return Array.from({ length: count }, () => {
    now += (random() - 0.5 + drift) * step;
    return Number(now.toFixed(2));
  });
};

// starters :: ([[Number, String, Number, String]], String) -> [{ id :: String, name :: String, number :: Number, rating :: Number, position :: String }]
const starters = (names, prefix) =>
  names.map(([number, name, rating, position]) => ({ id: prefix + number, name, number, rating, position }));

// noordhaven :: LineupTeam
export const noordhaven = {
  name: "FC Noordhaven",
  formation: "4-3-3",
  coach: "Els Maertens",
  starters: starters([
    [1, "Milan Claes", 7.1, "Goalkeeper"], [3, "Jef Hoekx", 6.8, "Left-back"], [5, "Tom Brandt", 7.3, "Centre-back"],
    [4, "Sam Aerts", 7.0, "Centre-back"], [2, "Leo Dumont", 6.6, "Right-back"], [10, "Noah Verhoeven", 8.6, "Midfield"],
    [6, "Rui Santos", 7.4, "Midfield"], [8, "Bas Peeters", 7.2, "Midfield"], [11, "Luca Ricci", 6.9, "Left wing"],
    [9, "Wout Daems", 7.9, "Striker"], [7, "Ismael Kone", 7.0, "Right wing"]
  ], "n").map(p => {
    if (p.number === 10) return { ...p, captain: true, events: [{ kind: "goal", minute: 14 }, { kind: "assist", minute: 59 }] };
    if (p.number === 9) return { ...p, events: [{ kind: "goal", minute: 59 }] };
    if (p.number === 6) return { ...p, events: [{ kind: "yellow", minute: 55 }] };
    if (p.number === 11) return { ...p, events: [{ kind: "off", minute: 63 }] };
    return p;
  }),
  bench: [
    { id: "n12", number: 12, name: "Arne Wouters", position: "Goalkeeper" },
    { id: "n14", number: 14, name: "Finn Maes", position: "Midfield" },
    { id: "n17", number: 17, name: "Yari Lens", position: "Left wing", rating: 6.7, events: [{ kind: "on", minute: 63 }] }
  ],
  missing: [{ id: "n19", name: "Jonas Pauwels", reason: "Hamstring, back in January", icon: "bandage", rating: 7.2 }]
};

// valmere :: LineupTeam
export const valmere = {
  name: "SK Valmere",
  formation: "4-4-2",
  coach: "Ivo Lang",
  starters: starters([
    [1, "Erik Falk", 6.4, "Goalkeeper"], [3, "Jan Weber", 6.5, "Left-back"], [15, "Davi Silva", 6.2, "Centre-back"],
    [4, "Piet Jansen", 6.7, "Centre-back"], [2, "Hugo Moreau", 6.3, "Right-back"], [22, "Lars Eriksen", 6.6, "Left wing"],
    [8, "Karim Amari", 7.1, "Midfield"], [6, "Daan Bakker", 6.0, "Midfield"], [17, "Adam Nowak", 6.4, "Right wing"],
    [10, "Mateo Costa", 6.8, "Striker"], [9, "Nils Lindqvist", 7.6, "Striker"]
  ], "v").map(p => {
    if (p.number === 9) return { ...p, captain: true, events: [{ kind: "goal", minute: 38 }] };
    if (p.number === 6) return { ...p, events: [{ kind: "yellow", minute: 44 }] };
    return p;
  }),
  bench: [
    { id: "v13", number: 13, name: "Oskar Lind", position: "Goalkeeper" },
    { id: "v21", number: 21, name: "Rafa Moya", position: "Midfield" }
  ],
  missing: [
    { id: "v5", name: "Emil Strand", reason: "Suspended", icon: "cards", rating: 6.9 },
    { id: "v7", name: "Joris Haan", reason: "Knee", icon: "bandage", rating: 7.3 }
  ]
};

// shots :: [PitchShot]
export const shots = (() => {
  const random = seeded(77);
  // make :: (Side, Number, [Number], LineupTeam) -> [{ id :: String, side :: Side, x :: Number, y :: Number, value :: Number, scored :: Boolean, label :: String }]
  const make = (side, count, goals, team) => Array.from({ length: count }, (_, i) => {
    const x = 76 + random() * 20;
    return {
      id: `${side}${i}`,
      side,
      x,
      y: 28 + random() * 44,
      value: Math.min(0.75, 0.03 + ((x - 74) / 22) ** 2 * random() * 0.7),
      scored: goals.includes(i),
      label: `${team.starters[5 + (i % 6)]?.name}, ${8 + i * 5}'`
    };
  });
  return make("first", 13, [2, 9], noordhaven).concat(make("second", 8, [5], valmere));
})();

// matchEvents :: [TimelineEvent]
export const matchEvents = [
  { at: 14, side: "first", label: "Verhoeven" },
  { at: 38, side: "second", label: "Lindqvist" },
  { at: 44, side: "second", label: "Bakker", shape: "square" },
  { at: 55, side: "first", label: "Santos", shape: "square" },
  { at: 59, side: "first", label: "Daems" }
];

export const pressure = (() => {
  const random = seeded(12);
  return Array.from({ length: 67 }, (_, at) => ({ at, value: Math.sin(at / 5.3) * 6 + Math.sin(at / 2.1) * 3 + (random() - 0.4) * 5 }));
})();

export const compareItems = [
  { label: "Possession", first: 54, second: 46, firstText: "54%", secondText: "46%" },
  { label: "Shots", first: 13, second: 8 },
  { label: "On target", first: 7, second: 4 },
  { label: "Expected goals", first: 1.84, second: 0.97 },
  { label: "Corners", first: 5, second: 4 },
  { label: "Passes", first: 377, second: 321 }
];

// TEAMS :: [[String, Number, Number, Number, Number, Number, String]]
const TEAMS = [
  ["FC Noordhaven", 11, 4, 2, 35, 13, "WWWDW"], ["SK Valmere", 10, 5, 2, 32, 19, "DDDWL"], ["VV Drieburg", 9, 3, 5, 29, 19, "WLLDW"],
  ["Zandrecht", 8, 4, 5, 29, 20, "DWDWL"], ["Halewijk", 7, 6, 4, 25, 17, "DDDLD"], ["Kasteelveld", 8, 3, 6, 20, 16, "LDWWW"],
  ["Oostkade", 7, 5, 5, 21, 20, "DDDLW"], ["Union Torenveld", 7, 3, 7, 15, 27, "WDWLL"]
];

// standings :: [StandingRow]
export const standings = TEAMS.map(([name, won, drawn, lost, goalsFor, goalsAgainst, form], i) => ({
  id: name, name, rank: i + 1, won, drawn, lost, goalsFor, goalsAgainst, points: won * 3 + drawn,
  form: form.split("").map(f => (f === "W" ? "win" : f === "D" ? "draw" : "loss"))
}));

// matches :: [MatchItem]
export const matches = [
  { id: "17", title: "Wit-Zwart Laar", note: "Away, matchday 17", score: "0–1", result: "win" },
  { id: "16", title: "Molenbeke", note: "Away, matchday 16", score: "1–1", result: "draw" },
  { id: "15", title: "Racing Duin", note: "Home, matchday 15", score: "2–1", result: "win" },
  { id: "14", title: "Westmeer", note: "Away, matchday 14", score: "3–1", result: "loss" }
];

// Share :: {
//   name :: String,
//   sector :: String,
//   price :: Number,
//   change :: Number,
//   part :: Number,
//   low :: Number,
//   high :: Number,
//   volume :: Number,
//   month :: [Number]
// }

// shares :: [Share]
export const shares = ([
  ["Kwadraat", "Technology", 244.83, 3.33, 240.35, 245.34, 0.8], ["Merelgroep", "Food", 116.39, -2.21, 116.09, 119.01, 1.6],
  ["Vestia Zorg", "Care", 83.16, -0.54, 83.07, 84.15, 1.4], ["Havenbank", "Banks", 65.75, 1.55, 64.2, 65.84, 1.6],
  ["Zilt Energie", "Energy", 52.08, 0.98, 51.1, 52.08, 0.8], ["Scheldekraan", "Industry", 46.45, 0.4, 46.05, 46.6, 0.7],
  ["Polderstaal", "Industry", 22.18, -0.62, 22.12, 22.8, 1.6], ["Tarwehof", "Food", 14.56, -0.06, 14.5, 14.72, 1.2]
]).map(([name, sector, price, change, low, high, volume], i) => ({
  name, sector, price, change, part: change / (price - change), low, high, volume, month: walk(i + 3, 30, 50, 6, change > 0 ? 0.12 : -0.08)
}));

const NINE = new Date(2026, 9, 14, 9).getTime();
export const day = walk(41, 97, 4138, 9, 0.05).map((y, i) => ({ x: NINE + i * 300000, y }));

// courtPoints :: [CourtPoint]
export const courtPoints = (() => {
  const random = seeded(5);
  // place :: (Any, Number) -> CourtPoint
  const place = (_, i) => {
    const second = i % 2 === 1;
    const low = random() > 0.5;
    return { side: second ? "second" : "first", x: second ? 3 + random() * 32 : 62 + random() * 35, y: (low ? 66 : 14) + random() * 20 };
  };
  return Array.from({ length: 90 }, place);
})();

// darts :: [Dart]
export const darts = (() => {
  const random = seeded(9);
  // hit :: (Any, Number) -> Dart
  const hit = (_, i) => {
    const target = random() < 0.72 ? dartPlace(20, "treble") : random() < 0.6 ? dartPlace(19, "treble") : dartPlace(i % 2 ? 16 : 10, "double");
    const spread = () => (random() + random() + random() - 1.5) * 0.09;
    return { side: i % 2 === 0 ? "first" : "second", x: target.x + spread(), y: target.y + spread() };
  };
  return Array.from({ length: 110 }, hit);
})();

// legs :: [Leg]
export const legs = [
  { winner: "first", text: "16 darts" }, { winner: "second", text: "15 darts" }, { winner: "first", text: "12 darts" },
  { winner: "first", text: "13 darts", isBreak: true }, { winner: "second", text: "13 darts", isBreak: true }, {}
];

// games :: String -> [SetGame]
const games = text => text.split("").map(c => ({ side: c.toLowerCase() === "a" ? "first" : "second", isBreak: c === "A" || c === "B" }));
export const sets = [
  { label: "Set 1", games: games("abababAbaa") },
  { label: "Set 2", games: games("abBabbabB") },
  { label: "Set 3", games: games("Aababa") }
];
