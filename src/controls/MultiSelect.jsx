import { useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { useDismiss, useFloating, useTopLayer } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";
import { Tag } from "../figures/Tag.jsx";
import { Field, useFieldControl } from "./Field.jsx";

// MultiSelectProps :: {
//   ...BaseProps,
//   label :: String,
//   hideLabel :: Boolean | Undefined,
//   options :: [Option],
//   -- For options from a server: gets what is typed, and an empty text when the list opens. `options` is then shown as it is.
//   onSearch :: (String -> ()) | Undefined,
//   -- The options are on their way.
//   loading :: Boolean | Undefined,
//   -- The names of chosen values that are not in `options` now.
//   chosen :: [Option] | Undefined,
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
export const MultiSelect = ({ label, hideLabel, options, onSearch, loading, chosen = [], values, onChange, placeholder, help, error, aside, disabled, className, id, style }) => {
  const { messages } = useRevers();
  const control = useFieldControl(id, Boolean(help), Boolean(error));
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const list = useRef(null);
  useDismiss(open, [box], () => setOpen(false));
  useTopLayer(open, list);
  const place = useFloating(open, box, list, "bottom-start");

  const listId = control.id + "-options";
  const found = options.filter(o => !values.includes(o.value) && (onSearch !== undefined || o.label.toLowerCase().includes(query.trim().toLowerCase())));
  // nameOf :: String -> String
  const nameOf = value => options.concat(chosen).find(o => o.value === value)?.label ?? value;
  const current = Math.min(active, found.length - 1);

  // add :: Option -> ()
  const add = option => {
    if (option.disabled) return;
    onChange(values.concat(option.value));
    setQuery("");
    if (query !== "") onSearch?.("");
  };
  // show :: () -> ()
  const show = () => {
    if (open) return;
    setOpen(true);
    onSearch?.(query);
  };
  // onKeyDown :: KeyboardEvent -> ()
  const onKeyDown = event => {
    const pointed = found[current];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      show();
      if (open && found.length > 0) setActive((current + (event.key === "ArrowDown" ? 1 : found.length - 1)) % found.length);
    } else if (event.key === "Enter" && open && pointed) {
      event.preventDefault();
      add(pointed);
    } else if (event.key === "Backspace" && query === "" && values.length > 0) {
      onChange(values.slice(0, -1));
    }
  };

  return (
    <Field aside={aside} className={className} controlId={control.id} error={error} help={help} hideLabel={hideLabel} label={label} style={style}>
      <div className="rv-multi" ref={box}>
        <div className={cx("rv-input is-multi", Boolean(error) && "is-error", disabled && "is-disabled")}>
          {values.map(v => (
            <Tag key={v} onRemove={disabled ? undefined : () => onChange(values.filter(x => x !== v))}>{nameOf(v)}</Tag>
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
              onSearch?.(e.target.value);
            }}
            onClick={show}
            onFocus={show}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            role="combobox"
            value={query}
          />
        </div>
        {open ? (
          <ul aria-busy={loading} aria-label={label} className="rv-surface rv-on-paper rv-options" id={listId} ref={list} role="listbox" style={place}>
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
            {found.length === 0 ? <li aria-disabled aria-selected={false} className="rv-option" role="option">{loading ? messages.loading : messages.noResults}</li> : null}
          </ul>
        ) : null}
      </div>
    </Field>
  );
};
