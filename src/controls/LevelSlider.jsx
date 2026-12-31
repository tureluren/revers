import { cx } from "../core/cx.js";
import { Field, useFieldControl } from "./Field.jsx";

// LevelSliderProps :: {
//   ...BaseProps,
//   label :: String,
//   -- The names of the levels, the lowest first: three to six.
//   levels :: [String],
//   -- From 1.
//   value :: Number,
//   onChange :: Number -> (),
//   help :: Node | Undefined,
//   -- On one line, for in a table: the label is only for screen readers.
//   compact :: Boolean | Undefined,
//   disabled :: Boolean | Undefined
// }

// The colours from calm to warm, one for each level.
const HUES = ["calm", "cool", "fresh", "warm", "hot", "peak"];

// With fewer levels the first and the last colour stay the outer ones.
// hueOf :: Number -> Number -> String
const hueOf = count => level => HUES[count >= HUES.length ? level - 1 : Math.round(((level - 1) / Math.max(1, count - 1)) * 4)];

// How much something matters, on a scale with a few names. Each level has its own colour.
// LevelSlider :: LevelSliderProps -> ReactElement
export const LevelSlider = ({ label, levels, value, onChange, help, compact, disabled, className, id, style }) => {
  const control = useFieldControl(id, Boolean(help), false);
  const hue = hueOf(levels.length);
  const name = levels[value - 1];
  const now = <output className={`rv-level is-${hue(value)}`} htmlFor={control.id}>{name}</output>;
  return (
    <Field
      aside={compact ? null : now}
      className={cx("rv-level-slider", compact && "is-compact", className)}
      controlId={control.id}
      help={help}
      hideLabel={compact}
      label={label}
      style={{ "--rv-levels": levels.length, ...style }}
    >
      <div className="rv-level-bar">
        <div aria-hidden className="rv-level-steps">{levels.map((l, i) => <span className={i < value ? `is-${hue(i + 1)}` : undefined} key={l} />)}</div>
        <input {...control} aria-valuetext={name} disabled={disabled} max={levels.length} min={1} onChange={e => onChange(Number(e.target.value))} step={1} type="range" value={value} />
      </div>
      {compact ? now : null}
    </Field>
  );
};

// LevelTagProps :: {
//   ...BaseProps,
//   -- The names of the levels, the lowest first: three to six.
//   levels :: [String],
//   -- From 1.
//   value :: Number
// }

// A level to read, in the same colours as the slider that sets it.
// LevelTag :: LevelTagProps -> ReactElement
export const LevelTag = ({ levels, value, className, id, style }) => {
  const hue = hueOf(levels.length);
  return (
    <span className={cx("rv-level-tag", className)} id={id} style={style}>
      <span aria-hidden className="rv-level-tag-steps">{levels.map((l, i) => <i className={i < value ? `is-${hue(i + 1)}` : undefined} key={l} />)}</span>
      <span className={`rv-level is-${hue(value)}`}>{levels[value - 1]}</span>
    </span>
  );
};
