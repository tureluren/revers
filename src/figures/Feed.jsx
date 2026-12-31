import { useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// FeedItem :: {
//   key :: String,
//   -- When, in a few characters: "20:14:07".
//   time :: Node | Undefined,
//   -- Before the title, for example a `Mark`: what kind of thing this is.
//   mark :: Node | Undefined,
//   title :: Node,
//   -- Where the title leads.
//   href :: String | Undefined,
//   -- Quietly after the title.
//   note :: Node | Undefined,
//   -- At the end of the line.
//   aside :: Node | Undefined
// }

// FeedProps :: {
//   ...BaseProps,
//   -- For a screen reader.
//   label :: String,
//   -- The newest first.
//   items :: [FeedItem]
// }

// What just happened, one line each. A new line slides in at the top; the list
// stands still while you point at it.
// Feed :: FeedProps -> ReactElement
export const Feed = ({ label, items, className, id, style }) => {
  const { link: Link } = useRevers();
  const [held, setHeld] = useState(null);
  // What was there from the start does not slide in.
  const first = useRef(new Set(items.map(i => i.key)));
  const shown = held ?? items;
  return (
    <ol
      aria-label={label}
      className={cx("rv-feed", className)}
      id={id}
      onPointerEnter={event => (event.pointerType === "touch" ? undefined : setHeld(items))}
      onPointerLeave={() => setHeld(null)}
      style={style}
    >
      {shown.map(item => (
        <li className={first.current.has(item.key) ? undefined : "is-new"} key={item.key}>
          {item.time === undefined ? null : <time>{item.time}</time>}
          <div className="rv-feed-words">{item.mark ?? null}{item.href === undefined ? <span>{item.title}</span> : <Link href={item.href}>{item.title}</Link>}{item.note ? <small>{item.note}</small> : null}</div>
          {item.aside ? <div className="rv-feed-aside">{item.aside}</div> : null}
        </li>
      ))}
    </ol>
  );
};
