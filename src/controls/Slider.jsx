import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";
import { Field, useFieldControl } from "./Field.jsx";

// SliderProps :: {
//   ...BaseProps,
//   label :: String,
//   value :: Number,
//   onChange :: Number -> (),
//   min :: Number | Undefined,
//   max :: Number | Undefined,
//   step :: Number | Undefined,
//   format :: (Number -> String) | Undefined,
//   -- The value large above the bar.
//   showValue :: Boolean | Undefined,
//   help :: Node | Undefined,
//   disabled :: Boolean | Undefined
// }

// Drag, or use the arrow keys.
// Slider :: SliderProps -> ReactElement
export const Slider = ({ label, value, onChange, min = 0, max = 100, step = 1, format, showValue = true, help, disabled, className, id, style }) => {
  const number = useNumber();
  const control = useFieldControl(id, Boolean(help), false);
  const text = format ? format(value) : number(value);
  const filled = { "--rv-filled": ((value - min) / (max - min || 1)) * 100 + "%" };
  return (
    <Field className={cx("rv-slider", className)} controlId={control.id} help={help} label={label} style={style}>
      {showValue ? <output className="rv-slider-value" htmlFor={control.id}>{text}</output> : null}
      <input {...control} aria-valuetext={text} disabled={disabled} max={max} min={min} onChange={e => onChange(Number(e.target.value))} step={step} style={filled} type="range" value={value} />
    </Field>
  );
};
