import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";
import { Field, useFieldControl } from "./Field.jsx";

// SelectProps :: {
//   ...BaseProps,
//   label :: String,
//   hideLabel :: Boolean | Undefined,
//   options :: [Option],
//   value :: String,
//   onChange :: String -> (),
//   -- Shown while the value is empty.
//   placeholder :: String | Undefined,
//   help :: Node | Undefined,
//   error :: Node | Undefined,
//   aside :: Node | Undefined,
//   disabled :: Boolean | Undefined,
//   name :: String | Undefined
// }

// One choice out of a long list, with the picker of the device.
// Select :: SelectProps -> ReactElement
export const Select = ({ label, hideLabel, options, value, onChange, placeholder, help, error, aside, disabled, name, className, id, style }) => {
  const control = useFieldControl(id, Boolean(help), Boolean(error));
  return (
    <Field aside={aside} className={className} controlId={control.id} error={error} help={help} hideLabel={hideLabel} label={label} style={style}>
      <div className={cx("rv-input rv-select", Boolean(error) && "is-error", disabled && "is-disabled")}>
        <select {...control} disabled={disabled} name={name} onChange={e => onChange(e.target.value)} value={value}>
          {placeholder === undefined ? null : <option value="">{placeholder}</option>}
          {options.map(o => <option disabled={o.disabled} key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevron-down" size={18} />
      </div>
    </Field>
  );
};
