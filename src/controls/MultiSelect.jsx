import { useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { useDismiss } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";
import { Tag } from "../figures/Tag.jsx";
import { Field, useFieldControl } from "./Field.jsx";

// MultiSelectProps :: {
//   ...BaseProps,
//   label :: String,
//   hideLabel :: Boolean | Undefined,
//   options :: [Option],
//   values :: [String],
//   onChange :: [String] -> (),
//   placeholder :: String | Undefined,
//   help :: Node | Undefined,
//   error :: Node | Undefined,
//   -- After the label, for example an `InfoTip`.
//   aside :: Node | Undefined,
//   disabled :: Boolean | Undefined
// }

// More than one choice out of a long list, with search.
// MultiSelect :: MultiSelectProps -> ReactElement
export const MultiSelect = ({ label, hideLabel, options, values, onChange, placeholder, help, error, aside, disabled, className, id, style }) => {
  const { messages } = useRevers();
  const control = useFieldControl(id, Boolean(help), Boolean(error));
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);
  useDismiss(open, [box], () => setOpen(false));

  const listId = control.id + "-options";
  const found = options.filter(o => !values.includes(o.value) && o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const current = Math.min(active, found.length - 1);

  // add :: Option -> ()
  const add = option => {
    if (option.disabled) return;
    onChange(values.concat(option.value));
    setQuery("");
  };
  // onKeyDown :: KeyboardEvent -> ()
  const onKeyDown = event => {
    const chosen = found[current];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (open && found.length > 0) setActive((current + (event.key === "ArrowDown" ? 1 : found.length - 1)) % found.length);
    } else if (event.key === "Enter" && open && chosen) {
      event.preventDefault();
      add(chosen);
    } else if (event.key === "Backspace" && query === "" && values.length > 0) {
      onChange(values.slice(0, -1));
    }
  };

  return (
    <Field aside={aside} className={className} controlId={control.id} error={error} help={help} hideLabel={hideLabel} label={label} style={style}>
      <div className="rv-multi" ref={box}>
        <div className={cx("rv-input is-multi", Boolean(error) && "is-error", disabled && "is-disabled")}>
          {values.map(v => (
            <Tag key={v} onRemove={disabled ? undefined : () => onChange(values.filter(x => x !== v))}>{options.find(o => o.value === v)?.label ?? v}</Tag>
          ))}
          <input
            {...control}
            aria-activedescendant={open && current >= 0 ? `${listId}-${current}` : undefined}
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded={open}
            autoComplete="off"
            disabled={disabled}
            onChange={e => {
              setQuery(e.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            role="combobox"
            value={query}
          />
        </div>
        {open ? (
          <ul aria-label={label} className="rv-surface rv-on-paper rv-options" id={listId} role="listbox">
            {found.map((o, i) => (
              <li
                aria-disabled={o.disabled}
                aria-selected={i === current}
                className="rv-option"
                id={`${listId}-${i}`}
                key={o.value}
                onClick={() => add(o)}
                onPointerMove={() => setActive(i)}
                role="option"
              >
                {o.label}
              </li>
            ))}
            {found.length === 0 ? <li aria-disabled aria-selected={false} className="rv-option" role="option">{messages.noResults}</li> : null}
          </ul>
        ) : null}
      </div>
    </Field>
  );
};
