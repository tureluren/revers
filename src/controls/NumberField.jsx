import { useState } from "react";
import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
import { Field, useFieldControl } from "./Field.jsx";

// NumberFieldProps :: {
//   ...BaseProps,
//   label :: String,
//   hideLabel :: Boolean | Undefined,
//   -- `null` is an empty field.
//   value :: Number | Null,
//   onChange :: Number | Null -> (),
//   min :: Number | Undefined,
//   max :: Number | Undefined,
//   step :: Number | Undefined,
//   -- After the number, for example "%".
//   unit :: String | Undefined,
//   help :: Node | Undefined,
//   error :: Node | Undefined,
//   aside :: Node | Undefined,
//   disabled :: Boolean | Undefined
// }

// decimals :: Number -> Number
const decimals = step => (String(step).split(".")[1] ?? "").length;

// A number with a button on each side. Takes a comma as well as a point.
// NumberField :: NumberFieldProps -> ReactElement
export const NumberField = ({ label, hideLabel, value, onChange, min = -Infinity, max = Infinity, step = 1, unit, help, error, aside, disabled, className, id, style }) => {
  const { messages } = useRevers();
  const control = useFieldControl(id, Boolean(help), Boolean(error));
  // What is being typed ("0," on the way to 0,5) until it is a number.
  const [draft, setDraft] = useState(null);

  // clamp :: Number -> Number
  const clamp = n => Math.min(max, Math.max(min, n));
  // move :: Number -> ()
  const move = by => {
    const from = value ?? (Number.isFinite(min) ? min - by : 0);
    const digits = Math.max(decimals(step), decimals(from));
    setDraft(null);
    onChange(clamp(Number((from + by).toFixed(digits))));
  };
  // type :: String -> ()
  const type = text => {
    setDraft(text);
    if (text.trim() === "") onChange(null);
    const n = Number(text.replace(",", "."));
    if (text.trim() !== "" && Number.isFinite(n) && n === clamp(n)) onChange(n);
  };
  const leave = () => {
    const n = draft === null || draft.trim() === "" ? null : Number(draft.replace(",", "."));
    if (n !== null && Number.isFinite(n) && n !== clamp(n)) onChange(clamp(n));
    setDraft(null);
  };

  return (
    <Field aside={aside} className={className} controlId={control.id} error={error} help={help} hideLabel={hideLabel} label={label} style={style}>
      <div className={cx("rv-number", disabled && "is-disabled")}>
        <button aria-label={`${messages.decrease}: ${label}`} className="rv-button is-quiet is-medium is-icon" disabled={disabled || (value !== null && value <= min)} onClick={() => move(-step)} tabIndex={-1} type="button"><Icon name="minus" /></button>
        <span className="rv-number-value">
          <input
            {...control}
            aria-valuemax={Number.isFinite(max) ? max : undefined}
            aria-valuemin={Number.isFinite(min) ? min : undefined}
            aria-valuenow={value ?? undefined}
            disabled={disabled}
            inputMode="decimal"
            onBlur={leave}
            onChange={e => type(e.target.value)}
            onKeyDown={e => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              move((e.key === "ArrowUp" ? step : -step) * (e.shiftKey ? 10 : 1));
            }}
            role="spinbutton"
            size={Math.max(2, (draft ?? String(value ?? "")).length)}
            value={draft ?? (value === null ? "" : String(value))}
          />
          {unit ? <span>{unit}</span> : null}
        </span>
        <button aria-label={`${messages.increase}: ${label}`} className="rv-button is-quiet is-medium is-icon" disabled={disabled || (value !== null && value >= max)} onClick={() => move(step)} tabIndex={-1} type="button"><Icon name="plus" /></button>
      </div>
    </Field>
  );
};
