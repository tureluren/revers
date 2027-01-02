// Every text that Revers itself puts on the screen.
// Messages :: {
//   close :: String,
//   cancel :: String,
//   confirm :: String,
//   clear :: String,
//   search :: String,
//   loading :: String,
//   filters :: String,
//   clearFilters :: String,
//   sortBy :: String,
//   noSorting :: String,
//   ascending :: String,
//   descending :: String,
//   previous :: String,
//   next :: String,
//   back :: String,
//   openMenu :: String,
//   -- The row with the parts of a long page.
//   onThisPage :: String,
//   -- The parts of an app, in a menu.
//   areas :: String,
//   decrease :: String,
//   increase :: String,
//   remove :: String,
//   explain :: String,
//   play :: String,
//   pause :: String,
//   noResults :: String,
//   -- The box in front of a row, and the one above them all.
//   selectRow :: String,
//   selectAll :: String,
//   won :: String,
//   drawn :: String,
//   lost :: String,
//   wonShort :: String,
//   drawnShort :: String,
//   lostShort :: String,
//   bench :: String,
//   -- The button that shows who did not come on.
//   wholeBench :: String,
//   cameOn :: String,
//   missing :: String,
//   coach :: String,
//   captain :: String,
//   goal :: String,
//   ownGoal :: String,
//   assist :: String,
//   yellowCard :: String,
//   redCard :: String,
//   substitutedOn :: String,
//   substitutedOff :: String,
//   team :: String,
//   played :: String,
//   goals :: String,
//   difference :: String,
//   form :: String,
//   points :: String,
//   breakOfServe :: String,
//   againstThrow :: String,
//   inProgress :: String,
//   rank :: Number -> String
// }

// ordinal :: Number -> String
const ordinal = n => {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return n + "th";
  return n + (["th", "st", "nd", "rd"][n % 10] ?? "th");
};

// messagesEn :: Messages
export const messagesEn = {
  close: "Close", cancel: "Cancel", confirm: "Confirm", clear: "Clear", search: "Search", loading: "Loading",
  filters: "Filters", clearFilters: "Clear filters", sortBy: "Sort by", noSorting: "Default order", ascending: "ascending", descending: "descending",
  previous: "Previous", next: "Next", back: "Back", openMenu: "Open menu", onThisPage: "On this page", areas: "Parts", decrease: "Decrease", increase: "Increase",
  remove: "Remove", explain: "Explain", play: "Play", pause: "Pause", noResults: "Nothing found", selectRow: "Select", selectAll: "Select all",
  won: "Won", drawn: "Drawn", lost: "Lost", wonShort: "W", drawnShort: "D", lostShort: "L",
  bench: "Bench", wholeBench: "Whole bench", cameOn: "Came on", missing: "Missing", coach: "Coach", captain: "Captain",
  goal: "Goal", ownGoal: "Own goal", assist: "Assist", yellowCard: "Yellow card", redCard: "Red card",
  substitutedOn: "On", substitutedOff: "Off",
  team: "Team", played: "Played", goals: "Goals", difference: "Diff.", form: "Last five", points: "Points",
  breakOfServe: "break", againstThrow: "Against the throw", inProgress: "In progress",
  rank: ordinal
};

// messagesNl :: Messages
export const messagesNl = {
  close: "Sluiten", cancel: "Annuleren", confirm: "Bevestigen", clear: "Wissen", search: "Zoeken", loading: "Laden",
  filters: "Filters", clearFilters: "Filters wissen", sortBy: "Sorteren op", noSorting: "Standaardvolgorde", ascending: "oplopend", descending: "aflopend",
  previous: "Vorige", next: "Volgende", back: "Terug", openMenu: "Menu openen", onThisPage: "Op deze pagina", areas: "Onderdelen", decrease: "Lager", increase: "Hoger",
  remove: "Verwijderen", explain: "Uitleg", play: "Speel af", pause: "Pauzeer", noResults: "Niets gevonden", selectRow: "Kiezen", selectAll: "Alles kiezen",
  won: "Gewonnen", drawn: "Gelijk", lost: "Verloren", wonShort: "W", drawnShort: "G", lostShort: "V",
  bench: "Bank", wholeBench: "Hele bank", cameOn: "Ingevallen", missing: "Afwezig", coach: "Trainer", captain: "Aanvoerder",
  goal: "Doelpunt", ownGoal: "Eigen doelpunt", assist: "Assist", yellowCard: "Gele kaart", redCard: "Rode kaart",
  substitutedOn: "In", substitutedOff: "Uit",
  team: "Club", played: "Gesp.", goals: "Doelpunten", difference: "Saldo", form: "Laatste vijf", points: "Punten",
  breakOfServe: "break", againstThrow: "Tegen de worp", inProgress: "Bezig",
  rank: n => n + "e"
};
