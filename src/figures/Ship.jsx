import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";
import { StatusDot } from "./Tag.jsx";
import { linesOf } from "./seaLines.js";
// ::types ../icons/paths.js
// ::types ./seaLines.js

// SeaView :: "top" | "side"

// -- A line between two things in the sea, by the `id` of a `Ship` or a `ShipLoad`.
// SeaLink :: {
//   from :: String,
//   to :: String,
//   -- "negative" is broken: red and dashed.
//   intent :: Intent | Undefined
// }

// SeaProps :: {
//   ...BaseProps,
//   -- What sails here, for screen readers.
//   label :: String,
//   -- How you look at them: from above (the default), or from the side.
//   view :: SeaView | Undefined,
//   -- What is connected. An `id` that is not there is left out. Decoration: say it in the labels too.
//   links :: [SeaLink] | Undefined,
//   -- `Ship`s, and `ShipLoad`s that are not on board of one.
//   children :: Node
// }

// ViewContext :: Context SeaView
const ViewContext = createContext("top");

const NO_LINKS = [];

// Where something lies in the sea. Offsets, so that a ship that bobs keeps its place.
// boxIn :: Element -> Element -> Box
const boxIn = sea => element => {
  const box = { x: 0, y: 0, w: element.offsetWidth, h: element.offsetHeight };
  for (let at = element; at && at !== sea && sea.contains(at); at = at.offsetParent) {
    box.x += at.offsetLeft;
    box.y += at.offsetTop;
  }
  return box;
};

// targetsOf :: [SeaLink] -> [String]
const targetsOf = links => links.map(l => l.to).filter((to, i, all) => all.indexOf(to) === i);

// The lines as they run now.
// measured :: (Element, Boolean, [SeaLink]) -> [Line]
const measured = (sea, side, links) => {
  const box = boxIn(sea);
  const targets = targetsOf(links);
  const named = Array.from(sea.querySelectorAll("[id]"));
  // endOf :: String -> End | Null
  const endOf = id => {
    const found = named.find(e => e.id === id);
    if (!found) return null;
    const ship = box(found.closest(".rv-ship") ?? found);
    // From the side a line leaves the deck, not the top of the bridge.
    const deck = side && found.classList.contains("rv-ship") ? found.querySelector(".rv-ship-deck") : null;
    return { ship, at: box(deck ?? found) };
  };
  const ties = links.flatMap(l => {
    const [from, to] = [endOf(l.from), endOf(l.to)];
    return from && to ? [{ from, to, lane: targets.indexOf(l.to), intent: l.intent ?? "positive" }] : [];
  });
  return linesOf(side, targets.length, Array.from(sea.querySelectorAll(".rv-ship")).map(box))(ties);
};

// The lines, measured again whenever something in the sea changes size.
// useLines :: (Boolean, [SeaLink]) -> [{ current :: Element | Null }, [Line]]
const useLines = (side, links) => {
  const ref = useRef(null);
  const [lines, setLines] = useState([]);
  useLayoutEffect(() => {
    const sea = ref.current;
    if (!sea) return undefined;
    const measure = () => {
      const now = measured(sea, side, links);
      setLines(before => (JSON.stringify(before) === JSON.stringify(now) ? before : now));
    };
    measure();
    if (links.length === 0 || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    [sea, ...sea.querySelectorAll(".rv-ship, .rv-load")].forEach(e => observer.observe(e));
    return () => observer.disconnect();
  });
  return [ref, lines];
};

// Lines :: { lines :: [Line], behind :: Boolean } -> ReactElement | Null
const Lines = ({ lines, behind }) => {
  const shown = lines.filter(l => l.behind === behind);
  if (shown.length === 0) return null;
  return (
    <svg aria-hidden className={cx("rv-sea-lines", behind && "is-behind")}>
      {shown.map((l, i) => <g className={`is-${l.intent}`} key={i}><path d={l.d} />{behind ? null : <circle cx={l.x} cy={l.y} r={3} />}</g>)}
    </svg>
  );
};

// Ships: machines, what they carry, and what connects them. From above they point up on a small screen instead
// of to the right.
// Sea :: SeaProps -> ReactElement
export const Sea = ({ label, view = "top", links = NO_LINKS, children, className, id, style }) => {
  const [ref, lines] = useLines(view === "side", links);
  return (
    <ViewContext.Provider value={view}>
      <div aria-label={label} className={cx("rv-sea", `is-${view}`, className)} id={id} ref={ref} role="group" style={{ "--rv-sea-lanes": targetsOf(links).length, ...style }}>
        <Lines behind lines={lines} />
        {children}
        <Lines behind={false} lines={lines} />
      </div>
    </ViewContext.Provider>
  );
};

// ShipProps :: {
//   ...BaseProps,
//   -- Its name; may hold a link.
//   title :: Node,
//   -- How it is doing, in a word or two, next to a dot in the colour of `intent`.
//   status :: Node | Undefined,
//   -- "neutral" lies still: nothing is known about it.
//   intent :: Intent | Undefined,
//   -- The one that leads the fleet: a star, or from the side a flag.
//   flag :: Boolean | Undefined,
//   -- What the star or flag means, for screen readers and the mouse.
//   flagLabel :: String | Undefined,
//   -- It is working: it leaves a wake, or from the side there is smoke.
//   busy :: Boolean | Undefined,
//   -- In the header: a `Menu` or an icon button.
//   actions :: Node | Undefined,
//   -- What it does now and what it measures.
//   footer :: Node | Undefined,
//   -- One ship that tells everything, as wide as its place. Holds `ShipPart`s.
//   large :: Boolean | Undefined,
//   -- `ShipLoad`s, on deck.
//   children :: Node | Undefined
// }

// HullProps :: { head :: Node, footer :: Node | Undefined, flag :: Node, children :: Node | Undefined }

// From above: the header, the deck and the footer, with the bow ahead.
// TopHull :: HullProps -> ReactElement
const TopHull = ({ head, footer, children }) => (
  <>
    <div aria-hidden className="rv-ship-wake" />
    <div className="rv-ship-body">
      {head}
      <div className="rv-ship-deck">{children}</div>
      {footer ? <div className="rv-ship-foot">{footer}</div> : null}
    </div>
    <div aria-hidden className="rv-ship-bow" />
  </>
);

// From the side: the load stacked from the deck up, the header and the footer on the hull.
// SideHull :: HullProps -> ReactElement
const SideHull = ({ head, footer, flag, children }) => (
  <div className="rv-ship-float">
    <div className="rv-ship-top">
      <div className="rv-ship-house">{flag}<i className="rv-ship-funnel" /><b /></div>
      <div className="rv-ship-deck">{children}</div>
    </div>
    <div className="rv-ship-hull">
      {head}
      {footer ? <div className="rv-ship-foot">{footer}</div> : null}
    </div>
  </div>
);

// A machine as a ship, with what it runs on deck. Seen the way its `Sea` says.
// Ship :: ShipProps -> ReactElement
export const Ship = ({ title, status, intent = "positive", flag, flagLabel, busy, actions, footer, large, children, className, id, style }) => {
  const side = useContext(ViewContext) === "side";
  const Hull = side ? SideHull : TopHull;
  const cloth = flag && side ? <svg aria-hidden={flagLabel ? undefined : true} aria-label={flagLabel} className="rv-ship-flag" role={flagLabel ? "img" : undefined} viewBox="0 0 24 34"><path d="M3 34V1" /><path className="rv-ship-cloth" d="M3 2h18l-5 6 5 6H3z" /></svg> : null;
  const head = (
    <div className="rv-ship-head">
      <strong>{flag && !side ? <span className="rv-ship-star" title={flagLabel}><Icon label={flagLabel} name="star" size={16} /></span> : null}{title}</strong>
      {status ? <StatusDot intent={intent}>{status}</StatusDot> : null}
      {actions ? <div className="rv-ship-actions">{actions}</div> : null}
    </div>
  );
  return (
    <div aria-label={typeof title === "string" ? title : undefined} className={cx("rv-ship", `is-${intent}`, busy && "is-busy", large && "is-large", className)} id={id} role="group" style={style}>
      <Hull flag={cloth} footer={footer} head={head}>{children}</Hull>
    </div>
  );
};

// ShipLoadProps :: {
//   ...BaseProps,
//   title :: String,
//   icon :: IconName,
//   -- Small, after the title.
//   note :: Node | Undefined,
//   intent :: Intent | Undefined,
//   busy :: Boolean | Undefined,
//   -- All of it, for screen readers and as a tooltip.
//   label :: String,
//   -- With this it can be chosen, like a checkbox.
//   checked :: Boolean | Undefined,
//   -- Dimmed and not to be chosen for now: something is being done to it. Say what in `note` and `label`.
//   disabled :: Boolean | Undefined,
//   -- Without this it is only a picture.
//   onClick :: (() -> ()) | Undefined
// }

// One part of the load: a container on deck.
// ShipLoad :: ShipLoadProps -> ReactElement
export const ShipLoad = ({ title, icon, note, intent = "positive", busy, label, checked, disabled, onClick, className, id, style }) => {
  const classes = cx("rv-load", `is-${intent}`, busy && "is-busy", checked && "is-picked", disabled && "is-disabled", className);
  const content = <>{checked ? <Icon name="check" size={16} /> : <Icon name={icon} size={16} />}<strong>{title}</strong>{note ? <span>{note}</span> : null}</>;
  if (!onClick) return <div className={classes} id={id} style={style} title={label}>{content}</div>;
  return <button aria-checked={checked} aria-label={label} className={classes} disabled={disabled} id={id} onClick={onClick} role={checked === undefined ? undefined : "checkbox"} style={style} title={label} type="button">{content}</button>;
};

// ShipPartProps :: {
//   ...BaseProps,
//   title :: String,
//   icon :: IconName,
//   -- What it is, or where: one quiet line.
//   note :: Node | Undefined,
//   -- In a few words, for example "Working" or "Stopped".
//   status :: Node,
//   intent :: Intent | Undefined,
//   -- It is working on something right now: a light runs along its edge.
//   busy :: Boolean | Undefined,
//   -- Dimmed: something is being done to it. Say what in `status`; its `actions` keep working.
//   disabled :: Boolean | Undefined,
//   -- Twice as wide, for the few that have more to say.
//   wide :: Boolean | Undefined,
//   -- In its corner: a `Menu` or an icon button.
//   actions :: Node | Undefined,
//   -- Below: numbers, or what is wrong.
//   children :: Node | Undefined
// }

// One part on the deck of a large `Ship`, with all there is to know about it.
// ShipPart :: ShipPartProps -> ReactElement
export const ShipPart = ({ title, icon, note, status, intent = "neutral", busy, disabled, wide, actions, children, className, id, style }) => (
  <div aria-disabled={disabled} aria-label={title} className={cx("rv-ship-part", `is-${intent}`, busy && "is-busy", disabled && "is-disabled", wide && "is-wide", className)} id={id} role="group" style={style}>
    <Icon name={icon} size={20} />
    <div className="rv-ship-part-words">
      <strong>{title}</strong>
      {note ? <span>{note}</span> : null}
      <StatusDot intent={intent}>{status}</StatusDot>
    </div>
    {actions ? <div className="rv-ship-part-actions">{actions}</div> : null}
    {children ? <div className="rv-ship-part-more">{children}</div> : null}
  </div>
);
