import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js
import { Field, useFieldControl } from "./Field.jsx";

// TextControlProps :: {
//   ...BaseProps,
//   label :: String,
//   hideLabel :: Boolean | Undefined,
//   value :: String,
//   onChange :: String -> (),
//   help :: Node | Undefined,
//   error :: Node | Undefined,
//   aside :: Node | Undefined,
//   placeholder :: String | Undefined,
//   disabled :: Boolean | Undefined,
//   readOnly :: Boolean | Undefined,
//   required :: Boolean | Undefined,
//   autoFocus :: Boolean | Undefined,
//   name :: String | Undefined,
//   maxLength :: Number | Undefined
// }

// TextFieldProps :: {
//   ...TextControlProps,
//   type :: "text" | "email" | "password" | "url" | "tel" | "date" | "time" | "datetime-local" | Undefined,
//   icon :: IconName | Undefined,
//   -- Before the text, for example "from".
//   start :: Node | Undefined,
//   -- After the text, for example a unit or a button.
//   end :: Node | Undefined,
//   autoComplete :: String | Undefined,
//   -- Text to choose from while typing.
//   suggestions :: [String] | Undefined,
//   onEnter :: (() -> ()) | Undefined
// }

// One line of text, or a date.
// TextField :: TextFieldProps -> ReactElement
export const TextField = ({ label, hideLabel, value, onChange, help, error, aside, type = "text", icon, start, end, suggestions, onEnter, className, id, style, ...input }) => {
  const control = useFieldControl(id, Boolean(help), Boolean(error));
  const list = suggestions ? control.id + "-list" : undefined;
  return (
    <Field aside={aside} className={className} controlId={control.id} error={error} help={help} hideLabel={hideLabel} label={label} style={style}>
      <div className={cx("rv-input", Boolean(error) && "is-error", input.disabled && "is-disabled")}>
        {icon ? <Icon name={icon} /> : null}
        {start}
        <input
          {...input}
          {...control}
          list={list}
          onChange={e => onChange(e.target.value)}
          onKeyDown={onEnter ? e => (e.key === "Enter" ? onEnter() : undefined) : undefined}
          type={type}
          value={value}
        />
        {end}
        {suggestions ? <datalist id={list}>{suggestions.map(s => <option key={s} value={s} />)}</datalist> : null}
      </div>
    </Field>
  );
};

// TextAreaProps :: {
//   ...TextControlProps,
//   rows :: Number | Undefined
// }

// More lines of text.
// TextArea :: TextAreaProps -> ReactElement
export const TextArea = ({ label, hideLabel, value, onChange, help, error, aside, rows = 4, className, id, style, ...input }) => {
  const control = useFieldControl(id, Boolean(help), Boolean(error));
  return (
    <Field aside={aside} className={className} controlId={control.id} error={error} help={help} hideLabel={hideLabel} label={label} style={style}>
      <div className={cx("rv-input is-area", Boolean(error) && "is-error", input.disabled && "is-disabled")}>
        <textarea {...input} {...control} onChange={e => onChange(e.target.value)} rows={rows} value={value} />
      </div>
    </Field>
  );
};
