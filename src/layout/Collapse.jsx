import { useId } from "react";
import { useControlled } from "../core/hooks.js";
import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";

// CollapseProps :: {
//   ...BaseProps,
//   title :: Node,
//   description :: Node | Undefined,
//   -- To the right of the title, always visible.
//   aside :: Node | Undefined,
//   open :: Boolean | Undefined,
//   defaultOpen :: Boolean | Undefined,
//   onOpenChange :: (Boolean -> ()) | Undefined,
//   children :: Node | Undefined
// }

// A section that opens and closes. Closed, its content is not drawn.
// Collapse :: CollapseProps -> ReactElement
export const Collapse = ({ title, description, aside, open, defaultOpen = false, onOpenChange, children, className, id, style }) => {
  const [isOpen, setOpen] = useControlled(open, defaultOpen, onOpenChange);
  const body = useId();
  return (
    <section className={cx("rv-collapse", className)} id={id} style={style}>
      <div className="rv-collapse-head">
        <button aria-controls={isOpen ? body : undefined} aria-expanded={isOpen} className="rv-collapse-toggle" onClick={() => setOpen(!isOpen)} type="button">
          <Icon className={isOpen ? "is-open" : undefined} name="chevron-right" />
          <span>
            <span className="rv-collapse-title">{title}</span>
            {description ? <span className="rv-collapse-description">{description}</span> : null}
          </span>
        </button>
        {aside ? <div>{aside}</div> : null}
      </div>
      {isOpen ? <div className="rv-collapse-body" id={body}>{children}</div> : null}
    </section>
  );
};
