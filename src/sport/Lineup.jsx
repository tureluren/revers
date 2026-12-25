import { useState } from "react";
import { cx } from "../core/cx.js";
// ::types ../core/messages.js
import { useNumber, useRevers } from "../core/provider.jsx";
import { Button } from "../controls/Button.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js
import { Legend } from "../charts/Legend.jsx";
import { RatingBadge } from "../figures/RatingBadge.jsx";
import { formationPlaces } from "./formation.js";
import { Pitch } from "./Pitch.jsx";

// LineupEventKind :: "goal" | "ownGoal" | "assist" | "yellow" | "red" | "on" | "off"

// LineupEvent :: {
//   kind :: LineupEventKind,
//   minute :: Number | Undefined
// }

// LineupPlayer :: {
//   id :: String,
//   name :: String,
//   number :: Number | String | Undefined,
//   -- For example "Centre-back".
//   position :: String | Undefined,
//   rating :: Number | Null | Undefined,
//   captain :: Boolean | Undefined,
//   events :: [LineupEvent] | Undefined,
//   href :: String | Undefined,
//   -- His own place on the field, from 0 to 100 seen from his team. Left out: from the formation.
//   x :: Number | Undefined,
//   y :: Number | Undefined
// }

// MissingPlayer :: {
//   id :: String,
//   name :: String,
//   -- Injured, suspended, or something else.
//   reason :: String | Undefined,
//   -- Before the reason, for example `bandage` or `cards`.
//   icon :: IconName | Undefined,
//   rating :: Number | Null | Undefined,
//   href :: String | Undefined
// }

// LineupTeam :: {
//   name :: String,
//   -- For example "4-2-3-1".
//   formation :: String | Undefined,
//   -- First the goalkeeper, then from the back to the front, each line from left to right.
//   starters :: [LineupPlayer],
//   bench :: [LineupPlayer] | Undefined,
//   missing :: [MissingPlayer] | Undefined,
//   coach :: String | Undefined
// }

// The colour scale and the digits of the ratings.
// RatingScale :: {
//   min :: Number,
//   max :: Number,
//   digits :: Number | Undefined
// }

// LineupProps :: {
//   ...BaseProps,
//   label :: String,
//   first :: LineupTeam,
//   -- Left out: one team on half a field.
//   second :: LineupTeam | Undefined,
//   ratingScale :: RatingScale | Undefined,
//   selected :: String | Undefined,
//   onSelect :: (String -> ()) | Undefined,
//   layout :: PitchLayout | Undefined,
//   -- Bench, missing players and coaches below the field.
//   lists :: Boolean | Undefined,
//   -- What is drawn next to a player. Left out: everything. The rest is in the text on hover.
//   marks :: [PitchMark] | Undefined,
//   -- `used`: first who came on, and the others behind a button.
//   bench :: "all" | "used" | Undefined,
//   -- Lists of one line for each player, without colour.
//   dense :: Boolean | Undefined
// }

// words :: Messages -> Object String String
const words = messages => ({
  goal: messages.goal, ownGoal: messages.ownGoal, assist: messages.assist, yellow: messages.yellowCard,
  red: messages.redCard, on: messages.substitutedOn, off: messages.substitutedOff
});

// describe :: (LineupPlayer, Messages) -> String
const describe = (player, messages) =>
  [player.captain ? messages.captain : null, player.position]
    .concat((player.events ?? []).map(e => words(messages)[e.kind] + (e.minute === undefined ? "" : ` ${e.minute}'`)))
    .filter(Boolean)
    .join(", ");

// ALL_MARKS :: [PitchMark]
const ALL_MARKS = ["captain", "goal", "yellow", "red", "off"];

// marksOf :: (LineupPlayer, [PitchMark]) -> [PitchMark]
const marksOf = (player, shown) => {
  const kinds = (player.events ?? []).map(e => e.kind);
  return ALL_MARKS.filter(m => shown.includes(m) && (m === "captain" ? player.captain : kinds.includes(m)));
};

// The starters of a team with their places on a whole or half a field.
// lineupPlayers :: (LineupTeam, Side, Boolean, Number -> String, Messages, [PitchMark] | Undefined) -> [PitchPlayer]
export const lineupPlayers = (team, side, half, badge, messages, marks = ALL_MARKS) => {
  const places = formationPlaces(team.formation, team.starters.length);
  return team.starters.map((p, i) => {
    const place = { x: p.x ?? places[i]?.x ?? 50, y: p.y ?? places[i]?.y ?? 50 };
    return {
      id: p.id,
      name: p.name,
      number: p.number === undefined ? undefined : String(p.number),
      side,
      // Two teams share the field: each keeps to its own half.
      x: half ? place.x : place.x * 0.5,
      y: place.y,
      badge: p.rating === undefined || p.rating === null ? undefined : badge(p.rating),
      marks: marksOf(p, marks),
      description: describe(p, messages)
    };
  });
};

// A line-up on the field, with the bench and the missing players below it.
// Lineup :: LineupProps -> ReactElement
export const Lineup = ({ label, first, second, ratingScale, selected, onSelect, layout, lists = true, marks, bench, dense, className, id, style }) => {
  const { messages } = useRevers();
  const number = useNumber();
  // badge :: Number -> String
  const badge = rating => number(rating, { digits: ratingScale?.digits ?? 0 });
  const half = second === undefined;
  const players = lineupPlayers(first, "first", half, badge, messages, marks).concat(second ? lineupPlayers(second, "second", false, badge, messages, marks) : []);
  // teams :: [[Side, LineupTeam]]
  const teams = second ? [["first", first], ["second", second]] : [["first", first]];
  // nameOf :: LineupTeam -> String
  const nameOf = t => t.name + (t.formation ? ` (${t.formation})` : "");
  return (
    <div className={cx("rv-lineup", className)} id={id} style={style}>
      <Pitch half={half} label={label} layout={layout} onSelect={onSelect} players={players} selected={selected} />
      {dense && lists ? null : <Legend items={teams.map(([side, t]) => ({ label: nameOf(t), color: `var(--rv-${side})` }))} />}
      {lists ? (
        <div className="rv-lineup-lists">
          {teams.map(([side, t]) => <TeamSheet bench={bench} dense={dense} hideStarters key={side} onSelect={onSelect} ratingScale={ratingScale} selected={selected} side={side} team={t} />)}
        </div>
      ) : null}
    </div>
  );
};

// TeamSheetProps :: {
//   ...BaseProps,
//   team :: LineupTeam,
//   side :: Side | Undefined,
//   -- When the starters are already on the field.
//   hideStarters :: Boolean | Undefined,
//   -- `used`: first who came on, and the others behind a button.
//   bench :: "all" | "used" | Undefined,
//   -- One line for each player, without colour.
//   dense :: Boolean | Undefined,
//   ratingScale :: RatingScale | Undefined,
//   selected :: String | Undefined,
//   onSelect :: (String -> ()) | Undefined
// }

// A team as a list: starters, bench, missing players and the coach.
// TeamSheet :: TeamSheetProps -> ReactElement
export const TeamSheet = ({ team, side = "first", hideStarters, bench = "all", dense, ratingScale, selected, onSelect, className, id, style }) => {
  const { messages, link: Link } = useRevers();
  const number = useNumber();
  const [open, setOpen] = useState(false);
  const all = team.bench ?? [];
  const cameOn = all.filter(p => (p.events ?? []).some(e => e.kind === "on"));
  const rest = all.filter(p => !cameOn.includes(p));
  // rating :: Number | Null | Undefined -> ReactElement | Null
  const rating = value => (value === undefined || (dense && value === null) ? null : dense ? <span className="rv-sheet-rating">{number(Number(value), { digits: ratingScale?.digits ?? 0 })}</span> : <RatingBadge digits={ratingScale?.digits} max={ratingScale?.max} min={ratingScale?.min} value={value} />);
  // row :: LineupPlayer -> ReactElement
  const row = p => {
    const content = (
      <>
        <span className={dense ? "rv-sheet-number" : `rv-marker-dot is-${side}`}>{p.number}</span>
        <span className="rv-marker-words"><span>{p.name}{p.captain ? <abbr title={messages.captain}> (C)</abbr> : null}</span>{p.position && !dense ? <small>{p.position}</small> : null}</span>
        <LineupEvents events={p.events ?? []} />
        {rating(p.rating)}
      </>
    );
    return (
      <li key={p.id}>
        {p.href !== undefined
          ? <Link className="rv-sheet-row" href={p.href}>{content}</Link>
          : onSelect ? <button aria-pressed={p.id === selected} className="rv-sheet-row" onClick={() => onSelect(p.id)} type="button">{content}</button> : <div className="rv-sheet-row">{content}</div>}
      </li>
    );
  };
  // part :: (String, [Node]) -> ReactElement | Null
  const part = (title, items) => (items.length === 0 ? null : <section><h3>{title}</h3><ul>{items}</ul></section>);
  return (
    <div className={cx("rv-sheet", dense && "is-dense", className)} id={id} style={style}>
      <div className={`rv-sheet-name is-${side}`}>{team.name}{(hideStarters && !dense) || !team.formation ? null : <small>{team.formation}</small>}</div>
      {hideStarters ? null : <ul>{team.starters.map(row)}</ul>}
      {bench === "all" ? part(messages.bench, all.map(row)) : part(messages.cameOn, cameOn.map(row))}
      {bench === "used" && rest.length > 0 ? <Button aria-expanded={open} onClick={() => setOpen(!open)} size="small" variant="quiet">{`${messages.wholeBench} (${all.length})`}</Button> : null}
      {bench === "used" && open ? <ul>{rest.map(row)}</ul> : null}
      {part(messages.missing, (team.missing ?? []).map(p => (
        <li key={p.id}>
          <div className="rv-sheet-row">
            <span className="rv-marker-words"><span>{p.href === undefined ? p.name : <Link href={p.href}>{p.name}</Link>}</span>{p.reason ? <small>{p.icon ? <Icon name={p.icon} size={14} /> : null}{p.reason}</small> : null}</span>
            {rating(p.rating)}
          </div>
        </li>
      )))}
      {team.coach ? <section><h3>{messages.coach}</h3><div className="rv-sheet-row">{team.coach}</div></section> : null}
    </div>
  );
};

// LineupEventsProps :: {
//   ...BaseProps,
//   events :: [LineupEvent]
// }

// What happened to a player: goals, cards and substitutions.
// LineupEvents :: LineupEventsProps -> ReactElement | Null
export const LineupEvents = ({ events, className, id, style }) => {
  const { messages } = useRevers();
  if (events.length === 0) return null;
  return (
    <span className={cx("rv-events", className)} id={id} style={style}>
      {events.map((e, i) => {
        const word = words(messages)[e.kind];
        return (
          <span className={`rv-event is-${e.kind}`} key={i} title={word}>
            <span className="rv-sr">{word}</span>
            {e.kind === "on" || e.kind === "off" ? <Icon name={e.kind === "on" ? "arrow-right" : "arrow-left"} size={15} /> : <i aria-hidden>{e.kind === "assist" ? "A" : null}</i>}
            {e.minute === undefined ? null : <span>{e.minute}'</span>}
          </span>
        );
      })}
    </span>
  );
};
