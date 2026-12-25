import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { InfoTip } from "../feedback/Term.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js
import { Text } from "./Text.jsx";

// SurfaceProps :: {
//   ...BaseProps,
//   tone :: Tone | Undefined,
//   -- How much it weighs: the one thing the page is about, or what only goes with it.
//   level :: "main" | "normal" | "aside" | Undefined,
//   title :: Node | Undefined,
//   -- Quietly before the title: what this is about.
//   icon :: IconName | Undefined,
//   -- The level of the title in the outline of the page.
//   titleAs :: "h2" | "h3" | "h4" | Undefined,
//   -- One short line. Longer than that belongs in `help`.
//   description :: Node | Undefined,
//   -- The explanation, behind an info button next to the title.
//   help :: Node | Undefined,
//   -- Top right, for example a `SegmentedControl`.
//   actions :: Node | Undefined,
//   -- No space inside: for a picture or a table up to the edge.
//   flush :: Boolean | Undefined,
//   children :: Node | Undefined
// }

// A colour plane. Planes touch each other; loose cards do not exist here.
// Surface :: SurfaceProps -> ReactElement
export const Surface = ({ tone = "plain", level = "normal", title, icon, titleAs = "h2", description, help, actions, flush, children, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <section className={cx("rv-surface", `rv-on-${tone}`, "rv-plane", level !== "normal" && `is-${level}`, flush && "is-flush", className)} id={id} style={style}>
      {title || description || actions ? (
        <header className="rv-plane-head">
          <div className="rv-plane-words">
            {title ? (
              <div className="rv-plane-title">
                {icon ? <Icon className="rv-title-icon" name={icon} /> : null}
                <Text as={titleAs} variant="heading">{title}</Text>
                {help ? <InfoTip title={typeof title === "string" ? title : messages.explain}>{help}</InfoTip> : null}
              </div>
            ) : null}
            {description ? <Text muted variant="small">{description}</Text> : null}
          </div>
          {actions ? <div className="rv-plane-actions">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
};
