import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";

// SearchFieldProps :: {
//   ...BaseProps,
//   -- What you search, for example "Find a club". Also the placeholder.
//   label :: String,
//   value :: String,
//   onChange :: String -> (),
//   autoFocus :: Boolean | Undefined,
//   disabled :: Boolean | Undefined
// }

// Filters while you type.
// SearchField :: SearchFieldProps -> ReactElement
export const SearchField = ({ label, value, onChange, autoFocus, disabled, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <div className={cx("rv-input rv-search", className)} style={style}>
      <Icon name="search" />
      <input aria-label={label} autoFocus={autoFocus} disabled={disabled} id={id} onChange={e => onChange(e.target.value)} placeholder={label} type="search" value={value} />
      {value === "" ? null : <button aria-label={messages.clear} className="rv-input-button" onClick={() => onChange("")} type="button"><Icon name="x" size={18} /></button>}
    </div>
  );
};
