import { useId } from "react";
import { cx } from "../core/cx.js";

// What a control needs to belong to its field.
// FieldControl :: {
//   id :: String,
//   "aria-describedby" :: String | Undefined,
//   "aria-invalid" :: Boolean | Undefined
// }

// FieldProps :: {
//   ...BaseProps,
//   label :: Node | Undefined,
//   -- The label is only for screen readers.
//   hideLabel :: Boolean | Undefined,
//   help :: Node | Undefined,
//   -- What is wrong. Takes the place of the help.
//   error :: Node | Undefined,
//   -- After the label, for example an `InfoTip`.
//   aside :: Node | Undefined,
//   -- The id of your own control inside the field.
//   controlId :: String | Undefined,
//   children :: Node | Undefined
// }

// A label, help and an error around any control.
// Field :: FieldProps -> ReactElement
export const Field = ({ label, hideLabel, help, error, aside, controlId, children, className, id, style }) => (
  <div className={cx("rv-field", className)} id={id} style={style}>
    {label ? (
      <div className={hideLabel ? "rv-sr" : "rv-field-label"}>
        <label className="rv-label" htmlFor={controlId}>{label}</label>
        {aside}
      </div>
    ) : null}
    {children}
    {error || help ? <div className={cx("rv-help", Boolean(error) && "is-error")} id={controlId ? controlId + "-help" : undefined}>{error || help}</div> : null}
  </div>
);

// The attributes that tie a control to its `Field`.
// useFieldControl :: (String | Undefined, Boolean, Boolean) -> FieldControl
export const useFieldControl = (id, hasHelp, hasError) => {
  const own = useId();
  const controlId = id ?? own;
  return { id: controlId, "aria-describedby": hasHelp || hasError ? controlId + "-help" : undefined, "aria-invalid": hasError || undefined };
};
