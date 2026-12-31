import { useId } from "react";
import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";

// ToggleProps :: {
//   ...BaseProps,
//   checked :: Boolean,
//   onChange :: Boolean -> (),
//   label :: Node | Undefined,
//   description :: Node | Undefined,
//   disabled :: Boolean | Undefined,
//   name :: String | Undefined,
//   -- What it does, for the pointer.
//   title :: String | Undefined,
//   -- Without a visible label.
//   "aria-label" :: String | Undefined
// }

// SwitchProps :: ToggleProps

// On or off, at once.
// Switch :: SwitchProps -> ReactElement
export const Switch = ({ checked, onChange, label, description, disabled, name, title, className, id, style, "aria-label": ariaLabel }) => (
  <label className={cx("rv-toggle", disabled && "is-disabled", className)} style={style} title={title}>
    <input aria-label={ariaLabel} checked={checked} className="rv-switch" disabled={disabled} id={id} name={name} onChange={e => onChange(e.target.checked)} role="switch" type="checkbox" />
    {label || description ? <span className="rv-toggle-words"><span>{label}</span>{description ? <small>{description}</small> : null}</span> : null}
  </label>
);

// CheckboxProps :: {
//   ...ToggleProps,
//   -- Some, but not all, of the items below it.
//   indeterminate :: Boolean | Undefined
// }

// More than one choice.
// Checkbox :: CheckboxProps -> ReactElement
export const Checkbox = ({ checked, onChange, label, description, disabled, name, title, indeterminate = false, className, id, style, "aria-label": ariaLabel }) => (
  <label className={cx("rv-toggle", disabled && "is-disabled", className)} style={style} title={title}>
    <span className="rv-check">
      <input
        aria-label={ariaLabel}
        checked={checked}
        disabled={disabled}
        id={id}
        name={name}
        onChange={e => onChange(e.target.checked)}
        ref={element => {
          if (element) element.indeterminate = indeterminate;
        }}
        type="checkbox"
      />
      <Icon name={indeterminate ? "minus" : "check"} size={16} />
    </span>
    {label || description ? <span className="rv-toggle-words"><span>{label}</span>{description ? <small>{description}</small> : null}</span> : null}
  </label>
);

// CheckboxOption :: {
//   ...Option,
//   description :: Node | Undefined
// }

// CheckboxGroupProps :: {
//   ...BaseProps,
//   -- What you choose.
//   label :: String,
//   -- The label is only for screen readers.
//   hideLabel :: Boolean | Undefined,
//   options :: [CheckboxOption],
//   values :: [String],
//   onChange :: [String] -> (),
//   -- Next to each other.
//   inline :: Boolean | Undefined,
//   help :: Node | Undefined,
//   -- What is wrong. Takes the place of the help.
//   error :: Node | Undefined,
//   -- After the label, for example an `InfoTip`.
//   aside :: Node | Undefined
// }

// None, some or all of a short list.
// CheckboxGroup :: CheckboxGroupProps -> ReactElement
export const CheckboxGroup = ({ label, hideLabel, options, values, onChange, inline, help, error, aside, className, id, style }) => {
  const own = useId();
  const word = own + "-label";
  const more = own + "-help";
  return (
    <div aria-describedby={error || help ? more : undefined} aria-labelledby={word} className={cx("rv-field", className)} id={id} role="group" style={style}>
      <div className={hideLabel ? "rv-sr" : "rv-field-label"}>
        <span className="rv-label" id={word}>{label}</span>
        {aside}
      </div>
      <div className={cx("rv-checks", inline && "is-inline")}>
        {options.map(o => (
          <Checkbox
            checked={values.includes(o.value)}
            description={o.description}
            disabled={o.disabled}
            key={o.value}
            label={o.label}
            onChange={on => onChange(on ? values.concat(o.value) : values.filter(v => v !== o.value))}
          />
        ))}
      </div>
      {error || help ? <div className={cx("rv-help", Boolean(error) && "is-error")} id={more}>{error || help}</div> : null}
    </div>
  );
};

// RadioProps :: {
//   ...BaseProps,
//   -- What you choose.
//   label :: String,
//   -- The label is only for screen readers.
//   hideLabel :: Boolean | Undefined,
//   options :: [Option],
//   value :: String,
//   onChange :: String -> (),
//   -- Next to each other.
//   inline :: Boolean | Undefined
// }

// One choice out of a list.
// Radio :: RadioProps -> ReactElement
export const Radio = ({ label, hideLabel, options, value, onChange, inline, className, id, style }) => {
  const name = useId();
  return (
    <fieldset className={cx("rv-radios", inline && "is-inline", className)} id={id} style={style}>
      <legend className={hideLabel ? "rv-sr" : "rv-label"}>{label}</legend>
      {options.map(o => (
        <label className={cx("rv-toggle", o.disabled && "is-disabled")} key={o.value}>
          <input checked={o.value === value} className="rv-radio" disabled={o.disabled} name={name} onChange={() => onChange(o.value)} type="radio" value={o.value} />
          <span className="rv-toggle-words">{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
};
