import { useId, useState } from "react";
import { cx } from "../core/cx.js";
import { useBreakpoint } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";
import { Button } from "../controls/Button.jsx";
import { IconButton } from "../controls/IconButton.jsx";
import { InfoTip } from "../feedback/Term.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js
import { JumpRow, usePageBar, usePageParts } from "./Page.jsx";
import { Text } from "./Text.jsx";

// A key fact in the header.
// Fact :: {
//   label :: String,
//   value :: Node
// }

// PageHeaderProps :: {
//   ...BaseProps,
//   title :: Node,
//   -- In place of the title, for example a `Scoreboard`. The title is then for screen readers only.
//   hero :: Node | Undefined,
//   -- Small, above the title: what kind of thing this is.
//   kind :: Node | Undefined,
//   -- Before the title, belongs to `kind`: a coach, a referee, a match.
//   icon :: IconName | Undefined,
//   -- One short line. Longer than that belongs in `help`.
//   description :: Node | Undefined,
//   -- The explanation, behind an info button next to the title.
//   help :: Node | Undefined,
//   facts :: [Fact] | Undefined,
//   -- Goes back with a link.
//   backHref :: String | Undefined,
//   -- Goes back with your own function.
//   onBack :: (() -> ()) | Undefined,
//   -- Buttons, top right.
//   actions :: Node | Undefined,
//   -- Usually a `TabBar`. Stays in view while scrolling.
//   navigation :: Node | Undefined,
//   tone :: Tone | Undefined,
//   -- The navigation and the filters stay in view. On a phone only the filters, when there are both; on a long page there the row with its parts instead.
//   sticky :: Boolean | Undefined,
//   children :: Node | Undefined
// }

// The top of a page: a list, a detail page or a form.
// PageHeader :: PageHeaderProps -> ReactElement
export const PageHeader = ({ title, hero, kind, icon, description, help, facts = [], backHref, onBack, actions, navigation, tone = "plain", sticky = true, children, className, id, style }) => {
  const { messages } = useRevers();
  const apart = useBreakpoint() === "phone" && Boolean(navigation) && Boolean(children);
  const parts = usePageParts();
  const jumps = parts.length > 0;
  const stays = sticky && !jumps && Boolean(navigation || children);
  const bar = usePageBar(stays);
  const jumpBar = usePageBar(jumps);
  const canBack = backHref !== undefined || onBack !== undefined;
  return (
    <>
      <header className={cx("rv-surface", `rv-on-${tone}`, "rv-page-head", className)} id={id} style={style}>
        <div className="rv-page-head-top">
          {canBack ? <IconButton href={backHref} icon="arrow-left" label={messages.back} onClick={onBack} /> : null}
          {icon && !hero ? <span className="rv-page-icon"><Icon name={icon} size={28} /></span> : null}
          {hero ? <div className="rv-page-head-hero"><h1 className="rv-sr">{title}</h1>{hero}</div> : <div className="rv-page-head-words">
            {kind ? <Text muted variant="small">{kind}</Text> : null}
            <div className="rv-plane-title">
              <Text as="h1" variant="title">{title}</Text>
              {help ? <InfoTip title={typeof title === "string" ? title : messages.explain}>{help}</InfoTip> : null}
            </div>
            {description ? <Text muted variant="small">{description}</Text> : null}
          </div>}
          {actions ? <div className="rv-page-head-actions">{actions}</div> : null}
        </div>
        {facts.length > 0 ? (
          <dl className="rv-facts">
            {facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
        ) : null}
      </header>
      {apart ? <div className={cx("rv-surface", `rv-on-${tone}`, "rv-page-bar")}>{navigation}</div> : null}
      {navigation || children ? (
        <div className={cx("rv-surface", `rv-on-${tone}`, "rv-page-bar", stays && "is-sticky")} ref={bar}>
          {apart ? null : navigation}
          {children}
        </div>
      ) : null}
      {jumps ? <div className={cx("rv-surface", `rv-on-${tone}`, "rv-page-bar is-sticky is-jump")} ref={jumpBar}><JumpRow parts={parts} /></div> : null}
    </>
  );
};

// FilterBarProps :: {
//   ...BaseProps,
//   -- On the button. Left out: "Filters". For a second bar on the same page.
//   label :: String | Undefined,
//   -- How many filters are filled in.
//   active :: Number | Undefined,
//   onClear :: (() -> ()) | Undefined,
//   -- For example "1,234 matches".
//   count :: Node | Undefined,
//   -- Always in view: a search field, a period.
//   children :: Node | Undefined,
//   -- Behind the button Filters.
//   panel :: Node | Undefined,
//   actions :: Node | Undefined,
//   -- On a phone `children` go behind the button too.
//   tuck :: Boolean | Undefined
// }

// Filters above a list, with the less used ones behind a button.
// FilterBar :: FilterBarProps -> ReactElement
export const FilterBar = ({ label, active = 0, onClear, count, children, panel, actions, tuck, className, id, style }) => {
  const { messages } = useRevers();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const tucked = useBreakpoint() === "phone" && tuck === true && Boolean(children);
  const behind = tucked || panel ? <>{tucked ? children : null}{panel}</> : null;
  return (
    <div className={cx("rv-filterbar", className)} id={id} style={style}>
      <div className="rv-filterbar-row">
        {behind ? (
          <Button aria-controls={open ? panelId : undefined} aria-expanded={open} icon="sliders-horizontal" onClick={() => setOpen(!open)} variant="quiet">
            {label ?? messages.filters}
            {active > 0 ? <span className="rv-count">{active}</span> : null}
          </Button>
        ) : null}
        {active > 0 && onClear ? <IconButton icon="funnel-x" label={messages.clearFilters} onClick={onClear} /> : null}
        {count ? <Text muted variant="small">{count}</Text> : null}
        {children && !tucked ? <div className="rv-filterbar-main">{children}</div> : null}
        {actions ? <div className="rv-filterbar-actions">{actions}</div> : null}
      </div>
      {open && behind ? <div className="rv-filterbar-panel" id={panelId}>{behind}</div> : null}
    </div>
  );
};
